import * as cheerio from "cheerio";
import _ from "lodash";

const COLOR_MAP: Record<string, string> = {
  0: "#ebedf0",
  1: "#9be9a8",
  2: "#40c463",
  3: "#30a14e",
  4: "#216e39",
} as const;

async function fetchYears(username: string) {
  const data = await fetch(`https://github.com/${username}?tab=contributions`, {
    headers: {
      "x-requested-with": "XMLHttpRequest",
    },
  });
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
      const parseDay = (day: any, index: number) => {
        const $day = $(day);
        const date = $day
          .attr("data-date")!
          .split("-")
          .map((d) => parseInt(d, 10));
        const color = COLOR_MAP[$day.attr("data-level") || "0"];
        const value = {
          date: $day.attr("data-date")!,
          count: index === 0 ? contribCount || 0 : 0,
          color,
          intensity: $day.attr("data-level") || 0,
        } as const;
        return { date, value };
      };

      if (format !== "nested") {
        return $days.get().map((day, index) => parseDay(day, index).value);
      }

      return $days.get().reduce(
        (o: any, day, index) => {
          const { date, value } = parseDay(day, index);
          const [y, m, d] = date;
          if (!o[y]) o[y] = {};
          if (!o[y][m]) o[y][m] = {};
          o[y][m][d] = value;
          return o;
        },
        {} as Record<string, any>
      );
    })(),
  } as const;
}

export async function fetchDataForAllYears(
  username: string,
  format: "flat" | "nested" = "flat"
) {
  const years = await fetchYears(username);
  const resp = await Promise.all(
    years.map((year) => fetchDataForYear(year.href, year.text, format))
  );
  return {
    years: (() => {
      const obj: Record<string, any> = {};
      const arr = resp.map((year) => {
        const { contributions, ...rest } = year as any; // eslint-disable-line @typescript-eslint/no-unused-vars
        _.setWith(obj, [rest.year], rest, Object);
        return rest;
      });
      return format === "nested" ? obj : arr;
    })(),
    contributions:
      format === "nested"
        ? resp.reduce((acc: any, curr: any) => _.merge(acc, curr.contributions))
        : (resp as any)
            .reduce(
              (list: any[], curr: any) => [...list, ...curr.contributions],
              []
            )
            .sort((a: any, b: any) => {
              if (a.date < b.date) return 1;
              else if (a.date > b.date) return -1;
              return 0;
            }),
  } as const;
}
