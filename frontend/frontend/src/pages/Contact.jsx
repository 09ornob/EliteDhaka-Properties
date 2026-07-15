import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Luxury Residential",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", interest: "Luxury Residential", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-[#0d141d]">
      {/* Hero */}
      <header
        className="relative h-80 flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-playfair text-5xl font-bold text-white mb-4">Get In Touch</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Connect with our luxury real estate consultants for bespoke property acquisitions and investment advisory in Dhaka's most prestigious neighborhoods.
          </p>
        </div>
      </header>

      {/* Form + Info */}
      <section className="py-20 px-8 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#19202a] p-10 border border-gray-100 dark:border-gray-800 rounded-lg shadow-sm">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-8">Send an Inquiry</h2>

          {submitted && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-6 py-4 rounded-lg mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined text-green-600">check_circle</span>
              Thank you! We'll be in touch within 24 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white p-4 rounded-lg focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all text-sm"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@example.com"
                className="border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white p-4 rounded-lg focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all text-sm"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+880 1XXX XXXXXX"
                className="border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white p-4 rounded-lg focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all text-sm"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Project Interest</label>
              <select
                value={form.interest}
                onChange={(e) => setForm({ ...form, interest: e.target.value })}
                className="border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white p-4 rounded-lg focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all text-sm"
              >
                <option>Luxury Residential</option>
                <option>Commercial Spaces</option>
                <option>Investment Advisory</option>
                <option>Property Management</option>
                <option>Heritage Properties</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your requirements..."
                className="border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white p-4 rounded-lg focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all resize-none text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-4 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">send</span>
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-8">Head Office</h2>
            <div className="space-y-6">
              {[
                {
                  icon: "location_on",
                  title: "Address",
                  lines: ["House 12, Road 5", "Gulshan-2, Dhaka 1212", "Bangladesh"],
                },
                {
                  icon: "call",
                  title: "Phone",
                  lines: ["+880 1700-000000", "+880 1700-000001"],
                },
                {
                  icon: "mail",
                  title: "Email",
                  lines: ["info@elitedhaka.com", "sales@elitedhaka.com"],
                },
                {
                  icon: "schedule",
                  title: "Office Hours",
                  lines: ["Sunday – Thursday: 9am – 6pm", "Friday: 2pm – 6pm", "Saturday: Closed"],
                },
              ].map(({ icon, title, lines }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#f2ca50]/10 dark:bg-[#f2ca50]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[#f2ca50]">{icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{title}</h4>
                    {lines.map((l) => (
                      <p key={l} className="text-gray-500 dark:text-gray-400 text-sm">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-lg overflow-hidden h-64 bg-gray-100 dark:bg-[#19202a] border border-gray-200 dark:border-gray-700 flex items-center justify-center">
            <div className="text-center text-gray-400 dark:text-gray-600">
              <span className="material-symbols-outlined text-5xl block mb-2">map</span>
              <p className="text-sm">Gulshan-2, Dhaka</p>
              <a
                href="https://maps.google.com/?q=Gulshan-2,+Dhaka,+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f2ca50] text-xs font-semibold uppercase tracking-wider mt-2 inline-block hover:underline"
              >
                Open in Maps
              </a>
            </div>
          </div>

          {/* Emergency contact */}
          <div className="bg-[#0d1c32] dark:bg-[#080f18] rounded-lg p-6 text-white">
            <h4 className="font-playfair text-xl font-bold mb-2">Urgent Consultation?</h4>
            <p className="text-white/70 text-sm mb-4">Our senior advisors are available for urgent property matters outside office hours.</p>
            <a
              href="tel:+8801700000000"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f2ca50] text-[#3c2f00] rounded text-sm font-bold uppercase tracking-wider hover:bg-[#e9c349] transition-all"
            >
              <span className="material-symbols-outlined text-base">call</span> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Branch Offices */}
      <section className="py-16 bg-gray-50 dark:bg-[#19202a] px-8">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">Branch Offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Banani Office", addr: "Road 11, Block C, Banani, Dhaka", phone: "+880 1700-000010" },
              { name: "Dhanmondi Office", addr: "Road 27, Dhanmondi, Dhaka 1209", phone: "+880 1700-000020" },
              { name: "Chittagong Office", addr: "GEC Circle, Chittagong 4000", phone: "+880 1700-000030" },
            ].map(({ name, addr, phone }) => (
              <div key={name} className="bg-white dark:bg-[#0d141d] rounded-lg p-6 border border-gray-100 dark:border-gray-800">
                <h4 className="font-playfair text-lg font-bold text-gray-900 dark:text-white mb-2">{name}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{addr}</p>
                <p className="text-[#f2ca50] text-sm font-semibold">{phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
