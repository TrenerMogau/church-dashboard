"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { FolderOpen, FileText, Download, Plus, HardDrive, Video, Music } from "lucide-react";

export default function ResourcesPage() {
  const resources = [
    { title: "2026 Church Constitution & Bylaws", type: "PDF Document", size: "2.4 MB", updated: "Jan 15, 2026", icon: FileText },
    { title: "Sunday Order of Service Template", type: "DOCX File", size: "1.1 MB", updated: "Aug 01, 2026", icon: FileText },
    { title: "Worship Team Multitracks Pack", type: "Audio Pack", size: "145 MB", updated: "Jul 20, 2026", icon: Music },
    { title: "Sanctuary AV & Broadcast Setup Manual", type: "Video Guide", size: "320 MB", updated: "Jun 10, 2026", icon: Video },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Church Resources &amp; Downloads
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Shared ministry documents, service templates, media guidelines, and manuals.
          </p>
        </div>
        <Button variant="default">
          <Plus className="w-4 h-4 mr-2" />
          Upload Resource
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Total Assets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">48</div>
            <p className="text-xs text-primary mt-1 font-bold">12 Added this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Storage Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">4.8 GB</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">Of 50 GB Cloud Capacity</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Total Downloads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">1,420</div>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">By ministry leaders</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resource Repository</CardTitle>
          <CardDescription>Available files for staff, leaders, and volunteers</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-surface-container-low">
                <TableHead className="font-bold">Resource Title</TableHead>
                <TableHead className="font-bold">File Format</TableHead>
                <TableHead className="font-bold">File Size</TableHead>
                <TableHead className="font-bold">Last Modified</TableHead>
                <TableHead className="text-right font-bold">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((res, idx) => {
                const Icon = res.icon;
                return (
                  <TableRow key={idx} className="hover:bg-surface-container-low/50">
                    <TableCell className="font-bold flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-primary shrink-0" />
                      <span>{res.title}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{res.type}</Badge>
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-on-surface-variant">{res.size}</TableCell>
                    <TableCell className="text-xs text-on-surface-variant">{res.updated}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-1.5" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
