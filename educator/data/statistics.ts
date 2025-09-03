export const STATISTICS: Stat[] = [
  {
    id: "stat-1",
    value: 300,
    unit: "+",
    label: "students successfully mentored",
  },
  {
    id: "stat-2",
    value: 185,
    unit: "+",
    label: "granted patents and publications",
  },
  {
    id: "stat-3",
    value: 15,
    prefix: "INR",
    unit: "L",
    label: "funding generated through projects",
  },
  {
    id: "stat-4",
    value: 1.1,
    prefix: "INR",
    unit: "Cr+",
    label: "highest student package secured",
  },
];

export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  unit: string;
  label: string;
}
