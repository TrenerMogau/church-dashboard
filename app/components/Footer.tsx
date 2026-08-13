import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30 text-on-surface-variant pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Church Brand & Mission */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Rp82EF3OVdNNShb1yX_TpkpV-fnXM3bSIENRvtPXH6c1boots88OWG-rGr7AE40W9SA_zADlPq4SlkeW-kv16MxrP5-23noXfgmY0bEa0Q2w2_W6p-nG521WBxlR3VusCa4FpdK86hS_NDp9MZBpmiFKjXP4cxEn5zIbJ_Ca0EZFx03XbVizulvlJu8rmPmyhEk2lwoJCHJNyWSV1By9-sJDkpbcUn-pDBcjU-6jYPs1625xlcHvzXe36Uax6gKuVQ"
              alt="Serious Christian Church Logo"
              className="h-9 w-auto object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-primary font-display">
              Serious Christian Church
            </span>
          </div>
          <p className="text-sm text-on-surface-variant/80 leading-relaxed mb-6">
            A vibrant, biblically-grounded community committed to empowering lives, reaching the lost, and raising strong spiritual leaders for Christ in our generation.
          </p>
          <div className="flex items-center gap-3">
            {["facebook", "share", "subscriptions", "podcasts"].map((icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/50 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary transition-all"
                aria-label={`Social icon ${icon}`}
              >
                <span className="material-symbols-outlined text-lg">{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2">
          <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider mb-4 font-display">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home Page
              </Link>
            </li>
            <li>
              <Link href="/ministries" className="hover:text-primary transition-colors">
                Active Ministries
              </Link>
            </li>
            <li>
              <Link href="/sermons" className="hover:text-primary transition-colors">
                Sermon Archive
              </Link>
            </li>
            <li>
              <Link href="/locations" className="hover:text-primary transition-colors">
                Campuses & Times
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-primary transition-colors">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Service Hours */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider mb-4 font-display">
            Weekly Services
          </h4>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-on-surface">Sunday Main Worship</p>
              <p className="text-xs text-on-surface-variant/70">8:30 AM & 10:45 AM (In-person & Online)</p>
            </div>
            <div>
              <p className="font-semibold text-on-surface">Wednesday Bible Study</p>
              <p className="text-xs text-on-surface-variant/70">7:00 PM (Sanctuary)</p>
            </div>
            <div>
              <p className="font-semibold text-on-surface">Friday Youth Service</p>
              <p className="text-xs text-on-surface-variant/70">6:30 PM (Youth Hall)</p>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider mb-4 font-display">
            Stay Connected
          </h4>
          <p className="text-xs text-on-surface-variant/80 mb-4">
            Subscribe to receive weekly sermon notes, pastoral announcements, and event updates.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed to Serious Christian Church updates!");
            }}
            className="flex flex-col gap-2"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="bg-surface-container border border-outline-variant/60 rounded p-2.5 text-sm text-on-surface focus:border-primary focus:outline-none placeholder:text-on-surface-variant/50"
              required
            />
            <button
              type="submit"
              className="bg-primary text-on-primary font-bold text-sm py-2.5 rounded hover:bg-primary-container transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12 pt-6 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-xs text-on-surface-variant/60 gap-4">
        <p>© {new Date().getFullYear()} Serious Christian Church. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}
