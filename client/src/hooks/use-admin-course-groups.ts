import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateCourseGroupRequest, UpdateCourseGroupRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminCourseGroups() {
  return useQuery({
    queryKey: [api.admin.courseGroups.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.courseGroups.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch course groups");
      return parseWithLogging(api.admin.courseGroups.list.responses[200], await res.json(), "admin.courseGroups.list");
    },
  });
}

export function useCreateAdminCourseGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateCourseGroupRequest) => {
      const validated = api.admin.courseGroups.create.input.parse(data);
      const res = await fetch(api.admin.courseGroups.create.path, {
        method: api.admin.courseGroups.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.courseGroups.create.responses[400], await res.json(), "admin.courseGroups.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create course group");
      }
      return parseWithLogging(api.admin.courseGroups.create.responses[201], await res.json(), "admin.courseGroups.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courseGroups.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminCourseGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateCourseGroupRequest }) => {
      const validated = api.admin.courseGroups.update.input.parse(updates);
      const url = buildUrl(api.admin.courseGroups.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.courseGroups.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.courseGroups.update.responses[400], await res.json(), "admin.courseGroups.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.courseGroups.update.responses[404], await res.json(), "admin.courseGroups.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update course group");
      }

      return parseWithLogging(api.admin.courseGroups.update.responses[200], await res.json(), "admin.courseGroups.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courseGroups.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminCourseGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.courseGroups.delete.path, { id });
      const res = await fetch(url, { method: api.admin.courseGroups.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.courseGroups.delete.responses[404], await res.json(), "admin.courseGroups.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete course group");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courseGroups.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
