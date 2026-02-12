import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Where is Sycamore Development Institute of Business and Disaster Management located?", a: "We are located at 5th Floor, Pioneer House, Moi Avenue, Nairobi, Kenya." },
  { q: "Does Sycamore Development Institute of Business and Disaster Management offer both online and physical classes?", a: "Yes, we offer both online and physical classes to cater to different student needs." },
  { q: "What Courses do you offer?", a: "We offer a wide range of courses including CPA, CIFA, CS, CCP, CHRP, and various diploma and certificate programs in business, ICT, and social sciences." },
  { q: "Do you offer early morning classes?", a: "Yes, we have flexible schedules including early morning, daytime, evening, and weekend classes." },
  { q: "Is Sycamore Development Institute of Business and Disaster Management accredited?", a: "Yes, we are a fully accredited institution registered with the relevant regulatory bodies." },
  { q: "What courses does Sycamore Development Institute of Business and Disaster Management offer?", a: "Our offerings include professional certifications (KASNEB, HRMPEB, KISM, ICIFA) and technical diplomas/certificates." },
  { q: "What are the requirements for the Certified Forensic Fraud Examiner (CFFE) course?", a: "Requirements generally include a university degree or an equivalent professional qualification." },
  { q: "What is your mode of learning?", a: "We employ a blended learning approach with physical workshops and virtual interactive sessions." },
  { q: "How much does GRI cost?", a: "The investment for GRI training is $500." },
  { q: "What is the mode of study for GRI?", a: "GRI training is typically conducted virtually over 5 days." },
  { q: "When are your intakes?", a: "We have intakes throughout the year. Please check our course pages for specific start dates." },
];

export default function FAQs() {
  return (
    <div className="min-h-screen bg-white">
      <Seo
        title="FAQs — Sycamore Development Institute"
        description="Frequently Asked Questions about our courses, registration, and more."
        path="/faqs"
      />
      <SiteHeader />

      {/* Hero */}
      <div className="relative pt-44 pb-32 bg-[#05553F] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1484417824248-3a2fe3a40465?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center"></div>
        <div className="container-pro relative z-10 text-white">
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md max-w-md">
              Frequently Asked Questions
            </h1>
          </Reveal>
        </div>
      </div>

      <main className="container-pro py-20 pb-40">
        <div className="flex flex-col lg:flex-row gap-16 relative">

          {/* Left Sidebar Form */}
          <aside className="w-full lg:w-[320px] shrink-0">
            <div className="lg:sticky lg:top-32 p-8 rounded-xl bg-[#05553F] text-white shadow-xl">
              <h3 className="text-xl font-bold mb-6">Have a question that is not answered?</h3>
              <div className="space-y-4">
                <Input placeholder="Your Name" className="bg-white/10 border-white/20 text-white placeholder:text-white/60 h-11" />
                <Input placeholder="Your Email" type="email" className="bg-white/10 border-white/20 text-white placeholder:text-white/60 h-11" />
                <Textarea placeholder="Your Question" className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-[120px]" />
                <Button className="w-full bg-white text-[#05553F] hover:bg-gray-100 h-12 font-bold uppercase tracking-wider text-sm shadow-md mt-4">
                  Submit Question
                </Button>
              </div>
            </div>
          </aside>

          {/* Right FAQs Accordion */}
          <div className="flex-1 min-w-0">
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 px-2 group">
                  <AccordionTrigger className="hover:no-underline py-5 text-left text-gray-800 font-bold text-[15px] hover:text-[#05553F] transition-colors">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 font-medium text-[15px] leading-relaxed pb-6">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-12 text-sm text-gray-400 font-medium italic">
              Can't find what you're looking for? Use the form on the left to reach out.
            </p>
          </div>

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
