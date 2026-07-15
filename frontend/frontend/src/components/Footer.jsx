import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0d1c32] dark:bg-[#080f18] text-white pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h2 className="font-playfair text-2xl font-bold text-[#f2ca50] mb-4">EliteDhaka Properties</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Redefining luxury living and commercial sophistication across the skyline of Dhaka for over two decades.
            </p>
            <div className="flex gap-4 mt-6">
              {["facebook", "instagram", "linkedin"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#f2ca50] hover:border-[#f2ca50] transition-colors"
                >
                  <span className="material-symbols-outlined text-base">share</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">Navigation</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "Properties", path: "/properties" },
                { label: "About Us", path: "/about" },
                { label: "Our Agents", path: "/agents" },
                { label: "Contact", path: "/contact" },
              ].map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="text-gray-400 hover:text-[#f2ca50] text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-[#f2ca50] text-base mt-0.5">location_on</span>
                <span>House 12, Road 5, Gulshan-2, Dhaka 1212</span>
              </li>
              <li className="flex gap-3 items-center">
                <span className="material-symbols-outlined text-[#f2ca50] text-base">call</span>
                <span>+880 1700-000000</span>
              </li>
              <li className="flex gap-3 items-center">
                <span className="material-symbols-outlined text-[#f2ca50] text-base">mail</span>
                <span>info@elitedhaka.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">© {new Date().getFullYear()} EliteDhaka Properties. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
