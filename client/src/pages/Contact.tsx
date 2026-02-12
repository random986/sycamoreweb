import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send, Clock, Globe } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-gray-50/30">
      <Seo
        title="Contact Us — Sycamore Development Institute"
        description="Get in touch with our admissions team. We're here to help you choose the right course and start your learning journey."
        path="/contact"
      />
      <SiteHeader />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-[#05553F] via-[#05553F] to-[#064430] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#05553F]/90 to-transparent"></div>
        <div className="container-pro relative z-10 text-white text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">Get In Touch</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Have questions about our courses, admissions, or training programs? We're here to help you every step of the way.
            </p>
          </Reveal>
        </div>
      </div>

      <main className="container-pro py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            <Reveal>
              <Card className="p-8 rounded-2xl border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-300 group">
                <div className="w-16 h-16 rounded-full bg-[#05553F]/10 flex items-center justify-center mb-6 group-hover:bg-[#05553F]/20 transition-colors">
                  <Phone className="w-7 h-7 text-[#05553F]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Phone</h3>
                <p className="text-gray-600 leading-relaxed mb-2">+254 726 441370</p>
                <p className="text-gray-600 leading-relaxed">+254 722 977576</p>
              </Card>
            </Reveal>

            <Reveal delayMs={100}>
              <Card className="p-8 rounded-2xl border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-300 group">
                <div className="w-16 h-16 rounded-full bg-[#05553F]/10 flex items-center justify-center mb-6 group-hover:bg-[#05553F]/20 transition-colors">
                  <Mail className="w-7 h-7 text-[#05553F]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
                <p className="text-gray-600 leading-relaxed break-all">
                  Info@sycamoredevelopmentinstitute.org
                </p>
              </Card>
            </Reveal>

            <Reveal delayMs={200}>
              <Card className="p-8 rounded-2xl border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-300 group">
                <div className="w-16 h-16 rounded-full bg-[#05553F]/10 flex items-center justify-center mb-6 group-hover:bg-[#05553F]/20 transition-colors">
                  <MapPin className="w-7 h-7 text-[#05553F]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Address</h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  <strong className="text-gray-800">Nairobi Campus:</strong><br />
                  Beltway Business Park, 3rd Floor<br />
                  Mombasa Road, Nairobi
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong className="text-gray-800">Ngong Campus:</strong><br />
                  Ngong Business Arcade, 4th Floor
                </p>
              </Card>
            </Reveal>

            <Reveal delayMs={300}>
              <Card className="p-8 rounded-2xl border-none shadow-xl bg-gradient-to-br from-[#05553F] to-[#064430] text-white">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Office Hours</h3>
                <p className="text-white/90 leading-relaxed mb-2">Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p className="text-white/90 leading-relaxed">Saturday: 9:00 AM - 2:00 PM</p>
                <p className="text-white/90 leading-relaxed">Sunday: Closed</p>
              </Card>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Reveal>
              <Card className="p-10 md:p-14 rounded-3xl border-none shadow-2xl bg-white">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-[#05553F] mb-3">Send Us a Message</h2>
                  <p className="text-gray-600 text-lg">
                    Fill out the form below and our admissions team will get back to you within 24 hours.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="h-14 border-gray-200 bg-gray-50 rounded-xl text-base focus:border-[#05553F] focus:ring-[#05553F]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="h-14 border-gray-200 bg-gray-50 rounded-xl text-base focus:border-[#05553F] focus:ring-[#05553F]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+254 700 000 000"
                        className="h-14 border-gray-200 bg-gray-50 rounded-xl text-base focus:border-[#05553F] focus:ring-[#05553F]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Course Inquiry"
                        className="h-14 border-gray-200 bg-gray-50 rounded-xl text-base focus:border-[#05553F] focus:ring-[#05553F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your inquiry, the course you're interested in, or any questions you might have..."
                      className="min-h-[180px] border-gray-200 bg-gray-50 rounded-xl text-base resize-none focus:border-[#05553F] focus:ring-[#05553F]"
                    />
                  </div>

                  <Button
                    className="w-full h-16 bg-[#05553F] hover:bg-[#05553F]/90 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all rounded-xl group"
                    onClick={() => {
                      alert("Message sent (demo). Our team will contact you shortly!");
                      setName("");
                      setEmail("");
                      setPhone("");
                      setSubject("");
                      setMessage("");
                    }}
                    disabled={!name.trim() || !email.trim() || !subject.trim() || !message.trim()}
                  >
                    <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>

                  <p className="text-sm text-gray-500 text-center mt-4">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </div>
              </Card>
            </Reveal>

            {/* Additional Info Banner */}
            <Reveal delayMs={200}>
              <div className="mt-8 p-8 rounded-2xl bg-gradient-to-r from-[#E0F3EE] to-[#F0F9F6] border-2 border-[#05553F]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#05553F]/10 flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6 text-[#05553F]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#05553F] mb-2">Looking for more information?</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Visit our <a href="/courses" className="text-[#05553F] font-semibold hover:underline">Courses page</a> to explore our programs, or check out our <a href="/faqs" className="text-[#05553F] font-semibold hover:underline">FAQs</a> for quick answers to common questions.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
