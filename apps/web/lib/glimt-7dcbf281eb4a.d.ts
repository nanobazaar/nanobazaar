export type Status = "on" | "off" | "blocked" | "storage";
export function mountGlimt(options: {
  site: string;
  origin: string;
  version: string;
  pages: Record<string, string[]>;
  campaigns: string[];
  collector: string;
  onChange: (status: Status) => void;
}): {
  page(path: string): void;
  leave(): void;
  track(action: string): void;
  status(): Status;
  setOptOut(value: boolean): Status;
  destroy(): void;
};
