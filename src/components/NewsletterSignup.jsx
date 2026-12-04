import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { subscribeNewsletter } from "../lib/api.js";

// Email signup that saves to POST /api/subscribe (same endpoint as other pages).
export default function NewsletterSignup({
  source = "website",
  title = "Straight from our desk, to your inbox",
  text = "New articles and practical HR technology playbooks. No spam.",
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await subscribeNewsletter(email, source);
      setStatus("success");
      setEmail("");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-8 text-center text-white shadow-float sm:p-12">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">{text}</p>

        {status === "success" ? (
          <div className="mt-8 flex items-center justify-center gap-2 text-lg font-semibold" role="status">
            <CheckCircle2 className="h-6 w-6 text-green-300" />
            Thank you! You have successfully joined our subscriber list.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor={`newsletter-${source}`}>Email address</label>
            <input
              id={`newsletter-${source}`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="flex-1 rounded-md border border-white/30 bg-white px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-300"
            />
            <button type="submit" disabled={status === "loading"} className="btn-primary disabled:opacity-70">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading…
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm text-red-200" role="alert">{error}</p>
        )}
      </div>
    </section>
  );
}
