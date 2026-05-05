"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Clock, ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Booking",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="BlackScorpio"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Black Scorpio Classic"
      description="Experience the legendary Black Scorpio Classic. Rent with premium comfort, safety, and unmatched power for your next journey."
      buttons={[
        {
          text: "Book Now",
          href: "#products",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bohemian-personalities-going-adventure-together_23-2149623204.jpg?_wi=1",
          imageAlt: "Black Scorpio Classic Front",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-blonde-sexy-fashion-woman-model-cap-all-black-blue-corset-with-bright-makeup-near-red-city-car_627829-1117.jpg",
          imageAlt: "Black Scorpio Classic Side",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-white-view-off-road-vehicle-driven-rough-terrain_23-2151476220.jpg",
          imageAlt: "Black Scorpio Classic Rear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/happy-bridesmaids-riding-car_8353-9616.jpg",
          imageAlt: "Black Scorpio Classic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stopped-white-car-with-punctured-car-tire-roadside_651396-3244.jpg",
          imageAlt: "Black Scorpio Classic Drive",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/headlight-lamp-vintage-car_1203-3473.jpg",
          imageAlt: "Black Scorpio Classic Scenic",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Premium Comfort",
          description: "Top-tier interior quality for ultimate luxury.",
        },
        {
          icon: ShieldCheck,
          title: "Safety First",
          description: "Expertly maintained vehicles for total peace of mind.",
        },
        {
          icon: Clock,
          title: "24/7 Support",
          description: "Round-the-clock booking and assistance support.",
        },
      ]}
      title="Why Choose Our Service"
      description="We offer more than just a drive; we provide an unforgettable automotive experience."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Daily Classic",
          price: "$120/day",
          variant: "Standard",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sexy-fashion-blond-girl-model-with-bright-makeup-curly-hairstyle-retro-style-sitting-old-car_158538-9275.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Weekend Escape",
          price: "$300/wknd",
          variant: "Short Trip",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-security-guards-working_23-2148404048.jpg",
        },
        {
          id: "p3",
          name: "Weekly Explorer",
          price: "$700/week",
          variant: "Long Drive",
          imageSrc: "http://img.b2bpic.net/free-photo/scorpion-tail_1308-4860.jpg",
        },
        {
          id: "p4",
          name: "Monthly Pro",
          price: "$2500/mo",
          variant: "Corporate",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-metallic-scooter_23-2151113146.jpg",
        },
        {
          id: "p5",
          name: "Chauffeur Drive",
          price: "$200/day",
          variant: "Luxury",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-animal-collage_23-2151891544.jpg",
        },
        {
          id: "p6",
          name: "Wedding Special",
          price: "$400/event",
          variant: "Event",
          imageSrc: "http://img.b2bpic.net/free-photo/brand-new-shiny-black-retro-chopper-is-parked-brick-building-fence_613910-13850.jpg",
        },
      ]}
      title="Booking Options"
      description="Select your ideal classic drive plan."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Successful Drives",
          items: [
            "City",
            "Offroad",
            "Highways",
          ],
        },
        {
          id: "m2",
          value: "98%",
          title: "Satisfaction Rate",
          items: [
            "Prompt",
            "Safe",
            "Reliable",
          ],
        },
        {
          id: "m3",
          value: "15+",
          title: "Service Locations",
          items: [
            "Major",
            "Regional",
            "Remote",
          ],
        },
      ]}
      title="Our Success Metrics"
      description="Trusted by hundreds of drivers nationwide."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          date: "2023-10-01",
          title: "Amazing SUV",
          quote: "The Black Scorpio Classic was in perfect condition. Drive was smooth and powerful.",
          tag: "Classic Drive",
          avatarSrc: "http://img.b2bpic.net/free-photo/very-good-smiling-brunette-woman-shows-ok-okay-hand-sign-looking-satisfied-recommend-great-deal-pleased-with-quality-standing-white-background_176420-46695.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/bohemian-personalities-going-adventure-together_23-2149623204.jpg?_wi=2",
          imageAlt: "smiling happy client suv rental",
        },
        {
          id: "2",
          name: "Alice Smith",
          date: "2023-11-15",
          title: "Flawless Service",
          quote: "Professional staff and seamless booking. I highly recommend them.",
          tag: "Corporate Trip",
          avatarSrc: "http://img.b2bpic.net/free-photo/curly-haired-hindu-hurries-meeting_496169-2750.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-air-conditioners-metallic-color-car_114579-4010.jpg",
          imageAlt: "smiling happy client suv rental",
        },
        {
          id: "3",
          name: "Bob Johnson",
          date: "2023-12-05",
          title: "Legendary Car",
          quote: "Such a beast of a machine. Felt very safe and comfortable on offroads.",
          tag: "Weekend Trip",
          avatarSrc: "http://img.b2bpic.net/free-photo/businesswomen-discussing-having-fun_53876-119798.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-car-while-driver-using-mobile-phone-losing-concentration_231208-346.jpg",
          imageAlt: "smiling happy client suv rental",
        },
        {
          id: "4",
          name: "Jane Wilson",
          date: "2024-01-10",
          title: "Great Experience",
          quote: "The booking process was easy and the vehicle was ready on time.",
          tag: "City Drive",
          avatarSrc: "http://img.b2bpic.net/free-photo/pretty-charming-blonde-woman-white-blouse-smiles-sincerely_197531-23127.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/online-ticket-booking_53876-74932.jpg",
          imageAlt: "smiling happy client suv rental",
        },
        {
          id: "5",
          name: "Sam Brown",
          date: "2024-02-20",
          title: "Top Quality",
          quote: "Exceptional service from start to finish. I'll be back soon.",
          tag: "Long Trip",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-bearded-man-carrying-backpack-holding-map-standing-near-railing_23-2148203131.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sexy-fashion-blond-girl-model-with-bright-makeup-curly-hairstyle-retro-style-sitting-old-car_158538-9275.jpg?_wi=2",
          imageAlt: "smiling happy client suv rental",
        },
      ]}
      title="What Clients Say"
      description="Authentic experiences from real drivers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Can I drive offroad?",
          content: "Yes, the Scorpio Classic is built for offroad performance.",
        },
        {
          id: "f2",
          title: "Is security deposit required?",
          content: "Yes, a refundable deposit is collected during booking.",
        },
        {
          id: "f3",
          title: "What documents are needed?",
          content: "Valid driving license and ID proof are mandatory.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know before your drive."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in touch"
      title="Ready to book your drive?"
      description="Sign up for updates or contact us directly to reserve your Scorpio."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="BlackScorpio"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
