import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  // Images
  const existingImages = await storage.getSiteImages();
  if (existingImages.length === 0) {
    await storage.createSiteImage({
      key: "hero-accounting",
      alt: "Professional working on laptop",
      url: "/assets/hero-accounting.png",
    });
    await storage.createSiteImage({
      key: "hero-ict",
      alt: "Students learning technology",
      url: "/assets/hero-ict.png",
    });
    await storage.createSiteImage({
      key: "hero-business",
      alt: "Business training session",
      url: "/assets/hero-business.png",
    });
    await storage.createSiteImage({
      key: "hero-social",
      alt: "Governance and compliance discussion",
      url: "/assets/hero-social.png",
    });
    await storage.createSiteImage({
      key: "banner-gri",
      alt: "Sustainability reporting training",
      url: "/assets/banner-gri.png",
    });
    await storage.createSiteImage({
      key: "avatar-alumni-1",
      alt: "Alumni portrait",
      url: "/assets/avatar-alumni-1.png",
    });
    await storage.createSiteImage({
      key: "avatar-alumni-2",
      alt: "Alumni portrait",
      url: "/assets/avatar-alumni-2.png",
    });
    await storage.createSiteImage({
      key: "avatar-alumni-3",
      alt: "Alumni portrait",
      url: "/assets/avatar-alumni-3.png",
    });
  }

  // Slides
  const existingSlides = await storage.getHomeSlides();
  if (existingSlides.length === 0) {
    await storage.createHomeSlide({
      order: 1,
      eyebrow: "INTAKE ONGOING",
      title: "School of Accounting & Finance",
      subtitle:
        "Gain the skills and knowledge you need to excel in your accounting and finance career. Enroll now for online classes.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-accounting",
      active: true,
    });
    await storage.createHomeSlide({
      order: 2,
      eyebrow: "INTAKE ONGOING",
      title: "School of ICT",
      subtitle:
        "Empowering the next generation of tech innovators with cutting-edge ICT education. Join us and develop your skills.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-ict",
      active: true,
    });
    await storage.createHomeSlide({
      order: 3,
      eyebrow: "INTAKE ONGOING",
      title: "School of Business",
      subtitle:
        "Equip yourself with the skills and knowledge needed to excel in today’s dynamic business environment.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-business",
      active: true,
    });
    await storage.createHomeSlide({
      order: 4,
      eyebrow: "INTAKE ONGOING",
      title: "School of Social Science",
      subtitle:
        "Pave the way to your success and professional excellence with governance and compliance programs.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-social",
      active: true,
    });
  }

  // Highlights
  const existingHighlights = await storage.getHighlights();
  if (existingHighlights.length === 0) {
    await storage.createHighlight({
      order: 1,
      title: "10% Discount Off Tuition Fee",
      description: "Valid for a limited time. Secure your slot during the current intake.",
      ctaLabel: "APPLY NOW",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      theme: "primary",
    });
    await storage.createHighlight({
      order: 2,
      title: "Early Bird Discount",
      description:
        "Enjoy discounted tuition when you register early for upcoming cohorts.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      theme: "accent",
    });
  }

  // Categories (Schools)
  const existingCategories = await storage.getCategories();
  if (existingCategories.length === 0) {
    await storage.createCategory({
      order: 1,
      key: "ict",
      label: "School of ICT",
      description:
        "Develop in-demand digital skills through practical, industry-aligned ICT courses.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-ict",
      badges: ["ICDL", "CISSE", "DDMA", "DCNSA", "and more"],
    });
    await storage.createCategory({
      order: 2,
      key: "business",
      label: "School of Business",
      description:
        "Advance your career with professional business qualifications and short courses.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-business",
      badges: ["CS", "CQP", "APS-K", "CPSP-K", "CHRP"],
    });
    await storage.createCategory({
      order: 3,
      key: "accounting-finance",
      label: "School of Accounting & Finance",
      description:
        "Build confidence in accounting, finance, and investment analysis with flexible online learning.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-accounting",
      badges: ["CFFE", "CCP", "CPA", "CIFA", "CISI"],
    });
    await storage.createCategory({
      order: 4,
      key: "social-science",
      label: "School of Social Science",
      description:
        "Strengthen governance, ethics, and compliance expertise for modern organizations.",
      ctaLabel: "REGISTER",
      ctaHref: "https://sgb.ac.ke/registration-today/",
      imageKey: "hero-social",
      badges: ["DCG"],
    });
  }

  // Training Programs
  const existingTrainings = await storage.getTrainingPrograms();
  if (existingTrainings.length === 0) {
    // GRI training spotlight as a training program
    await storage.createTrainingProgram({
      order: 1,
      key: "gri",
      label: "Global Reporting Initiative (GRI) Training",
      description:
        "Become a Certified Sustainability Professional. Cohorts run on select dates—register to reserve your place.",
      href: "https://sgb.ac.ke/gri-training/",
    });
    await storage.createTrainingProgram({
      order: 2,
      key: "nita",
      label: "NITA Trainings",
      description: "National Industrial Training Authority (NITA) accredited trainings.",
      href: "https://sgb.ac.ke/nita-training/",
    });
    await storage.createTrainingProgram({
      order: 3,
      key: "cpst",
      label: "Center For Parliamentary Studies And Training (CPST)",
      description: "Professional development programs for governance and policy.",
      href: "https://sgb.ac.ke/cpst-training/",
    });
    await storage.createTrainingProgram({
      order: 4,
      key: "grc",
      label: "GRC & Data Protection",
      description: "Governance, risk, compliance and data protection training.",
      href: "https://sgb.ac.ke/grc-data-protection/",
    });
  }

  // Course Groups
  const existingGroups = await storage.getCourseGroups();
  if (existingGroups.length === 0) {
    await storage.createCourseGroup({
      order: 1,
      key: "accounting-finance",
      label: "School of Accounting and Finance Courses",
    });
    await storage.createCourseGroup({
      order: 2,
      key: "business",
      label: "School of Business Courses",
    });
    await storage.createCourseGroup({
      order: 3,
      key: "ict",
      label: "School of ICT Courses",
    });
    await storage.createCourseGroup({
      order: 4,
      key: "social-sciences",
      label: "School of Social Sciences Courses",
    });
  }

  // Courses
  const existingCourses = await storage.getCourses();
  if (existingCourses.length === 0) {
    const register = "https://sgb.ac.ke/registration-today/";
    await storage.createCourse({
      order: 1,
      groupKey: "accounting-finance",
      code: "CFFE",
      title: "Certified Forensic Fraud Examiner",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cffe-course/",
    });
    await storage.createCourse({
      order: 2,
      groupKey: "accounting-finance",
      code: "CPA",
      title: "Certified Public Accountants",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cpa/",
    });
    await storage.createCourse({
      order: 3,
      groupKey: "accounting-finance",
      code: "CPFM",
      title: "Certified Public Finance Manager",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cpfm/",
    });
    await storage.createCourse({
      order: 4,
      groupKey: "accounting-finance",
      code: "CIFA",
      title: "Certified Investment & Financial Analysts",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cifa/",
    });
    await storage.createCourse({
      order: 5,
      groupKey: "accounting-finance",
      code: "CISI",
      title: "Chartered Institute for Securities & Investment",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cisi-course/",
    });
    await storage.createCourse({
      order: 6,
      groupKey: "accounting-finance",
      code: "FCRM",
      title: "Fundamentals of Credit Risk Management",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/fcrm/",
    });

    await storage.createCourse({
      order: 1,
      groupKey: "business",
      code: "CS",
      title: "Certified Secretaries",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cs/",
    });
    await storage.createCourse({
      order: 2,
      groupKey: "business",
      code: "CQP",
      title: "Certified Quality Professionals",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cqp/",
    });
    await storage.createCourse({
      order: 3,
      groupKey: "business",
      code: "DQM",
      title: "Diploma in Quality Management",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/dqm/",
    });
    await storage.createCourse({
      order: 4,
      groupKey: "business",
      code: "APS-K",
      title: "Associate in Procurement and Supply of Kenya",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/aps-k/",
    });
    await storage.createCourse({
      order: 5,
      groupKey: "business",
      code: "CPSP-K",
      title: "Certified Procurement & Supply Professional of Kenya",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/cpsp-k/",
    });
    await storage.createCourse({
      order: 6,
      groupKey: "business",
      code: "CHRP",
      title: "Certified Human Resource Professionals",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/chrp/",
    });
    await storage.createCourse({
      order: 7,
      groupKey: "business",
      code: "HR",
      title: "HR Analytics for Human Resource Professionals",
      registerHref: "https://sgb.ac.ke/hr-analytics/",
      viewHref: "https://sgb.ac.ke/hr-analytics/",
    });
    await storage.createCourse({
      order: 8,
      groupKey: "business",
      code: "HR",
      title: "HR Analytics for Executives",
      registerHref: "https://sgb.ac.ke/hr-analytics-course-for-executives/",
      viewHref: "https://sgb.ac.ke/hr-analytics-course-for-executives/",
    });

    await storage.createCourse({
      order: 1,
      groupKey: "ict",
      code: "DDMA",
      title: "Diploma in Data Management and Analytics",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 2,
      groupKey: "ict",
      code: "ICDL",
      title: "International Computer Digital Literacy (ICDL) CORE",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 3,
      groupKey: "ict",
      code: "ICT",
      title: "End User Professional (Computer Packages)",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 4,
      groupKey: "ict",
      code: "ICT",
      title: "Data Analysis",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 5,
      groupKey: "ict",
      code: "ICT",
      title: "Web Programming",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 6,
      groupKey: "ict",
      code: "ICT",
      title: "Graphic Design",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 7,
      groupKey: "ict",
      code: "ICT",
      title: "Software Development",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });
    await storage.createCourse({
      order: 8,
      groupKey: "ict",
      code: "GRC",
      title: "GRC and Data Protection",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/ict-courses/",
    });

    await storage.createCourse({
      order: 1,
      groupKey: "social-sciences",
      code: "DCG",
      title: "Corporate Governance",
      registerHref: register,
      viewHref: "https://sgb.ac.ke/corporate-governance/",
    });
  }

  // Champions
  const existingChampions = await storage.getChampions();
  if (existingChampions.length === 0) {
    const champItems = [
      {
        name: "TERESIAH BURUGU",
        achievement: "Best Student in Company Law in CS",
        cohort: "December 2022 sitting",
      },
      {
        name: "JULIE ADHIAMBO",
        achievement: "Best Student in Finance for Decision Making in CS",
        cohort: "August 2022 sitting",
      },
      {
        name: "SHEILA KABURU",
        achievement: "Best Student in Finance for Decision Making in CS",
        cohort: "December 2022 sitting",
      },
      {
        name: "FLORENCE KARIWONYANG",
        achievement: "Best Student in Financial Markets and Specialized Institutions in CS",
        cohort: "December 2021 sitting",
      },
      {
        name: "FERINAH OKEMWA",
        achievement: "Best Student in Meetings Compliance and Administration in CS",
        cohort: "August 2022 sitting",
      },
      {
        name: "FAITH KAMAU",
        achievement: "Best Student in Research Consultancy and Advisory in CS",
        cohort: "December 2021 sitting",
      },
      {
        name: "LILIAN GORO",
        achievement: "Best Student in Governance Compliance Audit in CS",
        cohort: "April 2022 sitting",
      },
      {
        name: "DAISY AGNES WAMBUYI",
        achievement: "Best Student in Governance Compliance Audit in CS",
        cohort: "August 2022 sitting",
      },
      {
        name: "EDWIN KARANI",
        achievement: "Best Student in Governance Compliance Audit in CS",
        cohort: "December 2022 sitting",
      },
    ];
    for (let i = 0; i < champItems.length; i++) {
      await storage.createChampion({ order: i + 1, ...champItems[i] });
    }
  }

  // Testimonials
  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      order: 1,
      quote:
        "My experience pursuing the CPSP-K course has been truly transformative. The lecturers created an engaging and supportive learning environment.",
      name: "CPSP Chris Okeno",
      role: "PhD(Ongoing) MBA, B.Com, MKISM",
      avatarKey: "avatar-alumni-1",
      href: "https://sgb.ac.ke/testimonials/",
    });
    await storage.createTestimonial({
      order: 2,
      quote:
        "I wanted a school with a good reputation. I was not disappointed—meticulous care and skill in how courses were delivered.",
      name: "Mary Mwathi Gitonga",
      role: "Deputy CEO LSK",
      avatarKey: "avatar-alumni-2",
      href: "https://sgb.ac.ke/testimonials/",
    });
    await storage.createTestimonial({
      order: 3,
      quote:
        "Beyond the curriculum, the virtual talks with industry experts bridged theory and practice. I passed all exams in one attempt.",
      name: "Ruth N. Kihuria",
      role: "Advocate, International Justice Mission - Senior Attorney",
      avatarKey: "avatar-alumni-3",
      href: "https://sgb.ac.ke/testimonials/",
    });
  }
}

