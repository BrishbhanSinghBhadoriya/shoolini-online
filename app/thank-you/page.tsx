import Link from "next/link";
import GoogleAdsConversion from "../components/GoogleAdsConversion";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      {/* ✅ Google Ads Lead_Submit conversion event */}
      <GoogleAdsConversion />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Thank You!
        </h1>
        <p className="text-gray-600 mb-8">
          Your enquiry has been submitted successfully. Our expert counselor will contact you shortly to guide you further.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="block w-full bg-[#ff2b57] text-white py-3 rounded-xl font-bold hover:bg-[#ff5fa2] transition shadow-lg"
          >
            Back to Home
          </Link>
          
          <p className="text-sm text-gray-400">
            #ThinkSuccessWithShoolini
          </p>
        </div>
      </div>
    </div>
  );
}
