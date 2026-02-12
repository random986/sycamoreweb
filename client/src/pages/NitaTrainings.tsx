import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const nitaTrainings = [
    { id: 1, title: "Company Secretary training", description: "Equips your team with skills and knowledge needed to ensure compliance, corporate governance, strategic management and overseeing administration." },
    { id: 2, title: "Accounting", description: "This training will ensure that your team learn and refreshes their knowledge in reporting and analysis of how money flows in and out of a business and compliance with the regulations." },
    { id: 3, title: "Effective Budgeting and Cost Control", description: "This training covers budgeting as a planning tool, a financial device, and as a control mechanism. It helps in understanding how to make long- and short-term planning decisions." },
    { id: 4, title: "Strategic Planning Development and Implementation", description: "This training will enable you and your team to define the direction in which your organization must travel in order to achieve the objectives and goals that you have set." },
    { id: 5, title: "Executive Customer Service", description: "Equips your team with better customer service skills and highlights the importance of service standards and their impact on customer experience. You get to learn about empathy, time management, active listening, emotional intelligence and problem solving." },
    { id: 6, title: "Leadership and Governance", description: "The training will equip you and your team with the dynamics to help you develop the right organizational culture and lead organizational behavior." },
    { id: 7, title: "Foundation of Finance Accounting Budgeting", description: "This training will enable your team to understand the accounting cycle, components of an Annual Report, effectively prepare balance sheets and income statements, and to analyze financial statements to evaluate the business financial health." },
    { id: 8, title: "Capacity Building Programs", description: "This training is designed to help your employees obtain, improve and retain the skills, knowledge, tools and other resources needed to do their jobs competently to obtain better results." },
    { id: 9, title: "Effective Business Development Skills", description: "The training will enable your team to improve their sales skills, enhance strategic thinking, better negotiation skills and increase their confidence." },
    { id: 10, title: "Corporate Identity and Brand Management", description: "This training will equip your organization team with skills and knowledge required to establish and maintain a consistent and cohesive image, reputation and perception of your Company or organization in the minds of its stakeholders. Including customers, employees, investors, partners and the general public." },
    { id: 11, title: "Social and Mental Wellness", description: "This training will equip your employees with knowledge and skills to navigate the common mental health issues in their workplace to effectively communicate the mental concerns and to develop strategies to create a healthy work environment." },
    { id: 12, title: "Soft Skills and Emotion Programs", description: "Equips you with skills including leadership, critical thinking, problem solving, negotiation, and how to be emotionally intelligent in the work place." },
    { id: 13, title: "The Balanced Scorecard Model Strategy", description: "Equips your employees with skills and knowledge needed to analyze how finance, customers, business process and learning and growth can enhance operations within and outside the organization." },
    { id: 14, title: "Human Resource Development Programs", description: "Upskill your employees with the various human resource development programs to motivate your team, enhance their organizational commitment and increase their output." },
    { id: 15, title: "Corporate Governance", description: "Equips the team with knowledge on how to observe best practices in achieving the organizations objectives and fairness to all stakeholders while adhering to regulations and policies." },
    { id: 16, title: "Certified Forensic Fraud Examiner", description: "The training will equip the team with expertise in the fields of financial fraud and corruption investigations, fraud prevention, fraud risk analysis and related areas." },
    { id: 17, title: "Change Management", description: "This training will ensure that your team is well prepared to embrace change as and when it arises and how to mitigate resistance to change." },
    { id: 18, title: "Soft Skills and Personal Development", description: "Enable employees to develop interpersonal, social and professional skills required in order to grow in their professional career and also in their personal life." },
];

export default function NitaTrainings() {
    return (
        <div className="min-h-screen bg-gray-50/30">
            <Seo
                title="NITA Trainings — Sycamore Development Institute"
                description="Traction School of Governance and Business (TSGB) is a National Industrial Training Authority (NITA) accredited training provider."
                path="/trainings/nita"
            />
            <SiteHeader />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 bg-[#05553F] overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb28f74b671?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
                <div className="container-pro relative z-10 text-white">
                    <Reveal>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">NITA Trainings</h1>
                    </Reveal>
                </div>
            </div>

            <main className="container-pro py-16">
                <div className="flex flex-col lg:flex-row gap-12 relative">
                    {/* Main Content */}
                    <div className="flex-1 space-y-10">
                        <Reveal>
                            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                                <p>
                                    Traction School of Governance and Business (TSGB) is a National Industrial Training Authority (NITA) accredited training provider.
                                    This means that TSGB has a mandate to provide the highest quality of training to employees within the organizations to ensure that they constantly upgrade and develop their skill sets.
                                </p>
                                <p className="font-bold text-[#05553F] mt-8">
                                    The following are some of the Trainings we are accredited to offer:
                                </p>
                            </div>
                        </Reveal>

                        <div className="space-y-4">
                            {nitaTrainings.map((t, idx) => (
                                <Reveal key={t.id} delayMs={idx * 50}>
                                    <div className="p-6 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                        <h3 className="text-[16px] font-bold text-[#05553F] mb-2">
                                            {t.id}. {t.title}
                                        </h3>
                                        <p className="text-[14px] text-gray-600 leading-relaxed font-medium">
                                            {t.description}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Form */}
                    <aside className="w-full lg:w-[380px] shrink-0">
                        <div className="lg:sticky lg:top-32">
                            <Card className="overflow-hidden border-none shadow-2xl rounded-2xl bg-white">
                                <div className="bg-[#05553F] p-6 text-white text-center">
                                    <h3 className="text-xl font-bold leading-tight">Improve your organisation with NITA Training for your employees.</h3>
                                </div>
                                <div className="p-8 space-y-4">
                                    <Input placeholder="Name" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Input placeholder="Company Name" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <div className="flex gap-2">
                                        <div className="w-16 h-12 border border-gray-100 bg-gray-50 rounded-lg flex items-center justify-center">🇰🇪</div>
                                        <Input placeholder="Mobile Number" className="flex-1 h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    </div>
                                    <Input placeholder="Email Address" type="email" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Input placeholder="How did you know about us?" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Button className="w-full h-14 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold uppercase tracking-wider text-sm shadow-md mt-4 rounded-lg">
                                        Submit Form
                                    </Button>
                                </div>
                            </Card>
                        </div>
                    </aside>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
