import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateCourseRequest, UpdateCourseRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminCourses() {
  return useQuery({
    queryKey: [api.admin.courses.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.courses.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch courses");
      return parseWithLogging(api.admin.courses.list.responses[200], await res.json(), "admin.courses.list");
    },
  });
}

export function useCreateAdminCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateCourseRequest) => {
      const validated = api.admin.courses.create.input.parse(data);
      const res = await fetch(api.admin.courses.create.path, {
        method: api.admin.courses.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.courses.create.responses[400], await res.json(), "admin.courses.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create course");
      }
      return parseWithLogging(api.admin.courses.create.responses[201], await res.json(), "admin.courses.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courses.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateCourseRequest }) => {
      const validated = api.admin.courses.update.input.parse(updates);
      const url = buildUrl(api.admin.courses.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.courses.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.courses.update.responses[400], await res.json(), "admin.courses.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.courses.update.responses[404], await res.json(), "admin.courses.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update course");
      }

      return parseWithLogging(api.admin.courses.update.responses[200], await res.json(), "admin.courses.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courses.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.courses.delete.path, { id });
      const res = await fetch(url, { method: api.admin.courses.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.courses.delete.responses[404], await res.json(), "admin.courses.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete course");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.courses.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
