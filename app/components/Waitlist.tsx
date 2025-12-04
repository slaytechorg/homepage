"use client";
import React, { useState } from "react";
import { WavyBackground } from "../../components/ui/wavy-background";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { TextAnimate } from "@/components/ui/text-animate";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setEmail("");
      } else {
        setError(data.error || "Failed to join waitlist");
      }
    } catch (err) {
      setError("Error: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-50">
        <AnimatedThemeToggler className="cursor-pointer p-2 sm:p-2.5 md:p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white dark:bg-black/10 dark:border-black/20 dark:text-black hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-200" />
      </div>
      <WavyBackground className="max-w-6xl mx-auto pb-20 sm:pb-32 md:pb-40 px-4 sm:px-6 lg:px-8 dark:bg-transparent">
        <div className="flex justify-center mb-4 sm:mb-5 md:mb-6 mt-2 sm:mt-0">
          <div
            className={cn(
              "rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-sm sm:text-base shadow-lg dark:border-black/20 dark:bg-black/10"
            )}
          >
            <AnimatedShinyText className="inline-flex items-center justify-center px-3 py-1 sm:px-4 sm:py-1 text-white dark:text-black">
              <span>UI Will Never Be the Same.</span>
            </AnimatedShinyText>
          </div>
        </div>
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white dark:text-black font-bold inter-var text-center leading-tight px-2">
          <TextAnimate animation="slideLeft" by="character">
            Design Smarter. Build Faster.
          </TextAnimate>
        </div>
        <p className="text-sm sm:text-base md:text-lg mt-3 sm:mt-4 text-white dark:text-gray-700 font-normal inter-var text-center px-4">
          A modern component library designed to help developers ship beautiful
          interfaces effortlessly.
        </p>

        {/* Error message */}
        {error && (
          <p className="text-red-400 dark:text-red-600 text-center mt-3 sm:mt-4 font-medium text-sm sm:text-base px-4">
            {error}
          </p>
        )}

        {/* Email form or Success state */}
        {!success ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 sm:gap-2 bg-white/95 dark:bg-gray-50/95 backdrop-blur-sm rounded-2xl sm:rounded-full max-w-2xl p-2 mx-auto mt-6 sm:mt-8 w-full shadow-2xl border border-gray-200/50 dark:border-gray-300/50"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 text-base text-black placeholder:text-gray-400 rounded-xl sm:rounded-full outline-none bg-transparent focus:bg-white/60 dark:focus:bg-white/80 transition-all duration-200 focus:ring-2 focus:ring-black/10 dark:focus:ring-black/20"
              required
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 text-base bg-black dark:bg-gray-900 text-white font-semibold rounded-xl sm:rounded-full cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Adding..." : "Join Waitlist"}
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-2 sm:gap-3 bg-white dark:bg-gray-100 rounded-full max-w-2xl px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 mx-auto mt-6 sm:mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500 rounded-full flex items-center justify-center animate-in zoom-in duration-300 shrink-0">
              <Check
                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                strokeWidth={3}
              />
            </div>
            <p className="text-black font-semibold text-base sm:text-lg">
              You have joined the waitlist
            </p>
          </div>
        )}
      </WavyBackground>
    </>
  );
}
