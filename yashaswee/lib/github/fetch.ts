import * as cheerio from "cheerio";
import _ from "lodash";

const COLOR_MAP: Record<string, string> = {
  0: "#ebedf0",
  1: "#9be9a8",
  2: "#40c463",
  3: "#30a14e",
  4: "#216e39",
} as const;

export interface ContributionValue {
  date: string;
  count: number;
  color: string;
  intensity: string | number;
}

export interface YearData {
  year: string;
  total: number;
  range: {
    start: string | undefined;
    end: string | undefined;
  };
  contributions:
    | ContributionValue[]
    | Record<string, Record<string, Record<string, ContributionValue>>>;
}

type NestedContributions = Record<
  string,
  Record<string, Record<string, ContributionValue>>
>;

export interface ContributionData {
  years:
    | Omit<YearData, "contributions">[]
    | Record<string, Omit<YearData, "contributions">>;
  contributions: ContributionValue[] | NestedContributions;
}

async function fetchYears(username: string) {
  const data = await fetch(
    `https://github.com/${encodeURIComponent(username)}?tab=contributions`,
    {
      headers: {
        "x-requested-with": "XMLHttpRequest",
      },
    }
  );
  if (!data.ok) {
    throw new Error(`GitHub contribution profile failed (${data.status})`);
  }
  const body = await data.text();
  const $ = cheerio.load(body);
  return $(".js-year-link.filter-item")
    .get()
    .map((a) => {
      const $a = $(a);
      const href = $a.attr("href");
      const githubUrl = new URL(`https://github.com${href}`);
      githubUrl.searchParams.set("tab", "contributions");
      const formattedHref = `${githubUrl.pathname}${githubUrl.search}`;

      return {
        href: formattedHref,
        text: $a.text().trim(),
      };
    });
}

async function fetchDataForYear(
  url: string,
  year: string,
  format: "flat" | "nested"
) {
  const data = await fetch(`https://github.com${url}`, {
    headers: {
      "x-requested-with": "XMLHttpRequest",
    },
  });
  if (!data.ok) {
    throw new Error(`GitHub contribution year failed (${data.status})`);
  }
  const $ = cheerio.load(await data.text());
  const $days = $(
    "table.ContributionCalendar-grid td.ContributionCalendar-day"
  );

  const contribText = $(".js-yearly-contributions h2")
    .text()
    .trim()
    .match(/^([0-9,]+)\s/);
  let contribCount: number | undefined;
  if (contribText) {
    const captured = (contribText[1] ?? contribText[0]) as string;
    contribCount = parseInt(captured.replace(/,/g, ""), 10);
  }

  return {
    year,
    total: contribCount || 0,
    range: {
      start: $($days.get(0)).attr("data-date"),
      end: $($days.get($days.length - 1)).attr("data-date"),
    },
    contributions: (() => {
      const parseDay = (
        day: Parameters<typeof $>[0],
        index: number
      ): { date: number[]; value: ContributionValue } => {
        const $day = $(day);
        const date = $day
          .attr("data-date")!
          .split("-")
          .map((d) => parseInt(d, 10));
        const color = COLOR_MAP[$day.attr("data-level") || "0"];
        const value: ContributionValue = {
          date: $day.attr("data-date")!,
          count: index === 0 ? contribCount || 0 : 0,
          color,
          intensity: $day.attr("data-level") || 0,
        };
        return { date, value };
      };

      if (format !== "nested") {
        return $days
          .get()
          .map(
            (day, index) => parseDay(day, index).value
          ) as ContributionValue[];
      }

      return $days
        .get()
        .reduce(
          (
            o: NestedContributions,
            day: Parameters<typeof $>[0],
            index: number
          ): NestedContributions => {
            const { date, value } = parseDay(day, index);
            const [y, m, d] = date;
            if (!o[y]) o[y] = {};
            if (!o[y][m]) o[y][m] = {};
            o[y][m][d] = value;
            return o;
          },
          {} as NestedContributions
        );
    })(),
  } as const;
}

export async function fetchDataForAllYears(
  username: string,
  format: "flat" | "nested" = "flat"
) {
  const years = await fetchYears(username);
  const resp = await mapWithConcurrency(years, 4, (year) =>
    fetchDataForYear(year.href, year.text, format)
  );
  return {
    years: (() => {
      const obj: Record<string, Omit<YearData, "contributions">> = {};
      const arr = resp.map((year) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { contributions: _contributions, ...rest } = year;
        _.setWith(obj, [rest.year], rest, Object);
        return rest;
      });
      return format === "nested" ? obj : arr;
    })(),
    contributions:
      format === "nested"
        ? resp.reduce(
            (acc: NestedContributions, curr: YearData) =>
              _.merge(acc, curr.contributions as NestedContributions),
            {} as NestedContributions
          )
        : resp
            .reduce(
              (list: ContributionValue[], curr: YearData) => [
                ...list,
                ...(curr.contributions as ContributionValue[]),
              ],
              []
            )
            .sort((a: ContributionValue, b: ContributionValue) => {
              if (a.date < b.date) return 1;
              else if (a.date > b.date) return -1;
              return 0;
            }),
  } as ContributionData;
}

async function mapWithConcurrency<Input, Output>(
  values: Input[],
  limit: number,
  mapper: (value: Input) => Promise<Output>
): Promise<Output[]> {
  const results = new Array<Output>(values.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < values.length) {
      const index = nextIndex++;
      results[index] = await mapper(values[index]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, values.length) }, worker)
  );
  return results;
}
