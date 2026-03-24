import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBand from "@/components/TrustBand";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import QuoteForm from "@/components/QuoteForm";
import CoverageArea from "@/components/CoverageArea";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileCTABar from "@/components/MobileCTABar";

const Index = () => {
  return (
    <div className="min-h-screen pb-[72px] md:pb-0">
      <Header />
      <Hero />
      <TrustBand />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <Reviews />
      <QuoteForm />
      <CoverageArea />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MobileCTABar />
    </div>
  );
};

export default Index;
