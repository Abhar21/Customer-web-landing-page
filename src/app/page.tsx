import React from "react";
import CategoryCard from "@/components/CategoryCard";
import CategoriesCarousel from "@/components/CategoriesCarousel";
import FaqSection from "@/components/FaqSection";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "myMooment | India's 1st Direct Booking Event Platform",
  description: "Book verified caterers, makeup artists, photographers, venues, private theatres, and decorators in India directly with 0% agent markup."
};

// Custom SVG Icons for Categories
const catersIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
  </svg>
);

const mehendiIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11a13.916 13.916 0 00-1.5-6.388c-.831 1.48-1.5 3.32-1.5 5.388 0 1.04.108 2.054.312 3.032m.342-3.332a9.972 9.972 0 011.879-1.996m2.5 10.996A10.048 10.048 0 0015 15a10.048 10.048 0 00-3.75-7.753m0 0l-1.25-1.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const makeupIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const decorIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const photographyIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const privateTheatreIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const venuesIcon = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

export default function Home() {
  interface CategoryItem {
    name: string;
    desc: string;
    bg: string;
    border: string;
    image?: string;
    imageClass?: string;
    isComingSoon?: boolean;
  }

  const categoriesList: CategoryItem[] = [
    { name: "Caterers", desc: "Traditional, gourmet multi-cuisine, & luxury dining setups.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/Card 1.svg", imageClass: "max-h-[82%] w-[124%] scale-[1.06] md:scale-100 md:max-h-[75%] md:w-[110%] origin-bottom bottom-[-24px] md:bottom-[-32px]" },
    { name: "Mehendi", desc: "Elegant bridal designs, traditional patterns, and contemporary art.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 2.png", imageClass: "max-h-[82%] w-[124%] scale-[1.06] md:scale-100 md:max-h-[75%] md:w-[110%] origin-bottom bottom-[-24px] md:bottom-[-32px]" },
    { name: "Decorators", desc: "Stunning floral installations, stage lighting & good backdrops.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 4.png", imageClass: "max-h-[84%] w-[128%] scale-[1.08] group-hover:scale-[1.14] origin-bottom bottom-[-24px]" },
    { name: "Makeup", desc: "Top bridal makeup artists, hair-styling, and fashion makeovers.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 3.png" },
    { name: "Photography", desc: "Candid wedding, professional pre-wedding shoot & more", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 5.png", imageClass: "max-h-[80%] w-[120%] scale-[1.04] group-hover:scale-[1.10] origin-bottom bottom-[-26px]" },
    { name: "Private Theatre", desc: "Book private screen suites for birthdays, anniversary movie watch parties.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 6.png", imageClass: "max-h-[90%] w-[136%] scale-[1.16] group-hover:scale-[1.22] origin-bottom bottom-[-18px]" },
    { name: "Venues", desc: "Find & book the perfect venue for weddings, parties & celebrations.", bg: "bg-zinc-50", border: "border-zinc-200/80", image: "/cardsimages/card 7.png", imageClass: "max-h-[86%] w-[130%] scale-[1.10] group-hover:scale-[1.16] origin-bottom bottom-[-40px]" },
    { name: "Coming Soon", desc: "More events, more moments, more memories, adding soon.", bg: "bg-zinc-50", border: "border-zinc-200/80", isComingSoon: true }
  ];

  return (
    <div className="relative min-h-screen bg-white">


      {/* Header Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-12 md:pb-24 text-center">
        {/* Subtitle tagline (Image 2 style) */}
        <div className="inline-flex items-center justify-center gap-3 sm:gap-6 mb-8 sm:mb-10 md:mb-12 max-w-full px-2">
          <div className="w-4 sm:w-16 h-[1px] bg-zinc-300 flex-shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-wider sm:tracking-widest">
            India's 1st Direct Booking Event Platform
          </span>
          <div className="w-4 sm:w-16 h-[1px] bg-zinc-300 flex-shrink-0" />
        </div>

        <h1 className="flex flex-col gap-3 md:gap-5 text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto text-zinc-900 mb-6">
          <span>Book Directly</span>
          <span className="text-gradient-primary md:text-7xl">Celebrations in Minutes</span>
        </h1>

        <p className="text-xs sm:text-base md:text-xl text-zinc-650 max-w-2xl mx-auto mb-8 leading-relaxed">
          Discover, choose and book everything you need for your celebration directly from trusted event service providers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm sm:max-w-none mx-auto">
          <button className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-black bg-white text-black font-semibold text-sm hover:bg-zinc-50 transition-all cursor-pointer flex items-center justify-center gap-2">
            <span>Register as Partner</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#e6f9f0] text-[#00a86b] border border-[#bbf7d0] tracking-wider uppercase leading-none">
              FREE
            </span>
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-black text-white font-semibold text-sm hover:bg-zinc-800 hover:shadow-lg transition-all cursor-pointer">
            Book directly
          </button>
        </div>
      </section>

      {/* Services Grid Section */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-10 md:py-20 border-t border-zinc-100 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Discover Verified Event Partners
          </h2>
          <p className="text-zinc-600 text-base">
            Select a service to browse real portfolios, read verified client reviews, and book directly.
          </p>
        </div>

        <CategoriesCarousel categoriesList={categoriesList} />
      </section>



      {/* How it Works Timeline */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-10 md:py-20 border-t border-zinc-100">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
            Direct Booking Made Easy
          </h2>
          <p className="text-zinc-600">
            Three simple steps to secure your perfect event professional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
          <div className="liquid-glass-card p-8 sm:p-10 rounded-3xl flex flex-col items-center text-center gap-4 relative">
            <div className="w-12 h-12 rounded-full bg-violet-600 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
              1
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Search & Filter</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Search for services you already know, or discover the best talent using filters. Find the right option based on your preferences, and book directly in minutes.
            </p>
          </div>

          <div className="liquid-glass-card p-8 sm:p-10 rounded-3xl flex flex-col items-center text-center gap-4 relative">
            <div className="w-12 h-12 rounded-full bg-pink-600 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-pink-500/25">
              2
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Customize & Choose</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Customise from wide options directly within the package or service menu. Choose exactly what you need, see the final price, without waiting for sales quotes.
            </p>
          </div>

          <div className="liquid-glass-card p-8 sm:p-10 rounded-3xl flex flex-col items-center text-center gap-4 relative">
            <div className="w-12 h-12 rounded-full bg-amber-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-amber-500/25">
              3
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Confirm Booking</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Select your customized package, confirm your booking and pay securely through trusted third-party payment gateway providers. Once payment is processed, your booking is confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-20 border-t border-zinc-100">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-600">
            Everything you need to know about booking direct.
          </p>
        </div>

        <FaqSection />
      </section>

      {/* Footer Call-To-Action Banner */}
      <section className="max-w-6xl mx-auto px-6 py-10 md:py-12 mb-16">
        <div className="relative rounded-3xl overflow-hidden glassmorphism px-5 py-10 md:p-16 border border-zinc-200/50 text-center flex flex-col items-center gap-6">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-pink-600/5 to-amber-500/5 blur-3xl pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-zinc-900 leading-tight z-10">
            Book Your Next <span className="text-gradient-primary">Mooment</span> Directly
          </h2>
          <p className="text-zinc-600 text-base md:text-lg max-w-2xl z-10">
            Unlock transparent event budgeting today. Discover, Book directly with India's best event partners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-sm sm:max-w-none mt-4 z-10">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold bg-black text-white hover:bg-zinc-800 transition-all cursor-pointer">
              Book Directly
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold border border-zinc-300 text-zinc-700 hover:bg-zinc-50 transition-all cursor-pointer flex items-center justify-center gap-2">
              <span>Join as a Partner</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#e6f9f0] text-[#00a86b] border border-[#bbf7d0] tracking-wider uppercase leading-none">
                FREE
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-gradient-to-b from-white to-[#fff0f4] py-16 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Left Block */}
          <div className="flex flex-col items-start">
            <img
              src="/myMooment Name.png"
              alt="myMooment"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 mt-6 max-w-md leading-tight">
              India's 1st direct booking event platform
            </h3>
            <p className="text-zinc-500 text-sm md:text-base mt-4 font-medium">
              Celebrate Every Moment with #myMooment
            </p>
          </div>

          {/* Right Block */}
          <div className="flex flex-col gap-8 w-full md:w-auto mt-2">
            {/* Links and Socials Columns */}
            <div className="flex flex-col sm:flex-row gap-10 md:gap-16 items-start text-left">
              {/* For Partner Section */}
              <div className="flex flex-col items-start gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  For Partner
                </span>
                <a href="#" className="flex items-center gap-1.5 text-zinc-800 hover:text-pink-600 text-base font-bold transition-colors">
                  Register as Partner
                  <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#e6f9f0] text-[#00a86b] border border-[#bbf7d0] tracking-wider">
                    FREE
                  </span>
                </a>
              </div>

              {/* Contact Section */}
              <div className="flex flex-col items-start gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Contact
                </span>
                <a href="mailto:info@mymooment.com" className="text-zinc-800 hover:text-pink-600 text-base font-bold transition-colors">
                  info@mymooment.com
                </a>
              </div>
            </div>

            {/* Download App Section (placed below the 2 columns) */}
            <div className="flex flex-col items-start gap-2 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Download App
              </span>
              <div className="flex flex-wrap gap-4 items-center mt-1">
                {/* Play Store Link */}
                <a
                  href="#"
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-zinc-200 text-zinc-900 hover:bg-zinc-50 transition-colors"
                >
                  <svg className="w-6 h-6 fill-current text-zinc-855" viewBox="0 0 24 24">
                    <path d="m12.954 11.616 2.957-2.957L6.36 3.291c-.633-.342-1.226-.39-1.746-.016zm3.461 3.462 3.074-1.729c.6-.336.929-.812.929-1.34 0-.527-.329-1.004-.928-1.34l-2.783-1.563-3.133 3.132zM4.1 4.002c-.064.197-.1.417-.1.658v14.705c0 .381.084.709.236.97l8.097-8.098zm8.854 8.855L4.902 20.91q.232.09.495.09.47 0 .968-.276l9.255-5.197z"></path>
                  </svg>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-zinc-500">GET IT ON</span>
                    <span className="text-[13px] font-extrabold uppercase tracking-wider text-zinc-900">Play Store</span>
                  </div>
                </a>
                {/* App Store Coming Soon */}
                <div
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-zinc-200 text-zinc-400 cursor-not-allowed select-none"
                >
                  <svg className="w-6 h-6 fill-current text-zinc-400" viewBox="0 0 24 24">
                    <path d="M19.665 16.811a10.3 10.3 0 0 1-1.021 1.837q-.807 1.15-1.316 1.592-.787.723-1.692.744-.649.001-1.562-.373-.914-.372-1.683-.371-.805-.001-1.73.371-.924.375-1.495.393-.866.038-1.729-.764-.55-.48-1.377-1.648-.885-1.245-1.455-2.891-.61-1.78-.611-3.447 0-1.91.826-3.292a4.86 4.86 0 0 1 1.73-1.751 4.65 4.65 0 0 1 2.34-.662q.69.001 1.81.422c1.12.421 1.227.422 1.436.422q.237 0 1.593-.498 1.279-.46 2.163-.384 2.4.192 3.6 1.895-2.145 1.301-2.123 3.637.02 1.82 1.317 3.023a4.3 4.3 0 0 0 1.315.863q-.159.46-.336.882M15.998 2.38q-.001 1.426-1.039 2.659c-.836.976-1.846 1.541-2.941 1.452a3 3 0 0 1-.021-.36c0-.913.396-1.889 1.103-2.688q.528-.606 1.343-1.009.813-.397 1.536-.435.02.192.019.381"></path>
                  </svg>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-zinc-400">Download on the</span>
                    <span className="text-[13px] font-extrabold uppercase tracking-wider text-zinc-400">App Store</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] tracking-wider uppercase leading-none">
                    Soon
                  </span>
                </div>
              </div>
            </div>

            {/* Social Media Section (placed below Download App) */}
            <div className="flex flex-col items-start gap-1.5 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Social Media
              </span>
              <div className="flex gap-4 items-center mt-1 justify-start">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white shadow-md shadow-pink-100/50 border border-zinc-100 flex items-center justify-center text-pink-500 hover:scale-105 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white shadow-md shadow-pink-100/50 border border-zinc-100 flex items-center justify-center text-pink-500 hover:scale-105 transition-all duration-200"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth={2} viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between border-t border-zinc-200/50 pt-8 text-xs text-zinc-500 gap-4">
          <p>© 2026 myMooment. All Rights Reserved</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-800 transition-colors">About Us</a>
            <a href="#" className="hover:text-zinc-800 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-800 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
