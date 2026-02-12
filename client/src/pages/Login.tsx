import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-gray-50/30">
      <Seo
        title="Login to your account — Sycamore Development Institute"
        description="Access your student dashboard, courses, and quiz attempts."
        path="/login"
      />
      <SiteHeader />

      <main className="container-pro py-20">
        <Reveal>
          <div className="max-w-lg mx-auto">
            <Card className="overflow-hidden border-none shadow-2xl rounded-2xl bg-white">
              <div className="p-10 space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-3xl font-bold text-[#05553F]">Login to your account</h1>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="h-12 border-gray-200 bg-gray-50 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="h-12 border-gray-200 bg-gray-50 rounded-lg"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <Link
                      href="/forgot-password"
                      className="text-[#05553F] hover:underline font-medium"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <Button
                    className="w-full h-14 bg-[#05553F] hover:bg-[#05553F]/90 text-white font-bold text-base shadow-md mt-4 rounded-lg"
                    onClick={() => alert("Login functionality (demo)")}
                    disabled={!email.trim() || !password.trim()}
                  >
                    Login
                  </Button>

                  <div className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link
                      href="/register"
                      className="text-[#05553F] hover:underline font-semibold"
                    >
                      Register here
                    </Link>
                  </div>
                </div>
              </div>
            </Card>

            {/* Account & Company sections below */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Account</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><Link href="/login" className="hover:text-[#05553F]">Login | Register</Link></li>
                  <li><Link href="/dashboard" className="hover:text-[#05553F]">Dashboard</Link></li>
                  <li><Link href="/my-courses" className="hover:text-[#05553F]">My Courses</Link></li>
                  <li><Link href="/my-quiz-attempts" className="hover:text-[#05553F]">My Quiz Attempts</Link></li>
                  <li><Link href="/news-updates" className="hover:text-[#05553F]">News & Updates</Link></li>
                  <li><Link href="/user-manual" className="hover:text-[#05553F]">User Manual</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Company</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><Link href="/blog" className="hover:text-[#05553F]">Blog</Link></li>
                  <li><Link href="/faq" className="hover:text-[#05553F]">FAQ</Link></li>
                  <li><Link href="/tuition-fees" className="hover:text-[#05553F]">Tuition Fees</Link></li>
                  <li><Link href="/about" className="hover:text-[#05553F]">About Us</Link></li>
                  <li><Link href="/contact" className="hover:text-[#05553F]">Contact Us</Link></li>
                  <li><Link href="/testimonials" className="hover:text-[#05553F]">Testimonials</Link></li>
                </ul>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-12 space-y-4 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-20">Phone:</span>
                <span>+254 726 441370 | +254 722 7297576</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-20">Email:</span>
                <span>info@sycamoredevelopmentinstitute.org</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-20">Address:</span>
                <div>
                  <p>Beltway Business Park 3rd Floor. Mombasa road, Nairobi</p>
                  <p className="mt-1">Ngong campus (based at Ngong Business Arcade, 4th floor</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
