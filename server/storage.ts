import { db } from "./db";
import {
  categories,
  champions,
  courseGroups,
  courses,
  highlights,
  homeSlides,
  siteImages,
  testimonials,
  trainingPrograms,
  type Category,
  type Champion,
  type Course,
  type CourseGroup,
  type Highlight,
  type HomeSlide,
  type SiteImage,
  type Testimonial,
  type TrainingProgram,
  type InsertCategory,
  type InsertChampion,
  type InsertCourse,
  type InsertCourseGroup,
  type InsertHighlight,
  type InsertHomeSlide,
  type InsertSiteImage,
  type InsertTestimonial,
  type InsertTrainingProgram,
} from "@shared/schema";
import { asc, eq } from "drizzle-orm";

export interface IStorage {
  // Aggregated
  getHomeSlides(): Promise<HomeSlide[]>;
  getCategories(): Promise<Category[]>;
  getHighlights(): Promise<Highlight[]>;
  getChampions(): Promise<Champion[]>;
  getCourseGroups(): Promise<CourseGroup[]>;
  getCourses(): Promise<Course[]>;
  getTrainingPrograms(): Promise<TrainingProgram[]>;
  getTestimonials(): Promise<Testimonial[]>;
  getSiteImages(): Promise<SiteImage[]>;

  // CRUD: images
  createSiteImage(input: InsertSiteImage): Promise<SiteImage>;
  updateSiteImage(id: number, updates: Partial<InsertSiteImage>): Promise<SiteImage>;
  deleteSiteImage(id: number): Promise<void>;

  // CRUD: slides
  createHomeSlide(input: InsertHomeSlide): Promise<HomeSlide>;
  updateHomeSlide(id: number, updates: Partial<InsertHomeSlide>): Promise<HomeSlide>;
  deleteHomeSlide(id: number): Promise<void>;

  // CRUD: categories
  createCategory(input: InsertCategory): Promise<Category>;
  updateCategory(id: number, updates: Partial<InsertCategory>): Promise<Category>;
  deleteCategory(id: number): Promise<void>;

  // CRUD: highlights
  createHighlight(input: InsertHighlight): Promise<Highlight>;
  updateHighlight(id: number, updates: Partial<InsertHighlight>): Promise<Highlight>;
  deleteHighlight(id: number): Promise<void>;

  // CRUD: champions
  createChampion(input: InsertChampion): Promise<Champion>;
  updateChampion(id: number, updates: Partial<InsertChampion>): Promise<Champion>;
  deleteChampion(id: number): Promise<void>;

  // CRUD: course groups
  createCourseGroup(input: InsertCourseGroup): Promise<CourseGroup>;
  updateCourseGroup(id: number, updates: Partial<InsertCourseGroup>): Promise<CourseGroup>;
  deleteCourseGroup(id: number): Promise<void>;

  // CRUD: courses
  createCourse(input: InsertCourse): Promise<Course>;
  updateCourse(id: number, updates: Partial<InsertCourse>): Promise<Course>;
  deleteCourse(id: number): Promise<void>;

  // CRUD: trainings
  createTrainingProgram(input: InsertTrainingProgram): Promise<TrainingProgram>;
  updateTrainingProgram(
    id: number,
    updates: Partial<InsertTrainingProgram>,
  ): Promise<TrainingProgram>;
  deleteTrainingProgram(id: number): Promise<void>;

  // CRUD: testimonials
  createTestimonial(input: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(
    id: number,
    updates: Partial<InsertTestimonial>,
  ): Promise<Testimonial>;
  deleteTestimonial(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getHomeSlides(): Promise<HomeSlide[]> {
    return await db.select().from(homeSlides).orderBy(asc(homeSlides.order));
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.order));
  }

  async getHighlights(): Promise<Highlight[]> {
    return await db.select().from(highlights).orderBy(asc(highlights.order));
  }

  async getChampions(): Promise<Champion[]> {
    return await db.select().from(champions).orderBy(asc(champions.order));
  }

