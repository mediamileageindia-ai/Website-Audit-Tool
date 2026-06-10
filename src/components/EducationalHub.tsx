import React, { useState } from "react";
import { 
  HelpCircle, CheckCircle, BookOpen
} from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-audit",
    question: "What is a Website SEO Site Audit?",
    answer: "An SEO Site Audit is a comprehensive evaluation of a website's search engine friendliness across multiples categories. It reviews key ranking criteria like meta title optimization, heading structure hierarchy, mobile readiness, website security parameters (SSL/CSP), indexing files (robots.txt, XML sitemap), and PageSpeed Core Web Vitals to identify technical mistakes preventing high placement in search results."
  },
  {
    id: "how-often",
    question: "How often should I run an SEO audit on my website?",
    answer: "We recommend running a complete website audit at least once a month, or immediately after launching major content changes, theme redesigns, or structural code updates. Search engine algorithms change constantly, and regular site crawls ensure you discover crawl errors, broken outbound links, or missing image alt parameters before they impact your organic traffic."
  },
  {
    id: "how-scores-calculated",
    question: "How are the SEO and performance scores calculated?",
    answer: "Our diagnostic crawlers execute dynamic checks on the targeted domain. The on-page SEO score is derived by evaluating tag lengths, duplicate headings, canonical links, and social card configurations. The PageSpeed performance metrics simulate Google Lighthouse telemetry (FCP, LCP, TTFB). Each category is weighted following search engine webmaster guidelines to output a representative overall score out of 100."
  },
  {
    id: "ai-diagnostics",
    question: "How do Gemini AI Recommendations work?",
    answer: "Once our crawling engine parses your site's physical metadata and speed metrics, those parameters are securely compiled and analyzed server-side with Google Gemini models. The AI evaluates the exact tag defects, speed bottleneck figures, and secure header errors to formulate a custom, step-by-step resolution roadmap with prioritization indicators (🚨 Critical vs. ⚡ Quick Win) to guarantee immediate improvement."
  }
];

const AUDIT_METRICS = [
  {
    title: "On-Page SEO Tagging",
    desc: "Analyzes Title Tags and Meta Descriptions for length, checks H1-H6 heading hierarchy, validates Canonical references and detects social graph meta tags.",
    status: "Checked Daily"
  },
  {
    title: "Technical Sitemap & Crawl",
    desc: "Validates the presence of robots.txt and XML sitemap registers, ensures proper WWW resolution, and checks for redirect loops or canonical duplicates.",
    status: "Real-Time Scan"
  },
  {
    title: "PageSpeed & Core Web Vitals",
    desc: "Evaluates TTFB (Time to First Byte), FCP (First Contentful Paint), and simulated LCP latency patterns to guarantee lightning-fast user experiences.",
    status: "Performance Test"
  },
  {
    title: "Domain Backlink Profile",
    desc: "Calculates total external backward links, referring domains distributions, standard follow vs nofollow weightings, and evaluates Spam Score criteria.",
    status: "Off-Page Audit"
  },
  {
    title: "Security & HTTPS SSL",
    desc: "Verifies SSL certificate chain validity, evaluates Mixed Content defects, and checks for fundamental anti-hack headers like CSP, HSTS, and X-Frame-Options.",
    status: "Security Shield"
  },
  {
    title: "AI Search-Engines Readiness",
    desc: "Formulates entity optimization ratings, checks structured FAQ schemas coverage, and validates search layout features to prepare for AI overviews.",
    status: "Future-Ready"
  }
];

export default function EducationalHub() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>("what-is-audit");

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  return (
    <div className="space-y-12 pt-8 border-t border-border-custom text-text-dark">
      
      {/* Informative Hub Banner */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-brand-black uppercase">
          Simplified SEO Site Audit Checklist
        </h2>
        <p className="text-sm text-text-muted max-w-xl mx-auto">
          Understand how search engine crawlers grade your website. Discover our comprehensive technical checklist designed to simplify SEO optimization.
        </p>
      </div>

      {/* Grid: Core Metrics Audited */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AUDIT_METRICS.map((metric, idx) => (
          <div 
            key={idx} 
            className="bg-[#F8F9FA]/60 border border-border-custom rounded hover:border-text-muted/40 transition-all p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center font-bold text-xs">
                  {idx + 1}
                </span>
                <h3 className="font-sans font-extrabold text-sm text-brand-black uppercase tracking-tight">
                  {metric.title}
                </h3>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                {metric.desc}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border-custom/50">
              <span className="text-[10px] font-black tracking-wider uppercase text-brand-red flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                {metric.status}
              </span>
              <span className="text-[10px] text-text-muted font-mono">100% Automatic</span>
            </div>
          </div>
        ))}
      </div>

      {/* Two-Column Section: Why runs audit + Interactive FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
        
        {/* Left column: Why audits are critical */}
        <div className="lg:col-span-5 bg-white border border-border-custom rounded-lg p-6 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-brand-black text-white text-[9px] font-black uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-brand-red" />
            <span>Masterclass</span>
          </div>
          
          <h3 className="font-sans font-black text-lg text-brand-black uppercase tracking-tight">
            Why perform regular Website SEO Audits?
          </h3>
          
          <p className="text-xs text-text-muted leading-relaxed">
            Search engine algorithms evolve daily, prioritizing quick response times, mobile-optimized viewports, structured context schema, and secure transfer channels.
          </p>

          <div className="space-y-3 pt-2 text-xs">
            <div className="flex items-start space-x-2.5">
              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
              <p className="text-text-muted leading-relaxed">
                <strong className="text-brand-black">Reveal Invisible Hurdles:</strong> Fix hidden duplicate headers or robots configs blocking search engines from indexing pages.
              </p>
            </div>
            <div className="flex items-start space-x-2.5">
              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
              <p className="text-text-muted leading-relaxed">
                <strong className="text-brand-black">Maximize Conversion Velocity:</strong> Optimize slow Core Web Vitals to increase scroll depth and reduce target bounce rates by 40%.
              </p>
            </div>
            <div className="flex items-start space-x-2.5">
              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
              <p className="text-text-muted leading-relaxed">
                <strong className="text-brand-black">Build Competitive Gaps:</strong> Discover domain backlinks authority metrics to construct actionable content clusters that outrank others.
              </p>
            </div>
          </div>

          <div className="bg-[#F8F9FA] border-l-4 border-brand-red p-3.5 rounded text-[11px] font-medium text-text-muted italic leading-relaxed">
            "An un-audited domain is like driving with your headlights off. Periodic crawler validation is the single easiest way to capture search engine priority."
          </div>
        </div>

        {/* Right column: Interactive FAQ accordions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center space-x-2 pb-1 border-b border-border-custom">
            <HelpCircle className="w-5 h-5 text-brand-red" />
            <h3 className="font-sans font-black text-lg text-brand-black uppercase tracking-tight">
              Site Audit Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = activeFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-white border border-border-custom rounded overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-5 py-3.5 flex justify-between items-center hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                  >
                    <span className="font-sans font-bold text-xs sm:text-sm text-brand-black">
                      {faq.question}
                    </span>
                    <span className="text-brand-red ml-4 shrink-0 transition-transform duration-200">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-text-muted leading-relaxed border-t border-[#F8F9FA] pt-3 bg-[#F8F9FA]/30 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
