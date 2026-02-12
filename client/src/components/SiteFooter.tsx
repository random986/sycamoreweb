import { Link } from "wouter";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#f2f5f7] border-t border-gray-200/50 relative overflow-hidden" data-testid="site-footer">
      <div className="container-pro relative py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Account Column */}
          <div className="lg:col-span-3">
            <h4 className="text-[#05553F] font-bold text-sm uppercase tracking-wider mb-8 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#05553F]" />
              Account
            </h4>
            <div className="flex flex-col gap-4 text-sm text-gray-500 font-medium">
              <Link href="/login" className="hover:text-[#05553F] transition-colors">Login | Register</Link>
              <Link href="/dashboard" className="hover:text-[#05553F] transition-colors">Dashboard</Link>
              <Link href="/courses" className="hover:text-[#05553F] transition-colors">My Courses</Link>
              <Link href="/quizzes" className="hover:text-[#05553F] transition-colors">My Quiz Attempts</Link>
              <Link href="/news" className="hover:text-[#05553F] transition-colors">News & Updates</Link>
              <Link href="/manual" className="hover:text-[#05553F] transition-colors">User Manual</Link>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-3">
            <h4 className="text-[#05553F] font-bold text-sm uppercase tracking-wider mb-8 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#05553F]" />
              Company
            </h4>
            <div className="flex flex-col gap-4 text-sm text-gray-500 font-medium">
              <Link href="/blog" className="hover:text-[#05553F] transition-colors">Blog</Link>
              <Link href="/faq" className="hover:text-[#05553F] transition-colors">FAQ</Link>
              <Link href="/tuition" className="hover:text-[#05553F] transition-colors">Tuition Fees</Link>
              <Link href="/about" className="hover:text-[#05553F] transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-[#05553F] transition-colors">Contact Us</Link>
              <Link href="/testimonials" className="hover:text-[#05553F] transition-colors">Testimonials</Link>
            </div>
          </div>

          {/* Contacts Column */}
          <div className="lg:col-span-5 lg:col-start-8">
            <h4 className="text-[#05553F] font-bold text-sm uppercase tracking-wider mb-8 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#05553F]" />
              Contacts
            </h4>
            <div className="flex flex-col gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                  <Phone size={20} className="text-[#05553F]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-1">Phone:</p>
                  <p className="text-sm text-gray-600 leading-relaxed">+254 726 441370 | +254 722 977576</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                  <Mail size={20} className="text-[#05553F]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-1">Email:</p>
                  <p className="text-sm text-gray-600 font-medium">info@sycamoredevelopmentinstitute.org</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                  <MapPin size={20} className="text-[#05553F]" />
                </div>
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-sm font-bold text-gray-900 mb-1">Address:</p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Bellway Business Park 3rd Floor. Mombasa road, Nairobi
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-200/50">
                    <p className="text-sm text-gray-600 leading-relaxed italic">
                      Ngong campus located at Ngong Business Arcade, 4th floor
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-gray-200/50 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm text-gray-500 font-medium text-center md:text-left">
            Copyright © 2026 Sycamore Development Institute of Business and Disaster Management - Built by <a href="https://websites.beexelgraphics.com/" target="_blank" rel="noopener noreferrer" className="text-[#05553F] hover:underline font-bold">Beexel</a>
          </div>

          <div className="flex gap-4">
            {[
              { name: "Facebook", icon: "f" },
              { name: "Twitter", icon: "𝕏" },
              { name: "LinkedIn", icon: "in" }
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#05553F] hover:bg-[#05553F] hover:text-white transition-all text-sm font-bold shadow-sm border border-gray-100"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
