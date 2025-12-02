"use client";
import React, { useState } from "react";
import { WavyBackground } from "../../components/ui/wavy-background";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Waitlist() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    // Handle email submission here
  };

  return (
    <>
      <WavyBackground className="max-w-4xl mx-auto pb-40">
        <div className="flex justify-center mb-6">
          <AnimatedShinyText className="inline-flex items-center justify-center transition ease-out rounded-full px-2 py-1 bg-transparent">
            <span>✨ Future of UI/UX is coming soon...</span>
          </AnimatedShinyText>
        </div>
        <p className="text-2xl md:text-4xl lg:text-7xl text-white font-bold inter-var text-center">
          Join the Waitlist
        </p>
        <p className="text-base md:text-lg mt-4 text-white font-normal inter-var text-center">
          Leverage the power of UI/UX to create a beautiful websites
        </p>

        {/* Email form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 bg-white rounded-full max-w-2xl p-1 mx-auto mt-8"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 text-black placeholder:text-black rounded-full"
            required
          />
          <button
            type="submit"
            className="px-10 py-4 bg-black text-white font-semibold rounded-full cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            Get Notified
          </button>
        </form>
      </WavyBackground>
    </>
  );
}
