import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Courses from "@/pages/Courses";
import Trainings from "@/pages/Trainings";
import SycamoreAfrica from "@/pages/SycamoreAfrica";
import FAQs from "@/pages/FAQs";
import Blog from "@/pages/Blog";
import Testimonials from "@/pages/Testimonials";
import Students from "@/pages/Students";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import CourseDetail from "@/pages/CourseDetail";
import NitaTrainings from "@/pages/NitaTrainings";
import GriTrainings from "@/pages/GriTrainings";
import GrcTrainings from "@/pages/GrcTrainings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/courses" component={Courses} />
      <Route path="/courses/:slug" component={CourseDetail} />
      <Route path="/trainings" component={Trainings} />
      <Route path="/trainings/nita" component={NitaTrainings} />
      <Route path="/trainings/gri" component={GriTrainings} />
      <Route path="/trainings/grc" component={GrcTrainings} />
      <Route path="/sycamore-africa" component={SycamoreAfrica} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/blog" component={Blog} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/students" component={Students} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <WhatsAppButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
