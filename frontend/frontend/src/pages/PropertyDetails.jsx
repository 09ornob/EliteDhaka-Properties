import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PROPERTIES, AGENTS } from "../data";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = PROPERTIES.find((p) => p.id === id) || PROPERTIES[0];
  const agent = AGENTS.find((a) => a.id === property.agentId) || AGENTS[0];
  const related = PROPERTIES.filter((p) => p.id !== property.id && p.type === property.type).slice(0, 3);
  const [activeImg, setActiveImg] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! An agent will contact you shortly.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-[#0d141d]">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</Link>
        <span className="material-symbols-outlined text-base">chevron_right</span>
        <Link to="/properties" className="hover:text-gray-900 dark:hover:text-white transition-colors">Properties</Link>
        <span className="material-symbols-outlined text-base">chevron_right</span>
        <span className="text-gray-900 dark:text-white font-medium truncate max-w-xs">{property.title}</span>
      </div>

      {/* Gallery */}
      <section className="max-w-[1440px] mx-auto px-8 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[500px]">
          <div className="lg:col-span-8 overflow-hidden rounded-lg relative group cursor-pointer">
            <img
              src={property.gallery[activeImg]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 bg-[#f2ca50] text-[#3c2f00] px-4 py-1.5 rounded-sm font-bold text-xs uppercase tracking-wider">
              {property.badge}
            </div>
          </div>
          <div className="lg:col-span-4 grid grid-rows-2 gap-4">
            {property.gallery.slice(1, 3).map((img, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-lg cursor-pointer"
                onClick={() => setActiveImg(i + 1)}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
        {/* Thumbnail strip */}
        <div className="flex gap-2 mt-3">
          {property.gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`w-16 h-12 rounded overflow-hidden border-2 transition-all flex-shrink-0 ${
                activeImg === i ? "border-[#f2ca50]" : "border-transparent"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Details */}
      <section className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
        {/* Main */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap gap-4 items-start justify-between mb-6">
            <div>
              <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">{property.title}</h1>
              <p className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <span className="material-symbols-outlined text-base">location_on</span> {property.location}
              </p>
            </div>
            <div className="text-right">
              <div className="font-playfair text-4xl font-bold text-[#f2ca50]">{property.price}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">{property.status}</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 dark:bg-[#19202a] rounded-lg mb-8">
            {property.beds > 0 && (
              <div className="text-center">
                <span className="material-symbols-outlined text-3xl text-[#f2ca50] mb-1 block">bed</span>
                <div className="font-bold text-gray-900 dark:text-white text-xl">{property.beds}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Bedrooms</div>
              </div>
            )}
            <div className="text-center">
              <span className="material-symbols-outlined text-3xl text-[#f2ca50] mb-1 block">bathtub</span>
              <div className="font-bold text-gray-900 dark:text-white text-xl">{property.baths}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Bathrooms</div>
            </div>
            <div className="text-center">
              <span className="material-symbols-outlined text-3xl text-[#f2ca50] mb-1 block">square_foot</span>
              <div className="font-bold text-gray-900 dark:text-white text-xl">{property.area.toLocaleString()}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Square Feet</div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-10">
            <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white mb-4">About This Property</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="mb-10">
            <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white mb-6">Premium Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {property.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 p-4 border border-gray-100 dark:border-gray-800 rounded-lg">
                  <span className="material-symbols-outlined text-[#f2ca50] text-base">check_circle</span>
                  <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Agent Card */}
          <div className="bg-white dark:bg-[#19202a] border border-gray-100 dark:border-gray-800 rounded-lg p-6 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Listed By</h3>
            <div className="flex items-center gap-4 mb-6">
              <img src={agent.image} alt={agent.name} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <div className="font-playfair text-lg font-bold text-gray-900 dark:text-white">{agent.name}</div>
                <div className="text-xs text-[#f2ca50] uppercase tracking-wider font-semibold">{agent.title}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href={`tel:${agent.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
              >
                <span className="material-symbols-outlined text-base">call</span> Call
              </a>
              <a
                href={`mailto:${agent.email}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                <span className="material-symbols-outlined text-base">mail</span> Email
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white dark:bg-[#19202a] border border-gray-100 dark:border-gray-800 rounded-lg p-6 shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-gray-900 dark:text-white mb-6">Request a Viewing</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+880 1XXX XXXXXX"
                  className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5">Message</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="I'm interested in this property..."
                  className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] font-semibold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-all"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-gray-50 dark:bg-[#19202a] px-8">
          <div className="max-w-[1440px] mx-auto">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p) => (
                <Link to={`/properties/${p.id}`} key={p.id} className="group block bg-white dark:bg-[#0d141d] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-playfair text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#f2ca50] transition-colors mb-1">{p.title}</h3>
                    <p className="text-gray-500 text-sm mb-2">{p.location}</p>
                    <div className="font-playfair text-xl font-bold text-gray-900 dark:text-[#f2ca50]">{p.price}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
