"use client";

import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function InquirePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      if (!db) {
        throw new Error("Firebase not initialized");
      }
      
      await addDoc(collection(db, "inquiries"), {
        ...formData,
        timestamp: serverTimestamp(),
        source: "Enterprise Access Form"
      });
      
      setStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-32 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-white/[0.03] blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative max-w-2xl mx-auto w-full flex flex-col z-10">
          <p className="font-label-sm text-[11px] uppercase tracking-[0.3em] text-white/40 mb-4 text-center">Enterprise Access</p>
          <h1 className="font-display-lg text-[32px] md:text-[48px] font-medium tracking-tight text-white mb-6 text-center leading-[1.1]">
            Request Infrastructure Access
          </h1>
          <p className="font-body-md text-white/50 text-center mb-12 max-w-lg mx-auto">
            SILNT enterprise modules are deployed via rigorous vetting. Submit your operational requirements below, or for enquiries mail at <a href="mailto:sales@silnt.in" className="text-white hover:text-white/70 transition-colors">sales@silnt.in</a>.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl p-8 md:p-12 rounded-sm shadow-2xl">
            {status === "success" && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-sm text-sm mb-4">
                Inquiry securely submitted. Our deployment team will contact you shortly.
              </div>
            )}
            
            {status === "error" && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-sm text-sm mb-4">
                System error during submission. Please verify your connection or try again later.
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-label-sm text-[11px] uppercase tracking-[0.15em] text-white/60">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required
                value={formData.name}
                onChange={handleChange}
                className="bg-black/50 border border-white/10 text-white p-3 font-body-md focus:outline-none focus:border-white/40 transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-label-sm text-[11px] uppercase tracking-[0.15em] text-white/60">Work Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-black/50 border border-white/10 text-white p-3 font-body-md focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="john@enterprise.com"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="font-label-sm text-[11px] uppercase tracking-[0.15em] text-white/60">Organization</label>
                <input 
                  type="text" 
                  id="company" 
                  name="company" 
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="bg-black/50 border border-white/10 text-white p-3 font-body-md focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="Company Name"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-label-sm text-[11px] uppercase tracking-[0.15em] text-white/60">Operational Requirements</label>
              <textarea 
                id="message" 
                name="message" 
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="bg-black/50 border border-white/10 text-white p-3 font-body-md focus:outline-none focus:border-white/40 transition-colors resize-none"
                placeholder="Describe your infrastructure needs..."
              />
            </div>

            <button 
              type="submit" 
              disabled={status === "submitting"}
              className="mt-4 font-label-sm text-[12px] uppercase tracking-[0.15em] text-white border border-white/20 bg-white/5 hover:bg-white/15 hover:border-white/40 py-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Encrypting & Submitting..." : "Submit Inquiry"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
