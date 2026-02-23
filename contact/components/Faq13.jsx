"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";

export function Faq13() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 w-full max-w-lg md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Questions
          </h2>
          <p className="md:text-md">
            Find answers to what matters most about managing your money.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              How do I get started?
            </h2>
            <p>
              Sign up takes less than a minute. Create your account, link your
              bank, and start tracking your spending right away. We handle the
              rest.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Is my data secure?
            </h2>
            <p>
              Your information is encrypted and protected. We use bank-level
              security to keep your financial data safe. You control what you
              share.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Can I use FinTrack offline?
            </h2>
            <p>
              FinTrack works best with an internet connection. You can view
              cached data offline, but real-time updates require being online.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              What banks do you support?
            </h2>
            <p>
              We connect with most major banks and financial institutions. Check
              our features page for a complete list of supported banks in your
              region.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Do you charge fees?
            </h2>
            <p>
              No hidden fees. Our pricing is straightforward and transparent.
              See our pricing page for all available plans.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              How do I cancel my account?
            </h2>
            <p>
              You can cancel anytime from your account settings. No questions
              asked, no penalties. Your data is yours to keep or delete.
            </p>
          </div>
        </div>
        <div className="mt-12 md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Need more help?
          </h4>
          <p className="md:text-md">Reach out to our support team below.</p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
