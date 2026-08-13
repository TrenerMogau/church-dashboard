"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ChevronDown,
  Bell,
  Sun,
  Moon,
  LogOut,
  Sparkles,
  Check,
  X,
  Building2,
  LayoutDashboard,
  ShieldCheck,
  Settings,
  BookOpen,
  MapPin,
  Home,
  Lock,
  ArrowRight,
  Users,
  CheckSquare,
  CreditCard,
  Calendar,
  FolderOpen,
  BarChart3,
  User,
  GraduationCap,
  Menu,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface AdminHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCampus: string;
  setSelectedCampus: (campus: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onMobileMenuClick: () => void;
}

export default function AdminHeader({
  searchQuery,
  setSearchQuery,
  selectedCampus,
  setSelectedCampus,
  isDarkMode,
  toggleDarkMode,
  onMobileMenuClick,
}: AdminHeaderProps) {
  const router = useRouter();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");

  // Exact same branches as public /locations page
  const campusDetails = [
    {
      name: "Parklands HQ Campus",
      subtitle: "Main Headquarters • Bishop E. Mensah",
      address: "123 Faith Avenue, Parklands, Cape Town",
      isHq: true,
    },
    {
      name: "UWC Branch",
      subtitle: "University of the Western Cape • Pastor Joshua K.",
      address: "Student Center Hall, Bellville",
      isHq: false,
    },
    {
      name: "CPUT Branch",
      subtitle: "Cape Peninsula Univ of Tech • Min. Kenneth B.",
      address: "Administration Building, Cape Town",
      isHq: false,
    },
    {
      name: "UCT Branch",
      subtitle: "University of Cape Town • Pastor Sarah Mensah",
      address: "Leslie Social Building, Rondebosch",
      isHq: false,
    },
    {
      name: "Bellville Branch",
      subtitle: "Bellville City Center • Elder Michael Okyere",
      address: "45 Voortrekker Road, Bellville",
      isHq: false,
    },
  ];

  const notifications = [
    { id: 1, title: "New Member Registered", time: "5 mins ago", desc: "Kwame Nkrumah joined Youth Ministry", unread: true },
    { id: 2, title: "Sunday Tithes Recorded", time: "2 hours ago", desc: "R 45,200 deposited into Main Sanctuary fund", unread: true },
    { id: 3, title: "Volunteer Request Approved", time: "1 day ago", desc: "Sarah Jenkins approved 4 usher applications", unread: false },
  ];

  // All Church Pages for Search
  const searchPagesData = [
    {
      title: "Dashboard Overview",
      category: "Admin Portal",
      description: "Church metrics, tithes summary, activity logs, and schedule.",
      link: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Administrator User Profile",
      category: "Admin Portal",
      description: "Bishop Mensah profile credentials, supervised campuses, and 2FA.",
      link: "/admin/profile",
      icon: User,
    },
    {
      title: "Ministries & Groups",
      category: "Admin Portal",
      description: "Manage worship teams, youth ministry, ushering, and group leaders.",
      link: "/admin/ministries",
      icon: Building2,
    },
    {
      title: "Membership Directory & Pastor Profiles",
      category: "Admin Portal",
      description: "Congregation roster, pastor profiles, contact info, and campus details.",
      link: "/admin/members",
      icon: Users,
    },
    {
      title: "Attendance Log",
      category: "Admin Portal",
      description: "Sunday service headcount, service capacity benchmarks, and visitor logs.",
      link: "/admin/attendance",
      icon: CheckSquare,
    },
    {
      title: "Giving & Tithes",
      category: "Admin Portal",
      description: "Financial ledger, building fund pledges, and tithe statements.",
      link: "/admin/tithes",
      icon: CreditCard,
    },
    {
      title: "Events & Services",
      category: "Admin Portal",
      description: "Schedule services, youth encounters, and sanctuary conferences.",
      link: "/admin/events",
      icon: Calendar,
    },
    {
      title: "Resources & Downloads",
      category: "Admin Portal",
      description: "Shared ministry documents, order of service templates, and media packs.",
      link: "/admin/resources",
      icon: FolderOpen,
    },
    {
      title: "Reports & Executive Analytics",
      category: "Admin Portal",
      description: "Financial auditing, growth metrics, and department expense charts.",
      link: "/admin/reports",
      icon: BarChart3,
    },
    {
      title: "Portal System Settings",
      category: "Admin Portal",
      description: "Configure church portal branding, security 2FA, and campus defaults.",
      link: "/admin/settings",
      icon: Settings,
    },
    {
      title: "Sermons & Audio Media",
      category: "Public Website",
      description: "Listen to Sunday sermons, audio podcasts, and video teachings.",
      link: "/sermons",
      icon: BookOpen,
    },
    {
      title: "Campus Locations & Directions",
      category: "Public Website",
      description: "View Parklands HQ, UWC, CPUT, UCT, and Bellville branch details.",
      link: "/locations",
      icon: MapPin,
    },
    {
      title: "Public Church Home Page",
      category: "Main Website",
      description: "Main sanctuary landing page, mission statement, and service times.",
      link: "/",
      icon: Home,
    },
    {
      title: "Administrator Portal Login",
      category: "Authentication",
      description: "Access secure admin portal login and credentials.",
      link: "/login",
      icon: Lock,
    },
  ];

  // Listen for Cmd+K or Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredPagesResults = searchPagesData.filter(
    (page) =>
      page.title.toLowerCase().includes(localSearch.toLowerCase()) ||
      page.description.toLowerCase().includes(localSearch.toLowerCase()) ||
      page.category.toLowerCase().includes(localSearch.toLowerCase())
  );

  const handleSignOut = () => {
    alert("Signed out successfully from Administrator Portal.");
    router.push("/login");
  };

  return (
    <header className="bg-surface dark:bg-surface-dim border-b border-outline-variant/20 sticky top-0 z-30 w-full shadow-sm flex justify-between items-center h-16 px-3 sm:px-5 md:px-8 transition-colors gap-2">
      {/* Left: hamburger (mobile only) + branch switcher */}
      <div className="flex items-center gap-2 min-w-0">
        {/* Mobile hamburger — ALWAYS shown on mobile */}
        <button
          onClick={onMobileMenuClick}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors cursor-pointer shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className="flex items-center gap-2 px-2.5 py-1.5 border border-outline-variant/25 hover:border-primary/60 rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-all duration-200 text-on-surface font-bold text-xs shadow-xs hover:shadow-md cursor-pointer active:scale-95 group max-w-[160px] sm:max-w-none">
                <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-all duration-200">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <span className="hidden sm:inline truncate max-w-[130px] group-hover:text-primary transition-colors">
                  {selectedCampus}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary shrink-0" />
              </button>
            }
          />
          <DropdownMenuContent align="start" className="w-80 p-2 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-2xl space-y-1">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-widest text-primary flex items-center gap-1.5 border-b border-outline-variant/15 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Campus Network Locations
              </DropdownMenuLabel>
              {campusDetails.map((c) => (
                <DropdownMenuItem
                  key={c.name}
                  onClick={() => setSelectedCampus(c.name)}
                  className={`p-2.5 rounded-xl transition-all duration-150 flex items-center justify-between cursor-pointer group ${
                    selectedCampus === c.name
                      ? "bg-primary-container/20 border border-primary/30"
                      : "hover:bg-surface-container-high hover:border border-transparent"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0 flex-1 pr-2">
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xs font-bold truncate ${selectedCampus === c.name ? "text-primary" : "text-on-surface group-hover:text-primary"}`}>
                        {c.name}
                      </h4>
                      {c.isHq && (
                        <Badge variant="default" className="text-[9px] px-1.5 py-0">
                          HQ
                        </Badge>
                      )}
                    </div>
                    <p className="text-[10px] text-on-surface-variant font-medium truncate">
                      {c.subtitle}
                    </p>
                  </div>

                  {selectedCampus === c.name && (
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 ml-2">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right Controls Area: Compact Search Trigger, Theme, Notifications & User Avatar */}
      <div className="flex items-center gap-3">
        {/* Compact Page Search Trigger Button */}
        <button
          onClick={() => setSearchModalOpen(true)}
          className="h-9 px-3.5 flex items-center gap-2 rounded-xl border border-outline-variant/20 hover:border-primary/50 bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-all duration-200 shadow-xs cursor-pointer active:scale-95 group"
          title="Search Pages & Routes (⌘K)"
        >
          <Search className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span className="hidden sm:inline-block text-xs font-semibold">Search Pages...</span>
          <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border border-outline-variant/20 bg-surface px-1.5 font-mono text-[10px] font-bold text-on-surface-variant/70 shadow-xs">
            ⌘K
          </kbd>
        </button>

        {/* Light/Dark Mode Toggle Button */}
        <button
          onClick={toggleDarkMode}
          className="w-9 h-9 text-on-surface-variant hover:text-primary transition-all duration-200 rounded-xl hover:bg-surface-container-high hover:border-primary/50 border border-outline-variant/20 shadow-xs cursor-pointer active:scale-95 flex items-center justify-center bg-surface-container-low group"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4 text-amber-400 transition-transform group-hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-slate-700 transition-transform group-hover:-rotate-12" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                className="w-9 h-9 text-on-surface-variant hover:text-primary transition-all duration-200 rounded-xl hover:bg-surface-container-high hover:border-primary/50 border border-outline-variant/20 shadow-xs cursor-pointer relative active:scale-95 flex items-center justify-center bg-surface-container-low group"
                title="Notifications"
              >
                <Bell className="w-4 h-4 transition-transform group-hover:rotate-12" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
              </button>
            }
          />
          <DropdownMenuContent align="end" className="w-80 p-4 border border-outline-variant/30 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-on-surface font-display flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Notifications
              </h4>
              <Badge variant="outline" className="text-[10px] text-primary border-primary/30 bg-primary/10">
                2 Unread
              </Badge>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 rounded-xl border transition-all duration-150 ${
                    n.unread
                      ? "bg-primary/5 border-primary/20 hover:bg-primary/10"
                      : "bg-surface-container-low/50 border-transparent hover:bg-surface-container-low"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-on-surface">{n.title}</h5>
                    <span className="text-[10px] font-medium text-on-surface-variant">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 font-medium">{n.desc}</p>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Avatar Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full border border-outline-variant/20 hover:border-primary/50 bg-surface-container-low hover:bg-surface-container-high transition-all duration-200 cursor-pointer shadow-xs active:scale-95 group">
                <Avatar className="h-7 w-7 border border-primary/40 group-hover:scale-105 transition-transform">
                  <AvatarImage
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWEtcFfO-91YjpBkczrlD_nFNBgc04KjWfeCMGm_bX21zVTvXTbNb1OnDZ4-KCObiVb7Yk6wPThiPPTMT_JIG2dRHbCSgFdt_K423aUzc_CLFSWh2w1wIs9Um6fJheBnIBmxDIQWIXKNWBFZb_iTq33Wd1ghRoTVuy-ZzrxdEbUj3rkGfRAXTSYkP1Zrz6vHdqPKMp_TU7t5L-ObcOF3ZN1w_GutKkdguAK9DV3mRLBrx3xEiAVYS"
                    alt="Bishop E. Mensah"
                  />
                  <AvatarFallback className="text-[10px] font-bold">EM</AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline-block text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                  Bishop Mensah
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            }
          />

          <DropdownMenuContent align="end" className="w-64 p-3 border border-outline-variant/30 space-y-3">
            {/* User Profile Header */}
            <div
              onClick={() => router.push("/admin/profile")}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/40 cursor-pointer transition-colors"
            >
              <Avatar className="h-10 w-10 border border-primary/40">
                <AvatarImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWEtcFfO-91YjpBkczrlD_nFNBgc04KjWfeCMGm_bX21zVTvXTbNb1OnDZ4-KCObiVb7Yk6wPThiPPTMT_JIG2dRHbCSgFdt_K423aUzc_CLFSWh2w1wIs9Um6fJheBnIBmxDIQWIXKNWBFZb_iTq33Wd1ghRoTVuy-ZzrxdEbUj3rkGfRAXTSYkP1Zrz6vHdqPKMp_TU7t5L-ObcOF3ZN1w_GutKkdguAK9DV3mRLBrx3xEiAVYS"
                  alt="Bishop E. Mensah"
                />
                <AvatarFallback className="text-xs font-bold">EM</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-on-surface truncate">Bishop E. Mensah</h4>
                <p className="text-[10px] text-primary font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-primary shrink-0" />
                  General Overseer
                </p>
                <p className="text-[10px] text-on-surface-variant truncate">admin@seriouschurch.org</p>
              </div>
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuGroup className="space-y-1">
              <DropdownMenuItem onClick={() => router.push("/admin/profile")}>
                <User className="w-4 h-4 text-primary shrink-0" />
                <span>My Admin Profile</span>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => router.push("/admin/dashboard")}>
                <LayoutDashboard className="w-4 h-4 text-primary shrink-0" />
                <span>Dashboard Overview</span>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => router.push("/admin/ministries")}>
                <Building2 className="w-4 h-4 text-primary shrink-0" />
                <span>Ministries &amp; Groups</span>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => router.push("/admin/settings")}>
                <Settings className="w-4 h-4 text-primary shrink-0" />
                <span>Account Settings</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Sign Out of Portal</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Command Palette Search Dialog */}
      <Dialog open={searchModalOpen} onOpenChange={(open) => { setSearchModalOpen(open); if (!open) setLocalSearch(""); }}>
        <DialogContent className="sm:max-w-xl p-0 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden">
          <DialogTitle className="sr-only">Search</DialogTitle>

          {/* Input bar */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
            <Search className="w-4 h-4 text-muted-foreground shrink-0" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search pages, sections, settings…"
              className="flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none"
              autoFocus
            />
            {localSearch ? (
              <button
                onClick={() => setLocalSearch("")}
                className="w-6 h-6 flex items-center justify-center rounded-md bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex h-5 items-center px-1.5 rounded border border-border bg-muted font-mono text-[10px] text-muted-foreground shrink-0">
                ⌘K
              </kbd>
            )}
          </div>

          {/* Results list */}
          <div className="max-h-[380px] overflow-y-auto py-2">
            {localSearch === "" ? (
              <div>
                <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Quick Access</p>
                {[
                  { title: "Dashboard Overview", link: "/admin/dashboard", icon: LayoutDashboard },
                  { title: "Membership Directory", link: "/admin/members", icon: Users },
                  { title: "Giving & Tithes", link: "/admin/tithes", icon: CreditCard },
                  { title: "Events & Services", link: "/admin/events", icon: Calendar },
                  { title: "My Profile", link: "/admin/profile", icon: User },
                  { title: "Portal Settings", link: "/admin/settings", icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.link}
                      href={item.link}
                      onClick={() => { setSearchModalOpen(false); setLocalSearch(""); }}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors group cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors flex-1">{item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>
            ) : filteredPagesResults.length > 0 ? (
              (() => {
                const groups = filteredPagesResults.reduce<Record<string, typeof filteredPagesResults>>((acc, page) => {
                  if (!acc[page.category]) acc[page.category] = [];
                  acc[page.category].push(page);
                  return acc;
                }, {});
                return Object.entries(groups).map(([category, pages]) => (
                  <div key={category}>
                    <p className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{category}</p>
                    {pages.map((page, idx) => {
                      const Icon = page.icon;
                      return (
                        <Link
                          key={idx}
                          href={page.link}
                          onClick={() => { setSearchModalOpen(false); setLocalSearch(""); }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors group cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">{page.title}</p>
                            <p className="text-[11px] text-muted-foreground truncate">{page.description}</p>
                          </div>
                          <span className="text-[10px] font-mono text-muted-foreground/50 shrink-0 hidden sm:block">{page.link}</span>
                        </Link>
                      );
                    })}
                  </div>
                ));
              })()
            ) : (
              <div className="py-14 text-center">
                <Search className="w-8 h-8 mx-auto mb-2 text-muted-foreground/30" />
                <p className="text-sm font-bold text-foreground">No results for &ldquo;{localSearch}&rdquo;</p>
                <p className="text-xs text-muted-foreground mt-1">Try searching for Dashboard, Members, or Tithes</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-border px-4 py-2 bg-muted/20">
            <span className="text-[10px] text-muted-foreground">
              {localSearch === "" ? "6 quick links" : `${filteredPagesResults.length} result${filteredPagesResults.length !== 1 ? "s" : ""}`}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <kbd className="px-1 py-0.5 rounded border border-border bg-card font-mono text-[10px]">ESC</kbd>
              to close
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
