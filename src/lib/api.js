// Base URL of the backend. In dev, Vite proxies /api to localhost:5000.

import { Type } from "lucide-react";

// In production set VITE_API_URL (e.g. https://api.yourdomain.com).
const API_URL = import.meta.env.VITE_API_URL || "";

// Contact form delivery.
// If VITE_WEB3FORMS_KEY is set, submissions go to Web3Forms (they are emailed to
// the address registered with that key). Otherwise they go to the Node/MongoDB
// backend at POST /api/contact.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

if (import.meta.env.DEV) {
  console.info(
    WEB3FORMS_KEY
      ? "[contact form] Web3Forms is enabled."
      : "[contact form] VITE_WEB3FORMS_KEY not found – using the backend at /api/contact instead."
  );
}

const MISSING_KEY_HINT =
  "No Web3Forms key was found (VITE_WEB3FORMS_KEY is empty) and the backend is not responding. " +
  "Create frontend/.env containing VITE_WEB3FORMS_KEY=your-key, then stop and restart npm run dev.";

export async function submitContact(payload) {
  if (WEB3FORMS_KEY) {
    let res;
    try {
      res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: payload.subject || `New enquiry from ${payload.name} – Techlinx`,
          from_name: "Techlinx IT Services",
          name: payload.name,
          email: payload.email, // Web3Forms uses this as the reply-to address
          mobile: payload.mobile || "-",
          company: payload.company,
          website: payload.website,
          country: payload.country,
          Type: payload.type,
          interested_in: payload.interest,
          message: payload.message,
          // Honeypot: only sent when a bot ticks it (a browser omits an unticked checkbox)
          ...(payload.botcheck ? { botcheck: true } : {}),
        }),
      });
    } catch {
      throw new Error("Could not reach the server. Please check your connection and try again.");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Something went wrong. Please try again.");
    }
    return data;
  }

  let res;
  try {
    res = await fetch(`${API_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(import.meta.env.DEV ? MISSING_KEY_HINT : "Could not reach the server. Please try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.message || (import.meta.env.DEV ? MISSING_KEY_HINT : "Something went wrong. Please try again.")
    );
  }
  return data;
}

export async function subscribeNewsletter(email, source = "enterprise-solutions") {
  const res = await fetch(`${API_URL}/api/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }
  return data;
}
