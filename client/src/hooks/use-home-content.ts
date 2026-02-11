import { useQuery } from "@tanstack/react-query";
import { api, type HomeContentResponse } from "@shared/routes";

function parseWithLogging<T>(
  schema: { safeParse: (data: unknown) => { success: true; data: T } | { success: false; error: any } },
  data: unknown,
  label: string,
): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error?.format?.() ?? result.error);
    throw result.error;
  }
  return result.data;
}

export function useHomeContent() {
  return useQuery<HomeContentResponse>({
    queryKey: [api.content.home.path],
    queryFn: async () => {
      const res = await fetch(api.content.home.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to load home content");
      const json = await res.json();
      return parseWithLogging(api.content.home.responses[200], json, "content.home");
    },
  });
}
