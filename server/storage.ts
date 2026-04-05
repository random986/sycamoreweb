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
    const [created] = await db!
      .insert(trainingPrograms)
      .values(input)
      .returning();
    return created;
  }

  async updateTrainingProgram(
    id: number,
    updates: Partial<InsertTrainingProgram>,
  ): Promise<TrainingProgram> {
    const [updated] = await db!
      .update(trainingPrograms)
      .set(updates)
      .where(eq(trainingPrograms.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteTrainingProgram(id: number): Promise<void> {
    const deleted = await db!
      .delete(trainingPrograms)
      .where(eq(trainingPrograms.id, id))
      .returning({ id: trainingPrograms.id });
    if (deleted.length === 0) throw new Error("not_found");
  }

  async createTestimonial(input: InsertTestimonial): Promise<Testimonial> {
    const [created] = await db!.insert(testimonials).values(input).returning();
    return created;
  }

  async updateTestimonial(
    id: number,
    updates: Partial<InsertTestimonial>,
  ): Promise<Testimonial> {
    const [updated] = await db!
      .update(testimonials)
      .set(updates)
      .where(eq(testimonials.id, id))
      .returning();
    if (!updated) throw new Error("not_found");
    return updated;
  }

  async deleteTestimonial(id: number): Promise<void> {
    const deleted = await db!
      .delete(testimonials)
      .where(eq(testimonials.id, id))
      .returning({ id: testimonials.id });
    if (deleted.length === 0) throw new Error("not_found");
  }
}

export class MemStorage implements IStorage {
  private homeSlides: HomeSlide[] = [];
  private categories: Category[] = [];
  private highlights: Highlight[] = [];
  private champions: Champion[] = [];
  private courseGroups: CourseGroup[] = [];
  private courses: Course[] = [];
  private trainingPrograms: TrainingProgram[] = [];
  private testimonials: Testimonial[] = [];
  private siteImages: SiteImage[] = [];

  constructor() {
    this.seed();
  }

  private seed() {
    // Mirroring data from server/routes.ts seedDatabase for consistency
    this.siteImages = [
      { id: 1, key: "hero-accounting", alt: "Professional working on laptop", url: "/assets/hero-accounting.png" },
      { id: 2, key: "hero-ict", alt: "Students learning technology", url: "/assets/hero-ict.png" },
      { id: 3, key: "hero-business", alt: "Business training session", url: "/assets/hero-business.png" },
      { id: 4, key: "hero-social", alt: "Governance and compliance discussion", url: "/assets/hero-social.png" },
      { id: 5, key: "banner-gri", alt: "Sustainability reporting training", url: "/assets/banner-gri.png" },
      { id: 6, key: "avatar-alumni-1", alt: "Alumni portrait", url: "/assets/avatar-alumni-1.png" },
      { id: 7, key: "avatar-alumni-2", alt: "Alumni portrait", url: "/assets/avatar-alumni-2.png" },
      { id: 8, key: "avatar-alumni-3", alt: "Alumni portrait", url: "/assets/avatar-alumni-3.png" },
    ];

    this.homeSlides = [
      { id: 1, order: 1, eyebrow: "INTAKE ONGOING", title: "School of Accounting & Finance", subtitle: "Gain the skills and knowledge you need to excel in your accounting and finance career. Enroll now for online classes.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-accounting", active: true },
      { id: 2, order: 2, eyebrow: "INTAKE ONGOING", title: "School of ICT", subtitle: "Empowering the next generation of tech innovators with cutting-edge ICT education. Join us and develop your skills.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-ict", active: true },
      { id: 3, order: 3, eyebrow: "INTAKE ONGOING", title: "School of Business", subtitle: "Equip yourself with the skills and knowledge needed to excel in today’s dynamic business environment.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-business", active: true },
      { id: 4, order: 4, eyebrow: "INTAKE ONGOING", title: "School of Social Science", subtitle: "Pave the way to your success and professional excellence with governance and compliance programs.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-social", active: true },
    ];

    this.categories = [
      { id: 1, order: 1, key: "ict", label: "School of ICT", description: "Develop in-demand digital skills through practical, industry-aligned ICT courses.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-ict", badges: ["ICDL", "CISSE", "DDMA", "DCNSA"] },
      { id: 2, order: 2, key: "business", label: "School of Business", description: "Advance your career with professional business qualifications and short courses.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-business", badges: ["CS", "CQP", "APS-K", "CPSP-K", "CHRP"] },
      { id: 3, order: 3, key: "accounting-finance", label: "School of Accounting & Finance", description: "Build confidence in accounting, finance, and investment analysis with flexible online learning.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-accounting", badges: ["CFFE", "CCP", "CPA", "CIFA", "CISI"] },
      { id: 4, order: 4, key: "social-science", label: "School of Social Science", description: "Strengthen governance, ethics, and compliance expertise for modern organizations.", ctaLabel: "REGISTER", ctaHref: "/courses", imageKey: "hero-social", badges: ["DCG"] },
    ];

    this.highlights = [
      { id: 1, order: 1, title: "10% Discount Off Tuition Fee", description: "Valid for a limited time. Secure your slot during the current intake.", ctaLabel: "APPLY NOW", ctaHref: "/courses", theme: "primary" },
      { id: 2, order: 2, title: "Early Bird Discount", description: "Enjoy discounted tuition when you register early for upcoming cohorts.", ctaLabel: "REGISTER", ctaHref: "/courses", theme: "accent" },
    ];

    this.champions = [
      { id: 1, order: 1, name: "TERESIAH BURUGU", achievement: "Best Student in Company Law in CS", cohort: "December 2022 sitting" },
      { id: 2, order: 2, name: "JULIE ADHIAMBO", achievement: "Best Student in Finance for Decision Making in CS", cohort: "August 2022 sitting" },
    ];

    this.courseGroups = [
      { id: 1, order: 1, key: "accounting-finance", label: "School of Accounting and Finance Courses" },
      { id: 2, order: 2, key: "business", label: "School of Business Courses" },
      { id: 3, order: 3, key: "ict", label: "School of ICT Courses" },
      { id: 4, order: 4, key: "social-sciences", label: "School of Social Sciences Courses" },
    ];

    this.courses = [
      { id: 1, order: 1, groupKey: "accounting-finance", code: "CFFE", title: "Certified Forensic Fraud Examiner", registerHref: "/courses", viewHref: "/courses/cffe" },
      { id: 2, order: 2, groupKey: "accounting-finance", code: "CPA", title: "Certified Public Accountants", registerHref: "/courses", viewHref: "/courses/cpa" },
      { id: 3, order: 1, groupKey: "business", code: "CS", title: "Certified Secretaries", registerHref: "/courses", viewHref: "/courses/cs" },
    ];

    this.trainingPrograms = [
      { id: 1, order: 1, key: "gri", label: "Global Reporting Initiative (GRI) Training", description: "Become a Certified Sustainability Professional. Cohorts run on select dates—register to reserve your place.", href: "/trainings" },
      { id: 2, order: 2, key: "nita", label: "NITA Trainings", description: "National Industrial Training Authority (NITA) accredited trainings.", href: "/trainings" },
    ];

    this.testimonials = [
      { id: 1, order: 1, quote: "My experience pursuing the CPSP-K course has been truly transformative. The lecturers created an engaging and supportive learning environment.", name: "CPSP Chris Okeno", role: "PhD(Ongoing) MBA, B.Com, MKISM", avatarKey: "avatar-alumni-1", href: "/testimonials" },
      { id: 2, order: 2, quote: "I wanted a school with a good reputation. I was not disappointed—meticulous care and skill in how courses were delivered.", name: "Mary Mwathi Gitonga", role: "Deputy CEO LSK", avatarKey: "avatar-alumni-2", href: "/testimonials" },
    ];
  }

  async getHomeSlides(): Promise<HomeSlide[]> { return this.homeSlides; }
  async getCategories(): Promise<Category[]> { return this.categories; }
  async getHighlights(): Promise<Highlight[]> { return this.highlights; }
  async getChampions(): Promise<Champion[]> { return this.champions; }
  async getCourseGroups(): Promise<CourseGroup[]> { return this.courseGroups; }
  async getCourses(): Promise<Course[]> { return this.courses; }
  async getTrainingPrograms(): Promise<TrainingProgram[]> { return this.trainingPrograms; }
  async getTestimonials(): Promise<Testimonial[]> { return this.testimonials; }
  async getSiteImages(): Promise<SiteImage[]> { return this.siteImages; }

  async createSiteImage(input: InsertSiteImage): Promise<SiteImage> {
    const id = this.siteImages.length + 1;
    const item: SiteImage = { ...input, id };
    this.siteImages.push(item);
    return item;
  }
  async updateSiteImage(id: number, updates: Partial<InsertSiteImage>): Promise<SiteImage> {
    const index = this.siteImages.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.siteImages[index] = { ...this.siteImages[index], ...updates };
    return this.siteImages[index];
  }
  async deleteSiteImage(id: number): Promise<void> {
    this.siteImages = this.siteImages.filter(i => i.id !== id);
  }

  async createHomeSlide(input: InsertHomeSlide): Promise<HomeSlide> {
    const id = this.homeSlides.length + 1;
    const item: HomeSlide = { order: 0, active: true, ...input, id };
    this.homeSlides.push(item);
    return item;
  }
  async updateHomeSlide(id: number, updates: Partial<InsertHomeSlide>): Promise<HomeSlide> {
    const index = this.homeSlides.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.homeSlides[index] = { ...this.homeSlides[index], ...updates };
    return this.homeSlides[index];
  }
  async deleteHomeSlide(id: number): Promise<void> {
    this.homeSlides = this.homeSlides.filter(i => i.id !== id);
  }

  async createCategory(input: InsertCategory): Promise<Category> {
    const id = this.categories.length + 1;
    const item: Category = { order: 0, badges: [], ...input, id };
    this.categories.push(item);
    return item;
  }
  async updateCategory(id: number, updates: Partial<InsertCategory>): Promise<Category> {
    const index = this.categories.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.categories[index] = { ...this.categories[index], ...updates };
    return this.categories[index];
  }
  async deleteCategory(id: number): Promise<void> {
    this.categories = this.categories.filter(i => i.id !== id);
  }

  async createHighlight(input: InsertHighlight): Promise<Highlight> {
    const id = this.highlights.length + 1;
    const item: Highlight = { order: 0, theme: "accent", ...input, id };
    this.highlights.push(item);
    return item;
  }
  async updateHighlight(id: number, updates: Partial<InsertHighlight>): Promise<Highlight> {
    const index = this.highlights.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.highlights[index] = { ...this.highlights[index], ...updates };
    return this.highlights[index];
  }
  async deleteHighlight(id: number): Promise<void> {
    this.highlights = this.highlights.filter(i => i.id !== id);
  }

  async createChampion(input: InsertChampion): Promise<Champion> {
    const id = this.champions.length + 1;
    const item: Champion = { order: 0, ...input, id };
    this.champions.push(item);
    return item;
  }
  async updateChampion(id: number, updates: Partial<InsertChampion>): Promise<Champion> {
    const index = this.champions.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.champions[index] = { ...this.champions[index], ...updates };
    return this.champions[index];
  }
  async deleteChampion(id: number): Promise<void> {
    this.champions = this.champions.filter(i => i.id !== id);
  }

  async createCourseGroup(input: InsertCourseGroup): Promise<CourseGroup> {
    const id = this.courseGroups.length + 1;
    const item: CourseGroup = { order: 0, ...input, id };
    this.courseGroups.push(item);
    return item;
  }
  async updateCourseGroup(id: number, updates: Partial<InsertCourseGroup>): Promise<CourseGroup> {
    const index = this.courseGroups.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.courseGroups[index] = { ...this.courseGroups[index], ...updates };
    return this.courseGroups[index];
  }
  async deleteCourseGroup(id: number): Promise<void> {
    this.courseGroups = this.courseGroups.filter(i => i.id !== id);
  }

  async createCourse(input: InsertCourse): Promise<Course> {
    const id = this.courses.length + 1;
    const item: Course = { order: 0, ...input, id };
    this.courses.push(item);
    return item;
  }
  async updateCourse(id: number, updates: Partial<InsertCourse>): Promise<Course> {
    const index = this.courses.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.courses[index] = { ...this.courses[index], ...updates };
    return this.courses[index];
  }
  async deleteCourse(id: number): Promise<void> {
    this.courses = this.courses.filter(i => i.id !== id);
  }

  async createTrainingProgram(input: InsertTrainingProgram): Promise<TrainingProgram> {
    const id = this.trainingPrograms.length + 1;
    const item: TrainingProgram = { order: 0, ...input, id };
    this.trainingPrograms.push(item);
    return item;
  }
  async updateTrainingProgram(id: number, updates: Partial<InsertTrainingProgram>): Promise<TrainingProgram> {
    const index = this.trainingPrograms.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.trainingPrograms[index] = { ...this.trainingPrograms[index], ...updates };
    return this.trainingPrograms[index];
  }
  async deleteTrainingProgram(id: number): Promise<void> {
    this.trainingPrograms = this.trainingPrograms.filter(i => i.id !== id);
  }

  async createTestimonial(input: InsertTestimonial): Promise<Testimonial> {
    const id = this.testimonials.length + 1;
    const item: Testimonial = { order: 0, ...input, id };
    this.testimonials.push(item);
    return item;
  }
  async updateTestimonial(id: number, updates: Partial<InsertTestimonial>): Promise<Testimonial> {
    const index = this.testimonials.findIndex(i => i.id === id);
    if (index === -1) throw new Error("not_found");
    this.testimonials[index] = { ...this.testimonials[index], ...updates };
    return this.testimonials[index];
  }
  async deleteTestimonial(id: number): Promise<void> {
    this.testimonials = this.testimonials.filter(i => i.id !== id);
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
