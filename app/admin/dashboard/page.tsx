"use client";

import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Users,
  UserCheck,
  BarChart2,
  CalendarDays,
  TrendingUp,
  ChevronRight,
  Clock,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────
const growthData = [
  { month: "Feb", members: 980 },
  { month: "Mar", members: 1050 },
  { month: "Apr", members: 1100 },
  { month: "May", members: 1130 },
  { month: "Jun", members: 1160 },
  { month: "Jul", members: 1210 },
  { month: "Aug", members: 1240 },
];

const ministryPie = [
  { name: "Small Groups", value: 45, color: "#b8960c" },
  { name: "Youth Ministry", value: 30, color: "#d1d5db" },
  { name: "Other", value: 25, color: "#e5e7eb" },
];

const registrations = [
  { name: "Thabo Mokoena", date: "Aug 8", campus: "UCT Branch", avatar: "TM" },
  { name: "Elena Rodriguez", date: "Aug 7", campus: "Parklands HQ", avatar: "ER" },
  { name: "Kwame Nkrumah", date: "Aug 6", campus: "UWC Branch", avatar: "KN" },
  { name: "Nomvula Dlamini", date: "Aug 5", campus: "Bellville", avatar: "ND" },
];

const upcomingEvents = [
  { title: "Midweek Prayer & Fasting", date: "Wed, Aug 13", time: "18:30", campus: "Parklands HQ" },
  { title: "Youth Encounter Night", date: "Fri, Aug 15", time: "19:00", campus: "Youth Center" },
  { title: "Sunday Celebration", date: "Sun, Aug 17", time: "09:00", campus: "All Campuses" },
  { title: "Leadership Summit", date: "Sat, Aug 23", time: "09:00", campus: "Parklands HQ" },
];

// ── Helpers ─────────────────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

// ── Donut center text — uses % cx/cy so it always centres ───────────────
function DonutCenter({ cx, cy }: { cx?: number; cy?: number }) {
  if (!cx || !cy) return null;
  return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
      <tspan x={cx} dy="-0.35em" fontSize="22" fontWeight="900" fill="currentColor">85</tspan>
      <tspan x={cx} dy="1.4em" fontSize="9" fontWeight="600" fill="#94a3b8">Total Groups</tspan>
    </text>
  );
}

// ── Page ────────────────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const greeting = getGreeting();
  const today = new Date().toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const statCards = [
    { label: "TOTAL MEMBERS", value: "2,450", icon: Users, badge: null, href: "/admin/members" },
    { label: "ACTIVE MEMBERS", value: "1,150", icon: UserCheck, badge: "+5%", href: "/admin/members" },
    { label: "ATTENDANCE RATE", value: "92%", icon: BarChart2, badge: null, href: "/admin/attendance" },
    { label: "UPCOMING EVENTS", value: "4", icon: CalendarDays, badge: null, href: "/admin/events" },
  ];

  return (
    <div className="max-w-[1200px] mx-auto space-y-5 pb-8">

      {/* ── Hero Welcome + Verse ─────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-5 py-5 sm:px-7 sm:py-7">
        {/* Watermark cross — hidden on mobile to keep clean */}
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.05] select-none hidden sm:block">
          <svg width="120" height="120" viewBox="0 0 160 160" fill="currentColor" className="text-primary">
            <rect x="68" y="0" width="24" height="160" rx="12"/>
            <rect x="0" y="56" width="160" height="24" rx="12"/>
          </svg>
        </div>

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          {/* Greeting */}
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary/80">{today}</p>
            <h1 className="text-xl sm:text-2xl md:text-[2rem] font-black text-foreground font-display leading-tight">
              {greeting}, <span className="text-primary">Bishop Mensah</span> 🙏
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
              Here is the overview of your ministry today.
            </p>
          </div>

          {/* Vertical divider — only on desktop */}
          <div className="hidden md:block w-px h-16 bg-border/60 shrink-0" />

          {/* Bible verse */}
          <div className="flex-1 md:max-w-[320px] relative pl-5">
            <span className="absolute -top-2 left-0 text-5xl font-black text-primary/15 leading-none select-none font-serif">&ldquo;</span>
            <p className="text-xs sm:text-sm font-semibold text-foreground/90 leading-relaxed italic">
              Trust in the Lord with all your heart, and do not lean on your own understanding.
              In all your ways acknowledge Him, and He will make your paths straight.
            </p>
            <p className="text-[11px] font-bold text-primary mt-1.5">— Proverbs 3:5–6</p>
          </div>
        </div>
      </div>

      {/* ── Stat Cards ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} href={s.href}>
              <Card className="hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer group h-full">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <p className="text-[9px] sm:text-[10px] font-bold text-muted-foreground tracking-widest leading-tight">{s.label}</p>
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary/60 shrink-0" />
                  </div>
                  <div className="flex items-end gap-1.5 flex-wrap">
                    <p className="text-xl sm:text-2xl md:text-3xl font-black text-foreground font-display leading-none">{s.value}</p>
                    {s.badge && (
                      <Badge variant="default" className="mb-0.5 text-[9px] sm:text-[10px] bg-emerald-500/15 text-emerald-600 border-emerald-500/20 font-bold gap-1 px-1.5">
                        <TrendingUp className="w-2 h-2" />{s.badge}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* ── Charts Row ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">

        {/* Bar Chart */}
        <Card className="lg:col-span-2 min-w-0">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-foreground font-display">Membership Growth</h2>
              <Badge variant="outline" className="text-[10px] font-bold">Aug 2026</Badge>
            </div>
            {/* min-h-0 + w-full ensures recharts doesn't blow out on mobile */}
            <div className="w-full" style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={growthData} barCategoryGap="35%" margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 9, fontWeight: 600, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card, #fff)",
                      border: "1px solid var(--color-border, #e2e8f0)",
                      borderRadius: 10,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                    cursor={{ fill: "rgba(0,0,0,0.04)", radius: 6 }}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(v: any) => [`${Number(v ?? 0).toLocaleString()} members`, ""]}
                  />
                  <Bar dataKey="members" radius={[5, 5, 0, 0]}>
                    {growthData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={i === growthData.length - 1 ? "#b8960c" : "#e2e8f0"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Donut Chart */}
        <Card className="min-w-0">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-foreground font-display">Ministry Activity</h2>
            {/* Full-width responsive donut — no fixed pixel width */}
            <div className="w-full" style={{ height: 150 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ministryPie}
                    cx="50%"
                    cy="50%"
                    innerRadius="50%"
                    outerRadius="70%"
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {ministryPie.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <DonutCenter cx={undefined} cy={undefined} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {ministryPie.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
                    <span className="font-medium text-foreground">{item.name}</span>
                  </div>
                  <span className="font-bold text-muted-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Bottom Row ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

        {/* Recent Registrations */}
        <Card className="min-w-0">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-foreground font-display">Recent Registrations</h2>
              <Link href="/admin/members" className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5 shrink-0">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {registrations.map((r) => (
                <div key={r.name} className="flex items-center gap-3 min-w-0">
                  <Avatar className="w-8 h-8 border border-border shrink-0">
                    <AvatarFallback className="text-[10px] font-black bg-primary/10 text-primary">{r.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{r.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{r.campus}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium shrink-0">{r.date}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="min-w-0">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-foreground font-display">Upcoming Events</h2>
              <Link href="/admin/events" className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5 shrink-0">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((ev, i) => (
                <div key={i} className="flex items-start gap-3 min-w-0">
                  <div className="flex flex-col items-center justify-center w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{ev.title}</p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {ev.date} · {ev.time} · {ev.campus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
