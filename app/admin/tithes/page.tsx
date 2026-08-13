"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { CreditCard, DollarSign, TrendingUp, Download, Plus, Gift, ArrowUpRight } from "lucide-react";

export default function GivingTithesPage() {
  const titheDeposits = [
    { date: "Aug 3, 2026", donor: "Anonymous Offering", category: "Sunday General Offering", amount: "R 45,200", method: "Cash Deposit", status: "Cleared" },
    { date: "Aug 3, 2026", donor: "Dr. K. Nkrumah", category: "General Tithes", amount: "R 15,000", method: "EFT Transfer", status: "Cleared" },
    { date: "Jul 31, 2026", donor: "Sanctuary Building Partner", category: "Building Fund", amount: "R 25,000", method: "Bank Wire", status: "Cleared" },
    { date: "Jul 28, 2026", donor: "Youth Outreach Donor", category: "Missions & Outreach", amount: "R 8,500", method: "Card Terminal", status: "Cleared" },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Giving &amp; Financial Tithes
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Track tithes, special pledges, sanctuary building funds, and financial reports.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Statement
          </Button>
          <Button variant="default">
            <Plus className="w-4 h-4 mr-2" />
            Record Giving
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Total Giving (August)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">R 142,500</div>
            <p className="text-xs text-emerald-600 mt-1 font-semibold">+8.1% vs target</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Sanctuary Building Fund
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">R 32,100</div>
            <p className="text-xs text-primary mt-1 font-bold">Phase 2 Construction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 border-none">
            <CardTitle className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Outreach &amp; Missions Fund
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-on-surface font-display">R 12,000</div>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">Community Food Drive</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Financial Transactions</CardTitle>
          <CardDescription>Audited ledger of tithes and designated offerings</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-surface-container-low">
                <TableHead className="font-bold">Transaction Date</TableHead>
                <TableHead className="font-bold">Contributor / Donor</TableHead>
                <TableHead className="font-bold">Fund Allocation</TableHead>
                <TableHead className="font-bold">Amount (ZAR)</TableHead>
                <TableHead className="font-bold">Payment Method</TableHead>
                <TableHead className="font-bold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {titheDeposits.map((dep, idx) => (
                <TableRow key={idx} className="hover:bg-surface-container-low/50">
                  <TableCell className="font-bold">{dep.date}</TableCell>
                  <TableCell className="font-semibold">{dep.donor}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{dep.category}</Badge>
                  </TableCell>
                  <TableCell className="text-primary font-black text-base">{dep.amount}</TableCell>
                  <TableCell className="text-xs font-medium text-on-surface-variant">{dep.method}</TableCell>
                  <TableCell>
                    <Badge variant="default">{dep.status}</Badge>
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
