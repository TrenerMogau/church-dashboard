"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [bioModalOpen, setBioModalOpen] = useState(false);
  const [activeMinistryTab, setActiveMinistryTab] = useState(0);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);

  const ministriesList = [
    {
      id: "worship",
      title: "Worship Team",
      category: "Music & Praise",
      icon: "mic",
      desc: "Leading the congregation into deep, authentic encounters with God through spirit-filled musical worship and vocal ministry.",
      image: "/worship-team.png",
      tag: "Sunday & Mid-Week Services",
    },
    {
      id: "dance",
      title: "Dancing Stars",
      category: "Youth Performance",
      icon: "celebration",
      desc: "Our dynamic youth and dance ministry expressing reverent worship through choreography, movement, and creative arts.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAHd-tT0w2nO4yeVd0xcjBdAcHdsRODahcwIt90X6fecrj3L0USBNtuKhGgk-dmsFioM3II8eRyLQWfz4eYQHq5dC3HXOEhsDOkVDXY9_yj_sLKs0omswmD07ceIgvZi236nhFCqtGEgQIUNLO1kPMbtg7QM7vvII3hV5R4X2R1ozG_hzvDGGApe9wpsyA13bsvcJ9cOT5K9Oz7bjfFJxr6RJrRwDveKNDQNjXTtIxVEX-hdejCuo1vCYHOtzlTCH4ozQ",
      tag: "Saturday Rehearsals",
    },
    {
      id: "outreach",
      title: "Community Outreach",
      category: "Outreach & Relief",
      icon: "volunteer_activism",
      desc: "Bringing the love and healing power of Christ to communities outside church walls through practical aid and campaigns.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCUuT2uQqUJmfuWzkv-cXQT2xRhuQK7A1XN2nczLYsshjuPE7F_AMnIYBP5qAvim70lBNrCvV7tfOmzzAGAVNR1JLnNdue6F1KnwaVDaaNmknHAkKP4i9WEvx9hRUQqxuO9WU682Jp141ydDtHTgU0KXd_VIlSOJvWQz-LpxAKGydjPuh_n970FBwE2SuA5OD60hhObuG_KFdGfcIclo6K3fiiHAtwLPudlGAM11zlO6JQsCjH4BxQ3cS-aVAASpfaoDQ",
      tag: "Monthly Campaigns",
    },
    {
      id: "kids",
      title: "Kids Ministry",
      category: "Children's Church",
      icon: "child_care",
      desc: "Providing a safe, fun, and spiritually enriching environment for children to discover God's Word at their level.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCy_pBcT3ROHk6G_Xdm8PH8uGEQsnIdomGDrFj7WKHvzCzke4Tkt8VJlb9V-ZI9hhn9R5tcH6ycmA5p_MQW1YVZtjrWDi26WvyJDHUFfE3l9P-37rzK0HmSSNGdW4OgOEvruhTJqDyPJghA8nZxeBJu0bLatYkVY6fsD0ZsTJJ2c9uGFQ_aI05iKT9wkbLBu30yqWvw-9OyhqmsDUVKbOzoGyB9YHBeehKo-FUzaH1LRpMxaxZY3rQDB23sSsuoBpA36g",
      tag: "Every Sunday Service",
    },
  ];

  const timelineSchedule = [
    {
      day: "SUNDAY",
      time: "8:00 AM & 10:00 AM",
      title: "Sunday Celebration",
      subtitle: "Main Sanctuary Worship & Kids Church",
      lead: "Bishop Emmanuel Mensah",
      icon: "church",
      tag: "Main Worship",
    },
    {
      day: "WEDNESDAY",
      time: "6:30 PM",
      title: "Mid-Week Discipleship",
      subtitle: "Verse-by-Verse Bible Teaching",
      lead: "Pastoral Teaching Team",
      icon: "menu_book",
      tag: "Bible Study",
    },
    {
      day: "FRIDAY",
      time: "7:00 PM",
      title: "Friday Intercession Night",
      subtitle: "Anointing & Breakthrough Prayer",
      lead: "Prayer Ministry Leaders",
      icon: "local_fire_department",
      tag: "Prayer & Anointing",
    },
  ];

  // Auto-scroll animation interval for ministries showcase
  useEffect(() => {
    if (isAutoScrollPaused) return;
    const interval = setInterval(() => {
      setActiveMinistryTab((prev) => (prev + 1) % ministriesList.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoScrollPaused, ministriesList.length]);

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md antialiased selection:bg-primary selection:text-on-primary">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden border-b border-outline-variant/30">
          <div className="absolute inset-0 z-0">
            {/* Dark gradient overlay ensuring crisp contrast in both light and dark modes */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/65 to-slate-950/90 z-10 pointer-events-none" />
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat z-0 transform scale-105 transition-transform duration-1000"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDa1g-liqwPiWTEn2d4G7Z3vFEpqUSyuWGEVDwS8ZzflNlq-xFyL7ZXsix7qUD61pBRAPCTEeBWwCE-c7UnbiqmdhwoA4gYpgwUeyc1zVSglGLjj1RjkdCulVs4g5Op9mKuCerg-UEE6GJyvAJ_kNPLGv0K_P5QV7J3AgHnsx8Dd67ohFR_kW-9psT46Sc3o3G5qjxKCM9UIZR-7R54_1ahjCL4K0GjOflnFmtv0tvCBaFR87hB7sC3SkUG7FMlCvPH7g')",
              }}
            />
          </div>

          <div className="relative z-20 max-w-4xl mx-auto px-4 md:px-12 text-center space-y-6">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-display leading-tight drop-shadow-md">
              Experience the <span className="text-primary font-display">Power of Faith</span>
            </h1>
            <p className="text-base md:text-lg text-slate-200 mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
              Join a community dedicated to spiritual growth, biblical truth, and impactful leadership in the heart of the city.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/locations"
                className="w-full sm:w-auto bg-primary text-on-primary font-bold text-sm px-8 py-3.5 rounded hover:bg-primary-container transition-all hover:scale-[0.98] shadow-lg text-center cursor-pointer active:scale-95"
              >
                Join a Service
              </Link>
              <button
                onClick={() => setVideoModalOpen(true)}
                className="w-full sm:w-auto bg-slate-900/80 text-white font-bold text-sm px-8 py-3.5 rounded border border-white/20 hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer active:scale-95 shadow-md"
              >
                <span
                  className="material-symbols-outlined text-primary text-xl fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_circle
                </span>
                Watch Online
              </button>
            </div>
          </div>
        </section>

        {/* Leadership Spotlight Section */}
        <section className="py-12 md:py-24 px-4 md:px-12 bg-surface-container-low border-b border-surface-container">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 relative">
              <div className="absolute inset-0 bg-primary/10 rounded-xl translate-x-4 translate-y-4 pointer-events-none" />
              <img
                alt="Bishop Portrait"
                className="relative z-10 w-full rounded-xl object-cover border border-outline-variant/40 shadow-2xl h-[450px] md:h-[500px]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHfY6Km0hTBTuRy5IWDmJtNKyjULOYKHwczZgTgnWe1XSXMKbXfBtl8T3od0QqGqQGXoURwRJOIOhPu-eKJEUh80DZJVRM1pt_6lZDgHGro2WO_x7CM0RcaskxH_OKsdTQCYPLbWZ1teEtNBpWs_8iCp1tyJl2eYdneKo1msml2PgD66y3KJYNhS42cyiHHpr9EmXr2TsxkZ9Lqvdi4bkGfP7RZeHKyOuoFaHj5Yvf9zbIhKDIacr2TLqFEe-HUm-l-g"
              />
            </div>
            <div className="md:col-span-7 md:pl-6 space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-primary font-display">Meet Our Leadership</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-on-surface font-display">
                Bishop Emmanuel Mensah
              </h3>
              <div className="w-16 h-1 bg-primary rounded-full" />
              <p className="text-base md:text-lg text-on-surface-variant leading-relaxed font-medium">
                For over two decades, Bishop Mensah has dedicated his life to equipping believers with uncompromising biblical truth and practical wisdom for modern living.
              </p>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                His vision for Serious Christian Church is to build a high-impact, transformative community where professionals, families, and individuals can discover their God-given purpose and excel in every sphere of life.
              </p>
              <button
                onClick={() => setBioModalOpen(true)}
                className="text-primary font-bold text-sm flex items-center gap-1.5 hover:text-primary-container transition-colors group cursor-pointer pt-2"
              >
                Read Full Bio
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ANIMATED SCROLL & OVERLAY: Active Ministries Showcase */}
        <section className="py-16 md:py-24 px-4 md:px-12 bg-background border-b border-outline-variant/30">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-outline-variant/30 pb-6 gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-primary uppercase tracking-widest block font-display">
                  Kingdom Service &bull; Auto-Scroll Showcase
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-display tracking-tight">
                  Our Ministries
                </h2>
              </div>
              <Link
                href="/ministries"
                className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1.5 uppercase tracking-wider"
              >
                Explore All Ministries <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>

            {/* Interactive Animated Scroll & Overlay Container */}
            <div
              onMouseEnter={() => setIsAutoScrollPaused(true)}
              onMouseLeave={() => setIsAutoScrollPaused(false)}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Selector List with Progress Bars & Slide Transitions */}
              <div className="lg:col-span-5 space-y-3">
                {ministriesList.map((item, index) => {
                  const isActive = activeMinistryTab === index;
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setActiveMinistryTab(index)}
                      className={`p-5 rounded-2xl transition-all duration-500 cursor-pointer border relative overflow-hidden group ${
                        isActive
                          ? "bg-surface-container border-primary/60 pl-6"
                          : "bg-transparent border-transparent hover:bg-surface-container/40 text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {/* Active Progress Bar Animation */}
                      {isActive && !isAutoScrollPaused && (
                        <div className="absolute top-0 left-0 bottom-0 bg-primary/10 w-full animate-in fade-in duration-300 pointer-events-none">
                          <div className="h-full bg-primary/20 transition-all duration-4500 ease-linear w-full" />
                        </div>
                      )}

                      <div className="flex items-center justify-between relative z-10">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                              isActive
                                ? "bg-primary text-on-primary shadow-md scale-105"
                                : "bg-surface-container-high/40 text-on-surface-variant group-hover:text-primary"
                            }`}
                          >
                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                          </div>
                          <div>
                            <h3
                              className={`text-lg font-bold font-display transition-colors ${
                                isActive ? "text-primary" : "text-on-surface"
                              }`}
                            >
                              {item.title}
                            </h3>
                            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                              {item.category}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`material-symbols-outlined text-lg transition-all duration-300 ${
                            isActive
                              ? "text-primary translate-x-1"
                              : "text-on-surface-variant/40 group-hover:translate-x-1"
                          }`}
                        >
                          arrow_forward
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Animated Image & Text Overlay Display */}
              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-outline-variant/40 shadow-2xl bg-slate-950">
                  {/* Animated Background Image Overlays */}
                  {ministriesList.map((item, index) => {
                    const isActive = activeMinistryTab === index;
                    return (
                      <div
                        key={item.id}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                          isActive
                            ? "opacity-100 scale-100 z-10"
                            : "opacity-0 scale-105 pointer-events-none z-0"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        {/* Crisp dark vignette overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                        {/* Floating Tag */}
                        <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-white text-xs font-semibold shadow-md">
                          {item.tag}
                        </div>

                        {/* Animated Bottom Text Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 space-y-3 z-20 animate-in slide-in-from-bottom-4 duration-500">
                          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest font-display">
                            <span className="material-symbols-outlined text-base">{item.icon}</span>
                            <span>{item.category}</span>
                          </div>

                          <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">
                            {item.title}
                          </h3>

                          <p className="text-sm text-slate-200 leading-relaxed max-w-xl font-medium">
                            {item.desc}
                          </p>

                          <div className="pt-2">
                            <Link
                              href="/ministries"
                              className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                            >
                              Explore {item.title} &rarr;
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLEEK FULL-BLEED TIMELINE & COUNTDOWN BAR: Join Us This Week */}
        <section className="py-20 md:py-28 px-4 md:px-12 bg-surface-container-low border-t border-outline-variant/30">
          <div className="max-w-7xl mx-auto space-y-16">
            {/* Header & Live Service Ticker */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-outline-variant/30 pb-8 gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-primary/10 text-primary border border-primary/30 rounded-full text-xs font-extrabold uppercase tracking-widest font-display">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Gathering Schedule
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-display tracking-tight">
                  Join Us This Week
                </h2>
              </div>

              {/* Ticker Live Countdown Widget */}
              <div className="bg-slate-950 text-white border border-outline-variant/40 rounded-2xl p-4 md:p-5 flex items-center gap-6 shadow-2xl backdrop-blur-md">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest block font-display">
                    NEXT GATHERING IN
                  </span>
                  <span className="text-xs font-bold text-slate-300">Sunday Service &bull; 8:00 AM</span>
                </div>

                <div className="flex items-center gap-3 text-center font-mono">
                  <div className="bg-slate-900 border border-white/10 px-3 py-1.5 rounded-xl">
                    <span className="text-lg font-black text-primary block">02</span>
                    <span className="text-[9px] text-slate-400 font-sans uppercase">DAYS</span>
                  </div>
                  <span className="text-primary font-bold">:</span>
                  <div className="bg-slate-900 border border-white/10 px-3 py-1.5 rounded-xl">
                    <span className="text-lg font-black text-primary block">14</span>
                    <span className="text-[9px] text-slate-400 font-sans uppercase">HRS</span>
                  </div>
                  <span className="text-primary font-bold">:</span>
                  <div className="bg-slate-900 border border-white/10 px-3 py-1.5 rounded-xl">
                    <span className="text-lg font-black text-primary block">35</span>
                    <span className="text-[9px] text-slate-400 font-sans uppercase">MINS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sleek Horizontal Connected Timeline Track */}
            <div className="relative">
              {/* Timeline Connector Line (Desktop) */}
              <div className="hidden lg:block absolute top-12 left-10 right-10 h-1 bg-gradient-to-r from-primary/20 via-primary/80 to-primary/20 z-0 rounded-full" />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                {timelineSchedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-surface border border-outline-variant/40 hover:border-primary/70 rounded-3xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between space-y-6 group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center shadow-lg font-bold group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                        </div>
                        <span className="text-[10px] font-extrabold text-primary bg-primary/10 border border-primary/30 px-3 py-1 rounded-full uppercase tracking-wider font-display">
                          {item.tag}
                        </span>
                      </div>

                      <div>
                        <span className="text-xs font-black text-primary uppercase tracking-widest block font-display">
                          {item.day} &bull; {item.time}
                        </span>
                        <h3 className="text-2xl font-extrabold text-on-surface font-display group-hover:text-primary transition-colors mt-1">
                          {item.title}
                        </h3>
                        <p className="text-xs font-semibold text-on-surface-variant mt-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                      <span className="text-xs font-bold text-on-surface-variant">
                        {item.lead}
                      </span>
                      <Link
                        href="/locations"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                      >
                        Plan Visit <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footnote Location Banner */}
            <div className="text-center pt-4">
              <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-surface border border-outline-variant/40 px-6 py-4 rounded-2xl shadow-sm">
                <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                <span className="text-xs md:text-sm font-semibold text-on-surface">
                  123 Faith Avenue, Parklands, Cape Town &bull; Doors open 30 mins prior
                </span>
                <Link
                  href="/locations"
                  className="text-xs font-bold text-primary hover:underline uppercase tracking-wider ml-0 sm:ml-2"
                >
                  View All Campuses &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Full Bio Modal */}
      {bioModalOpen && (
        <div className="fixed inset-0 bg-background/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 max-w-2xl w-full shadow-2xl space-y-4 relative">
            <button
              onClick={() => setBioModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-on-surface font-display">Bishop Emmanuel Mensah</h3>
              <p className="text-xs text-primary font-bold uppercase tracking-wider">Senior Pastor &amp; General Overseer</p>
              <div className="w-16 h-1 bg-primary rounded-full" />
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Bishop Emmanuel Mensah is an anointed teacher, author, and conference speaker dedicated to empowering believers globally. For over 20 years, he has led Serious Christian Church in expanding its reach across multiple campus branches.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Video Watch Online Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container border border-outline-variant rounded-2xl p-4 max-w-3xl w-full shadow-2xl space-y-4 relative">
            <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
              <h3 className="text-lg font-bold text-on-surface font-display">SCC Live Service Stream</h3>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Serious Christian Church Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
