"use client";

import {
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@relume_io/relume-ui";
import React from "react";
import { BiCheck } from "react-icons/bi";

export function Pricing25() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-8 max-w-lg text-center md:mb-10 lg:mb-12">
          <p className="mb-3 font-semibold md:mb-4">Simple</p>
          <h1 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Three tiers
          </h1>
          <p className="md:text-md">Choose what works for your situation</p>
        </div>
        <Tabs defaultValue="monthly">
          <TabsList className="mx-auto mb-12 w-fit">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">Yearly</TabsTrigger>
          </TabsList>
          <TabsContent
            value="monthly"
            className="grid grid-cols-1 gap-8 data-[state=active]:animate-tabs lg:grid-cols-3"
          >
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                Free plan
              </h2>
              <p>Perfect for getting started</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                $0
              </h3>
              <div className="mt-6 md:mt-8">
                <Button title="Start free" className="w-full">
                  Start free
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Track spending automatically</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Set basic budget limits</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Monthly spending reports</p>
                </div>
              </div>
            </div>
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                Student plan
              </h2>
              <p>Built for college life</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                $9
              </h3>
              <div className="mt-6 md:mt-8">
                <Button title="Get started" className="w-full">
                  Get started
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Everything in free plan</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Unlimited budget categories</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Savings goal tracking</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Priority email support</p>
                </div>
              </div>
            </div>
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                Pro plan
              </h2>
              <p>For serious money managers</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                $19
              </h3>
              <div className="mt-6 md:mt-8">
                <Button title="Get started" className="w-full">
                  Get started
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Everything in student plan</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Advanced analytics dashboard</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Investment tracking tools</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Debt payoff calculator</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Free plan</p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="yearly"
            className="grid grid-cols-1 gap-8 data-[state=active]:animate-tabs lg:grid-cols-3"
          >
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                Perfect for getting started
              </h2>
              <p>$0</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                Save 20%
              </h3>
              <p className="font-medium">Start free</p>
              <div className="mt-6 md:mt-8">
                <Button title="Track spending automatically" className="w-full">
                  Track spending automatically
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Set basic budget limits</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Monthly spending reports</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Student plan</p>
                </div>
              </div>
            </div>
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                Built for college life
              </h2>
              <p>$85</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                Save 20%
              </h3>
              <p className="font-medium">Get started</p>
              <div className="mt-6 md:mt-8">
                <Button title="Everything in free plan" className="w-full">
                  Everything in free plan
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Unlimited budget categories</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Savings goal tracking</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Priority email support</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Pro plan</p>
                </div>
              </div>
            </div>
            <div className="flex h-full flex-col justify-start border border-border-primary px-6 py-8 md:p-8">
              <h2 className="mb-1 text-md font-bold leading-[1.4] md:text-xl">
                For serious money managers
              </h2>
              <p>$180</p>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <h3 className="my-2 text-6xl font-bold md:text-9xl lg:text-10xl">
                Save 20%
              </h3>
              <p className="font-medium">Get started</p>
              <div className="mt-6 md:mt-8">
                <Button title="Everything in student plan" className="w-full">
                  Everything in student plan
                </Button>
              </div>
              <div className="my-8 h-px w-full shrink-0 bg-border" />
              <div className="grid grid-cols-1 gap-y-4 py-2">
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Advanced analytics dashboard</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Investment tracking tools</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Debt payoff calculator</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>24/7 priority support</p>
                </div>
                <div className="flex self-start">
                  <div className="mr-4 flex-none self-start">
                    <BiCheck className="size-6" />
                  </div>
                  <p>Custom financial reports</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
