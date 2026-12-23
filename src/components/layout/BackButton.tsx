"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  // Only on inner pages (e.g. /services/web-development, /projects/hrms),
  // not on the main pages linked from the header (/services, /projects, ...).
  const isNestedPage = pathname.split("/").filter(Boolean).length > 1;
  if (!isNestedPage) return null;

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  }

  return (
    <button type="button" className="back-button" onClick={goBack} aria-label="Go back">
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
    </button>
  );
}
