import React, { useState } from "react";
import SectionHeading from "../components/SectionHeading";

const Support = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Header Section */}
      <div className="rounded-[2.5rem] bg-amber-50 px-8 py-16 text-center ring-1 ring-amber-100 md:py-24">
        <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
          How can we help you today?
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Our dedicated support team is here to assist you with any questions about your orders, returns, or our products.
        </p>
      </div>

      {/* Quick Help Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Order Tracking", desc: "Track your recent purchases and shipping status.", icon: "📦" },
          { title: "Returns & Refunds", desc: "Learn about our 30-day return policy and process.", icon: "🔄" },
          { title: "Account & Billing", desc: "Manage your payment methods and profile settings.", icon: "💳" },
          { title: "Technical Support", desc: "Get help with website bugs or login issues.", icon: "💻" },
        ].map((item, idx) => (
          <div key={idx} className="group cursor-pointer rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="text-3xl transition-transform group-hover:scale-110">{item.icon}</div>
            <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Contact Form */}
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 lg:col-span-3">
          <SectionHeading eyebrow="Get in Touch" title="Send us a message" />
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
            <textarea
              required
              rows={5}
              placeholder="How can we help?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            ></textarea>
            <button
              type="submit"
              className="w-full rounded-full bg-slate-950 px-6 py-4 font-bold text-white transition-colors hover:bg-slate-800"
            >
              {sent ? "Message Sent Successfully!" : "Send Message"}
            </button>
          </form>
        </div>

        {/* Contact Info Sidebar */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-500">Contact Info</p>
            <h2 className="mt-3 text-2xl font-black">We're always here</h2>
            
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800 text-amber-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold">Email Support</p>
                  <p className="mt-1 text-sm text-slate-400">support@cartly.store</p>
                  <p className="text-sm text-slate-400">help@cartly.store</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800 text-amber-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold">Phone Support</p>
                  <p className="mt-1 text-sm text-slate-400">+91 98765 43210</p>
                  <p className="text-sm text-slate-400">Mon-Sat, 9 AM to 7 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800 text-amber-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold">Headquarters</p>
                  <p className="mt-1 text-sm text-slate-400">123 Commerce Avenue</p>
                  <p className="text-sm text-slate-400">Tech Park, Bengaluru, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
