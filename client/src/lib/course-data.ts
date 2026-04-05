export interface CourseModule {
    name: string;
    units: string[];
}

export interface FeeLevel {
    level: string;
    duration: string;
    fees: string;
    perUnit: string;
}

export interface CourseDetail {
    slug: string;
    code: string;
    title: string;
    aboutText: string;
    whoCanStudy: string;
    modeOfStudy: string[];
    curriculum: {
        levels?: { name: string; modules: string[] }[];
        parts?: { name: string; modules: string[] }[];
        modules?: { name: string; units: string[] }[];
        pathway?: string;
    };
    duration: string;
    entryQualifications: string[];
    fees?: FeeLevel[];
    feesText?: string;
    assessment?: string;
    certification?: string;
}

export const courseData: Record<string, CourseDetail> = {
    "cffe": {
        slug: "cffe",
        code: "CFFE",
        title: "Certified Forensic Fraud Examiner",
        aboutText: "Certified Forensic Fraud Examiner (CFFE) is a post-professional course examined by the Kenya Accountants and Secretaries National Examinations Board (kasneb). This course is timely and informed, as it comes at a time when financial fraud has massively increased, resulting in the need for professionals equipped with skills to create effective fraud risk management and fraud detection systems. The course is a level 8 qualification as determined by KNQA.",
        whoCanStudy: "The course seeks to enhance individuals with skills and knowledge in fraud prevention, fraud and corruption investigations, fraud risk analysis and related areas.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            modules: [
                { name: "Module 1", units: ["Introduction to Forensic Accounting & Audit", "Fraud & Corruption Schemes", "Overview of the Legal & Justice System"] },
                { name: "Module 2", units: ["Law Related to Fraud", "Principles of Law of Evidence & the Trial Process", "Planning & Conducting Formal Investigations"] },
                { name: "Module 3", units: ["Fraud Prevention & Detection", "Fraud Risk Management", "Integrated Case Study & Workshop"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+",
            "Bachelors degree or diploma from a recognized institution",
            "Any other qualification considered equivalent to the above"
        ],
        fees: [
            { level: "Module 1", duration: "6 Months", fees: "Ksh 21,000", perUnit: "Ksh 6,000" },
            { level: "Module 2", duration: "6 Months", fees: "Ksh 21,000", perUnit: "Ksh 6,000" },
            { level: "Module 3", duration: "6 Months", fees: "Ksh 21,000", perUnit: "Ksh 6,000" }
        ]
    },
    "ccp": {
        slug: "ccp",
        code: "CCP",
        title: "Certified Credit Professionals",
        aboutText: "The Certified Credit Professionals (CCP) course is designed to equip individuals with the skills and knowledge to effectively manage credit in various organizations. The curriculum covers a wide range of topics, from the fundamentals of credit management to advanced risk analysis and debt recovery.",
        whoCanStudy: "This course is suitable for credit officers, financial analysts, and professionals in banking and other financial institutions who are involved in credit management.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Credit Management", "Communication & Customer Relations", "Introduction to Law & Governance"] },
                { name: "Intermediate", modules: ["Credit Risk Management", "Principles of Accounting"] },
                { name: "Advanced", modules: ["Business Environment"] }
            ]
        },
        duration: "18 months",
        entryQualifications: [
            "A degree from a recognized university",
            "A diploma from a recognized institution",
            "KCSE C+ with a minimum of C in English and Maths"
        ]
    },
    "cpa": {
        slug: "cpa",
        code: "CPA",
        title: "Certified Public Accountants",
        aboutText: "The Certified Public Accountants (CPA) course is a comprehensive program designed for professionals aspiring to excel in accounting, auditing, finance, and management. The course is structured into Foundation, Intermediate, and Advanced levels, each building upon the last to provide a robust understanding of the accounting profession.",
        whoCanStudy: "This course is ideal for individuals who wish to become certified public accountants. It caters to students with a minimum KCSE grade of C+ (or equivalent), holders of the Accounting Technicians Diploma (ATD), or those with a degree from a recognized university.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation Level", modules: ["Financial Accounting", "Communication Skills", "Introduction to Law & Governance", "Economics", "Quantitative Analysis", "Information Communication Technology"] },
                { name: "Intermediate Level", modules: ["Company Law", "Financial Management", "Financial Reporting & Analysis", "Auditing & Assurance", "Management Accounting", "Public Finance & Taxation"] },
                { name: "Advanced Level", modules: ["Leadership & Management", "Advanced Financial Reporting & Analysis", "Advanced Financial Management", "Specialisation papers (one to be selected, double specialization allowed)", "• Advanced Taxation", "• Advanced Auditing & Assurance", "• Advanced Management Accounting", "• Advanced Public Financial Management", "Business Data Analytics (Practical)"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "Accounting Technicians Diploma (ATD)",
            "A degree from a recognized university"
        ]
    },
    "cifa": {
        slug: "cifa",
        code: "CIFA",
        title: "Certified Investment and Financial Analysts",
        aboutText: "The CIFA program is designed to equip you with the skills and knowledge needed to excel in the dynamic world of finance and investment. The curriculum is divided into three levels: Foundation, Intermediate, and Advanced, covering a wide range of topics from financial accounting to derivatives analysis.",
        whoCanStudy: "The CIFA program is suitable for aspiring financial analysts, investment managers, and anyone interested in a career in the financial services industry.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Financial Accounting", "Professional Ethics & Governance", "Economics"] },
                { name: "Intermediate", modules: ["Regulation of Financial Markets", "Quantitative Analysis"] },
                { name: "Advanced", modules: ["Introduction to Finance & Investments"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ with C+ in English and Mathematics",
            "KASNEB diploma",
            "A degree from a recognized university"
        ]
    },
    "cisi": {
        slug: "cisi",
        code: "CISI",
        title: "Chartered Institute for Securities & Investment",
        aboutText: "The Chartered Institute for Securities & Investment (CISI) is the leading professional body for securities, investment, wealth and financial planning professionals.",
        whoCanStudy: "The CISI program is suitable for anyone aspiring to work in the financial services industry, from school leavers to experienced professionals.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation Level", modules: ["Fundamentals of Financial Services", "International Introduction to Securities & Investment (Kenya)"] },
                { name: "Qualifying Level", modules: ["International Certificate in Wealth Management & Investment Management"] }
            ]
        },
        duration: "Varies by qualification",
        entryQualifications: ["Open to all"]
    },
    "cs": {
        slug: "cs",
        code: "CS",
        title: "Certified Secretaries",
        aboutText: "The Certified Secretaries (CS) course is a professional qualification for individuals aspiring to work as company secretaries, governance professionals, and administrators. The program provides comprehensive training in corporate governance, company law, and management.",
        whoCanStudy: "The course is suitable for individuals with a minimum KCSE grade of C+ or its equivalent, as well as degree holders from recognized universities.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation Level", modules: ["Management Principles & Practice", "Communication Skills & Records Management", "Introduction to Law & Governance", "Principles of Accounting & Taxation", "Human Resources Management", "Information Communication Technology"] },
                { name: "Intermediate Level", modules: ["Company Law", "Public Sector Governance, Policy and Administration", "Meetings: Compliance & Administration", "Financial Markets & Specialised Institutions", "Corporate Governance & Ethics", "Research, Consultancy & Advisory"] },
                { name: "Advanced Level", modules: ["Strategic Management", "Finance for Decision Making", "Governance & Compliance Audit", "Boardroom Dynamics", "Research Project"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "A degree from a recognized university"
        ]
    },
    "cqp": {
        slug: "cqp",
        code: "CQP",
        title: "Certified Quality Professionals",
        aboutText: "The Certified Quality Professional (CQP) course is designed for professionals who want to gain expertise in quality management. The course is divided into three levels: Foundation, Intermediate, and Advanced, covering a wide range of topics to build comprehensive skills in quality assurance and management systems.",
        whoCanStudy: "The course is suitable for managers, engineers, supervisors, and any professional involved in the quality functions of an organization.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation Level", modules: ["Quality Management Systems", "Communication & Customer Relations", "Documentation & Records Management for Quality", "Introduction to Standardization", "Quality Planning, Risk & Opportunities Management", "Quantitative skills and Data analytics"] },
                { name: "Intermediate Level", modules: ["Management principles Leadership and ethics", "Quality Control, Assurance & Performance Management", "Management Systems Audits", "Innovation & Knowledge Management", "Project Management", "Research Methodology"] },
                { name: "Advanced Level", modules: ["Strategy & Governance", "Quality Infrastructure & Legal Framework", "Enterprise Risk Management", "Quality Improvement & Excellence Models", "Research Project/ Workshop Case Presentation"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "A degree from a recognized university",
            "A professional qualification in a relevant field"
        ]
    },
    "aps-k": {
        slug: "aps-k",
        code: "APS-K",
        title: "Diploma in Supply Chain Management (APS-K)",
        aboutText: "The Diploma in Supply Chain Management is designed to equip students with the knowledge and skills needed to manage and control the flow of goods and services from the point of origin to the point of consumption. It covers key areas such as procurement, logistics, warehousing, and inventory management.",
        whoCanStudy: "This course is suitable for individuals who wish to pursue a career in supply chain management, logistics, and procurement.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Level 1", modules: ["Procurement and Sourcing", "Logistics and Distribution"] },
                { name: "Level 2", modules: ["Warehousing and Inventory Management", "Supply Chain Risk Management"] }
            ]
        },
        duration: "1 year",
        entryQualifications: ["KCSE C- or equivalent"]
    },
    "cpsp-k": {
        slug: "cpsp-k",
        code: "CPSP-K",
        title: "Certified Procurement & Supply Professionals of Kenya",
        aboutText: "The CPSP-K qualification is designed to equip learners with knowledge, practical skills and attitudes that will enable them to perform duties as buyers, supply chain managers, supervisors and directors in various organizations.",
        whoCanStudy: "This course is ideal for individuals who wish to become procurement and supply chain professionals.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            parts: [
                { name: "Part I", modules: ["Understanding Organizational Environment", "Procurement of Goods, Services and Works"] },
                { name: "Part II", modules: ["Public Procurement", "Asset Management & Managerial Accounts"] },
                { name: "Part III", modules: ["Category Management", "Supply Chain Management for SME's"] }
            ]
        },
        duration: "2 years",
        entryQualifications: [
            "Degree from a recognized university",
            "KASNEB diploma, ATD, or CIFA",
            "KCSE C+ with C+ in English and Maths"
        ]
    },
    "chrp": {
        slug: "chrp",
        code: "CHRP",
        title: "Certified Human Resource Professionals",
        aboutText: "The Certified Human Resource Professionals (CHRP) course is designed to equip individuals with the necessary skills and knowledge to excel in the field of human resource management. The program is structured into three parts, covering a wide range of topics from the foundations of HR to strategic leadership.",
        whoCanStudy: "This course is ideal for aspiring HR professionals, managers, and anyone interested in a career that involves managing people and organizational development.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            parts: [
                { name: "Part 1", modules: ["Human Resource Management", "Business Law", "Accounting and Financial Management", "Organizational Theory and Behaviour", "Employee Resourcing", "HR Management Information Systems"] },
                { name: "Part 2", modules: ["Compensation & Reward Management", "Employee Relations & Labour Laws", "Human Resource Development", "Performance Management and productivity", "Coaching, Mentoring and Counseling", "Research Methods for HR Practitioners"] },
                { name: "Part 3", modules: ["Organizational Development and Transformation", "Strategic Management for HR Practitioners", "HR Accounting, Metrics and Analytics", "Human Resource Consultancy and Advisory", "Human Resource Audit", "Strategic Leadership, Ethics & Governance", "Industry-based Project"] }
            ]
        },
        assessment: "The course will be assessed at two levels: internally and externally. Internal assessment is continuous and students are required to maintain a portfolio of evidence of their achievements. External assessment on the other hand, is the responsibility of HRMPEB.",
        certification: "Upon successful completion of a unit of learning, a student shall be issued with a certificate that acknowledges the achievement of that competence. On successful completion of all units of learning, the student shall be awarded CHRP qualification. All these certificates are issued by HRMPEB.",
        duration: "18 months",
        entryQualifications: [
            "A degree from a recognized university",
            "A diploma from a recognized institution",
            "KCSE C+ with a minimum of C in English and Maths"
        ]
    },
    "dbm": {
        slug: "dbm",
        code: "DBM",
        title: "Diploma in Business Management",
        aboutText: "The Diploma in Business Management is designed to provide students with comprehensive knowledge and practical skills in business operations, management principles, and strategic decision-making. This program covers essential areas including business planning, financial management, marketing, human resources, and operations management to prepare students for leadership roles in various business environments.",
        whoCanStudy: "This course is ideal for individuals seeking to advance their careers in business management, entrepreneurship, or those looking to start their own business.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Management Principles & Practice", "Communication Skills & Records Management"] },
                { name: "Intermediate", modules: ["Introduction to Law & Governance", "Business Law"] },
                { name: "Advanced", modules: ["Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "Accounting Technicians Diploma (ATD)",
            "A degree from a recognized university"
        ]
    },
    "da": {
        slug: "da",
        code: "DA",
        title: "Diploma in Accountancy",
        aboutText: "The Diploma in Accountancy is designed to provide students with comprehensive knowledge and practical skills in accounting principles, financial reporting, taxation, and auditing.",
        whoCanStudy: "This course is ideal for individuals seeking to pursue a career in accounting, finance, or auditing.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Management Principles & Practice", "Communication Skills & Records Management"] },
                { name: "Intermediate", modules: ["Introduction to Law & Governance", "Business Law"] },
                { name: "Advanced", modules: ["Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "Accounting Technicians Diploma (ATD)",
            "A degree from a recognized university"
        ]
    },
    "dscm": {
        slug: "dscm",
        code: "DSCM",
        title: "Diploma in Supply Chain Management",
        aboutText: "The Diploma in Supply Chain Management provides comprehensive training in managing the end-to-end supply chain processes, from procurement to distribution.",
        whoCanStudy: "This course is ideal for individuals seeking careers in supply chain management, logistics, procurement, and operations.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Management Principles & Practice", "Communication Skills & Records Management"] },
                { name: "Intermediate", modules: ["Introduction to Law & Governance", "Business Law"] },
                { name: "Advanced", modules: ["Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "Accounting Technicians Diploma (ATD)",
            "A degree from a recognized university"
        ]
    },
    "cbm": {
        slug: "cbm",
        code: "CBM",
        title: "Certificate in Business Management",
        aboutText: "The Certificate in Business Management provides foundational knowledge and practical skills in business operations and management principles.",
        whoCanStudy: "This course is ideal for individuals seeking to start a career in business management or entrepreneurship.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Management Principles & Practice", "Communication Skills & Records Management"] },
                { name: "Intermediate", modules: ["Introduction to Law & Governance", "Business Law"] },
                { name: "Advanced", modules: ["Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE D+ or equivalent",
            "Any other qualification considered equivalent"
        ]
    },
    "counseling-cert": {
        slug: "counseling-cert",
        code: "CCP",
        title: "Certificate in Counselling Psychology",
        aboutText: "The Certificate in Counselling Psychology provides foundational knowledge and practical skills in psychological counselling and mental health support. This program covers essential areas including basic counselling theories, communication techniques, assessment fundamentals, and ethical practices to prepare students for entry-level roles in counselling and mental health services.",
        whoCanStudy: "This course is ideal for individuals seeking to start a career in counselling, mental health support, or social work. It is suitable for recent graduates, working professionals looking to transition into counselling roles, and those who want to gain foundational knowledge in psychological support and counselling.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Introduction to Psychology"] },
                { name: "Intermediate", modules: ["Communication Skills & Records Management", "Introduction to Law & Governance"] },
                { name: "Advanced", modules: ["Business Law", "Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE D+ or equivalent",
            "Any other qualification considered equivalent"
        ]
    },
    "counseling-diploma": {
        slug: "counseling-diploma",
        code: "DCP",
        title: "Diploma in Counselling Psychology",
        aboutText: "The Diploma in Counselling Psychology is designed to provide students with comprehensive knowledge and practical skills in psychological counselling, therapeutic interventions, and mental health support. This program covers essential areas including counselling theories, assessment techniques, intervention strategies, and ethical practices to prepare students for professional roles in counselling and mental health services.",
        whoCanStudy: "This course is ideal for individuals seeking to pursue a career in counselling, mental health support, or social work. It is suitable for recent graduates, working professionals in related fields, and those looking to enhance their skills in psychological support and counselling.",
        modeOfStudy: [
            "Online Learning: Access your course learning material through our Learning Management System(LMS).",
            "Part Time: Evening Classes: 5:30pm to 9:45pm"
        ],
        curriculum: {
            levels: [
                { name: "Foundation", modules: ["Introduction to Psychology"] },
                { name: "Intermediate", modules: ["Communication Skills & Records Management", "Introduction to Law & Governance"] },
                { name: "Advanced", modules: ["Business Law", "Quantitative Analysis"] }
            ]
        },
        duration: "1 year",
        entryQualifications: [
            "KCSE C+ or equivalent",
            "Accounting Technicians Diploma (ATD)",
            "A degree from a recognized university"
        ]
    },
    "corporate-governance": {
        slug: "corporate-governance",
        code: "Diploma",
        title: "Diploma in Corporate Governance",
        aboutText: "Corporate governance Level 6 consists of competencies that an individual must achieve to govern and coordinate corporate entities. It entails monitoring corporate governance, carrying out boards' function, demonstrating strategic direction setting skills, demonstrating directors governance duties, demonstrating financial analysis and practices, demonstrating human resource leadership skill, demonstrating corporate social responsibility, demonstrating financial risk management, demonstrating information communication technology (ICT), statistical research, demonstrating gender mainstreaming and integration practices, providing strategic leadership, demonstrating emotional intelligence skills and organize board meetings.",
        whoCanStudy: "Practicing or aspiring Company Secretaries, Governance Practitioners, and Ethics officers.",
        modeOfStudy: ["Online Classes"],
        curriculum: {
            pathway: "Two-year course in line with the KNQA requirements. A level 6 qualification."
        },
        duration: "2 years",
        entryQualifications: [
            "KCSE C- and equivalent qualifications as determined by Kenya National Qualifications Authority (KNQA).",
            "Copy of KCSE results slips / Certificate or equivalent",
            "National ID / Passport"
        ],
        feesText: "Tuition fees: Ksh 36,000 per semester. Total per semester (with ID/Reg): Ksh 38,000."
    }
};
