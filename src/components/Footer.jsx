import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-32 pb-12 border-t border-gray-800 relative overflow-hidden">

      {/* BIG CTA TEXT */}
      

      {/* MAIN GRID */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-16 mb-20">

        {/* LOGO */}
        <div>
          <h3 className="text-3xl font-bold mb-6">
            GURU<span className="text-orange-500">ROBOS</span>
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Modern digital agency creating impactful brand
            experiences through design & development.
          </p>
        </div>

        {/* PAGES */}
        <div>
          <h4 className="font-semibold mb-6">Pages</h4>
          <div className="flex flex-col gap-4 text-gray-400">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/service">Services</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="font-semibold mb-6">Social</h4>
          <div className="flex flex-col gap-4 text-gray-400">
            <HoverText>Instagram</HoverText>
            <HoverText>Twitter</HoverText>
            <HoverText>LinkedIn</HoverText>
            <HoverText>Dribbble</HoverText>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-6">Contact</h4>
          <p className="text-gray-400 mb-3">gururobos@gmail.com</p>
          <p className="text-gray-400">+91 9806182058</p>
          <p className="text-gray-400">+91 9131872190</p>
        </div>

      </div>

      {/* BOTTOM LINE */}
      <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} GuruRobos. All rights reserved.
      </div>

    </footer>
  );
}


/* FOOTER LINK WITH HOVER UNDERLINE */
function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="relative group w-fit"
    >
      <span className="group-hover:text-orange-500 transition">
        {children}
      </span>

      <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}


/* SIMPLE HOVER TEXT */
function HoverText({ children }) {
  return (
    <span className="hover:text-orange-500 transition cursor-pointer w-fit">
      {children}
    </span>
  );
}