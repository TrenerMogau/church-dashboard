"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { CheckSquare, Calendar, Users, TrendingUp, Plus, Download } from "lucide-react";

export default function AttendanceLogPage() {
  const attendanceLogs = [
    { date: "Sun, Aug 3, 2026", service: "Sunday 1st Celebration (8:00 AM)", count: 980, capacity: "98% Full", status: "Verified" },
    { date: "Sun, Aug 3, 2026", service: "Sunday 2nd Celebration (10:00 AM)", count: 840, capacity: "84% Full", status: "Verified" },
    { date: "Wed, Jul 30, 2026", service: "Midweek Bible Study (6:30 PM)", count: 420, capacity: "70% Full", status: "Verified" },
    { date: "Fri, Jul 25, 2026", service: "Youth Encounter Night (7:00 PM)", count: 310, capacity: "100% Full", status: "Verified" },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Attendance &amp; Headcount Logs
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Monitor service attendance, capacity benchmarks, and visitor statistics.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Log
          </Button>
          <Button variant="default">
            <Plus className="w-4 h-4 mr-2" />
            Record Headcount
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Last Sunday Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">1,820</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">+5.2% vs previous Sunday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Avg Midweek Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">420</div>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">Bible Study &amp; Prayer</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              First-Time Visitors (Aug)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">48</div>
            <p className="text-xs text-primary mt-1 font-bold">Follow-Up Assigned</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service Headcount Audit</CardTitle>
          <CardDescription>Verified attendance logs across sanctuary services</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-surface-container-low">
                <TableHead className="font-bold">Service Date</TableHead>
                <TableHead className="font-bold">Service Name &amp; Time</TableHead>
                <TableHead className="font-bold">Headcount</TableHead>
                <TableHead className="font-bold">Auditorium Capacity</TableHead>
                <TableHead className="font-bold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceLogs.map((log, idx) => (
                <TableRow key={idx} className="hover:bg-surface-container-low/50">
                  <TableCell className="font-bold">{log.date}</TableCell>
                  <TableCell className="font-semibold">{log.service}</TableCell>
                  <TableCell className="text-primary font-black text-base">{log.count}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{log.capacity}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">{log.status}</Badge>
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
