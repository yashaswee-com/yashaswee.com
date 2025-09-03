export const STATISTICS: Stat[] = [
  {
    id: "stat-1",
    value: 4,
    unit: "+",
    label: "National & International Hackathons Won",
  },
  {
    id: "stat-2",
    value: 1000,
    unit: "+",
    label: "Users Scaled Across Platforms",
  },
  {
    id: "stat-3",
    value: 300,
    prefix: "INR",
    unit: "K+",
    label: "Corpus Generated Through Entrepreneurship",
  },
  {
    id: "stat-4",
    value: 0.2,
    unit: "%",
    label: "Global Ranking at Google Cloud Agentic AI Day",
  },
];

export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  unit: string;
  label: string;
}
