"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does 'Direct Booking' mean?",
    answer:
      "Direct Booking means you can discover services, choose what you need, and book directly through myMooment without calls, agents, or unnecessary back-and-forth. myMooment connects you directly with myPartners, making it easier to find the right services, view available options, and book them in minutes."
  },
  {
    question: "How do I know the Partners are verified?",
    answer:
      "Every myPartner profile on myMooment goes through a multi-step verification process before going live. We review and verify the documents and information submitted by each partner to help ensure that the details provided are genuine and complete. Only partners who successfully complete the required verification process are approved to go live on the platform."
  },
  {
    question: "Can I customize Partners packages directly?",
    answer:
      "Absolutely! Every package on myMooment is designed to be customizable. You can select the options you need, modify the available choices directly within the package menu, and create a package that matches your requirements before booking."
  },
  {
    question: "Is there any payment protection for bookings?",
    answer:
      "Yes. Payments made through myMooment are securely processed by trusted third-party payment gateway providers such as Razorpay, Cashfree, or other authorized payment providers. These providers use appropriate security measures to process your payment securely. myMooment does not directly handle or store sensitive payment credentials such as your card number, CVV or UPI PIN."
  },
  {
    question: "What categories can I book on myMooment?",
    answer:
      "myMooment is a new digitalized event platform designed to bring everything you need for your celebrations into one place. You can discover and book event-related services such as Caterers, Mehendi Artists, Makeup Artists, Decorators, Photographers, Private Theatre experiences, Event Venues, and many more. We’re continuously expanding our categories, with many more event services and experiences coming soon making myMooment your one-stop platform to discover, customize, and book everything for your event in minutes."
  }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className="rounded-2xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 transition-all duration-300 overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
            >
              <span className="text-base md:text-lg font-semibold text-zinc-900 group-hover:text-violet-600 transition-colors">
                {item.question}
              </span>
              <span
                className={`ml-4 flex-shrink-0 w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200/50 flex items-center justify-center text-zinc-500 transform transition-all duration-300 ${isOpen ? "rotate-180 bg-violet-100 border-violet-200 text-violet-600" : ""
                  }`}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </button>

            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[500px] border-t border-zinc-100" : "max-h-0"
                }`}
            >
              <div className="p-6 text-sm md:text-base text-zinc-600 leading-relaxed bg-transparent">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
