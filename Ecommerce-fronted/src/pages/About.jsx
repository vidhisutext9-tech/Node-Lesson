import React from "react";
import SectionHeading from "../components/SectionHeading";

const About = () => (
  <div className="space-y-12 pb-12">
    {/* Hero Section */}
    <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 px-8 py-20 text-center shadow-xl ring-1 ring-slate-800 md:px-16 md:py-32">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500 via-slate-900 to-slate-950"></div>
      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
          Our Story
        </p>
        <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
          Redefining the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Digital Commerce</span> Experience.
        </h1>
        <p className="mt-6 text-lg text-slate-400 md:text-xl">
          We believe in connecting people with the products they love through a seamless, blazingly fast, and intuitive shopping experience.
        </p>
      </div>
    </div>

    {/* Mission & Vision */}
    <div className="grid gap-6 md:grid-cols-2">
      <div className="group rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-950">Our Mission</h3>
        <p className="mt-4 text-slate-600 leading-relaxed">
          To empower individuals by providing a curated selection of premium products, delivered with unmatched speed and customer service. We leverage cutting-edge technology to make shopping effortless and enjoyable.
        </p>
      </div>
      <div className="group rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-950">Our Vision</h3>
        <p className="mt-4 text-slate-600 leading-relaxed">
          We envision a future where digital storefronts are not just transactional, but experiential. By bridging the gap between design aesthetics and high-performance engineering, we set a new standard for modern retail.
        </p>
      </div>
    </div>

    {/* The Tech Stack Section */}
    <div className="rounded-[2rem] bg-slate-50 p-10 ring-1 ring-slate-200">
      <SectionHeading eyebrow="Technology" title="Powered by Modern Tech" description="Cartly is engineered for performance, security, and scalability." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "React & Vite", desc: "Lightning fast frontend rendering and hot module replacement.", color: "text-cyan-500", bg: "bg-cyan-100" },
          { title: "Tailwind CSS", desc: "Utility-first styling for a highly customizable and responsive UI.", color: "text-blue-500", bg: "bg-blue-100" },
          { title: "Node & Express", desc: "Robust backend architecture handling complex business logic safely.", color: "text-green-600", bg: "bg-green-100" },
          { title: "MongoDB", desc: "Flexible NoSQL database for managing users, products, and orders.", color: "text-emerald-500", bg: "bg-emerald-100" },
        ].map((tech, idx) => (
          <div key={idx} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${tech.bg} ${tech.color} font-bold`}>
              {idx + 1}
            </div>
            <h4 className="text-lg font-bold text-slate-950">{tech.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{tech.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default About;
