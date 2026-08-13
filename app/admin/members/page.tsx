"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Users,
  UserPlus,
  Search,
  Mail,
  Phone,
  MapPin,
  Filter,
  Download,
  ShieldCheck,
  Building2,
  Eye,
  Award,
  X,
  ChevronDown,
} from "lucide-react";

interface Member {
  name: string;
  role: string;
  email: string;
  phone: string;
  campus: string;
  ministry: string;
  joined: string;
  status: string;
  isPastor?: boolean;
  ordinationDate?: string;
  bio?: string;
  avatar?: string;
  initials?: string;
}

export default function MembershipDirectoryPage() {
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "pastor" | "member">("all");

  const members: Member[] = [
    {
      name: "Pastor David Miller",
      role: "Worship Pastor & Minister",
      email: "david.m@seriouschurch.org",
      phone: "+27 71 234 5678",
      campus: "Metropolis Central",
      ministry: "Worship Team",
      joined: "Mar 2022",
      status: "Active Pastor",
      isPastor: true,
      ordinationDate: "Nov 12, 2020",
      bio: "Pastor David leads the Worship Team and oversees Metropolis Central sanctuary music ministry and choir rehearsals.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmMhIBc3MkxKdVK2_WKPeo6eTZn-OdYT_yxo-Q4VOCF4eEXJ6SW53F6WJD434Yuvpj6pQilnPalUEDbvEDbPl62TaPO4OtwUrmv4VNZhDuHxaF5TAvKnFdfO3mG1bj7FyCmQ4h7dnZM7foOwf58psAsYTXSw2_mECMABSrcWukMiO9Ewei-0RUjVfeaedEWsLB58S4mRveOekmUl8yZiZu3PkKim4-FxlUNHOdcv_9vTvYDBzUfVUP",
    },
    {
      name: "Pastor Sarah Jenkins",
      role: "Youth Pastor & Ushering Director",
      email: "sarah.j@seriouschurch.org",
      phone: "+27 83 987 6543",
      campus: "Parklands HQ Campus",
      ministry: "Youth & Ushering",
      joined: "Nov 2021",
      status: "Active Pastor",
      isPastor: true,
      ordinationDate: "Aug 05, 2021",
      bio: "Pastor Sarah directs the Youth Encounter Ministry and leads over 80 volunteer ushers at the Parklands HQ Sanctuary.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHfLI8iJOrEO6NFcvhzffj6oq15grOzBx1q1vqtav6legO3KFUfOJy4YkvXf0CVMORporqEDha2KlxCSwsaAdNCK0YDzNOpa2ZkbI7pmhwhhORNlea-vdibuLtEG_nPgzqvkwIN9XBNyySdyFVZXYZls39d0oGuoNPQIKfM-lUKtUrdQQBJDYwRIysvJrU9fFMr9B5GPpv6MM8gpTEh8ouzv6r_U2IB4H9KrVRv-CAD2Qo23k0pVxT",
    },
    {
      name: "Pastor Mark Roberts",
      role: "Children's Ministry Pastor",
      email: "mark.r@seriouschurch.org",
      phone: "+27 84 555 1234",
      campus: "Bellville Branch",
      ministry: "Children's Ministry",
      joined: "Aug 2023",
      status: "Active Pastor",
      isPastor: true,
      ordinationDate: "May 18, 2022",
      bio: "Pastor Mark leads Sunday school curriculum and oversees youth mentorship programs at Bellville Branch.",
      initials: "MR",
    },
    {
      name: "Kwame Nkrumah",
      role: "Youth Ministry Member",
      email: "kwame.n@seriouschurch.org",
      phone: "+27 82 456 7890",
      campus: "Parklands HQ Campus",
      ministry: "Youth Ministry",
      joined: "Jan 2024",
      status: "Active",
      isPastor: false,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdkkkJ_LC699PeY7QXHThBikfFdaxoxEjIVNBO6l9l_y-0py5w6yxR13ltJ6m0RJ3DF1SGVWvq8weZxejMOdL5YRx7Cr21rAB4nl4BcSS4WujaVOQTahWaU2TclINGphaUCVTtZXOJAvUXs972r5JO4OktO41zraoFomU8mt9zLRRnXdGCa76dg6nYDwV5a_0MVKp2v0HX3M8jO_c-tPgHxb4I59g653NP8Z_lx6Q9yP6pEySjJ3rH",
    },
    {
      name: "Elena Rodriguez",
      role: "Hospitality Lead",
      email: "elena.r@seriouschurch.org",
      phone: "+27 76 111 2233",
      campus: "UWC Branch",
      ministry: "Hospitality",
      joined: "May 2023",
      status: "Active",
      isPastor: false,
      initials: "ER",
    },
    {
      name: "Thabo Mokoena",
      role: "Media & Tech Volunteer",
      email: "thabo.m@seriouschurch.org",
      phone: "+27 71 344 5566",
      campus: "UCT Branch",
      ministry: "Media Ministry",
      joined: "Feb 2024",
      status: "Active",
      isPastor: false,
      initials: "TM",
    },
  ];

  const filtered = members.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.campus.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      filterStatus === "all" ||
      (filterStatus === "pastor" && m.isPastor) ||
      (filterStatus === "member" && !m.isPastor);
    return matchSearch && matchStatus;
  });

  const pastorCount = members.filter((m) => m.isPastor).length;
  const memberCount = members.filter((m) => !m.isPastor).length;

  const handleOpenProfile = (member: Member) => {
    setSelectedMember(member);
    setModalOpen(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">

      {/* ── Page Header ───────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground font-display">
            Membership Directory
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            Manage congregation records, ordained pastor profiles, and campus assignments.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="default" size="sm">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Member
          </Button>
        </div>
      </div>

      {/* ── Metric Stat Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: "Total Registered", value: "2,450", sub: "+124 new this month", color: "text-primary" },
          { label: "Ordained Pastors", value: String(pastorCount), sub: "Across 5 campuses", color: "text-purple-500" },
          { label: "Active Baptized", value: "1,980", sub: "80.8% participation rate", color: "text-emerald-500" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6 pb-5 px-6">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              <p className={`text-3xl font-black mt-1 font-display ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground font-medium mt-1">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ── Directory Table ───────────────────────────────────────── */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Congregation &amp; Pastoral Roster</CardTitle>
              <CardDescription>Click any row to view the full member or pastor profile.</CardDescription>
            </div>

            {/* Toolbar */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search members…"
                  className="pl-9 pr-4 py-2 bg-muted/60 border border-border rounded-xl text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all w-48"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Filter chips */}
              <div className="flex gap-1.5">
                {(["all", "pastor", "member"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterStatus(f)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                      filterStatus === f
                        ? "bg-primary text-on-primary shadow-sm"
                        : "bg-muted/60 text-muted-foreground hover:text-foreground border border-border"
                    }`}
                  >
                    {f === "all" ? "All" : f === "pastor" ? `Pastors (${pastorCount})` : `Members (${memberCount})`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="font-bold text-foreground pl-6">Person</TableHead>
                <TableHead className="font-bold text-foreground">Contact</TableHead>
                <TableHead className="font-bold text-foreground">Campus</TableHead>
                <TableHead className="font-bold text-foreground">Ministry</TableHead>
                <TableHead className="font-bold text-foreground">Status</TableHead>
                <TableHead className="text-right font-bold text-foreground pr-6">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length > 0 ? filtered.map((m, idx) => (
                <TableRow
                  key={idx}
                  onClick={() => handleOpenProfile(m)}
                  className="cursor-pointer hover:bg-muted/30 transition-colors group"
                >
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9 ring-1 ring-border">
                        {m.avatar ? <AvatarImage src={m.avatar} alt={m.name} /> : null}
                        <AvatarFallback className="text-xs font-bold bg-primary/10 text-primary">
                          {m.initials || m.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                            {m.name}
                          </span>
                          {m.isPastor && (
                            <Badge variant="default" className="text-[9px] px-1.5 py-0 h-4">Pastor</Badge>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground">{m.role}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-0.5 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-primary shrink-0" />
                        <span>{m.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-muted-foreground/60 shrink-0" />
                        <span>{m.phone}</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      {m.campus}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant="outline" className="text-[11px]">{m.ministry}</Badge>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={m.isPastor ? "default" : "secondary"}
                      className={m.isPastor ? "" : "text-foreground"}
                    >
                      {m.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3.5 h-3.5 mr-1" /> View
                    </Button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground text-sm font-medium">
                    No members match your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* ── Profile Modal Dialog ─────────────────────────────────── */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg p-0 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
          {selectedMember && (
            <>
              {/* Modal header band */}
              <div className="h-24 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/15 to-transparent" />
              </div>

              <div className="px-6 pb-6 -mt-12 relative space-y-5">
                {/* Avatar + title */}
                <div className="flex items-end gap-4">
                  <Avatar className="w-16 h-16 border-4 border-card shadow-lg ring-2 ring-primary/30">
                    {selectedMember.avatar ? (
                      <AvatarImage src={selectedMember.avatar} alt={selectedMember.name} />
                    ) : null}
                    <AvatarFallback className="text-lg font-black bg-primary/10 text-primary">
                      {selectedMember.initials || selectedMember.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="mb-1 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-extrabold text-foreground font-display">{selectedMember.name}</h3>
                      {selectedMember.isPastor && (
                        <Badge variant="default" className="gap-1 text-[10px]">
                          <Award className="w-3 h-3" /> Ordained
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-primary font-bold">{selectedMember.role}</p>
                  </div>
                </div>

                {/* Ordination banner */}
                {selectedMember.isPastor && selectedMember.ordinationDate && (
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-primary/8 border border-primary/20">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                    <div className="text-xs">
                      <p className="font-bold text-foreground">Ordained Pastor</p>
                      <p className="text-muted-foreground mt-0.5">
                        Ordained on <strong className="text-foreground">{selectedMember.ordinationDate}</strong> — Serious Christian Church Overseer Board
                      </p>
                    </div>
                  </div>
                )}

                {/* Bio */}
                {selectedMember.bio && (
                  <p className="text-xs text-muted-foreground leading-relaxed bg-muted/50 p-3.5 rounded-xl border border-border">
                    {selectedMember.bio}
                  </p>
                )}

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-muted/50 border border-border space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Campus</span>
                    <span className="font-bold text-foreground flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      {selectedMember.campus}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/50 border border-border space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Ministry</span>
                    <span className="font-bold text-foreground flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      {selectedMember.ministry}
                    </span>
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Contact</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-foreground">
                      <Mail className="w-4 h-4 text-primary" />
                      {selectedMember.email}
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-foreground">
                      <Phone className="w-4 h-4 text-primary" />
                      {selectedMember.phone}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
