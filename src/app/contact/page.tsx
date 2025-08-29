'use client';

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data?.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(data?.message || "Something went wrong. Please try again.");
      }
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Network error. Please try again.");
    }
  }

  if (loading || !user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <aside className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Contact Information</h2>
            <div className="mt-4 space-y-4 text-sm leading-6">
              <div>
                <p className="font-medium">Joseph Ndiang'ui Githinji</p>
                <p className="text-slate-600">BSc Nursing and Insulin IQ certified coach</p>
                <a href="mailto:Joseph.githinji@afya-watch.com" className="text-slate-600 hover:underline">
                  Joseph.githinji@afya-watch.com
                </a>
                <div>
                  <a
                    href="https://www.myinsuliniq.com/joseph-ndiangui-githinji"
                    className="inline-flex items-center rounded-xl bg-[#0a2a66] px-4 py-2 text-sm font-medium text-white shadow-sm mt-1 hover:bg-[#0a2a66]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0a2a66]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Website
                  </a>
                </div>
              </div>

              <div>
                <p className="font-medium">Ruth Wanja</p>
                <p className="text-slate-600">BSc Nutrition and Dietetics, Registered Clinical Nutritionist</p>
                <a href="mailto:Ruth.wanja@afya-watch.com" className="text-slate-600 hover:underline">
                  Ruth.wanja@afya-watch.com
                </a>
              </div>
            </div>
          </aside>

          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Send a Message</h2>

            {status === "success" && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                Thank you! Your message has been sent. We'll get back to you shortly.
              </div>
            )}
            {status === "error" && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {error}
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-6 space-y-5" autoComplete="on">
              <input type="hidden" name="access_key" value="c8828230-4ad7-42ba-b93e-f2ba31345b56" />
              <input type="hidden" name="subject" value="New Contact Form Submission" />
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0a2a66]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0a2a66]"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    pattern="[0-9+\-()\s]{7,}"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0a2a66]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Preferred Contact Method</label>
                  <select
                    name="contact_method"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0a2a66]"
                    defaultValue="Email"
                  >
                    <option>Email</option>
                    <option>WhatsApp</option>
                    <option>Phone Call</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0a2a66]"
                  placeholder="Tell us what you'd like to discuss..."
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center rounded-xl bg-[#0a2a66] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#0a2a66]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0a2a66] disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
