"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MaskReveal } from "@/src/components/TextChoreography";

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/admin/login");
    }
  }, [user, router]);

  if (!user || user.role !== "admin") {
    return null;
  }

  const stats = [
    { label: "Total Waitlist Registrations", value: "1,247", change: "+12% this week" },
    { label: "Asset Documentation", value: "11/11", change: "All examples ready" },
    { label: "Active Frameworks", value: "6/6", change: "Fully prepared" },
    { label: "Pages Published", value: "10/10", change: "All live" },
  ];

  const recentActivity = [
    { action: "Investor registered", email: "user@example.com", time: "2 hours ago" },
    { action: "Contact form submitted", email: "contact@example.com", time: "5 hours ago" },
    { action: "Waitlist confirmation", email: "verified@example.com", time: "1 day ago" },
  ];

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Header */}
          <MaskReveal direction="up" className="mb-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-5xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-white/70">Welcome back, {user.name}</p>
              </div>
              <button
                onClick={logout}
                className="rounded-lg bg-rose-500/20 border border-rose-500/40 px-6 py-3 font-semibold text-rose-300 transition-all hover:bg-rose-500/30"
              >
                Logout
              </button>
            </div>
          </MaskReveal>

          {/* Stats Grid */}
          <MaskReveal direction="up" className="mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="rounded-lg border border-white/10 bg-[#161616]/50 p-6">
                <p className="text-white/60 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-amber-300 mb-2">{stat.value}</p>
                <p className="text-xs text-emerald-400">{stat.change}</p>
              </div>
            ))}
          </MaskReveal>

          {/* Management Sections */}
          <MaskReveal direction="up" className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-white">Management Sections</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Waitlist Management",
                  description: "View and manage investor registrations",
                  icon: "📋",
                  href: "#",
                },
                {
                  title: "Content Management",
                  description: "Edit pages and frameworks",
                  icon: "📄",
                  href: "#",
                },
                {
                  title: "Asset Management",
                  description: "Manage gemstone assets and valuations",
                  icon: "💎",
                  href: "#",
                },
                {
                  title: "Communication",
                  description: "Send updates to investors",
                  icon: "📧",
                  href: "#",
                },
                {
                  title: "Analytics",
                  description: "View platform analytics and metrics",
                  icon: "📊",
                  href: "#",
                },
                {
                  title: "Settings",
                  description: "Platform configuration and security",
                  icon: "⚙️",
                  href: "#",
                },
              ].map((section, index) => (
                <Link key={index} href={section.href}>
                  <div className="rounded-lg border border-white/10 bg-[#161616]/50 p-6 hover:border-amber-400/40 transition-all cursor-pointer">
                    <div className="text-3xl mb-3">{section.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{section.title}</h3>
                    <p className="text-sm text-white/60">{section.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </MaskReveal>

          {/* Recent Activity */}
          <MaskReveal direction="up">
            <h2 className="text-2xl font-bold mb-6 text-white">Recent Activity</h2>
            <div className="rounded-lg border border-white/10 bg-[#161616]/50 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">Action</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">Email</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((activity, index) => (
                    <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-sm text-white">{activity.action}</td>
                      <td className="px-6 py-4 text-sm text-white/70">{activity.email}</td>
                      <td className="px-6 py-4 text-sm text-white/50">{activity.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MaskReveal>
        </div>
      </section>
    </main>
  );
}
