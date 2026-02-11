import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type {
  CreateSiteImageRequest,
  UpdateSiteImageRequest,
} from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminImages() {
  return useQuery({
    queryKey: [api.admin.images.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.images.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch images");
      return parseWithLogging(api.admin.images.list.responses[200], await res.json(), "admin.images.list");
    },
  });
}

export function useCreateAdminImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateSiteImageRequest) => {
      const validated = api.admin.images.create.input.parse(data);
      const res = await fetch(api.admin.images.create.path, {
        method: api.admin.images.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.images.create.responses[400], await res.json(), "admin.images.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create image");
      }

      return parseWithLogging(api.admin.images.create.responses[201], await res.json(), "admin.images.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.images.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateSiteImageRequest }) => {
      const validated = api.admin.images.update.input.parse(updates);
      const url = buildUrl(api.admin.images.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.images.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.images.update.responses[400], await res.json(), "admin.images.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.images.update.responses[404], await res.json(), "admin.images.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update image");
      }

      return parseWithLogging(api.admin.images.update.responses[200], await res.json(), "admin.images.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.images.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.images.delete.path, { id });
      const res = await fetch(url, {
        method: api.admin.images.delete.method,
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.images.delete.responses[404], await res.json(), "admin.images.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete image");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.images.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
