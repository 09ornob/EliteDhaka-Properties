import { Link } from "react-router-dom";
import { AGENTS } from "../data";

export default function Agents() {
  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-[#0d141d]">
      {/* Hero */}
      <section
        className="relative h-80 flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-[#0d1c32]/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">Our Excellence</span>
          <h1 className="font-playfair text-5xl font-bold text-white mb-4">Meet Our Elite Consultants</h1>
          <p className="text-white/80 text-lg">
            Dhaka's most prestigious real estate portfolio deserves the most refined advisory. Our agents are masters of the capital's high-stakes property market.
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#f2ca50] py-8 px-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: "6", l: "Elite Consultants" },
            { v: "700+", l: "Combined Deals" },
            { v: "87", l: "Combined Years" },
            { v: "Top 1%", l: "Industry Ranking" },
          ].map(({ v, l }) => (
            <div key={l}>
              <div className="font-playfair text-3xl font-bold text-[#3c2f00]">{v}</div>
              <div className="text-xs uppercase tracking-widest text-[#3c2f00]/70 font-semibold mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-20 px-8 max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-4">The Platinum Circle</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Consistently ranked in the top 1% of Bangladesh's luxury real estate professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AGENTS.map((agent) => (
            <div key={agent.id} className="group bg-white dark:bg-[#19202a] border border-gray-100 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex gap-3">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#f2ca50] text-[#3c2f00] rounded text-xs font-bold uppercase tracking-wider"
                    >
                      <span className="material-symbols-outlined text-sm">call</span> Call
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded text-xs font-bold uppercase tracking-wider"
                    >
                      <span className="material-symbols-outlined text-sm">mail</span> Email
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-widest mb-1 block">{agent.title}</span>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white mb-1">{agent.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">{agent.specialty}</p>
                <div className="flex gap-4 border-t border-gray-100 dark:border-gray-800 pt-5">
                  <div className="text-center">
                    <div className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50]">{agent.deals}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Deals</div>
                  </div>
                  <div className="text-center">
                    <div className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50]">{agent.years}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Years Exp.</div>
                  </div>
                  <div className="ml-auto flex gap-2 items-center">
                    <a href={`mailto:${agent.email}`} className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-[#f2ca50] hover:border-[#f2ca50] transition-colors">
                      <span className="material-symbols-outlined text-base">alternate_email</span>
                    </a>
                    <a href={`tel:${agent.phone}`} className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-[#f2ca50] hover:border-[#f2ca50] transition-colors">
                      <span className="material-symbols-outlined text-base">call</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-16 bg-gray-50 dark:bg-[#19202a] px-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-3 block">Career Opportunity</span>
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-4">Join the Elite Circle</h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
              We are always seeking exceptional talent who share our passion for luxury real estate and unparalleled client service. If you're the best at what you do, we'd like to meet you.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-all"
            >
              Apply Now
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "workspace_premium", title: "Top Commission", desc: "Industry-leading commission structure for high performers." },
              { icon: "school", title: "Training & Growth", desc: "Continuous professional development and mentorship." },
              { icon: "people", title: "Elite Network", desc: "Access to Dhaka's most exclusive property portfolio." },
              { icon: "insights", title: "Market Intelligence", desc: "Proprietary data and analytics to close more deals." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-5 bg-white dark:bg-[#0d141d] rounded-lg border border-gray-100 dark:border-gray-800">
                <span className="material-symbols-outlined text-[#f2ca50] text-2xl block mb-2">{icon}</span>
                <h4 className="font-playfair font-bold text-gray-900 dark:text-white text-sm mb-1">{title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
