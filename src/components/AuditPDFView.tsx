import React from "react";
import { Mail, Phone, Globe, Award, AlertTriangle, CheckSquare, ShieldCheck, Clock } from "lucide-react";
import { AuditReportResponse } from "../types";

interface PDFViewProps {
  report: AuditReportResponse;
  clientInfo?: {
    name: string;
    email: string;
    mobile: string;
    companyName: string;
  };
}

export default function AuditPDFView({ report, clientInfo }: PDFViewProps) {
  const printDate = new Date().toLocaleDateString();

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto border border-gray-100 shadow-lg text-brand-black space-y-12">
      
      {/* SECTION 1: COVER PAGE */}
      <div className="min-h-[900px] flex flex-col justify-between p-8 border-4 border-brand-red/10 rounded-3xl relative overflow-hidden bg-radial from-white via-white to-red-50/10">
        
        {/* Header Ribbon Branding */}
        <div className="flex justify-between items-center border-b border-gray-100 pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center font-display font-extrabold text-2xl">
              M
            </div>
            <div>
              <div className="text-xl font-display font-black tracking-tight flex items-center">
                <span>MEDIA</span>
                <span className="text-brand-red">MILEAGE</span>
              </div>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-sans">
                Digital Growth Partners
              </p>
            </div>
          </div>
          
          <div className="text-right text-xs text-gray-400 font-semibold tracking-wide font-sans">
            <p>SEO TELEMETRY REPORT</p>
            <p className="text-[10px] text-brand-red font-bold font-mono uppercase mt-1">CONFIDENTIAL</p>
          </div>
        </div>

        {/* Corporate Middle Cover Details */}
        <div className="space-y-6">
          <div className="inline-block bg-brand-red text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest font-sans">
            Complete Website Audit
          </div>
          
          <h1 className="text-5xl font-display font-extrabold text-brand-black tracking-tight leading-tight">
            Free Website SEO & <br />
            <span className="text-brand-red">Performance Audit</span>
          </h1>
          
          <p className="text-base text-gray-500 max-w-lg leading-relaxed">
            A comprehensive analytical breakdown of on-page SEO, technical indicators, PageSpeed performance, core backlinks metrics, and mobile responsiveness for your digital portal. Includes customized AI-powered recommendations.
          </p>

          <div className="h-1 bg-brand-red w-32 rounded-full" />
        </div>

        {/* Audit Meta & Client Details */}
        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
          <div>
            <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
              TARGET URL
            </span>
            <p className="text-lg font-mono font-bold text-brand-black truncate mt-1">
              {report.url}
            </p>
            
            <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-4">
              AUDIT GENERATED ON
            </span>
            <p className="text-sm font-semibold text-gray-600 mt-1">
              {printDate}
            </p>
          </div>

          <div>
            {clientInfo ? (
              <>
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  PREPARED FOR
                </span>
                <p className="text-base font-bold text-brand-black mt-1">
                  {clientInfo.name}
                </p>
                <p className="text-xs text-gray-500 font-semibold">{clientInfo.companyName}</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">{clientInfo.email} &bull; {clientInfo.mobile}</p>
              </>
            ) : (
              <>
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  CLIENT STATUS
                </span>
                <p className="text-base font-bold text-brand-black mt-1">
                  Standard Visitor
                </p>
                <p className="text-xs text-gray-500 font-semibold">Self-Guided SEO Audit</p>
              </>
            )}
          </div>
        </div>

        {/* Page footer */}
        <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-6">
          <span>&copy; {new Date().getFullYear()} Media Mileage. All Rights Reserved.</span>
          <span>PAGE 1 OF 4</span>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-200" />

      {/* SECTION 2: METRICS & SCORECARD OVERVIEW (PAGE 2) */}
      <div className="p-8 space-y-8 min-h-[900px] flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-display font-black text-brand-black tracking-tight uppercase">
              Part I: Foundations & PageSpeed UX
            </h2>
            <div className="text-sm font-bold font-mono text-brand-red">
              OVERALL SCORE: {report.overallScore}/100
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            Your website scored <strong className="text-brand-black">{report.overallScore} out of 100</strong>. This indicates there are positive foundations present, but critical optimization targets exist which hinder Google indexing ranking, PageSpeed loading metrics, and AI search engine visibility benchmarks.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "On-Page SEO", val: report.seo.score, desc: "Meta tags, heading sizes" },
              { label: "Technical SEO", val: report.technical.score, desc: "Robots, sitemaps, SSL" },
              { label: "PageSpeed UX Score", val: report.performance.score, desc: "Lighthouse core web vitals" }
            ].map((score, idx) => (
              <div key={idx} className="border border-gray-100 p-4 rounded bg-gray-50/50 text-center">
                <span className="block font-sans text-[9px] font-bold uppercase text-gray-400 tracking-wider">
                  {score.label}
                </span>
                <p className="text-lg font-display font-extrabold text-brand-black mt-1">
                  {score.val}%
                </p>
                <div className="w-full bg-gray-200 h-1 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-brand-red h-full rounded-full" 
                    style={{ width: `${score.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Deep Technical checklists for Technical SEO & PageSpeed UX */}
          <div className="space-y-4 pt-4">
            <h3 className="font-sans font-extrabold text-xs uppercase text-brand-black tracking-wider border-b border-gray-100 pb-1.5">
              1. Technical SEO & Indexability Checklists
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded">
                  <strong className="block text-gray-700">Meta Title Assessment ({report.seo.titleLength} Chars):</strong>
                  <p className="text-gray-500 font-mono text-[10px] mt-1 bg-white p-2 rounded border border-gray-100 truncate">
                    {report.seo.title}
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <strong className="block text-gray-700">Meta Description Audit ({report.seo.descriptionLength} Chars):</strong>
                  <p className="text-gray-500 font-mono text-[10px] mt-1 bg-white p-2 rounded border border-gray-100 text-wrap">
                    {report.seo.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "HTTPS Secured Connection", ok: report.technical.isHttps, advice: "Activate SSL/TLS certificate" },
                  { label: "XML Sitemap XML", ok: report.technical.hasSitemap, advice: "Submit robots/sitemap XML" },
                  { label: "Robots txt Declared", ok: report.technical.hasRobotsTxt, advice: "Add robots txt search paths" },
                  { label: "Canonical URL Set", ok: report.seo.hasCanonical, advice: "Configure canonical tags" },
                  { label: "Crawlability Verification", ok: report.technical.crawlability === "Good", advice: "Fix crawler access blocks" },
                  { label: "Internal Links OK", ok: report.seo.internalLinks > 0, advice: "Optimize internally styled links" }
                ].filter(item => !item.ok).map((item, i) => (
                  <div key={i} className="bg-gray-50 p-2 border border-brand-red/35 rounded flex flex-col justify-center">
                    <span className="font-bold text-[#E30613] text-[9px] uppercase tracking-wider">⚠️ Optimization Needed:</span>
                    <strong className="text-gray-800 text-[10px] mt-0.5">{item.label}</strong>
                    <span className="text-gray-500 text-[8.5px] mt-0.5 font-mono">{item.advice}</span>
                  </div>
                ))}
                {[
                  { label: "HTTPS Secured Connection", ok: report.technical.isHttps },
                  { label: "XML Sitemap XML", ok: report.technical.hasSitemap },
                  { label: "Robots txt Declared", ok: report.technical.hasRobotsTxt },
                  { label: "Canonical URL Set", ok: report.seo.hasCanonical },
                  { label: "Crawlability Verification", ok: report.technical.crawlability === "Good" },
                  { label: "Internal Links OK", ok: report.seo.internalLinks > 0 }
                ].filter(item => item.ok).length === 6 && (
                  <div className="col-span-2 text-center py-4 bg-gray-50 rounded border border-gray-150">
                    <span className="text-green-600 font-bold block text-[10px]">✓ ALL CORE CHECKS PASSED SUCCESSFULLY</span>
                    <span className="text-gray-400 text-[9px] block">No foundational technical deficiencies detected.</span>
                  </div>
                )}
              </div>
            </div>

            <h3 className="font-sans font-extrabold text-xs uppercase text-brand-black tracking-wider border-b border-gray-100 pb-1.5 pt-2">
              2. PageSpeed & Core Web Vitals Analysis
            </h3>
            <div className="grid grid-cols-5 gap-3">
              {[
                { label: "FCP Paint", val: report.performance.fcp, desc: "First Contentful Paint" },
                { label: "LCP Paint", val: report.performance.lcp, desc: "Largest Content Paint" },
                { label: "TTFB Latency", val: report.performance.ttfb, desc: "Response delay" },
                { label: "INP delay", val: report.performance.inp, desc: "Interaction speed" },
                { label: "CLS Shift", val: report.performance.cls, desc: "Visual stability" }
              ].map((m, idx) => (
                <div key={idx} className="border border-gray-100 p-3 rounded text-center bg-gray-50/50">
                  <span className="block font-sans text-[8px] font-black uppercase text-gray-400 leading-tight">
                    {m.label}
                  </span>
                  <p className="text-xs font-mono font-black text-brand-black mt-1">
                    {m.val}
                  </p>
                  <span className="text-[7px] text-gray-400 block mt-0.5 mt-auto leading-tight">{m.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Page footer */}
        <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-6">
          <span>&copy; {new Date().getFullYear()} Media Mileage. All Rights Reserved.</span>
          <span>PAGE 2 OF 4</span>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-200" />

      {/* SECTION 3: CORE OFFSITE & EXPERIENCES (PAGE 3) */}
      <div className="p-8 space-y-8 min-h-[900px] flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-display font-black text-brand-black tracking-tight uppercase">
              Part II: Backlinks, Outbound, Security & Mobile SEO
            </h2>
            <div className="text-xs font-bold font-mono text-gray-400">
              CRAWLER METADATA SWEEPS
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            This section audits off-page signals, third-party script integrations, and device responsiveness parameters. These criteria represent highly weighted components in both mobile indexing weights and global safety guidelines.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {/* Backlink profile */}
            <div className="border border-gray-100 p-4 rounded bg-gray-50/30 space-y-3">
              <div className="flex justify-between items-center border-b border-gray-200 pb-1">
                <span className="font-sans font-black text-[10px] uppercase text-brand-black">Domain Backlink Profile</span>
                <span className="bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">DA Score: {report.backlinks.domainAuthority}%</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-600">
                <div>
                  <span className="text-[9px] text-gray-400 font-bold block uppercase">Total Links</span>
                  <strong className="text-brand-black text-xs font-mono">{report.backlinks.totalBacklinks}</strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 font-bold block uppercase">Ref. Domains</span>
                  <strong className="text-brand-black text-xs font-mono">{report.backlinks.referringDomains}</strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 font-bold block uppercase">Follow Links</span>
                  <strong className="text-brand-black text-xs font-mono">{report.backlinks.followLinks}</strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 font-bold block uppercase">Spam Score</span>
                  <strong className="text-brand-black text-xs font-mono">{report.backlinks.spamScore}%</strong>
                </div>
              </div>
              {/* Backlink sub table */}
              <div className="pt-2">
                <p className="text-[9px] text-gray-400 font-bold uppercase mb-1">Top Referral Domains:</p>
                <div className="space-y-1 text-[10px] font-mono text-gray-600 bg-white p-2 rounded border border-gray-100">
                  {report.backlinks.topReferringDomains.map((dom, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{dom.domain}</span>
                      <strong className="text-brand-black">DA {dom.da}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Outbound & Security Profile */}
            <div className="border border-gray-100 p-4 rounded bg-gray-50/30 space-y-3">
              <div className="flex justify-between items-center border-b border-gray-200 pb-1">
                <span className="font-sans font-black text-[10px] uppercase text-brand-black">Link Integrity & Security</span>
                <span className="bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">Sec Score: {report.security.score}%</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600">
                <div>
                  <span className="text-[8px] text-gray-400 font-bold block uppercase">Ext. References</span>
                  <strong className="text-brand-black">{report.outbound.totalExternal}</strong>
                </div>
                <div>
                  <span className="text-[8px] text-gray-400 font-bold block uppercase">Broken Outbound</span>
                  <strong className="text-brand-black">{report.outbound.brokenExternal}</strong>
                </div>
                <div>
                  <span className="text-[8px] text-gray-400 font-bold block uppercase">HSTS Protocol</span>
                  <strong className="text-brand-black">{report.security.hasHsts ? "Active" : "Inactive"}</strong>
                </div>
                <div>
                  <span className="text-[8px] text-gray-400 font-bold block uppercase">CSP Enforced</span>
                  <strong className="text-brand-black">{report.security.hasCsp ? "Enforced" : "Missing"}</strong>
                </div>
              </div>
              <div className="pt-2 text-[11px] bg-white p-2.5 rounded border border-gray-100 space-y-1">
                <p className="font-bold text-gray-700 uppercase text-[9px]">X-Frame Protection:</p>
                <p className="text-[10px] text-gray-400 leading-tight">
                  {report.security.hasXFrame ? "✓ X-Frame headers prevent visual clickjacking schemes." : "⚠️ Warning: missing X-Frame protection allows iframe injection overrides."}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {/* Mobile SEO */}
            <div className="border border-gray-100 p-4 rounded bg-gray-50/30 space-y-2">
              <h4 className="font-sans font-black text-[10px] uppercase text-brand-black border-b border-gray-200 pb-1.5">
                Mobile SEO Adaptive Improvements
              </h4>
              <div className="space-y-2 text-[10px]">
                {[
                  { label: "Viewport Config", ok: report.mobile.viewportConfigured, advice: "Add viewport viewport tag to scale correctly." },
                  { label: "Touch elements pad", ok: report.mobile.touchElementsOptimized, advice: "Widen link padded regions to > 44px." },
                  { label: "Adaptive Responsive block", ok: report.mobile.mobileResponsive, advice: "Resolve horizontal window overflowing viewport limits." }
                ].filter(x => !x.ok).map((item, idx) => (
                  <div key={idx} className="border-l-2 border-[#E30613] pl-2 py-0.5">
                    <span className="font-bold text-gray-700 block text-[10px]">⚠️ {item.label}:</span>
                    <span className="text-gray-500 font-mono text-[8.5px] leading-tight block">{item.advice}</span>
                  </div>
                ))}
                {[
                  { label: "Viewport Config", ok: report.mobile.viewportConfigured },
                  { label: "Touch elements pad", ok: report.mobile.touchElementsOptimized },
                  { label: "Adaptive Responsive block", ok: report.mobile.mobileResponsive }
                ].filter(x => x.ok).length === 3 && (
                  <span className="text-green-600 font-bold block text-[9.5px]">✓ All mobile viewport adaptive tests passed.</span>
                )}
                <div className="pt-1.5 border-t border-gray-200 flex justify-between leading-tight text-gray-600 text-[10px]">
                  <span>Mobile FCP Score:</span>
                  <strong className="text-brand-black font-mono">{report.mobile.mobileSpeedScore}%</strong>
                </div>
              </div>
            </div>

            {/* Local Presence SEO */}
            <div className="border border-gray-100 p-4 rounded bg-gray-50/30 space-y-2">
              <h4 className="font-sans font-black text-[10px] uppercase text-brand-black border-b border-gray-200 pb-1.5">
                Local Presence Improvements
              </h4>
              <div className="space-y-2 text-[10px]">
                {[
                  { label: "Google Business Link", ok: report.local.hasGoogleBusinessLink, advice: "Verify GBP account connection." },
                  { label: "LocalBusiness Schema", ok: report.local.hasLocalBusinessSchema, advice: "Add structured LocalBusiness JSON-LD." },
                  { label: "Google Map Embeds", ok: report.local.hasMapEmbed, advice: "Embed interactive map iframe on page." }
                ].filter(x => !x.ok).map((item, idx) => (
                  <div key={idx} className="border-l-2 border-[#E30613] pl-2 py-0.5">
                    <span className="font-bold text-gray-700 block text-[10px]">⚠️ {item.label}:</span>
                    <span className="text-gray-500 font-mono text-[8.5px] leading-tight block">{item.advice}</span>
                  </div>
                ))}
                {[
                  { label: "Google Business Link", ok: report.local.hasGoogleBusinessLink },
                  { label: "LocalBusiness Schema", ok: report.local.hasLocalBusinessSchema },
                  { label: "Google Map Embeds", ok: report.local.hasMapEmbed }
                ].filter(x => x.ok).length === 3 && (
                  <span className="text-green-600 font-bold block text-[9.5px]">✓ Local presence indicators fully configured.</span>
                )}
                <div className="pt-1.5 border-t border-gray-200 flex justify-between leading-tight text-gray-600 text-[10px]">
                  <span>NAP Consistency Check:</span>
                  <strong className="text-green-600 uppercase font-mono">{report.local.napConsistency}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page footer */}
        <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-6">
          <span>&copy; {new Date().getFullYear()} Media Mileage. All Rights Reserved.</span>
          <span>PAGE 3 OF 4</span>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-200" />

      {/* SECTION 4: AI RECOMMENDATIONS & AGENCY CONTACT (PAGE 4) */}
      <div className="p-8 space-y-8 min-h-[900px] flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-display font-black text-brand-black tracking-tight uppercase">
              Part III: Priority Action Recommendations
            </h2>
            <div className="text-xs font-bold font-mono text-gray-400 uppercase">
              GENESYS INTELLIGENCE AGENT
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed mb-4">
            Our backend Gemini model has matched crawled parameters against standard webmaster benchmarks to compile this step-by-step resolution blueprint.
          </p>

          <div className="space-y-3">
            {report.recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-100 rounded p-3 bg-gray-50/45 relative overflow-hidden text-xs">
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-red" />
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-sans font-extrabold text-brand-black pl-2">
                    {index + 1}. {rec.issue}
                  </h4>
                  <div className="flex space-x-1.5 ml-2">
                    <span className="bg-brand-red text-white font-mono text-[8px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">
                      {rec.priority}
                    </span>
                    <span className="bg-white border border-gray-200 font-mono text-[8.5px] text-gray-500 px-1 py-0.2 rounded">
                      Impact: {rec.impact}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 pl-2 leading-relaxed">
                  <strong>Action item:</strong> {rec.fix}
                </p>
              </div>
            ))}
          </div>

          {/* Media Mileage Agency Call To Action pitch */}
          <div className="bg-brand-red text-white p-5 rounded space-y-3 mt-6">
            <h3 className="text-base font-sans font-black uppercase tracking-tight">
              Ready to Explode Your Web Traffic & Sales?
            </h3>
            <p className="text-[11px] text-red-100 leading-relaxed">
              Implementing advanced redirects schema, resolving Core Web Vitals issues, building high-authority backlinks, and refining content schemas requires dedicated expertise. As your Premium Digital Growth Partner, Media Mileage implements these audit items manually with guaranteed search placement outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-[10px] font-mono tracking-wider uppercase pt-1.5 border-t border-white/20">
              <div className="flex items-center space-x-2">
                <span>WhatsApp: +91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Email: contact@mediamileage.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Visit: mediamileage.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page footer */}
        <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-6">
          <span>&copy; {new Date().getFullYear()} Media Mileage. All Rights Reserved.</span>
          <span>PAGE 4 OF 4</span>
        </div>
      </div>

    </div>
  );
}
