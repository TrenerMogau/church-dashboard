"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SermonsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Messages");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Newest First");
  const [isPlayingHero, setIsPlayingHero] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const sermons = [
    {
      id: 1,
      title: "Faith in the Fire",
      speaker: "Bishop Emmanuel Mensah",
      date: "Oct 20, 2024",
      duration: "52:10",
      category: "Sunday Service",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAdY9o2-NAWIYLdZhwJMECnwn55R9CdcZ7mKZPFFB2hjb3dWP2EWngonhEU_0lVHAxRyEdWi6xzFaN9HkkccYdYomhn9GTZZtMAIF-i0u0D2X4GQKacKz593gNcpi81sZzdBCaeWVJknkj_jxvpzeMoxfezzGrDkPMtz90_aHjVKwap7_rCI1Sm_mFlnXYgzHF2GX44q8ZnAigKbNuJ1-mYM748OK0upsDl-o0pwmQu1sPLcYqEERjz",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Navigating Modern Challenges",
      speaker: "Bishop Emmanuel Mensah",
      date: "Oct 16, 2024",
      duration: "48:05",
      category: "Mid-Week",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC307Hub8JaYOm6aKBE-BZPd_wLAQy3mizMvZJGfVBC2-_Dh3L5YpDqAEWKD1KOP-NBDIWNQlJc7onf7DbzsviPaWg5foSaJ1hS2EhIpHGDdDf75O4q1uMS1uWngF0h15oaCZYaQ7nXT5QA2Ud_CiWl9yMHYJKA0JGG5IloO_hX-_C3jJp2GECXWiS3q77SIoMmYgpHVCQUlSuf0E_WympXBD_mL4FxxNIHZaq-48jB6n4afZlg62lt",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 3,
      title: "The Foundation of Wisdom",
      speaker: "Bishop Emmanuel Mensah",
      date: "Oct 13, 2024",
      duration: "1:05:30",
      category: "Teaching Series",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDV4jmxosafG_O9E-DcAmw1-FJw4Cno-cqX6tRYdcEVsyUFCDuUvQW546LknGQEXEkoiIg56lhlJmhrFBMzOXwJXqiNsX6eiZi4NkWq1znSmlRd4qsQjZpLtSpNWOBfbOObKkNCCIfD2xlvulcn2BzXaKC8_qt2nQcBkBmK2nBlAS3s88PFXHp87t9VF29DNR9Z-pve381dhr-tL-tOO86qvIQ2xzMz-tN6q6mGYI0GO1xa2Oa5UpI2",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 4,
      title: "Global Impact Vision",
      speaker: "Bishop Emmanuel Mensah",
      date: "Oct 05, 2024",
      duration: "1:20:15",
      category: "Conventions",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD7QBbp2WK-DgkiLFbnavsvsmVxpkGduUwaAVAdFefU0r2RV5WUcUid9moIi7i9Lytoawopf38vwwe438ELsbXVW1JGY0DjEEdxQekQP5AthJJGdl64s9qTsUg9cjuKPpHvDqI6aDGKH28srzzY6arDs_UhvKFLR1j-4cmsWJ4e-mS2wwvW3xLScHOKPhfiIIxvA3rjH5vqXuGVIeOIEtPpd3q2ToDWlOf5nLZ1vc7x8P9fSUd9OTaq",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
  ];

  const categories = [
    "All Messages",
    "Sunday Service",
    "Mid-Week",
    "Conventions",
    "Teaching Series",
  ];

  const filteredSermons = sermons.filter((sermon) => {
    const matchesCategory =
      selectedCategory === "All Messages" || sermon.category === selectedCategory;
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator
        .share({
          title,
          text: `Watch "${title}" from Serious Christian Church`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Sermon link copied to clipboard!");
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col">
        {/* Hero Section: Latest Sermon */}
        <section className="w-full px-4 md:px-12 py-10 md:py-16 max-w-[1440px] mx-auto border-b border-outline-variant/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-outline-variant/40 group cursor-pointer bg-slate-950 flex items-center justify-center shadow-2xl">
                {isPlayingHero ? (
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                    title="The Power of Perseverance - Bishop Emmanuel Mensah"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    {/* Video Crisp Image without light mode white wash */}
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl5z1zGm20lB-LuTG6BU-zmTiNk0HEfiOwWPExi3F7tUGOfyEVofweMM3nvAJY3oExIzgl7IJbP6llLyNcFYqANuSWvS7V1lgwz776gTp4EXuMx8dqq2KfVfUbTFF3y9nxieO8QbF-FbU2_iaM2yVAhXNo5lOT89rkjX_HXQ00AlmKkXxkWAwDgYZzQfOcQbBuoWlGAhgB08JbKYnj8Z-1BH19IrCG4J7p2kOmiFRPPaXJLA2HIifJ"
                      alt="The Power of Perseverance Thumbnail"
                      className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

                    {/* Play Button Overlay */}
                    <div
                      onClick={() => setIsPlayingHero(true)}
                      className="absolute inset-0 flex items-center justify-center z-10"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center backdrop-blur-sm group-hover:bg-primary-container transition-all shadow-[0_0_25px_rgba(242,202,80,0.4)] group-hover:scale-110 transform">
                        <span
                          className="material-symbols-outlined text-on-primary text-4xl ml-1 fill"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                      <span className="bg-slate-900/90 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        Live Stream
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center h-full gap-6 pt-4 lg:pt-0">
              <div>
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <span className="material-symbols-outlined text-xl">star</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary font-display">
                    Latest Sermon
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-2 font-display">
                  The Power of Perseverance
                </h1>
                <p className="text-lg text-on-surface-variant font-semibold mb-4">
                  Bishop Emmanuel Mensah
                </p>

                <div className="flex items-center gap-4 text-on-surface-variant text-sm font-semibold mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-lg">calendar_today</span>
                    October 27, 2024
                  </div>
                  <div className="w-1 h-1 rounded-full bg-outline-variant" />
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    45:20
                  </div>
                </div>
              </div>

              <p className="text-sm text-on-surface-variant border-l-2 border-primary pl-4 leading-relaxed font-medium">
                In this powerful message, Bishop Mensah explores the biblical foundation of steadfast faith in the face of modern challenges, delivering practical insights for spiritual resilience.
              </p>

              <div className="flex gap-4 mt-2">
                <button
                  onClick={() => handleShare("The Power of Perseverance")}
                  className="flex-1 bg-surface-container-high hover:bg-surface-bright border border-outline-variant/40 text-on-surface text-sm font-bold py-2.5 rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <span className="material-symbols-outlined text-lg">share</span>
                  Share
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sermon Archive Section */}
        <section className="w-full px-4 md:px-12 py-10 max-w-[1440px] mx-auto flex-grow flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-primary tracking-widest uppercase font-display">
                  Library
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface font-display">
                  Sermon Archive
                </h2>
              </div>

              {/* Styled Responsive Sort Selector */}
              <div className="flex items-center gap-2 text-on-surface-variant text-xs md:text-sm font-semibold bg-surface-container-low border border-outline-variant/40 px-3.5 py-2 rounded-xl">
                <span className="material-symbols-outlined text-primary text-base">sort</span>
                <span className="text-on-surface-variant">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-on-surface font-bold cursor-pointer text-xs md:text-sm focus:outline-none"
                >
                  <option className="bg-surface text-on-surface">Newest First</option>
                  <option className="bg-surface text-on-surface">Most Popular</option>
                  <option className="bg-surface text-on-surface">Series Order</option>
                </select>
              </div>
            </div>

            {/* Ultra-Responsive Glassmorphic Filter & Search Bar */}
            <div className="bg-surface-container-low border border-outline-variant/40 p-4 md:p-6 rounded-2xl flex flex-col gap-5 shadow-xl">
              {/* Search Bar Row */}
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-xl pointer-events-none">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by sermon title, speaker, or category..."
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl py-3.5 pl-12 pr-10 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm focus:outline-none shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">close</span>
                  </button>
                )}
              </div>

              {/* Category Filter Pills (Fluid Wrapping & Smooth Mobile Scroll) */}
              <div className="flex items-center justify-between gap-4 pt-1 border-t border-outline-variant/20">
                <div className="flex gap-2 overflow-x-auto w-full py-1 scrollbar-thin scrollbar-thumb-outline-variant">
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-primary text-on-primary shadow-md scale-102"
                            : "bg-surface-container-high/60 hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/30"
                        }`}
                      >
                        {isSelected && (
                          <span className="material-symbols-outlined text-sm">check</span>
                        )}
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Results Counter */}
                <div className="hidden sm:block text-xs font-semibold text-on-surface-variant whitespace-nowrap shrink-0">
                  {filteredSermons.length} {filteredSermons.length === 1 ? "sermon" : "sermons"}
                </div>
              </div>
            </div>
          </div>

          {/* Sermon Grid with High-Contrast Crisp Image Rendering */}
          {filteredSermons.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSermons.map((sermon) => (
                <div
                  key={sermon.id}
                  onClick={() => setActiveVideoUrl(sermon.videoUrl)}
                  className="group flex flex-col gap-3 cursor-pointer"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-outline-variant/30 bg-slate-950 shadow-lg">
                    {/* Crisp image tag without light mode white wash */}
                    <img
                      src={sermon.image}
                      alt={sermon.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

                    <div className="absolute bottom-2.5 right-2.5 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded text-xs font-bold text-white border border-white/20">
                      {sermon.duration}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform">
                        <span
                          className="material-symbols-outlined text-on-primary text-3xl ml-1 fill"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1 font-display">
                      {sermon.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-medium">{sermon.speaker}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] font-bold text-outline-variant uppercase tracking-wider">
                        {sermon.date}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-outline-variant/30" />
                      <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {sermon.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-surface-container-low border border-outline-variant/30 rounded-2xl space-y-3">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant">search_off</span>
              <h3 className="text-lg font-bold text-on-surface font-display">No sermons found</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                No messages match &quot;{searchQuery}&quot; in {selectedCategory}. Try resetting your search query or filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Messages");
                }}
                className="mt-2 text-xs font-bold text-primary bg-primary/10 border border-primary/30 hover:bg-primary/20 px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}

          <div className="flex justify-center mt-6">
            <button
              onClick={() => alert("All available sermons loaded.")}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold text-sm px-8 py-3 rounded-full transition-all shadow-lg flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span className="material-symbols-outlined">expand_more</span>
              Load More Sermons
            </button>
          </div>
        </section>

        {/* Video Player Modal */}
        {activeVideoUrl && (
          <div className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl bg-surface-container border border-outline-variant rounded-2xl p-4 shadow-2xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
                <h3 className="text-lg font-bold text-on-surface font-display">Playing Sermon</h3>
                <button
                  onClick={() => setActiveVideoUrl(null)}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer p-1"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                <iframe
                  className="w-full h-full"
                  src={`${activeVideoUrl}?autoplay=1`}
                  title="Sermon Video Player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section className="w-full px-4 md:px-12 py-8 my-8 max-w-[1440px] mx-auto">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            {/* Abstract subtle background element */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col gap-2 z-10 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
                Never Miss a Message
              </h2>
              <p className="text-sm text-on-surface-variant max-w-lg leading-relaxed">
                Join our digital congregation. Subscribe to our YouTube channel for weekly sermons, exclusive teachings, and live event streams.
              </p>
            </div>

            <div className="z-10">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FF0000] hover:bg-[#CC0000] text-white font-bold text-sm px-6 py-3 rounded-full transition-all flex items-center gap-2 shadow-md active:scale-95"
              >
                <span
                  className="material-symbols-outlined text-xl fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  smart_display
                </span>
                Subscribe to our YouTube Channel
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
