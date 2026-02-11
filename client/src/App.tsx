import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Courses from "@/pages/Courses";
import Trainings from "@/pages/Trainings";
import SgbAfrica from "@/pages/SgbAfrica";
import FAQs from "@/pages/FAQs";
import Blog from "@/pages/Blog";
import Testimonials from "@/pages/Testimonials";
import Students from "@/pages/Students";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/courses" component={Courses} />
      <Route path="/trainings" component={Trainings} />
      <Route path="/sgb-africa" component={SgbAfrica} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/blog" component={Blog} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/students" component={Students} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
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
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
