"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Calendar, Plus, MapPin, Clock, Users, ChevronRight } from "lucide-react";

export default function EventsServicesPage() {
  const events = [
    { title: "Sunday Morning Celebration Service", date: "Every Sunday &bull; 8:00 AM & 10:00 AM", location: "Parklands Main Sanctuary", category: "Worship", status: "Published" },
    { title: "Discipleship & Midweek Bible Study", date: "Every Wednesday &bull; 6:30 PM", location: "Metropolis Hall", category: "Discipleship", status: "Published" },
    { title: "Youth Encounter Night 2026", date: "Friday, Aug 15 &bull; 7:00 PM", location: "Youth Auditorium", category: "Youth", status: "Published" },
    { title: "Couples & Marriage Renewal Conference", date: "Saturday, Sep 5 &bull; 9:00 AM", location: "Sanctuary Main Hall", category: "Conference", status: "Draft" },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Events &amp; Service Schedules
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Schedule services, conferences, youth encounters, and rehearsal sessions.
          </p>
        </div>
        <Button variant="default">
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">12</div>
            <p className="text-xs text-primary mt-1 font-bold">4 Scheduled this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Total RSVPs Registered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">580</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">Youth Encounter Night</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Active Venues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">4</div>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">Across all campuses</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Church Event Directory</CardTitle>
          <CardDescription>Master schedule of upcoming church services and events</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-surface-container-low">
                <TableHead className="font-bold">Event Title</TableHead>
                <TableHead className="font-bold">Date &amp; Time</TableHead>
                <TableHead className="font-bold">Venue Location</TableHead>
                <TableHead className="font-bold">Category</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((ev, idx) => (
                <TableRow key={idx} className="hover:bg-surface-container-low/50">
                  <TableCell className="font-bold text-on-surface">{ev.title}</TableCell>
                  <TableCell className="text-xs text-primary font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: ev.date }} />
                  </TableCell>
                  <TableCell className="text-xs font-medium text-on-surface-variant">{ev.location}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{ev.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={ev.status === "Published" ? "default" : "secondary"}>{ev.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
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
