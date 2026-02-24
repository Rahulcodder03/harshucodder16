import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* HOME SECTIONS */
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import Expertise from "./components/Expertise";
import Ticker from "./components/Ticker";
import Works from "./components/Works";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";


/* MAIN PAGES */
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import SinglePortfolio from "./pages/SinglePortfolio";
import KROVER from "./pages/KROVER";
import Sabrika from "./pages/sabrika";
import Kiyara from "./pages/kiyara";
import Cleansweep from "./pages/cleansweep";
import Maticrobot from "./pages/maticrobot";






export default function App() {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col overflow-x-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="flex-grow pt-0">

        <Routes>

          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <AboutSection />
                <Expertise />
                <Ticker />
                <Works />
                <Testimonials />
                <CTA />
              </>
            }
          />

          {/* MAIN ROUTES */}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio/:slug" element={<SinglePortfolio />} />
          <Route path="/portfolio/krover" element={<KROVER />} />
          <Route path="/portfolio/sabrika" element={<Sabrika />} />
          <Route path="/portfolio/kiyara" element={<Kiyara />} />
          <Route path="/portfolio/cleansweep" element={<Cleansweep />} />
          <Route path="/portfolio/maticrobot" element={<Maticrobot />} />


          {/* SINGLE SERVICE PAGE */}


        </Routes>

      </main>

      {/* FOOTER ON ALL PAGES */}
      <Footer />

    </div>
  );
}