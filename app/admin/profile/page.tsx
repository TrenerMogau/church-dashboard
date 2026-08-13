"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Building2,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Music,
  BookOpen,
  Users,
  Edit,
  MessageCircle,
  Cake,
} from "lucide-react";

export default function UserProfilePage() {
  const [editMode, setEditMode] = useState(false);

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+27 21 555 0199" },
    { icon: Mail, label: "Email", value: "admin@seriouschurch.org" },
    { icon: MapPin, label: "Address", value: "14 Parklands Blvd\nCape Town, 7441" },
    { icon: Cake, label: "Date of Birth", value: "March 15, 1968 (58)" },
  ];

  const churchInfo = [
    { label: "Joined Date", value: "January 18, 2018" },
    { label: "Primary Branch", value: "Parklands HQ Campus" },
    { label: "Baptism Status", value: "Baptized (2018)" },
    { label: "Role", value: "General Overseer" },
  ];

  const ministries = [
    { icon: Music, name: "Worship & Sanctuary Arts", role: "Senior Director", since: "Since 2018" },
    { icon: BookOpen, name: "Pastoral Ordination Board", role: "Chairperson", since: "Since 2020" },
    { icon: Users, name: "Men's Discipleship Circle", role: "Lead Mentor", since: "Since 2019" },
  ];

  const attendance = [
    { event: "Sunday Celebration (10 AM)", date: "Aug 3, 2026", attended: true },
    { event: "Midweek Prayer & Fasting", date: "Jul 30, 2026", attended: true },
    { event: "Youth Encounter Night", date: "Jul 26, 2026", attended: false },
    { event: "Sunday Celebration (10 AM)", date: "Jul 20, 2026", attended: true },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-6">

      {/* ── Breadcrumb + Header ────────────────────────────────── */}
      <div>
        <p className="text-xs text-muted-foreground font-medium mb-1">
          <Link href="/admin/members" className="hover:text-primary transition-colors">Membership</Link>
          {" › "}
          <span className="text-foreground">Administrator Profile</span>
        </p>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-black text-foreground font-display">
            Bishop E. Mensah
          </h1>
          <div className="flex gap-2.5">
            <Button variant="outline" size="sm" onClick={() => setEditMode(!editMode)}>
              <Edit className="w-4 h-4 mr-2" />
              {editMode ? "Cancel Edit" : "Edit Profile"}
            </Button>
            <Button variant="default" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>
      </div>

      {/* ── 3-Column Layout ───────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">

        {/* ── Col 1: Identity Card ──────────────────────────── */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6 px-6 pb-6 space-y-5">
            {/* Avatar */}
            <div className="flex flex-col items-center text-center space-y-3">
              <Avatar className="w-24 h-24 ring-4 ring-primary/20 border-2 border-card shadow-md">
                <AvatarImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWEtcFfO-91YjpBkczrlD_nFNBgc04KjWfeCMGm_bX21zVTvXTbNb1OnDZ4-KCObiVb7Yk6wPThiPPTMT_JIG2dRHbCSgFdt_K423aUzc_CLFSWh2w1wIs9Um6fJheBnIBmxDIQWIXKNWBFZb_iTq33Wd1ghRoTVuy-ZzrxdEbUj3rkGfRAXTSYkP1Zrz6vHdqPKMp_TU7t5L-ObcOF3ZN1w_GutKkdguAK9DV3mRLBrx3xEiAVYS"
                  alt="Bishop E. Mensah"
                />
                <AvatarFallback className="text-2xl font-black bg-primary/10 text-primary">EM</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-base font-black text-foreground font-display">Bishop E. Mensah</h2>
                <Badge variant="default" className="mt-1.5 text-xs gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Active Administrator
                </Badge>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Contact info list */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">{label}</p>
                    <p className="text-sm font-semibold text-foreground whitespace-pre-line">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ── Col 2: Church Info + Ministries ───────────────── */}
        <div className="md:col-span-1 space-y-5">
          {/* Church Information */}
          <Card>
            <CardContent className="pt-5 px-6 pb-5 space-y-4">
              <h3 className="text-sm font-extrabold text-foreground font-display flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                Church Information
              </h3>
              <div className="space-y-3">
                {churchInfo.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4">
                    <span className="text-xs text-muted-foreground font-medium shrink-0">{label}</span>
                    <span className="text-xs font-bold text-foreground text-right">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Ministries */}
          <Card>
            <CardContent className="pt-5 px-6 pb-5 space-y-4">
              <h3 className="text-sm font-extrabold text-foreground font-display flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Active Ministries
              </h3>
              <div className="space-y-3">
                {ministries.map(({ icon: Icon, name, role, since }) => (
                  <div key={name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border hover:border-primary/30 transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate">{name}</p>
                      <p className="text-[11px] text-muted-foreground">{role} · {since}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ── Col 3: Shepherd Assignment + Attendance ────────── */}
        <div className="md:col-span-1 space-y-5">
          {/* Shepherd Assignment */}
          <Card>
            <CardContent className="pt-5 px-6 pb-5 space-y-4">
              <h3 className="text-sm font-extrabold text-foreground font-display flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Shepherd Assignment
              </h3>
              <div className="flex items-center gap-4 p-3.5 rounded-xl bg-muted/40 border border-border">
                <Avatar className="w-11 h-11 ring-2 ring-primary/20 shrink-0">
                  <AvatarImage
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHfLI8iJOrEO6NFcvhzffj6oq15grOzBx1q1vqtav6legO3KFUfOJy4YkvXf0CVMORporqEDha2KlxCSwsaAdNCK0YDzNOpa2ZkbI7pmhwhhORNlea-vdibuLtEG_nPgzqvkwIN9XBNyySdyFVZXYZls39d0oGuoNPQIKfM-lUKtUrdQQBJDYwRIysvJrU9fFMr9B5GPpv6MM8gpTEh8ouzv6r_U2IB4H9KrVRv-CAD2Qo23k0pVxT"
                    alt="Pastor Sarah Jenkins"
                  />
                  <AvatarFallback className="text-xs font-black bg-primary/10 text-primary">SJ</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground">Pastor Sarah Jenkins</p>
                  <p className="text-[11px] text-muted-foreground">Assigned: Jan 2022</p>
                </div>
                <button className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors shrink-0 cursor-pointer">
                  <Mail className="w-3.5 h-3.5" />
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Attendance */}
          <Card>
            <CardContent className="pt-5 px-6 pb-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-foreground font-display flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  Recent Attendance
                </h3>
                <button className="text-xs font-bold text-primary hover:underline cursor-pointer">View All</button>
              </div>
              <div className="space-y-3">
                {attendance.map(({ event, date, attended }, i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{event}</p>
                      <p className="text-[10px] text-muted-foreground">{date}</p>
                    </div>
                    {attended ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
