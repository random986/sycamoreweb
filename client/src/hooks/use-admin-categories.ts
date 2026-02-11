import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateCategoryRequest, UpdateCategoryRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminCategories() {
  return useQuery({
    queryKey: [api.admin.categories.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.categories.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch categories");
      return parseWithLogging(api.admin.categories.list.responses[200], await res.json(), "admin.categories.list");
    },
  });
}

export function useCreateAdminCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateCategoryRequest) => {
      const validated = api.admin.categories.create.input.parse(data);
      const res = await fetch(api.admin.categories.create.path, {
        method: api.admin.categories.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.categories.create.responses[400], await res.json(), "admin.categories.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create category");
      }
      return parseWithLogging(api.admin.categories.create.responses[201], await res.json(), "admin.categories.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.categories.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateCategoryRequest }) => {
      const validated = api.admin.categories.update.input.parse(updates);
      const url = buildUrl(api.admin.categories.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.categories.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.categories.update.responses[400], await res.json(), "admin.categories.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.categories.update.responses[404], await res.json(), "admin.categories.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update category");
      }

      return parseWithLogging(api.admin.categories.update.responses[200], await res.json(), "admin.categories.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.categories.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.categories.delete.path, { id });
      const res = await fetch(url, { method: api.admin.categories.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.categories.delete.responses[404], await res.json(), "admin.categories.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete category");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.categories.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
