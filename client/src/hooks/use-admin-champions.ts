import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateChampionRequest, UpdateChampionRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminChampions() {
  return useQuery({
    queryKey: [api.admin.champions.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.champions.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch champions");
      return parseWithLogging(api.admin.champions.list.responses[200], await res.json(), "admin.champions.list");
    },
  });
}

export function useCreateAdminChampion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateChampionRequest) => {
      const validated = api.admin.champions.create.input.parse(data);
      const res = await fetch(api.admin.champions.create.path, {
        method: api.admin.champions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.champions.create.responses[400], await res.json(), "admin.champions.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create champion");
      }
      return parseWithLogging(api.admin.champions.create.responses[201], await res.json(), "admin.champions.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.champions.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminChampion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateChampionRequest }) => {
      const validated = api.admin.champions.update.input.parse(updates);
      const url = buildUrl(api.admin.champions.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.champions.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.champions.update.responses[400], await res.json(), "admin.champions.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.champions.update.responses[404], await res.json(), "admin.champions.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update champion");
      }

      return parseWithLogging(api.admin.champions.update.responses[200], await res.json(), "admin.champions.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.champions.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminChampion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.champions.delete.path, { id });
      const res = await fetch(url, { method: api.admin.champions.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.champions.delete.responses[404], await res.json(), "admin.champions.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete champion");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.champions.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
