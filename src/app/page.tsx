import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Industries from "@/components/Industries";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Coverage from "@/components/Coverage";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import InquiryForm from "@/components/InquiryForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Products />
        <Industries />
        <About />
        <WhyChoose />
        <Coverage />
        <HowItWorks />
        <Testimonials />
        <InquiryForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
