import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, LeadFormValues } from "../lib/formSchema";
import useEmailForm from "../lib/useEmailForm";
import { MapPin, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import { PageHero, HeroStatsCard } from "../components/sections/PageHero";
import { OFFICES, SITE } from "../data/site";
import { getPageHead } from "../data/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => getPageHead("/contact"),
});

const SERVICES = [
  "CRM Software",
  "HRMS & Payroll",
  "ERP System",
  "Workflow Automation",
  "Inventory Management",
  "Cloud Application",
  "AI Business Tools",
  "Branding",
  "Website Building",
  "Digital Marketing",
  "Other",
];
const BUDGETS = ["Under ₹1 Lakh", "₹1L–₹5L", "₹5L–₹15L", "₹15L–₹50L", "₹50L+"];

const field =
  "bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm w-full focus:border-purple-400 focus:ring-2 focus:ring-purple-100 focus:outline-none transition";

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { loading, submit } = useEmailForm();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    mode: "onChange",
    defaultValues: {
      full_name: "",
      company_name: "",
      work_email: "",
      phone_number: "",
      service_interest: "",
      project_budget: "",
      project_description: "",
      hp_field: "",
    },
  });

  async function onSubmit(values: LeadFormValues) {
    const result = await submit(values);
    if (result.ok) {
      setSubmitted(true);
      reset();
      // scroll success into view
      const el = document.getElementById("contact-success");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title="Let's Build Something Great Together"
        subtitle="Tell us about your project — our team will get back to you within 2 business hours."
        rightCard={<HeroStatsCard />}
      />

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tell Us About Your Project</h3>
            {submitted ? (
              <div
                id="contact-success"
                className="bg-[#F5F3FF] border border-purple-200 rounded-2xl p-8 text-center"
              >
                <h4 className="text-xl font-bold text-[#1E0A3C] mb-2">
                  Thanks — we got your message!
                </h4>
                <p className="text-gray-600">Our team will reach out within 2 business hours.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div>
                  <input {...register("full_name")} placeholder="Full Name*" className={field} />
                  {errors.full_name ? (
                    <div className="text-red-500 text-sm mt-1">{errors.full_name.message}</div>
                  ) : null}
                </div>

                <div>
                  <input
                    {...register("company_name")}
                    placeholder="Company Name*"
                    className={field}
                  />
                  {errors.company_name ? (
                    <div className="text-red-500 text-sm mt-1">{errors.company_name.message}</div>
                  ) : null}
                </div>

                <div>
                  <input
                    {...register("work_email")}
                    type="email"
                    placeholder="Work Email*"
                    className={field}
                  />
                  {errors.work_email ? (
                    <div className="text-red-500 text-sm mt-1">{errors.work_email.message}</div>
                  ) : null}
                </div>

                <div>
                  <input
                    {...register("phone_number")}
                    type="tel"
                    placeholder="Phone Number*"
                    className={field}
                  />
                  {errors.phone_number ? (
                    <div className="text-red-500 text-sm mt-1">{errors.phone_number.message}</div>
                  ) : null}
                </div>

                <div>
                  <select {...register("service_interest")} defaultValue="" className={field}>
                    <option value="" disabled>
                      Service Interest*
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service_interest ? (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.service_interest.message}
                    </div>
                  ) : null}
                </div>

                <div>
                  <select {...register("project_budget")} defaultValue="" className={field}>
                    <option value="" disabled>
                      Project Budget
                    </option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.project_budget ? (
                    <div className="text-red-500 text-sm mt-1">{errors.project_budget.message}</div>
                  ) : null}
                </div>

                <div className="md:col-span-2">
                  <textarea
                    {...register("project_description")}
                    placeholder="Tell us about your project (optional)"
                    rows={5}
                    className={`${field} md:col-span-2`}
                  />
                  {errors.project_description ? (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.project_description.message}
                    </div>
                  ) : null}
                </div>

                {/* honeypot - keep visually hidden */}
                <input
                  {...register("hp_field")}
                  type="text"
                  name="hp_field"
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className={`md:col-span-2 ${loading ? "opacity-70 pointer-events-none" : ""} bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-bold rounded-xl py-4 transition flex items-center justify-center gap-2`}
                >
                  {loading ? (
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      ></path>
                    </svg>
                  ) : null}
                  {loading ? "Sending Message..." : "Send Message"}
                </button>
                <p className="md:col-span-2 text-gray-400 text-sm text-center">
                  We typically reply within 2 business hours. No commitment required.
                </p>
              </form>
            )}
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Offices</h3>
            <div className="space-y-4">
              {OFFICES.map((o) => (
                <div key={o.city} className="bg-[#F8F7FF] rounded-2xl p-6 flex gap-4">
                  <MapPin size={22} className="text-[#EC4899] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {o.flag ? <span className="mr-2">{o.flag}</span> : null}
                      {o.city}
                    </h4>
                    <div className="text-[#EC4899] text-sm">{o.state}</div>
                    <p className="text-gray-500 text-sm mt-1">{o.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#1E0A3C] text-white rounded-2xl p-6 mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#F472B6]" />
                {SITE.email}
              </div>
              <div className="flex items-center gap-3">
                <Globe size={16} className="text-[#F472B6]" />
                {SITE.website}
              </div>
              <div className="text-white/60 pt-2 border-t border-white/10 mt-2">
                Mon–Sat, 9AM–7PM IST
              </div>
            </div>

            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#25D366] hover:brightness-110 text-white rounded-xl py-3.5 font-semibold mt-4 flex items-center justify-center gap-2 transition"
            >
              <MessageCircle size={18} /> Chat with us on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7FF] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Find Us</h3>
          <div className="bg-gray-100 rounded-2xl h-80 overflow-hidden">
            <iframe
              title="Company location"
              src={
                "https://maps.google.com/maps?q=https://maps.app.goo.gl/SZFnb2PwsVynM6Ss6?g_st=ic&output=embed"
              }
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-3 text-sm">
            <a
              href="https://maps.app.goo.gl/SZFnb2PwsVynM6Ss6?g_st=ic"
              target="_blank"
              rel="noreferrer"
              className="text-[#2563eb] underline"
            >
              Open location in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