  async getCourseGroups(): Promise<CourseGroup[]> {
    return await db.select().from(courseGroups).orderBy(asc(courseGroups.order));
  }

  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses).orderBy(asc(courses.order));
  }

  async getTrainingPrograms(): Promise<TrainingProgram[]> {
    return await db
      .select()
      .from(trainingPrograms)
      .orderBy(asc(trainingPrograms.order));
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).orderBy(asc(testimonials.order));
  }

  async getSiteImages(): Promise<SiteImage[]> {
    return await db.select().from(siteImages).orderBy(asc(siteImages.id));
  }

  async createSiteImage(input: InsertSiteImage): Promise<SiteImage> {
    const [created] = await db.insert(siteImages).values(input).returning();
    return created;
  }

  async updateSiteImage(
    id: number,
    updates: Partial<InsertSiteImage>,
  ): Promise<SiteImage> {
    const [updated] = await db
      .update(siteImages)
      .set(updates)
      .where(eq(siteImages.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteSiteImage(id: number): Promise<void> {
    const deleted = await db
      .delete(siteImages)
      .where(eq(siteImages.id, id))
      .returning({ id: siteImages.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createHomeSlide(input: InsertHomeSlide): Promise<HomeSlide> {
    const [created] = await db.insert(homeSlides).values(input).returning();
    return created;
  }

  async updateHomeSlide(
    id: number,
    updates: Partial<InsertHomeSlide>,
  ): Promise<HomeSlide> {
    const [updated] = await db
      .update(homeSlides)
      .set(updates)
      .where(eq(homeSlides.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteHomeSlide(id: number): Promise<void> {
    const deleted = await db
      .delete(homeSlides)
      .where(eq(homeSlides.id, id))
      .returning({ id: homeSlides.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createCategory(input: InsertCategory): Promise<Category> {
    const [created] = await db.insert(categories).values(input).returning();
    return created;
  }

  async updateCategory(
    id: number,
    updates: Partial<InsertCategory>,
  ): Promise<Category> {
    const [updated] = await db
      .update(categories)
      .set(updates)
      .where(eq(categories.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteCategory(id: number): Promise<void> {
    const deleted = await db
      .delete(categories)
      .where(eq(categories.id, id))
      .returning({ id: categories.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createHighlight(input: InsertHighlight): Promise<Highlight> {
    const [created] = await db.insert(highlights).values(input).returning();
    return created;
  }

  async updateHighlight(
    id: number,
    updates: Partial<InsertHighlight>,
  ): Promise<Highlight> {
    const [updated] = await db
      .update(highlights)
      .set(updates)
      .where(eq(highlights.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteHighlight(id: number): Promise<void> {
    const deleted = await db
      .delete(highlights)
      .where(eq(highlights.id, id))
      .returning({ id: highlights.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createChampion(input: InsertChampion): Promise<Champion> {
    const [created] = await db.insert(champions).values(input).returning();
    return created;
  }

  async updateChampion(
    id: number,
    updates: Partial<InsertChampion>,
  ): Promise<Champion> {
    const [updated] = await db
      .update(champions)
      .set(updates)
      .where(eq(champions.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteChampion(id: number): Promise<void> {
    const deleted = await db
      .delete(champions)
      .where(eq(champions.id, id))
      .returning({ id: champions.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createCourseGroup(input: InsertCourseGroup): Promise<CourseGroup> {
    const [created] = await db.insert(courseGroups).values(input).returning();
    return created;
  }

  async updateCourseGroup(
    id: number,
    updates: Partial<InsertCourseGroup>,
  ): Promise<CourseGroup> {
    const [updated] = await db
      .update(courseGroups)
      .set(updates)
      .where(eq(courseGroups.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteCourseGroup(id: number): Promise<void> {
    const deleted = await db
      .delete(courseGroups)
      .where(eq(courseGroups.id, id))
      .returning({ id: courseGroups.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createCourse(input: InsertCourse): Promise<Course> {
    const [created] = await db.insert(courses).values(input).returning();
    return created;
  }

  async updateCourse(id: number, updates: Partial<InsertCourse>): Promise<Course> {
    const [updated] = await db
      .update(courses)
      .set(updates)
      .where(eq(courses.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteCourse(id: number): Promise<void> {
    const deleted = await db
      .delete(courses)
      .where(eq(courses.id, id))
      .returning({ id: courses.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createTrainingProgram(
    input: InsertTrainingProgram,
  ): Promise<TrainingProgram> {
    const [created] = await db
      .insert(trainingPrograms)
      .values(input)
      .returning();
    return created;
  }

  async updateTrainingProgram(
    id: number,
    updates: Partial<InsertTrainingProgram>,
  ): Promise<TrainingProgram> {
    const [updated] = await db
      .update(trainingPrograms)
      .set(updates)
      .where(eq(trainingPrograms.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteTrainingProgram(id: number): Promise<void> {
    const deleted = await db
      .delete(trainingPrograms)
      .where(eq(trainingPrograms.id, id))
      .returning({ id: trainingPrograms.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createTestimonial(input: InsertTestimonial): Promise<Testimonial> {
    const [created] = await db.insert(testimonials).values(input).returning();
    return created;
  }

  async updateTestimonial(
    id: number,
    updates: Partial<InsertTestimonial>,
  ): Promise<Testimonial> {
    const [updated] = await db
      .update(testimonials)
      .set(updates)
      .where(eq(testimonials.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteTestimonial(id: number): Promise<void> {
    const deleted = await db
      .delete(testimonials)
      .where(eq(testimonials.id, id))
      .returning({ id: testimonials.id });
    if (deleted.length === 0) throw new Error("not_found");
  }
}

export const storage = new DatabaseStorage();
