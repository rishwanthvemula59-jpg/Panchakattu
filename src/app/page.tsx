import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import StorySection from "@/components/story-section";
import FeaturedDish from "@/components/featured-dish";
import DigitalMenu from "@/components/digital-menu";
import JourneySection from "@/components/journey-section";
import GallerySection from "@/components/gallery-section";
import Testimonials from "@/components/testimonials";
import BookingSection from "@/components/booking-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-[#f6efe6]">
      <Navbar />
      <Hero />
      <div className="kasavu" />
      <StorySection />
      <div className="kasavu" />
      <FeaturedDish />
      <div className="kasavu" />
      <DigitalMenu />
      <div className="kasavu" />
      <JourneySection />
      <div className="kasavu" />
      <GallerySection />
      <div className="kasavu" />
      <BookingSection />
      <div className="kasavu" />
      <Testimonials />
      <Footer />
    </main>
  );
}
