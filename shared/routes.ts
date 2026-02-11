import { z } from "zod";
import {
  insertCategorySchema,
  insertChampionSchema,
  insertCourseGroupSchema,
  insertCourseSchema,
  insertHighlightSchema,
  insertHomeSlideSchema,
  insertSiteImageSchema,
  insertTestimonialSchema,
  insertTrainingProgramSchema,
  categories,
  champions,
  courseGroups,
  courses,
  highlights,
  homeSlides,
  siteImages,
  testimonials,
  trainingPrograms,
} from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

const siteImageSchema = z.custom<typeof siteImages.$inferSelect>();
const homeSlideSchema = z.custom<typeof homeSlides.$inferSelect>();
const categorySchema = z.custom<typeof categories.$inferSelect>();
const highlightSchema = z.custom<typeof highlights.$inferSelect>();
const championSchema = z.custom<typeof champions.$inferSelect>();
const courseGroupSchema = z.custom<typeof courseGroups.$inferSelect>();
const courseSchema = z.custom<typeof courses.$inferSelect>();
const trainingProgramSchema = z.custom<typeof trainingPrograms.$inferSelect>();
const testimonialSchema = z.custom<typeof testimonials.$inferSelect>();

export const api = {
  content: {
    home: {
      method: "GET" as const,
      path: "/api/content/home" as const,
      responses: {
        200: z.object({
          slides: z.array(homeSlideSchema),
          categories: z.array(categorySchema),
          highlights: z.array(highlightSchema),
          champions: z.array(championSchema),
          courseGroups: z.array(courseGroupSchema),
          courses: z.array(courseSchema),
          trainings: z.array(trainingProgramSchema),
          testimonials: z.array(testimonialSchema),
          images: z.array(siteImageSchema),
        }),
      },
    },
  },
  admin: {
    images: {
      list: {
        method: "GET" as const,
        path: "/api/admin/images" as const,
        responses: {
          200: z.array(siteImageSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/images" as const,
        input: insertSiteImageSchema,
        responses: {
          201: siteImageSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/images/:id" as const,
        input: insertSiteImageSchema.partial(),
        responses: {
          200: siteImageSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/images/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    slides: {
      list: {
        method: "GET" as const,
        path: "/api/admin/slides" as const,
        responses: {
          200: z.array(homeSlideSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/slides" as const,
        input: insertHomeSlideSchema,
        responses: {
          201: homeSlideSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/slides/:id" as const,
        input: insertHomeSlideSchema.partial(),
        responses: {
          200: homeSlideSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/slides/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    categories: {
      list: {
        method: "GET" as const,
        path: "/api/admin/categories" as const,
        responses: {
          200: z.array(categorySchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/categories" as const,
        input: insertCategorySchema,
        responses: {
          201: categorySchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/categories/:id" as const,
        input: insertCategorySchema.partial(),
        responses: {
          200: categorySchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/categories/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    highlights: {
      list: {
        method: "GET" as const,
        path: "/api/admin/highlights" as const,
        responses: {
          200: z.array(highlightSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/highlights" as const,
        input: insertHighlightSchema,
        responses: {
          201: highlightSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/highlights/:id" as const,
        input: insertHighlightSchema.partial(),
        responses: {
          200: highlightSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/highlights/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    champions: {
      list: {
        method: "GET" as const,
        path: "/api/admin/champions" as const,
        responses: {
          200: z.array(championSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/champions" as const,
        input: insertChampionSchema,
        responses: {
          201: championSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/champions/:id" as const,
        input: insertChampionSchema.partial(),
        responses: {
          200: championSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/champions/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    courseGroups: {
      list: {
        method: "GET" as const,
        path: "/api/admin/course-groups" as const,
        responses: {
          200: z.array(courseGroupSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/course-groups" as const,
        input: insertCourseGroupSchema,
        responses: {
          201: courseGroupSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/course-groups/:id" as const,
        input: insertCourseGroupSchema.partial(),
        responses: {
          200: courseGroupSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/course-groups/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    courses: {
      list: {
        method: "GET" as const,
        path: "/api/admin/courses" as const,
        responses: {
          200: z.array(courseSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/courses" as const,
        input: insertCourseSchema,
        responses: {
          201: courseSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/courses/:id" as const,
        input: insertCourseSchema.partial(),
        responses: {
          200: courseSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/courses/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    trainings: {
      list: {
        method: "GET" as const,
        path: "/api/admin/trainings" as const,
        responses: {
          200: z.array(trainingProgramSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/trainings" as const,
        input: insertTrainingProgramSchema,
        responses: {
          201: trainingProgramSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/trainings/:id" as const,
        input: insertTrainingProgramSchema.partial(),
        responses: {
          200: trainingProgramSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/trainings/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
    testimonials: {
      list: {
        method: "GET" as const,
        path: "/api/admin/testimonials" as const,
        responses: {
          200: z.array(testimonialSchema),
        },
      },
      create: {
        method: "POST" as const,
        path: "/api/admin/testimonials" as const,
        input: insertTestimonialSchema,
        responses: {
          201: testimonialSchema,
          400: errorSchemas.validation,
        },
      },
      update: {
        method: "PUT" as const,
        path: "/api/admin/testimonials/:id" as const,
        input: insertTestimonialSchema.partial(),
        responses: {
          200: testimonialSchema,
          400: errorSchemas.validation,
          404: errorSchemas.notFound,
        },
      },
      delete: {
        method: "DELETE" as const,
        path: "/api/admin/testimonials/:id" as const,
        responses: {
          204: z.void(),
          404: errorSchemas.notFound,
        },
      },
    },
  },
};

export function buildUrl(
  path: string,
  params?: Record<string, string | number>,
): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type HomeContentResponse = z.infer<typeof api.content.home.responses[200]>;

export type SiteImageResponse = z.infer<typeof api.admin.images.list.responses[200]>[number];
export type HomeSlideResponse = z.infer<typeof api.admin.slides.list.responses[200]>[number];
export type CategoryResponse = z.infer<typeof api.admin.categories.list.responses[200]>[number];
export type HighlightResponse = z.infer<typeof api.admin.highlights.list.responses[200]>[number];
export type ChampionResponse = z.infer<typeof api.admin.champions.list.responses[200]>[number];
export type CourseGroupResponse = z.infer<typeof api.admin.courseGroups.list.responses[200]>[number];
export type CourseResponse = z.infer<typeof api.admin.courses.list.responses[200]>[number];
export type TrainingProgramResponse = z.infer<typeof api.admin.trainings.list.responses[200]>[number];
export type TestimonialResponse = z.infer<typeof api.admin.testimonials.list.responses[200]>[number];
