import type { Metadata } from "next";
import "../globals.css";

// ✅ Google Ads landing page — SEO metadata
export const metadata: Metadata = {
  title: "Shoolini University Online Courses Admission 2026 | Google Ads",
  description:
    "Apply for Shoolini University online courses like MBA, BBA, BCA, MCA. Check fees, eligibility and admission process.",
  alternates: {
    canonical: "https://myonlinedegree.online/shoolini-google",
  },
  robots: {
    index: false, // paid ads landing page — keep out of organic index
    follow: false,
  },
};

export default function ShooliniGoogleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* ❌ No html, no body — root layout owns them */}
      <div className="bg-white text-gray-900 min-h-screen">
        {children}
      </div>
    </>
  );
}
