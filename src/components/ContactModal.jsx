import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { submitContact } from "../lib/api.js";

const empty = { name: "", email: "", mobile: "", interest: "Phenom Solutions", message: "", botcheck: false };
const interests = [
  "Implementation & Transformation",
  "Integration Engineering",
  "Collaborative Managed Services",
  "Delivery Excellence & Quality Engineering",
  "AI & Automation",
  "HR Technology Consulting",
  "Other/Not Sure Yet",
];

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    onClose();
    if (status === "success") {
      setForm(empty);
      setStatus("idle");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await submitContact(form);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  const field =
    "mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-brand-950/60 p-0 sm:items-center sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Techlinx"
    >
      <div
        className="max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-float sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-brand-900">Let’s Build Better HR Technology Together.</h3>
            <p className="mt-1 text-xs text-slate-600">Tell us about your goals, challenges or upcoming projects. Let’s explore how Techlinx can help you move forward.</p>
          </div>
          <button onClick={handleClose} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-500" />
            <p className="mt-4 text-lg font-bold">Thank you!</p>
            <p className="mt-1 text-sm text-slate-600">Our team will contact you shortly.</p>
            <button onClick={handleClose} className="btn-solid mt-6">Close</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {/* Honeypot for spam bots: hidden from people, never tick it */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              checked={form.botcheck}
              onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Full Name *
                <input name="name" placeholder="Enter your name" required value={form.name} onChange={update} className={field} />
              </label>
              <label className="text-sm font-medium">
                Work Email *
                <input name="email" placeholder="Enter your email" type="email" required value={form.email} onChange={update} className={field} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Phone Number
                <input name="mobile" placeholder="Enter your phone number" value={form.mobile} onChange={update} className={field} />
              </label>
              <label className="text-sm font-medium">
                Company Name *
                <input name="company" placeholder="Enter your company name" required value={form.company} onChange={update} className={field} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-1">
              <label className="text-sm font-medium">
                I'm interested in *
                <select name="interested_in" value={form.interest} onChange={update} className={field}>
                  {interests.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="block text-sm font-medium">
              Tell us about your project *
              <textarea name="message" placeholder="Share your requirements, challenges or platforms..." rows={4} required value={form.message} onChange={update} className={field} />
            </label>

            {status === "error" && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={status === "loading"} className="btn-solid w-full disabled:opacity-60">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                </>
              ) : (
                "Submit Enquiry"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
