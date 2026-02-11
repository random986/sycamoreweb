import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateHomeSlideRequest, UpdateHomeSlideRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminSlides() {
  return useQuery({
    queryKey: [api.admin.slides.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.slides.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch slides");
      return parseWithLogging(api.admin.slides.list.responses[200], await res.json(), "admin.slides.list");
    },
  });
}

export function useCreateAdminSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateHomeSlideRequest) => {
      const validated = api.admin.slides.create.input.parse(data);
      const res = await fetch(api.admin.slides.create.path, {
        method: api.admin.slides.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.slides.create.responses[400], await res.json(), "admin.slides.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create slide");
      }
      return parseWithLogging(api.admin.slides.create.responses[201], await res.json(), "admin.slides.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.slides.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateHomeSlideRequest }) => {
      const validated = api.admin.slides.update.input.parse(updates);
      const url = buildUrl(api.admin.slides.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.slides.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.slides.update.responses[400], await res.json(), "admin.slides.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.slides.update.responses[404], await res.json(), "admin.slides.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update slide");
      }

      return parseWithLogging(api.admin.slides.update.responses[200], await res.json(), "admin.slides.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.slides.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.slides.delete.path, { id });
      const res = await fetch(url, { method: api.admin.slides.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.slides.delete.responses[404], await res.json(), "admin.slides.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete slide");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.slides.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
