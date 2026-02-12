import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { LogIn, BookOpen, Award, TrendingUp } from "lucide-react";

export default function Dashboard() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Seo
                title="Student Dashboard — Sycamore Development Institute"
                description="Access your courses, track progress, and manage your learning journey."
                path="/dashboard"
            />
            <SiteHeader />

            <main className="container-pro py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image Section */}
                    <Reveal>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#05553F]/20 to-[#05553F]/5 rounded-3xl transform rotate-3"></div>
                            <img
                                src="https://images.unsplash.com/photo-1531123897727-834f7f9a24fa?auto=format&fit=crop&q=80&w=800"
                                alt="Professional African Woman"
                                className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
                            />
                            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                                <h3 className="text-2xl font-bold text-[#05553F] mb-4">Benefits of a Professional Course</h3>
                                <ul className="space-y-3">
                                    {[
                                        "Increases your marketability",
                                        "Builds professional credibility",
                                        "Increases your earning potential",
                                        "Gives you a competitive advantage"
                                    ].map((benefit, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-gray-700">
                                            <div className="w-6 h-6 rounded-full bg-[#05553F] flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="font-medium">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>

                    {/* Login Section */}
                    <Reveal delayMs={200}>
                        <div className="space-y-8">
                            <div>
                                <h1 className="text-4xl font-bold text-[#05553F] mb-3">Student Dashboard</h1>
                                <p className="text-lg text-gray-600">Access your courses, track your progress, and continue your learning journey.</p>
                            </div>

                            <Card className="p-8 rounded-2xl shadow-xl bg-white border-none">
                                <div className="space-y-6">
                                    <div className="text-center pb-4 border-b">
                                        <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                                        <p className="text-sm text-gray-500 mt-1">Login to access your dashboard</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">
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
                                            <label className="block text-sm font-bold text-gray-700 mb-2">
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
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="rounded border-gray-300" />
                                                <span className="text-gray-600">Remember me</span>
                                            </label>
                                            <Link href="/forgot-password" className="text-[#05553F] hover:underline font-medium">
                                                Forgot Password?
                                            </Link>
                                        </div>

                                        <Button
                                            className="w-full h-14 bg-[#05553F] hover:bg-[#05553F]/90 text-white font-bold text-base shadow-md rounded-lg"
                                            onClick={() => alert("Dashboard login (demo). Full authentication coming soon!")}
                                            disabled={!email.trim() || !password.trim()}
                                        >
                                            <LogIn className="mr-2 h-5 w-5" />
                                            Login to Dashboard
                                        </Button>
                                    </div>

                                    <div className="pt-4 border-t text-center text-sm text-gray-600">
                                        Don't have an account?{" "}
                                        <Link href="/register" className="text-[#05553F] hover:underline font-semibold">
                                            Register here
                                        </Link>
                                    </div>
                                </div>
                            </Card>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { icon: BookOpen, label: "Courses", value: "20+" },
                                    { icon: Award, label: "Certified", value: "500+" },
                                    { icon: TrendingUp, label: "Success Rate", value: "95%" }
                                ].map((stat, idx) => (
                                    <Card key={idx} className="p-4 text-center border-none shadow-lg hover:shadow-xl transition-shadow">
                                        <stat.icon className="w-8 h-8 text-[#05553F] mx-auto mb-2" />
                                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                        <p className="text-xs text-gray-500">{stat.label}</p>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