function notFound(res: any) {
  return res.status(404).json({ message: "Not found" });
}

function validationError(res: any, err: z.ZodError) {
  const first = err.errors[0];
  return res.status(400).json({
    message: first?.message ?? "Invalid request",
    field: first?.path?.length ? first.path.join(".") : undefined,
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  // Seed once at startup
  await seedDatabase();

  // Aggregated home content
  app.get(api.content.home.path, async (_req, res) => {
    const [
      slides,
      categories,
      highlights,
      champions,
      courseGroups,
      courses,
      trainings,
      testimonials,
      images,
    ] = await Promise.all([
      storage.getHomeSlides(),
      storage.getCategories(),
      storage.getHighlights(),
      storage.getChampions(),
      storage.getCourseGroups(),
      storage.getCourses(),
      storage.getTrainingPrograms(),
      storage.getTestimonials(),
      storage.getSiteImages(),
    ]);

    res.json({
      slides,
      categories,
      highlights,
      champions,
      courseGroups,
      courses,
      trainings,
      testimonials,
      images,
    });
  });

  // Admin routes (simple CRUD)
  // Images
  app.get(api.admin.images.list.path, async (_req, res) => {
    res.json(await storage.getSiteImages());
  });

  app.post(api.admin.images.create.path, async (req, res) => {
    try {
      const input = api.admin.images.create.input.parse(req.body);
      const created = await storage.createSiteImage(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.images.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.images.update.input.parse(req.body);
      const updated = await storage.updateSiteImage(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.images.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteSiteImage(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Slides
  app.get(api.admin.slides.list.path, async (_req, res) => {
    res.json(await storage.getHomeSlides());
  });

  app.post(api.admin.slides.create.path, async (req, res) => {
    try {
      const input = api.admin.slides.create.input.parse(req.body);
      const created = await storage.createHomeSlide(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.slides.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.slides.update.input.parse(req.body);
      const updated = await storage.updateHomeSlide(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.slides.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteHomeSlide(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Categories
  app.get(api.admin.categories.list.path, async (_req, res) => {
    res.json(await storage.getCategories());
  });

  app.post(api.admin.categories.create.path, async (req, res) => {
    try {
      const input = api.admin.categories.create.input.parse(req.body);
      const created = await storage.createCategory(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.categories.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.categories.update.input.parse(req.body);
      const updated = await storage.updateCategory(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.categories.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteCategory(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Highlights
  app.get(api.admin.highlights.list.path, async (_req, res) => {
    res.json(await storage.getHighlights());
  });

  app.post(api.admin.highlights.create.path, async (req, res) => {
    try {
      const input = api.admin.highlights.create.input.parse(req.body);
      const created = await storage.createHighlight(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.highlights.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.highlights.update.input.parse(req.body);
      const updated = await storage.updateHighlight(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.highlights.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteHighlight(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Champions
  app.get(api.admin.champions.list.path, async (_req, res) => {
    res.json(await storage.getChampions());
  });

  app.post(api.admin.champions.create.path, async (req, res) => {
    try {
      const input = api.admin.champions.create.input.parse(req.body);
      const created = await storage.createChampion(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.champions.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.champions.update.input.parse(req.body);
      const updated = await storage.updateChampion(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.champions.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteChampion(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Course groups
  app.get(api.admin.courseGroups.list.path, async (_req, res) => {
    res.json(await storage.getCourseGroups());
  });

  app.post(api.admin.courseGroups.create.path, async (req, res) => {
    try {
      const input = api.admin.courseGroups.create.input.parse(req.body);
      const created = await storage.createCourseGroup(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.courseGroups.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.courseGroups.update.input.parse(req.body);
      const updated = await storage.updateCourseGroup(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.courseGroups.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteCourseGroup(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Courses
  app.get(api.admin.courses.list.path, async (_req, res) => {
    res.json(await storage.getCourses());
  });

  app.post(api.admin.courses.create.path, async (req, res) => {
    try {
      const input = api.admin.courses.create.input.parse(req.body);
      const created = await storage.createCourse(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.courses.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.courses.update.input.parse(req.body);
      const updated = await storage.updateCourse(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.courses.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteCourse(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Trainings
  app.get(api.admin.trainings.list.path, async (_req, res) => {
    res.json(await storage.getTrainingPrograms());
  });

  app.post(api.admin.trainings.create.path, async (req, res) => {
    try {
      const input = api.admin.trainings.create.input.parse(req.body);
      const created = await storage.createTrainingProgram(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.trainings.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.trainings.update.input.parse(req.body);
      const updated = await storage.updateTrainingProgram(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.trainings.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteTrainingProgram(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  // Testimonials
  app.get(api.admin.testimonials.list.path, async (_req, res) => {
    res.json(await storage.getTestimonials());
  });

  app.post(api.admin.testimonials.create.path, async (req, res) => {
    try {
      const input = api.admin.testimonials.create.input.parse(req.body);
      const created = await storage.createTestimonial(input);
      res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      throw err;
    }
  });

  app.put(api.admin.testimonials.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updates = api.admin.testimonials.update.input.parse(req.body);
      const updated = await storage.updateTestimonial(id, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) return validationError(res, err);
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  app.delete(api.admin.testimonials.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteTestimonial(id);
      res.status(204).end();
    } catch (err) {
      if (err instanceof Error && err.message === "not_found") return notFound(res);
      throw err;
    }
  });

  return httpServer;
}
