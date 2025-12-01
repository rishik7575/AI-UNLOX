import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";

export type AnalyticsEvent = {
  date: string;
  day?: string;
  goal?: string;
  caloriesBurned?: number;
  completed?: boolean;
};

export function useAnalytics() {
  const query = useQuery<AnalyticsEvent[]>({
    queryKey: ["/api/analytics"],
  });

  return query;
}

export async function postAnalytics(event: AnalyticsEvent) {
  const res = await fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  if (!res.ok) throw new Error(`Failed to post analytics: ${res.status}`);
  return res.json();
}
