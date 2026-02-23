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
            Get answers about plans, billing, and what FinTrack offers
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Can I change plans?
            </h2>
            <p>
              Yes. Switch between plans anytime without penalties. Upgrade or
              downgrade whenever your needs change, and we'll adjust your
              billing accordingly.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              What payment methods work?
            </h2>
            <p>
              We accept all major credit cards, debit cards, and digital
              wallets. Your payment information stays secure with
              industry-standard encryption throughout the process.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Is there a free trial?
            </h2>
            <p>
              The free plan never expires. Start tracking immediately with
              automatic expense tracking and basic budgets. Upgrade to student
              or pro whenever you're ready.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              What about refunds?
            </h2>
            <p>
              Request a refund within thirty days of purchase, no questions
              asked. We stand behind our product and want you confident in your
              choice.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Do you offer discounts?
            </h2>
            <p>
              Pay yearly and save twenty percent on student and pro plans.
              Annual billing locks in your rate and gives you better value over
              time.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Is my data safe?
            </h2>
            <p>
              Your financial information is encrypted and stored securely. We
              never sell your data and comply with all privacy regulations to
              keep you protected.
            </p>
          </div>
        </div>
        <div className="mt-12 md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Need more help?
          </h4>
          <p className="md:text-md">Reach out to our team anytime</p>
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
