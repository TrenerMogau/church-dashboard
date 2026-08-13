"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  CheckSquare,
  CreditCard,
  Calendar,
  FolderOpen,
  BarChart3,
  Settings,
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

interface AppSidebarProps {
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (v: boolean) => void;
}

export function AppSidebar({ mobileSidebarOpen, setMobileSidebarOpen }: AppSidebarProps) {
  const pathname = usePathname();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";

  const navItems = [
    { label: "Dashboard Overview", icon: LayoutDashboard, href: "/admin/dashboard" },
    { label: "Ministries & Groups", icon: Building2, href: "/admin/ministries" },
    { label: "Membership Directory", icon: Users, href: "/admin/members" },
    { label: "Attendance Log", icon: CheckSquare, href: "/admin/attendance" },
    { label: "Giving & Tithes", icon: CreditCard, href: "/admin/tithes" },
    { label: "Events & Services", icon: Calendar, href: "/admin/events" },
    { label: "Resources", icon: FolderOpen, href: "/admin/resources" },
    { label: "Reports & Analytics", icon: BarChart3, href: "/admin/reports" },
  ];

  const handleNavClick = () => {
    // Close mobile drawer when a link is tapped
    setMobileSidebarOpen(false);
  };

  const sidebarContent = (
    <aside
      className={`
        fixed left-0 top-0 h-screen z-40
        bg-surface dark:bg-surface-dim border-r border-outline-variant/30
        flex-col transition-all duration-300 ease-in-out
        ${mobileSidebarOpen ? "flex w-72 shadow-2xl" : "hidden"}
        md:flex ${isCollapsed ? "md:w-20" : "md:w-64"}
      `}
    >
      {/* Mobile close button */}
      <button
        onClick={() => setMobileSidebarOpen(false)}
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors md:hidden cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Desktop collapse/expand toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3.5 top-6 w-7 h-7 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary/50 transition-all hidden md:flex items-center justify-center cursor-pointer shadow-md z-50 hover:scale-110 active:scale-95 group"
        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        ) : (
          <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        )}
      </button>

      {/* Logo */}
      <div className="h-16 px-4 flex items-center gap-3 border-b border-outline-variant/30 shrink-0 overflow-hidden">
        <img
          alt="Church Emblem"
          className="w-9 h-9 object-contain shrink-0 drop-shadow-sm"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgcKDgSS9KO2Oy_zHDOZAjoyETDo6nyjeL22clqo5ugYUfz3Lv4u0qjYkr3gqO4Oag6Zw3eSY1a43J3DVBir9RGcVkRlQvpPIgf2Eu5udm062T9SkEjnObRTuGUXMM7kZ4P3yuGRPYUS6xGXhdhRB9dwgJkRwvXlmM-xfWkXqBYbAsApuEvWd0x-K_MQbfyU_llD8yab3T-1nJgdjdg3W6_ck67zg89R1sS_SMqhCx9AXkk_JeI4F1bpRzscn5ZlygnA"
        />
        {/* Show label always on mobile drawer; on desktop respect collapsed state */}
        <div className={`flex flex-col whitespace-nowrap animate-in fade-in duration-200 ${isCollapsed ? "hidden md:hidden" : "flex"}`}>
          <span className="text-sm font-extrabold text-primary font-display leading-tight">
            Serious Christian
          </span>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
            Admin Portal
          </span>
        </div>
      </div>

      {/* Nav links */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          const collapsed = isCollapsed;

          const linkContent = (
            <Link
              href={item.href}
              onClick={handleNavClick}
              className={`relative flex items-center ${
                collapsed ? "justify-center px-0 py-3 md:justify-center" : "gap-3.5 px-3.5 py-2.5"
              } rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-primary-container/20 text-primary font-bold shadow-xs border-r-2 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-medium"
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface"
                }`}
              />
              {/* Show label always on mobile drawer, or when not collapsed on desktop */}
              <span className={`text-xs font-semibold whitespace-nowrap animate-in fade-in duration-200 ${collapsed ? "hidden md:hidden" : "inline"}`}>
                {item.label}
              </span>
            </Link>
          );

          if (collapsed) {
            return (
              <Tooltip key={item.label}>
                <TooltipTrigger render={linkContent} />
                <TooltipContent
                  side="right"
                  align="center"
                  sideOffset={12}
                  className="bg-slate-900 text-white font-bold text-xs rounded-xl shadow-2xl border border-white/10 px-3 py-1.5 z-50"
                >
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          }

          return <div key={item.label}>{linkContent}</div>;
        })}
      </div>

      {/* Settings link */}
      <div className="p-3 border-t border-outline-variant/30 shrink-0">
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger
              render={
                <Link
                  href="/admin/settings"
                  onClick={handleNavClick}
                  className={`flex items-center justify-center py-3 rounded-xl transition-all group ${
                    pathname === "/admin/settings"
                      ? "bg-primary-container/20 text-primary font-bold shadow-xs border-r-2 border-primary"
                      : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                  }`}
                >
                  <Settings className="w-5 h-5 shrink-0 transition-transform group-hover:rotate-45" />
                </Link>
              }
            />
            <TooltipContent
              side="right"
              align="center"
              sideOffset={12}
              className="bg-slate-900 text-white font-bold text-xs rounded-xl shadow-2xl border border-white/10 px-3 py-1.5 z-50"
            >
              Portal Settings
            </TooltipContent>
          </Tooltip>
        ) : (
          <Link
            href="/admin/settings"
            onClick={handleNavClick}
            className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all group ${
              pathname === "/admin/settings"
                ? "bg-primary-container/20 text-primary font-bold shadow-xs border-r-2 border-primary"
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            }`}
          >
            <Settings className="w-5 h-5 shrink-0 transition-transform group-hover:rotate-45" />
            <span className="text-xs font-semibold whitespace-nowrap animate-in fade-in duration-200">
              Portal Settings
            </span>
          </Link>
        )}
      </div>
    </aside>
  );

  return (
    <TooltipProvider delay={0}>
      {sidebarContent}
    </TooltipProvider>
  );
}
