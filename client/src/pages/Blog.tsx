import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Corporate Governance",
    author: "Ndungu Kiragu",
    date: "Upcoming",
    category: "Corp Governance",
    excerpt: "As the business landscape evolves, so do the strictures of corporate governance. Join us as we explore the current situation as well as the future of effective and ethical leadership.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
    slug: "future-corporate-governance"
  },
  {
    id: 2,
    title: "Navigating the World of Credit Management",
    author: "Otieno Ochieng",
    date: "Upcoming",
    category: "loans",
    excerpt: "In today's economy, effective credit management is more crucial than ever. Learn the fundamentals of assessing and mitigating risk and maximizing financial health.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80",
    slug: "navigating-credit-management"
  },
  {
    id: 3,
    title: "Why Continuous Learning is Key for HR Professionals",
    author: "Kamau Wangechi",
    date: "Upcoming",
    category: "Talks",
    excerpt: "The role of HR is constantly changing. Explore why continuous professional development is vital for creating impactful employee experiences and organizational success.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
    slug: "continuous-learning-hr"
  },
  {
    id: 4,
    title: "The Rise of Sustainable Finance",
    author: "Mutuku Alex",
    date: "Upcoming",
    category: "Learning ideas",
    excerpt: "Sustainable finance is no longer a nice-to-have. Discover how ESG factors drive investment landscape and what it means for your portfolio.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80",
    slug: "sustainable-finance"
  },
  {
    id: 5,
    title: "Mastering the Art of Procurement",
    author: "Mukisa Khalid",
    date: "Upcoming",
    category: "Tales",
    excerpt: "Effective procurement can be a game-changer for any organization. Learn the best practices for cost-efficient, just-in-time acquisitions and supplier management.",
    image: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?auto=format&fit=crop&q=80",
    slug: "mastering-procurement"
  },
  {
    id: 6,
    title: "The Importance of a Strong Company Culture",
    author: "Chaboi Buochi",
    date: "Upcoming",
    category: "ideas",
    excerpt: "A positive company culture is key driver of employee satisfaction and retention. Discover how to build and maintain a thriving workplace environment.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80",
    slug: "strong-company-culture"
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <Seo
        title="Blog — Sycamore Development Institute"
        description="Insights, guides, and updates on professional learning, governance, and sustainability."
        path="/blog"
      />
      <SiteHeader />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 bg-[#05553F] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="container-pro relative z-10 text-white text-center">
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          </Reveal>
        </div>
      </div>

      <main className="container-pro py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, idx) => (
            <Reveal key={post.id} delayMs={idx * 100}>
              <Card className="overflow-hidden border-none shadow-lg rounded-2xl bg-white hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="font-semibold">by {post.author}</span>
                    <span>|</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#05553F] leading-tight group-hover:text-[#05553F]/80 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-[#05553F] hover:text-[#05553F]/80 transition-colors group-hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-12">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#05553F] text-white font-bold hover:bg-[#05553F]/90 transition-colors">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
            →
          </button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
