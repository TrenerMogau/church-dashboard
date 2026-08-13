"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Download, PieChart, Users, DollarSign, Calendar } from "lucide-react";

export default function ReportsAnalyticsPage() {
  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Reports &amp; Executive Analytics
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Financial auditing, growth metrics, attendance trends, and ministry benchmarks.
          </p>
        </div>
        <Button variant="default">
          <Download className="w-4 h-4 mr-2" />
          Export Executive Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              YTD Financial Tithes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">R 1,140,000</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">+14.2% Year-over-Year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Avg Attendance Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">91.4%</div>
            <p className="text-xs text-primary mt-1 font-bold">Sanctuary Capacity Met</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Member Retention Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">94.8%</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">Active Participation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Volunteer Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">420</div>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">Serving across 6 teams</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Annual Growth Trajectory
            </CardTitle>
            <CardDescription>Congregation &amp; ministry enrollment 2024 - 2026</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Parklands HQ Campus</span>
                <span className="text-primary">1,450 Members (59%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[59%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Metropolis Central</span>
                <span className="text-primary">520 Members (21%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-[21%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Bellville North &amp; Durbanville</span>
                <span className="text-primary">480 Members (20%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[20%]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-4 h-4 text-primary" />
              Department Expense Distribution
            </CardTitle>
            <CardDescription>Operating budget allocation per quarter</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Sanctuary Operations &amp; Media</span>
                <span className="text-primary">45% Allocation</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[45%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Missions &amp; Community Outreach</span>
                <span className="text-primary">30% Allocation</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[30%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Youth &amp; Children Ministry</span>
                <span className="text-primary">25% Allocation</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-[25%]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
