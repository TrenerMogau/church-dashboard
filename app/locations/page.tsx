"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function LocationsPage() {
  const [selectedCampus, setSelectedCampus] = useState<string | null>(null);

  const branches = [
    {
      id: "uwc",
      title: "UWC Branch",
      subtitle: "University of the Western Cape",
      icon: "school",
      time: "Sun: 9:00 AM",
      phone: "(555) 234-5601",
      email: "uwc@seriouschristianchurch.org",
      pastor: "Pastor Joshua K.",
      address: "UWC Main Campus, Student Center Hall, Bellville",
      query: "University of the Western Cape, Bellville, Cape Town",
    },
    {
      id: "cput",
      title: "CPUT Branch",
      subtitle: "Cape Peninsula University of Technology",
      icon: "school",
      time: "Sun: 10:30 AM",
      phone: "(555) 234-5602",
      email: "cput@seriouschristianchurch.org",
      pastor: "Min. Kenneth Boateng",
      address: "CPUT Auditorium, Administration Building, Cape Town",
      query: "Cape Peninsula University of Technology, Cape Town",
    },
    {
      id: "uct",
      title: "UCT Branch",
      subtitle: "University of Cape Town",
      icon: "school",
      time: "Sun: 9:30 AM",
      phone: "(555) 234-5603",
      email: "uct@seriouschristianchurch.org",
      pastor: "Pastor Sarah Mensah",
      address: "UCT Upper Campus, Leslie Social Building, Rondebosch",
      query: "University of Cape Town, Rondebosch, Cape Town",
    },
    {
      id: "bellville",
      title: "Bellville Branch",
      subtitle: "Bellville City Center",
      icon: "location_city",
      time: "Sun: 11:00 AM",
      phone: "(555) 234-5604",
      email: "bellville@seriouschristianchurch.org",
      pastor: "Elder Michael Okyere",
      address: "45 Voortrekker Road, Bellville City Center, Cape Town",
      query: "Bellville City Center, Cape Town",
    },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md antialiased selection:bg-primary selection:text-on-primary">
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-12 py-10 md:py-16 flex flex-col gap-12 md:gap-16">
        {/* Header Section */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary border border-primary/30 rounded-full text-xs font-extrabold uppercase tracking-widest font-display">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Our Campus Network
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-display tracking-tight">
            Find Your Nearest <span className="text-primary">Location</span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed font-medium">
            We are planted across Cape Town to equip believers and advance the Kingdom. Join us at any of our campuses for life-transforming worship and biblical teaching.
          </p>
        </section>

        {/* Redesigned Hero Section */}
        <section className="relative w-full min-h-[580px] md:min-h-[640px] rounded-3xl overflow-hidden border border-outline-variant/40 bg-slate-950 shadow-2xl flex flex-col justify-end p-6 md:p-10">
          {/* Map/Satellite Hero Background */}
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwoDRHzu9jpV2joY6Np6m8igQZ06PkmDqZyAVpZb7GkRglW3-UTciMLkQIxlB287qgu_D4_pun_Db4dTncdF8ai85caz0Y0YY4MPD_5ygWAG-ERZAs6aX1D1p_QB439FH5gUyOXHrrSn_ree6HDFZHULIonBDSTqlycaD-23rW7Q2xdhUii89P_6y3PnlW3XsM9m0CyUHSxMJnVeOoPB6_V77YBJ3DJfEzQ6RW82XALRWe5ENgwyuX"
              alt="Cape Town Map Locations"
            />
            {/* Dark gradient overlay for light and dark modes */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40 pointer-events-none" />
          </div>

          {/* Top Location Badge */}
          <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-slate-900/90 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-2xl z-10 text-xs md:text-sm font-bold text-white">
            <span className="material-symbols-outlined text-primary text-xl">map</span>
            <span>Cape Town, South Africa</span>
          </div>

          {/* Floating Headquarters Glass Overlay Card */}
          <div className="relative z-10 w-full max-w-2xl bg-surface-container/95 backdrop-blur-xl border border-outline-variant/40 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/30 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-primary uppercase tracking-widest font-display">
                    Main Headquarters
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
                  Parklands Campus
                </h2>
              </div>
              <span className="text-xs font-bold text-on-surface-variant bg-surface-container-high px-3 py-1.5 rounded-full border border-outline-variant/30">
                Bishop Emmanuel Mensah
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <p className="text-on-surface-variant flex items-start gap-2 leading-relaxed">
                  <span className="material-symbols-outlined text-primary text-lg shrink-0">location_on</span>
                  <span>123 Faith Avenue, Parklands, Cape Town</span>
                </p>
                <p className="text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg shrink-0">call</span>
                  <span>(555) 012-3456</span>
                </p>
                <p className="text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg shrink-0">mail</span>
                  <span>hq@seriouschurch.org</span>
                </p>
              </div>

              <div className="bg-surface-container-high/60 p-3.5 rounded-2xl border border-outline-variant/30 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                  Service Schedule
                </span>
                <div className="text-on-surface font-bold space-y-0.5">
                  <p>Sunday Services: 8:00 AM &amp; 10:00 AM</p>
                  <p>Wednesday Bible Study: 6:30 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/search/?api=1&query=123+Faith+Avenue+Parklands+Cape+Town",
                    "_blank"
                  )
                }
                className="flex-1 bg-primary text-on-primary font-bold text-xs py-3.5 px-6 rounded-xl hover:bg-primary-container transition-all shadow-md flex justify-center items-center gap-2 cursor-pointer active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">directions_car</span>
                Get Directions
              </button>
              <button
                onClick={() => alert("Parklands Sanctuary maps & transit details loaded.")}
                className="bg-surface-container-high border border-outline-variant/40 hover:border-primary text-on-surface font-bold text-xs py-3.5 px-6 rounded-xl transition-all flex justify-center items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">info</span>
                Campus Info
              </button>
            </div>
          </div>
        </section>

        {/* Seamless Blended Branches Section (Spacious 2-Column Grid) */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-outline-variant/30 pb-6 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface font-display tracking-tight">
                University &amp; City Campuses
              </h2>
              <p className="text-sm text-on-surface-variant mt-2 max-w-xl font-medium">
                Explore our ministering locations planted across Cape Town with dedicated pastoral leadership and weekly services.
              </p>
            </div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 self-start md:self-auto font-display">
              <span className="material-symbols-outlined text-base">domain</span>
              4 Campus Locations
            </span>
          </div>

          {/* Spacious Blended 2-Column Campus Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
            {branches.map((branch) => {
              const isSelected = selectedCampus === branch.id;
              return (
                <div
                  key={branch.id}
                  className={`relative pl-8 pr-6 py-6 border-l-4 transition-all duration-300 group rounded-r-3xl ${
                    isSelected
                      ? "border-primary bg-surface-container/40 shadow-xl"
                      : "border-primary/40 hover:border-primary hover:bg-surface-container/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-surface-container-high/40 text-primary flex items-center justify-center border border-outline-variant/30">
                        <span className="material-symbols-outlined text-xl">{branch.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-on-surface group-hover:text-primary transition-colors font-display">
                          {branch.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant font-semibold">{branch.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-primary bg-primary/10 border border-primary/30 px-3 py-1 rounded-full">
                      {branch.time}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs text-on-surface-variant border-t border-outline-variant/20 pt-4">
                    <p className="flex items-start gap-2 leading-relaxed">
                      <span className="material-symbols-outlined text-primary text-base shrink-0">location_on</span>
                      <span>{branch.address}</span>
                    </p>
                    <p className="flex items-center gap-2 font-medium">
                      <span className="material-symbols-outlined text-primary text-base shrink-0">person</span>
                      <span>Pastor: <strong className="text-on-surface">{branch.pastor}</strong></span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                      <p className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-primary text-base shrink-0">call</span>
                        <span>{branch.phone}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-primary text-base shrink-0">mail</span>
                        <span>{branch.email}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 flex items-center justify-between">
                    <button
                      onClick={() =>
                        window.open(
                          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            branch.query
                          )}`,
                          "_blank"
                        )
                      }
                      className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">directions</span>
                      Get Directions
                    </button>

                    <button
                      onClick={() => setSelectedCampus(isSelected ? null : branch.id)}
                      className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      {isSelected ? "Hide Details" : "View Campus Details"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
