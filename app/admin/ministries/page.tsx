"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Building2, Users, Globe, Plus, ChevronRight, Filter, MoreVertical } from "lucide-react";

export default function AdminMinistriesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const ministriesData = [
    {
      name: "Worship Team",
      scope: "Church-wide",
      members: 42,
      leader: "David Miller",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAdkkkJ_LC699PeY7QXHThBikfFdaxoxEjIVNBO6l9l_y-0py5w6yxR13ltJ6m0RJ3DF1SGVWvq8weZxejMOdL5YRx7Cr21rAB4nl4BcSS4WujaVOQTahWaU2TclINGphaUCVTtZXOJAvUXs972r5JO4OktO41zraoFomU8mt9zLRRnXdGCa76dg6nYDwV5a_0MVKp2v0HX3M8jO_c-tPgHxb4I59g653NP8Z_lx6Q9yP6pEySjJ3rH",
      status: "Active",
      badgeVariant: "default" as const,
    },
    {
      name: "Youth Ministry",
      scope: "Branch",
      members: 128,
      leader: "Sarah Jenkins",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCmMhIBc3MkxKdVK2_WKPeo6eTZn-OdYT_yxo-Q4VOCF4eEXJ6SW53F6WJD434Yuvpj6pQilnPalUEDbvEDbPl62TaPO4OtwUrmv4VNZhDuHxaF5TAvKnFdfO3mG1bj7FyCmQ4h7dnZM7foOwf58psAsYTXSw2_mECMABSrcWukMiO9Ewei-0RUjVfeaedEWsLB58S4mRveOekmUl8yZiZu3PkKim4-FxlUNHOdcv_9vTvYDBzUfVUP",
      status: "Active",
      badgeVariant: "default" as const,
    },
    {
      name: "Children's Ministry",
      scope: "Branch",
      members: 215,
      leader: "Mark Roberts",
      initials: "MR",
      status: "Active",
      badgeVariant: "default" as const,
    },
    {
      name: "Hospitality",
      scope: "Branch",
      members: 84,
      leader: "Elena Rodriguez",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDHfLI8iJOrEO6NFcvhzffj6oq15grOzBx1q1vqtav6legO3KFUfOJy4YkvXf0CVMORporqEDha2KlxCSwsaAdNCK0YDzNOpa2ZkbI7pmhwhhORNlea-vdibuLtEG_nPgzqvkwIN9XBNyySdyFVZXYZls39d0oGuoNPQIKfM-lUKtUrdQQBJDYwRIysvJrU9fFMr9B5GPpv6MM8gpTEh8ouzv6r_U2IB4H9KrVRv-CAD2Qo23k0pVxT",
      status: "Pending",
      badgeVariant: "outline" as const,
    },
    {
      name: "Community Outreach",
      scope: "Church-wide",
      members: 350,
      leader: "James Thompson",
      initials: "JT",
      status: "Active",
      badgeVariant: "default" as const,
    },
  ];

  const filteredMinistries = ministriesData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.leader.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Ministries Management
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Manage and monitor church groups, leaders, and departments.
          </p>
        </div>
        <Button variant="default" size="default">
          <Plus className="w-4 h-4 mr-2" />
          New Ministry
        </Button>
      </div>

      {/* Overview Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Total Ministries
            </CardTitle>
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-on-surface font-display">6</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Active Members
            </CardTitle>
            <div className="w-9 h-9 rounded-full bg-secondary-container/50 text-secondary flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-on-surface font-display">1,248</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Church-Wide Scope
            </CardTitle>
            <div className="w-9 h-9 rounded-full bg-tertiary-container/50 text-tertiary flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-on-surface font-display">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Table Directory Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Ministry Directory</CardTitle>
            <CardDescription>Directory of all church teams and departments</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-surface-container-low">
                <TableHead className="font-bold">Ministry Name</TableHead>
                <TableHead className="font-bold">Scope</TableHead>
                <TableHead className="font-bold">Members</TableHead>
                <TableHead className="font-bold">Leader</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMinistries.map((item, idx) => (
                <TableRow key={idx} className="group cursor-pointer">
                  <TableCell className="font-bold">{item.name}</TableCell>
                  <TableCell className="text-on-surface-variant">{item.scope}</TableCell>
                  <TableCell className="font-semibold">{item.members}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="w-7 h-7">
                        {item.avatar ? (
                          <AvatarImage src={item.avatar} alt={item.leader} />
                        ) : null}
                        <AvatarFallback className="text-[10px] font-bold">
                          {item.initials || item.leader.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{item.leader}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.badgeVariant}>{item.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-80 group-hover:opacity-100">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
