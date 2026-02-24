import { Link } from "react-router-dom";

export default function ServicesCTA() {
  return (
    <section className="bg-orange-600 py-24 text-center text-white">
      <h2 className="text-4xl font-semibold mb-6">
        Ready to Build the Future?
      </h2>
      <p className="mb-10">
        Let’s discuss your robotics and automation goals.
      </p>

      <Link
        to="/contact"
        className="bg-black px-8 py-3 rounded-xl hover:bg-gray-900 transition"
      >
        Contact Us
      </Link>
    </section>
  );
}