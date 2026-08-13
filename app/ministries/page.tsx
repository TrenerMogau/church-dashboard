"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MinistriesPage() {
  const featuredMinistries = [
    {
      id: "01",
      title: "Worship Team",
      category: "Music & Jesus Encounter Service",
      icon: "mic",
      description:
        "Leading the congregation into deep, authentic encounters with God through spirit-filled musical worship, vocal excellence, and praise during all weekly services.",
      image: "/worship-team.png",
      schedule: "Rehearsals & Service: Sundays & Thursdays",
    },
    {
      id: "02",
      title: "Dancing Stars",
      category: "Youth & Performance",
      icon: "celebration",
      description:
        "Our dynamic youth and dance ministry expressing reverent worship through movement, choreography, and artistic expression.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAHd-tT0w2nO4yeVd0xcjBdAcHdsRODahcwIt90X6fecrj3L0USBNtuKhGgk-dmsFioM3II8eRyLQWfz4eYQHq5dC3HXOEhsDOkVDXY9_yj_sLKs0omswmD07ceIgvZi236nhFCqtGEgQIUNLO1kPMbtg7QM7vvII3hV5R4X2R1ozG_hzvDGGApe9wpsyA13bsvcJ9cOT5K9Oz7bjfFJxr6RJrRwDveKNDQNjXTtIxVEX-hdejCuo1vCYHOtzlTCH4ozQ",
      schedule: "Rehearsals: Saturdays at 3:00 PM",
    },
    {
      id: "03",
      title: "Kids Ministry",
      category: "Children's Church",
      icon: "child_care",
      description:
        "Providing a safe, joyful, and foundational environment for children to discover God's Word at their level during Sunday services.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCy_pBcT3ROHk6G_Xdm8PH8uGEQsnIdomGDrFj7WKHvzCzke4Tkt8VJlb9V-ZI9hhn9R5tcH6ycmA5p_MQW1YVZtjrWDi26WvyJDHUFfE3l9P-37rzK0HmSSNGdW4OgOEvruhTJqDyPJghA8nZxeBJu0bLatYkVY6fsD0ZsTJJ2c9uGFQ_aI05iKT9wkbLBu30yqWvw-9OyhqmsDUVKbOzoGyB9YHBeehKo-FUzaH1LRpMxaxZY3rQDB23sSsuoBpA36g",
      schedule: "Sundays at 8:00 AM & 10:00 AM",
    },
  ];

  const standardMinistries = [
    {
      title: "Worship Singers",
      tag: "Vocal Ministry",
      icon: "lyrics",
      desc: "Vocalists dedicated to leading the congregation in praise and adoration.",
    },
    {
      title: "Choristers",
      tag: "Choir Ministry",
      icon: "queue_music",
      desc: "Our choir ministering through classic and contemporary choral arrangements.",
    },
    {
      title: "Airport Stars Ushers",
      tag: "Hospitality & Protocol",
      icon: "front_hand",
      desc: "Ensuring a warm, orderly, and welcoming environment during all church gatherings.",
    },
    {
      title: "Shepherds Pastoral Care",
      tag: "Congregational Care",
      icon: "diversity_1",
      desc: "Dedicated leaders providing spiritual guidance, counseling, and prayer support.",
    },
    {
      title: "Anagkazo Training",
      tag: "Evangelism & Missions",
      icon: "menu_book",
      desc: "Intensive training focused on equipping members for soul-winning and field outreach.",
    },
    {
      title: "Keepers of the Flame",
      tag: "Women's Ministry",
      icon: "local_fire_department",
      desc: "Fostering deep spiritual growth, fellowship, and intercessory prayer among women.",
    },
    {
      title: "Healing Jesus Outreach",
      tag: "Community Health & Support",
      icon: "volunteer_activism",
      desc: "Bringing God's healing power and practical aid to communities outside the church walls.",
    },
  ];

  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col relative z-0">
        {/* Hero Section */}
        <section className="relative pt-10 pb-20 md:pb-28 px-4 md:px-12 overflow-hidden border-b border-outline-variant/30">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

          <div className="max-w-[1440px] mx-auto relative z-10 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest font-display">
                <span className="w-8 h-[1px] bg-primary" />
                Lay Ministry Philosophy
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-display leading-tight">
                Every Member <br />
                <span className="text-primary">A Minister</span>
              </h1>

              <p className="text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed font-medium">
                At Serious Christian Church, we believe that the work of the ministry is not reserved for a select few, but is the calling of every believer. Discover, develop, and deploy your God-given talents to serve His kingdom.
              </p>
            </div>

            <div className="md:col-span-5 relative mt-6 md:mt-0">
              <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-outline-variant/40 relative shadow-2xl bg-slate-950">
                <img
                  className="w-full h-full object-cover opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-700 ease-in-out"
                  alt="Serious Christian Church Worship Team"
                  src="/worship-team.png"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                {/* Floating Stat Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-surface-container/95 backdrop-blur-md border border-outline-variant/40 rounded-2xl p-4 flex items-center justify-between shadow-xl">
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">
                      Jesus Encounter Service
                    </p>
                    <p className="text-xl font-extrabold text-primary font-display">Worship Team</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-xl">mic</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fresh Stylish Editorial Ministries Section (No Cards) */}
        <section className="py-16 md:py-24 px-4 md:px-12 bg-surface relative">
          <div className="max-w-[1440px] mx-auto space-y-16">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/30 pb-8">
              <div className="space-y-2">
                <span className="text-xs font-bold text-primary uppercase tracking-widest font-display">
                  Kingdom Service
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-display tracking-tight">
                  Our Ministries
                </h2>
                <p className="text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed font-medium">
                  Explore the avenues where you can serve, connect, and grow. Click any ministry to get involved.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => alert("Please contact the ministry department to get involved!")}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-bold text-xs hover:bg-primary-container transition-all shadow-md cursor-pointer active:scale-95 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">person_add</span>
                  Join a Ministry
                </button>
              </div>
            </div>

            {/* Featured Ministries: Editorial Showcase Blocks */}
            <div className="space-y-16">
              {featuredMinistries.map((min, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={min.id}
                    className={`flex flex-col ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    } items-center gap-8 lg:gap-16 border-b border-outline-variant/20 pb-16 group`}
                  >
                    {/* Image Block */}
                    <div className="w-full lg:w-1/2 aspect-[16/10] rounded-3xl overflow-hidden relative shadow-2xl bg-slate-950">
                      <img
                        src={min.image}
                        alt={min.title}
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />
                      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-white text-xs font-mono font-bold">
                        MINISTRY {min.id}
                      </div>
                    </div>

                    {/* Editorial Content Block */}
                    <div className="w-full lg:w-1/2 space-y-5">
                      <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                        <span className="material-symbols-outlined text-lg">{min.icon}</span>
                        <span>{min.category}</span>
                      </div>

                      <h3 className="text-3xl md:text-4xl font-extrabold text-on-surface font-display group-hover:text-primary transition-colors">
                        {min.title}
                      </h3>

                      <p className="text-base text-on-surface-variant leading-relaxed font-medium">
                        {min.description}
                      </p>

                      <div className="pt-2 flex items-center justify-between border-t border-outline-variant/20">
                        <span className="text-xs font-semibold text-on-surface-variant/80">
                          {min.schedule}
                        </span>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`${min.title} - ${min.schedule}`);
                          }}
                          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group/link"
                        >
                          Ministry Details
                          <span className="material-symbols-outlined text-base group-hover/link:translate-x-1 transition-transform">
                            arrow_forward
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Standard Ministries: Borderless Stylish List Grid */}
            <div className="pt-6 space-y-8">
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                <h3 className="text-2xl font-bold text-on-surface font-display">
                  More Areas to Serve &amp; Grow
                </h3>
                <span className="text-xs font-bold text-primary uppercase tracking-widest font-display">
                  {standardMinistries.length} Additional Ministries
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {standardMinistries.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 py-4 border-l-2 border-primary/30 hover:border-primary hover:bg-surface-container/20 rounded-r-2xl transition-all duration-300 group flex flex-col justify-between space-y-3 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">
                          {item.icon}
                        </span>
                        <span className="text-[10px] font-bold text-on-surface-variant/70 uppercase tracking-widest">
                          {item.tag}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors font-display">
                        {item.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <span className="text-xs font-bold text-primary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Explore <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
