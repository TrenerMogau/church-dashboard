"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (
        (adminId === "admin@seriouschurch.org" || adminId === "admin@scc.org" || adminId === "SCC-8849") &&
        password === "admin123"
      ) {
        alert("Authentication successful. Redirecting to Ministries Management Dashboard.");
        router.push("/admin/ministries");
      } else {
        // User rule compliant: Never reveal backend or DB internal errors to user
        setErrorMessage("Sign in failed. Please check your credentials and try again later, or contact IT support.");
      }
    }, 800);
  };

  const handleSocialLogin = (provider: string) => {
    setErrorMessage(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert(`Connecting to ${provider} authentication... Redirecting to Admin Dashboard.`);
      router.push("/admin/ministries");
    }, 800);
  };

  return (
    <div className="h-screen w-screen overflow-x-hidden overflow-y-auto lg:overflow-hidden flex antialiased font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container bg-background text-on-background">
      {/* Split Screen Layout - Fits 100vh on Desktop */}
      <div className="flex flex-col lg:flex-row w-full h-full">
        {/* Left Side: Image & Quote (Crisp dark gradient underlay in light & dark mode) */}
        <div
          className="hidden lg:flex lg:w-1/2 h-full relative items-end p-10 bg-slate-950 bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8QVeaHuW-_gBweZBNkEn1hx7BN5tr3kue17L077E7ZKOaHkyaW6ZpxUUjym7gkEK92Uk-EyOkqIIiTXtJriVRRYOFJ4FfqSU7iMnrbCiQpeRerHN4F2CsXKmfsnvAdfTQe-inPjByhMvWyeNfKXaeIrQYnv4jMZP_UTtbeM2jSNjSh5teNK-QLChFu83QMioJ_2YvLUCVxA1O3NcXgaOiVsNF6SiZf-e78jR9vyQX_3pEDyllUhu2xbzx-g1h09MDLQ')",
          }}
        >
          {/* Dark gradient overlay eliminating white washed-out shade in light mode */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/30 pointer-events-none" />

          <div className="relative z-10 max-w-lg mb-6 space-y-3">
            <span
              className="material-symbols-outlined text-primary text-4xl opacity-90 fill block"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              format_quote
            </span>
            <blockquote className="text-xl lg:text-2xl font-extrabold text-white font-display leading-snug drop-shadow-md">
              &quot;True leadership is found not in the authority to command, but in the willingness to serve with excellence and humility.&quot;
            </blockquote>
            <div className="flex items-center gap-2 pt-1">
              <div className="h-px w-6 bg-primary" />
              <p className="text-[11px] font-bold text-primary uppercase tracking-widest font-display">
                Administrator Portal
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Compact Login Form (No Vertical Scroll on Desktop) */}
        <div className="flex-1 flex flex-col justify-between items-center p-6 lg:p-8 bg-surface relative h-full">
          {/* Top Bar with Back Link */}
          <div className="w-full flex justify-end items-center">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              Back to Main Site
            </Link>
          </div>

          {/* Centered Form Content Box */}
          <div className="w-full max-w-sm space-y-5 my-auto">
            {/* Logo & Header */}
            <div className="flex flex-col items-center text-center space-y-2">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgcKDgSS9KO2Oy_zHDOZAjoyETDo6nyjeL22clqo5ugYUfz3Lv4u0qjYkr3gqO4Oag6Zw3eSY1a43J3DVBir9RGcVkRlQvpPIgf2Eu5udm062T9SkEjnObRTuGUXMM7kZ4P3yuGRPYUS6xGXhdhRB9dwgJkRwvXlmM-xfWkXqBYbAsApuEvWd0x-K_MQbfyU_llD8yab3T-1nJgdjdg3W6_ck67zg89R1sS_SMqhCx9AXkk_JeI4F1bpRzscn5ZlygnA"
                alt="Serious Christian Church Logo"
                className="h-16 w-auto object-contain drop-shadow-md"
              />
              <div>
                <h1 className="text-xl font-bold text-on-surface font-display">
                  Welcome Back
                </h1>
                <p className="text-xs text-on-surface-variant">
                  Sign in to access Ministries Management.
                </p>
              </div>
            </div>

            {/* User Rule Compliant Error Banner */}
            {errorMessage && (
              <div className="p-3 bg-error-container/40 border border-error/50 rounded-xl text-xs text-error font-medium flex items-start gap-2 animate-in fade-in">
                <span className="material-symbols-outlined text-base text-error mt-0.5">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-id"
                    className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant"
                  >
                    Membership ID / Email
                  </label>
                  {/* Increased Height Input Field (h-12 / py-3) */}
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-lg">
                      person
                    </span>
                    <input
                      id="admin-id"
                      type="text"
                      value={adminId}
                      onChange={(e) => setAdminId(e.target.value)}
                      placeholder="Enter your ID or email"
                      className="w-full h-12 bg-surface-container border border-outline-variant/40 rounded-xl text-on-surface pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow placeholder:text-on-surface-variant/50 focus:outline-none shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label
                      htmlFor="password"
                      className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Please contact your IT administrator to reset your credentials.");
                      }}
                      className="text-[11px] font-semibold text-primary hover:text-primary-container transition-colors"
                    >
                      Forgot?
                    </a>
                  </div>
                  {/* Increased Height Input Field (h-12 / py-3) */}
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-lg">
                      lock
                    </span>
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-12 bg-surface-container border border-outline-variant/40 rounded-xl text-on-surface pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow placeholder:text-on-surface-variant/50 focus:outline-none shadow-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary font-bold text-xs py-3 px-5 rounded-xl shadow-md hover:shadow-lg transition-all flex justify-center items-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-98"
              >
                {isLoading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
                    Accessing...
                  </>
                ) : (
                  <>
                    Access Ministries Management
                    <span className="material-symbols-outlined text-base">login</span>
                  </>
                )}
              </button>

              {/* OR Social Login Divider */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3">
                  <div className="h-px bg-outline-variant/40 flex-grow" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                    Or continue with
                  </span>
                  <div className="h-px bg-outline-variant/40 flex-grow" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSocialLogin("Google")}
                    className="flex items-center justify-center gap-2 h-11 bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 rounded-xl py-2.5 px-3 text-xs font-semibold text-on-surface transition-all cursor-pointer hover:border-outline"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Google
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSocialLogin("Facebook")}
                    className="flex items-center justify-center gap-2 h-11 bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 rounded-xl py-2.5 px-3 text-xs font-semibold text-on-surface transition-all cursor-pointer hover:border-outline"
                  >
                    <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Footer Support Link */}
          <div className="w-full text-center py-2">
            <p className="text-[11px] text-on-surface-variant">
              Need technical assistance?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("IT Support desk: support@seriouschurch.org | Ext: 104");
                }}
                className="text-primary font-bold hover:underline"
              >
                Contact IT Support Desk
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
