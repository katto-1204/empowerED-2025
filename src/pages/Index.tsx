import Navbar from "@/components/Navbar";
import Welcome from "@/components/sections/Welcome";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SDG from "@/components/sections/SDG";
import Organizations from "@/components/sections/Organizations";
import Objectives from "@/components/sections/Objectives";
import Beneficiaries from "@/components/sections/Beneficiaries";
import Activities from "@/components/sections/Activities";
import Timeline from "@/components/sections/Timeline";
import Budget from "@/components/sections/Budget";
import Outcomes from "@/components/sections/Outcomes";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background noise-overlay">
      <Navbar />
      <main>
        <Welcome />
        <Hero />
        <About />
        <SDG />
        <Organizations />
        <Objectives />
        <Beneficiaries />
        <Activities />
        <Timeline />
        <Budget />
        <Outcomes />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
