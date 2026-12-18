import { useEffect, useRef } from "react";

const SDK_SRC = "https://platform.linkedin.com/in.js";

/**
 * Official LinkedIn "Follow Company" plugin (live follower count).
 * - companyId: numeric LinkedIn company ID (see src/data/site.js).
 * - counter: "right" | "top" | "none"
 * Renders `fallback` until a companyId is provided.
 */
export default function LinkedInFollow({ companyId, counter = "right", fallback = null }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!companyId || !ref.current) return;
    const box = ref.current;

    // The widget tag must be in the DOM before the SDK scans the page.
    box.innerHTML = "";
    const widget = document.createElement("script");
    widget.type = "IN/FollowCompany";
    widget.setAttribute("data-id", String(companyId));
    widget.setAttribute("data-counter", counter);
    box.appendChild(widget);

    if (window.IN && typeof window.IN.parse === "function") {
      // SDK already loaded (e.g. navigating back to the page): re-scan.
      window.IN.parse(box);
    } else if (!document.querySelector(`script[src="${SDK_SRC}"]`)) {
      const sdk = document.createElement("script");
      sdk.src = SDK_SRC;
      sdk.async = true;
      sdk.text = "lang: en_US"; // the SDK reads its config from the tag body
      document.body.appendChild(sdk);
    }

    return () => {
      box.innerHTML = "";
    };
  }, [companyId, counter]);

  if (!companyId) return fallback;
  return <div ref={ref} className="min-h-[28px] min-w-[120px]" />;
}
