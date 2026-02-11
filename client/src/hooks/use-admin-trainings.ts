import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateTrainingProgramRequest, UpdateTrainingProgramRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminTrainings() {
  return useQuery({
    queryKey: [api.admin.trainings.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.trainings.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch trainings");
      return parseWithLogging(api.admin.trainings.list.responses[200], await res.json(), "admin.trainings.list");
    },
  });
}

export function useCreateAdminTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateTrainingProgramRequest) => {
      const validated = api.admin.trainings.create.input.parse(data);
      const res = await fetch(api.admin.trainings.create.path, {
        method: api.admin.trainings.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.trainings.create.responses[400], await res.json(), "admin.trainings.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create training");
      }
      return parseWithLogging(api.admin.trainings.create.responses[201], await res.json(), "admin.trainings.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.trainings.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateTrainingProgramRequest }) => {
      const validated = api.admin.trainings.update.input.parse(updates);
      const url = buildUrl(api.admin.trainings.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.trainings.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.trainings.update.responses[400], await res.json(), "admin.trainings.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.trainings.update.responses[404], await res.json(), "admin.trainings.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update training");
      }

      return parseWithLogging(api.admin.trainings.update.responses[200], await res.json(), "admin.trainings.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.trainings.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.trainings.delete.path, { id });
      const res = await fetch(url, { method: api.admin.trainings.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.trainings.delete.responses[404], await res.json(), "admin.trainings.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete training");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.trainings.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
