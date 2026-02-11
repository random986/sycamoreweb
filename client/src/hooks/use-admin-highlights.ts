import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateHighlightRequest, UpdateHighlightRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminHighlights() {
  return useQuery({
    queryKey: [api.admin.highlights.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.highlights.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch highlights");
      return parseWithLogging(api.admin.highlights.list.responses[200], await res.json(), "admin.highlights.list");
    },
  });
}

export function useCreateAdminHighlight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateHighlightRequest) => {
      const validated = api.admin.highlights.create.input.parse(data);
      const res = await fetch(api.admin.highlights.create.path, {
        method: api.admin.highlights.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.highlights.create.responses[400], await res.json(), "admin.highlights.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create highlight");
      }
      return parseWithLogging(api.admin.highlights.create.responses[201], await res.json(), "admin.highlights.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.highlights.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminHighlight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateHighlightRequest }) => {
      const validated = api.admin.highlights.update.input.parse(updates);
      const url = buildUrl(api.admin.highlights.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.highlights.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.highlights.update.responses[400], await res.json(), "admin.highlights.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.highlights.update.responses[404], await res.json(), "admin.highlights.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update highlight");
      }

      return parseWithLogging(api.admin.highlights.update.responses[200], await res.json(), "admin.highlights.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.highlights.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminHighlight() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.highlights.delete.path, { id });
      const res = await fetch(url, { method: api.admin.highlights.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.highlights.delete.responses[404], await res.json(), "admin.highlights.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete highlight");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.highlights.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
