"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Settings, ShieldCheck, Building2, Bell, Lock, Save } from "lucide-react";

export default function PortalSettingsPage() {
  const handleSave = () => {
    alert("Portal settings updated successfully!");
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface font-display">
            Portal System Settings
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">
            Configure church portal branding, security access, notification triggers, and campus defaults.
          </p>
        </div>
        <Button variant="default" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              Church Organization Details
            </CardTitle>
            <CardDescription>Main sanctuary branding and primary address</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-bold text-on-surface mb-1.5 block">Organization Name</label>
              <input
                type="text"
                defaultValue="Serious Christian Church"
                className="w-full px-3.5 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xl text-xs text-on-surface font-semibold focus:outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-on-surface mb-1.5 block">HQ Campus Location</label>
              <input
                type="text"
                defaultValue="Parklands Main Sanctuary, Cape Town"
                className="w-full px-3.5 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xl text-xs text-on-surface font-semibold focus:outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-on-surface mb-1.5 block">Primary Contact Email</label>
              <input
                type="email"
                defaultValue="admin@seriouschurch.org"
                className="w-full px-3.5 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xl text-xs text-on-surface font-semibold focus:outline-none focus:border-primary/50"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              Administrator Security &amp; Access
            </CardTitle>
            <CardDescription>Two-factor authentication and role permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div className="flex items-center justify-between p-3.5 rounded-xl border border-outline-variant/20 bg-surface-container-low/50">
              <div>
                <h4 className="text-xs font-bold text-on-surface">Two-Factor Authentication (2FA)</h4>
                <p className="text-[11px] text-on-surface-variant">Require SMS or Authenticator app verification</p>
              </div>
              <Badge variant="default">Enabled</Badge>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-outline-variant/20 bg-surface-container-low/50">
              <div>
                <h4 className="text-xs font-bold text-on-surface">Audit Log Logging</h4>
                <p className="text-[11px] text-on-surface-variant">Record administrator logins &amp; data modifications</p>
              </div>
              <Badge variant="default">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-outline-variant/20 bg-surface-container-low/50">
              <div>
                <h4 className="text-xs font-bold text-on-surface">Automated Backup Schedule</h4>
                <p className="text-[11px] text-on-surface-variant">Daily database snapshots at 02:00 UTC</p>
              </div>
              <Badge variant="outline">Daily</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
