"use client";
import React, { useState } from "react";
import { WavyBackground } from "../../components/ui/wavy-background";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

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
      <WavyBackground className="max-w-4xl mx-auto pb-40">
        <div className="flex justify-center mb-6">
          <div
            className={cn(
              "rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-base shadow-lg"
            )}
          >
            <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 text-white">
              <span>UI Will Never Be the Same.</span>
            </AnimatedShinyText>
          </div>
        </div>
        <p className="text-2xl md:text-4xl lg:text-7xl text-white font-bold inter-var text-center">
          Join the Waitlist
        </p>
        <p className="text-base md:text-lg mt-4 text-white font-normal inter-var text-center">
          Leverage the power of UI/UX to create a beautiful websites
        </p>

        {/* Error message */}
        {error && (
          <p className="text-red-400 text-center mt-4 font-medium">{error}</p>
        )}

        {/* Email form or Success state */}
        {!success ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 bg-white rounded-full max-w-2xl p-1 mx-auto mt-8"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 text-black placeholder:text-black rounded-full outline-none"
              required
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-black text-white font-semibold rounded-full cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Adding..." : "Get Notified"}
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-3 bg-white rounded-full max-w-2xl px-8 py-3 mx-auto mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
              <Check className="w-6 h-6 text-white" strokeWidth={3} />
            </div>
            <p className="text-black font-semibold text-lg">
              You have joined the waitlist
            </p>
          </div>
        )}
      </WavyBackground>
    </>
  );
}
