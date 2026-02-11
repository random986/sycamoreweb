import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  serial,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// =====================================================
// Website content models (UI-driven, not blog/CMS-heavy)
// =====================================================

export const siteImages = pgTable("site_images", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 120 }).notNull().unique(),
  alt: text("alt").notNull(),
  url: text("url").notNull(),
});

export const insertSiteImageSchema = createInsertSchema(siteImages).omit({
  id: true,
});

export type SiteImage = typeof siteImages.$inferSelect;
export type InsertSiteImage = z.infer<typeof insertSiteImageSchema>;

export const homeSlides = pgTable("home_slides", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  eyebrow: text("eyebrow").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  ctaLabel: text("cta_label").notNull(),
  ctaHref: text("cta_href").notNull(),
  imageKey: varchar("image_key", { length: 120 }).notNull(),
  active: boolean("active").notNull().default(true),
});

export const insertHomeSlideSchema = createInsertSchema(homeSlides).omit({
  id: true,
});

export type HomeSlide = typeof homeSlides.$inferSelect;
export type InsertHomeSlide = z.infer<typeof insertHomeSlideSchema>;

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  key: varchar("key", { length: 80 }).notNull().unique(),
  label: text("label").notNull(),
  description: text("description").notNull(),
  ctaLabel: text("cta_label").notNull(),
  ctaHref: text("cta_href").notNull(),
  imageKey: varchar("image_key", { length: 120 }).notNull(),
  badges: text("badges").array().notNull().default(sql`'{}'::text[]`),
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export const highlights = pgTable("highlights", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  title: text("title").notNull(),
  description: text("description").notNull(),
  ctaLabel: text("cta_label").notNull(),
  ctaHref: text("cta_href").notNull(),
  theme: varchar("theme", { length: 40 }).notNull().default("accent"),
});

export const insertHighlightSchema = createInsertSchema(highlights).omit({
  id: true,
});

export type Highlight = typeof highlights.$inferSelect;
export type InsertHighlight = z.infer<typeof insertHighlightSchema>;

export const champions = pgTable("champions", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  name: text("name").notNull(),
  achievement: text("achievement").notNull(),
  cohort: text("cohort").notNull(),
});

export const insertChampionSchema = createInsertSchema(champions).omit({
  id: true,
});

export type Champion = typeof champions.$inferSelect;
export type InsertChampion = z.infer<typeof insertChampionSchema>;

export const courseGroups = pgTable("course_groups", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  key: varchar("key", { length: 80 }).notNull().unique(),
  label: text("label").notNull(),
});

export const insertCourseGroupSchema = createInsertSchema(courseGroups).omit({
  id: true,
});

export type CourseGroup = typeof courseGroups.$inferSelect;
export type InsertCourseGroup = z.infer<typeof insertCourseGroupSchema>;

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  groupKey: varchar("group_key", { length: 80 }).notNull(),
  code: varchar("code", { length: 30 }).notNull(),
  title: text("title").notNull(),
  registerHref: text("register_href").notNull(),
  viewHref: text("view_href").notNull(),
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;

export const trainingPrograms = pgTable("training_programs", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  key: varchar("key", { length: 80 }).notNull().unique(),
  label: text("label").notNull(),
  description: text("description").notNull(),
  href: text("href").notNull(),
});

export const insertTrainingProgramSchema = createInsertSchema(
  trainingPrograms,
).omit({ id: true });

export type TrainingProgram = typeof trainingPrograms.$inferSelect;
export type InsertTrainingProgram = z.infer<typeof insertTrainingProgramSchema>;

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  order: integer("order").notNull().default(0),
  quote: text("quote").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  avatarKey: varchar("avatar_key", { length: 120 }).notNull(),
  href: text("href").notNull(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;

// =============================
// Explicit API contract aliases
// =============================

export type SiteImageResponse = SiteImage;
export type HomeSlidesResponse = HomeSlide[];
export type CategoriesResponse = Category[];
export type HighlightsResponse = Highlight[];
export type ChampionsResponse = Champion[];
export type CourseGroupsResponse = CourseGroup[];
export type CoursesResponse = Course[];
export type TrainingProgramsResponse = TrainingProgram[];
export type TestimonialsResponse = Testimonial[];

export type CreateSiteImageRequest = InsertSiteImage;
export type CreateHomeSlideRequest = InsertHomeSlide;
export type CreateCategoryRequest = InsertCategory;
export type CreateHighlightRequest = InsertHighlight;
export type CreateChampionRequest = InsertChampion;
export type CreateCourseGroupRequest = InsertCourseGroup;
export type CreateCourseRequest = InsertCourse;
export type CreateTrainingProgramRequest = InsertTrainingProgram;
export type CreateTestimonialRequest = InsertTestimonial;

export type UpdateSiteImageRequest = Partial<InsertSiteImage>;
export type UpdateHomeSlideRequest = Partial<InsertHomeSlide>;
export type UpdateCategoryRequest = Partial<InsertCategory>;
export type UpdateHighlightRequest = Partial<InsertHighlight>;
export type UpdateChampionRequest = Partial<InsertChampion>;
export type UpdateCourseGroupRequest = Partial<InsertCourseGroup>;
export type UpdateCourseRequest = Partial<InsertCourse>;
export type UpdateTrainingProgramRequest = Partial<InsertTrainingProgram>;
export type UpdateTestimonialRequest = Partial<InsertTestimonial>;
