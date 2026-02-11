import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateTestimonialRequest, UpdateTestimonialRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useAdminTestimonials() {
  return useQuery({
    queryKey: [api.admin.testimonials.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.testimonials.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch testimonials");
      return parseWithLogging(api.admin.testimonials.list.responses[200], await res.json(), "admin.testimonials.list");
    },
  });
}

export function useCreateAdminTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateTestimonialRequest) => {
      const validated = api.admin.testimonials.create.input.parse(data);
      const res = await fetch(api.admin.testimonials.create.path, {
        method: api.admin.testimonials.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.testimonials.create.responses[400], await res.json(), "admin.testimonials.create.400");
          throw new Error(err.message);
        }
        throw new Error("Failed to create testimonial");
      }
      return parseWithLogging(api.admin.testimonials.create.responses[201], await res.json(), "admin.testimonials.create.201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.testimonials.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useUpdateAdminTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: UpdateTestimonialRequest }) => {
      const validated = api.admin.testimonials.update.input.parse(updates);
      const url = buildUrl(api.admin.testimonials.update.path, { id });
      const res = await fetch(url, {
        method: api.admin.testimonials.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(api.admin.testimonials.update.responses[400], await res.json(), "admin.testimonials.update.400");
          throw new Error(err.message);
        }
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.testimonials.update.responses[404], await res.json(), "admin.testimonials.update.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to update testimonial");
      }

      return parseWithLogging(api.admin.testimonials.update.responses[200], await res.json(), "admin.testimonials.update.200");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.testimonials.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}

export function useDeleteAdminTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.admin.testimonials.delete.path, { id });
      const res = await fetch(url, { method: api.admin.testimonials.delete.method, credentials: "include" });

      if (!res.ok) {
        if (res.status === 404) {
          const err = parseWithLogging(api.admin.testimonials.delete.responses[404], await res.json(), "admin.testimonials.delete.404");
          throw new Error(err.message);
        }
        throw new Error("Failed to delete testimonial");
      }
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.admin.testimonials.list.path] });
      await qc.invalidateQueries({ queryKey: [api.content.home.path] });
    },
  });
}
