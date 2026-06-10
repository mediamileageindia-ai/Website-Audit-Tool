import React, { useState } from "react";
import { Mail, Phone, Building, User, Lock, Download, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";

interface LeadPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLead: (leadData: { name: string; email: string; mobile: string; companyName: string }) => void;
  websiteUrl: string;
  score: number;
}

export default function LeadPopup({ isOpen, onClose, onSubmitLead, websiteUrl, score }: LeadPopupProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!mobile.trim() || mobile.length < 8) {
      setErrorMsg("Please enter a valid mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const leadId = `lead-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

      // Direct client-side insert into the Supabase 'crm_leads' table
      const { error: dbError } = await supabase
        .from("crm_leads")
        .insert([
          {
            id: leadId,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            mobile: mobile.trim(),
            company_name: companyName.trim() || "N/A",
            website_url: websiteUrl || "N/A",
            audit_score: Number(score) || 70,
            assigned_to: "Unassigned",
            timestamp: new Date().toISOString()
          }
        ]);

      if (dbError) {
        throw new Error(dbError.message || "Failed to save lead to database");
      }

      // Sync non-blockingly with local Express backend cache
      try {
        await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            mobile,
            companyName,
            websiteUrl,
            auditScore: score
          })
        });
      } catch (syncErr) {
        console.warn("Backend API sync deferred:", syncErr);
      }
      
      // Notify parent to proceed to download
      onSubmitLead({ name, email, mobile, companyName });
      onClose();
    } catch (err: any) {
      console.error("[Lead Submission error]", err);
      setErrorMsg(err.message || "Failed to register lead details in the database. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in no-print">
      <div 
        className="relative bg-white w-full max-w-lg rounded-lg shadow-2xl overflow-hidden border border-border-custom transform transition-all scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Alert Badge */}
        <div className="bg-brand-black text-white px-6 py-4 flex items-center justify-between border-b-4 border-brand-red">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-brand-red fill-brand-red" />
            <span className="font-sans font-black text-sm tracking-wide uppercase">
              Download Full SEO Audit Report
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:text-brand-red font-bold text-sm bg-white/10 rounded-full w-6 h-6 flex items-center justify-center transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          <div className="text-center mb-6">
            <h4 className="font-sans font-black text-xl text-brand-black tracking-tight uppercase">
              Unlock Your Comprehensive Report
            </h4>
            <p className="font-sans text-xs text-text-muted mt-1 max-w-sm mx-auto">
              Please provide your professional contact information. We will automatically generate your custom PDF & transmit it via Email/WhatsApp support channels.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider">
                Full Name <span className="text-brand-red">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arjun Sharma..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-sm border border-border-custom rounded hover:border-text-muted/40 focus:outline-hidden focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red text-brand-black transition-all"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider">
                Business Email <span className="text-brand-red">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-sm border border-border-custom rounded hover:border-text-muted/40 focus:outline-hidden focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red text-brand-black transition-all"
                />
              </div>
            </div>

            {/* Mobile Input */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider">
                Mobile Number <span className="text-brand-red">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-sm border border-border-custom rounded hover:border-text-muted/40 focus:outline-hidden focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red text-brand-black transition-all"
                />
              </div>
            </div>

            {/* Company Name Input */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider">
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Building className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="e.g. Acme Corp"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-sm border border-border-custom rounded hover:border-text-muted/40 focus:outline-hidden focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red text-brand-black transition-all"
                />
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-brand-red">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red-hover text-white py-3 px-4 rounded text-xs font-black uppercase tracking-wider shadow-xs focus:outline-hidden transition-all disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{submitting ? "Saving & Exporting..." : "Submit & Download Report Now"}</span>
            </button>
          </form>

          {/* Privacy footer info */}
          <div className="mt-4 flex items-center justify-center space-x-1.5 text-[10px] text-text-muted font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-brand-red" />
            <span>100% Secure &bull; No Spam &bull; GDPR Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
