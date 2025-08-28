"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { User, Menu, X, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
    { href: "/appointment", label: "Appointment" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Handle Escape key to close "Coming Soon" modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowComingSoon(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleLogout = async () => {
    setError(null);
    setLogoutLoading(true);
    try {
      await logout();
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Failed to log out. Please try again.");
      console.error("Logout failed:", err);
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <nav className="bg-slate-900 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/Logo.jpg"
                alt="Afyattude Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-white text-2xl font-bold tracking-tight hover:text-blue-200 transition-colors">
                Afyattude
              </span>
            </Link>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) =>
              link.label === "Resources" ? (
                <button
                  key={link.href}
                  onClick={() => setShowComingSoon(true)}
                  className="text-white hover:text-blue-200 font-medium transition-colors duration-200 hover:underline underline-offset-4"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-blue-200 font-medium transition-colors duration-200 hover:underline underline-offset-4"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!loading && user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center space-x-2 text-white hover:text-blue-200 font-medium transition-colors duration-200"
                >
                  <User size={20} />
                  <span>{user.email?.split("@")[0]}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="flex items-center space-x-2 text-white hover:text-red-400 font-medium transition-colors duration-200"
                >
                  <LogOut size={20} />
                  <span>{logoutLoading ? "Logging out..." : "Logout"}</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="flex items-center space-x-2 text-white hover:text-blue-200 font-medium transition-colors duration-200"
                >
                  <User size={20} />
                  <span>Login</span>
                </Link>
                <Link
                  href="/signup"
                  className="flex items-center space-x-2 text-white hover:text-blue-200 font-medium transition-colors duration-200"
                >
                  <span>Sign up</span>
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-blue-200 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) =>
                link.label === "Resources" ? (
                  <button
                    key={link.href}
                    onClick={() => {
                      setShowComingSoon(true);
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-white hover:bg-slate-700 hover:text-blue-200 rounded-md transition-colors"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-3 py-2 text-white hover:bg-slate-700 hover:text-blue-200 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}

              {!loading && user ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  disabled={logoutLoading}
                  className="flex w-full items-center space-x-2 px-3 py-2 text-white hover:bg-slate-700 hover:text-red-400 rounded-md transition-colors"
                >
                  <LogOut size={20} />
                  <span>{logoutLoading ? "Logging out..." : "Logout"}</span>
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex items-center space-x-2 px-3 py-2 text-white hover:bg-slate-700 hover:text-blue-200 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User size={20} />
                    <span>Login</span>
                  </Link>
                  <Link
                    href="/signup"
                    className="block px-3 py-2 text-white hover:bg-slate-700 hover:text-blue-200 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {showComingSoon && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center max-w-sm mx-auto">
            <h2 className="text-xl font-bold text-gray-800">Coming Soon</h2>
            <p className="text-gray-600 mt-2">Hang in there</p>
            <button
              onClick={() => setShowComingSoon(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50">
          {error}
          <button
            onClick={() => setError(null)}
            className="ml-4 text-white hover:text-gray-200"
            aria-label="Close error"
          >
            &times;
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;