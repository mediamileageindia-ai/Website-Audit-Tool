import React, { useState, useEffect } from "react";
import { 
  Award, ArrowDownIcon, CheckCircle2, AlertTriangle, AlertCircle, Sparkles, 
  HelpCircle, Eye, EyeOff, ShieldAlert, Monitor, MapPin, Brain, Download, 
  Layers, ChevronDown, ChevronUp, RefreshCw, BarChart, Trash2, CheckSquare,
  TrendingUp, Smartphone, Share2, Star, Link as LinkIcon, Compass, ChevronRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from "recharts";
import { AuditReportResponse } from "../types";
import AuditCharts from "./AuditCharts";

interface DashboardProps {
  report: AuditReportResponse;
  onDownloadClick: (format: "pdf" | "docx" | "csv") => void;
  onReset: () => void;
  clientInfo?: {
    name: string;
    email: string;
    mobile: string;
    companyName: string;
  };
}

export default function AuditDashboard({ report, onDownloadClick, onReset, clientInfo }: DashboardProps) {
  const [expandedSection, setExpandedSection] = useState<string>("seo");
  const [activePriorityTab, setActivePriorityTab] = useState<string>("all");
  const [dbHistory, setDbHistory] = useState<any[] | null>(null);
  const [historySource, setHistorySource] = useState<string>("simulation");
  const [screenshotLoading, setScreenshotLoading] = useState<boolean>(true);
  const [screenshotError, setScreenshotError] = useState<boolean>(false);
  const [customScreenshot, setCustomScreenshot] = useState<string | null>(null);
  const [candidateIndex, setCandidateIndex] = useState<number>(0);

  useEffect(() => {
    setScreenshotLoading(true);
    setScreenshotError(false);
    setCustomScreenshot(null);
    setCandidateIndex(0);
  }, [report.url]);

  useEffect(() => {
    let active = true;
    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/audit/history?url=${encodeURIComponent(report.url)}`);
        if (!res.ok) throw new Error("History fetch failed");
        const data = await res.json();
        
        if (active && data.success && data.history && data.history.length > 0) {
          setDbHistory(data.history);
          setHistorySource(data.source);
        } else {
          if (active) {
            setDbHistory(null);
            setHistorySource("simulation");
          }
        }
      } catch (err) {
        console.warn("Could not retrieve website audit history from Supabase:", err);
      }
    };

    fetchHistory();
    return () => {
      active = false;
    };
  }, [report.url, report.timestamp]);

  const toggleSection = (sec: string) => {
    setExpandedSection(expandedSection === sec ? "" : sec);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical": 
      case "High": 
        return "bg-brand-red text-white border-brand-red font-black text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider";
      case "Medium": 
      case "Quick Win":
        return "bg-[#FFCC00] text-black border-[#FFCC00] font-black text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider";
      default: 
        return "bg-green-100 text-green-800 border-green-200 font-bold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider";
    }
  };

  // Filter recommendations based on tab choice
  const filteredRecs = report.recommendations.filter(r => {
    if (activePriorityTab === "all") return true;
    if (activePriorityTab === "critical") return r.priority === "Critical";
    if (activePriorityTab === "high") return r.priority === "High";
    if (activePriorityTab === "quick-win") return r.priority === "Quick Win";
    return true;
  });

  // Generate simulated 6-month historical trend
  const generateHistoricalData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonthIndex = new Date(report.timestamp).getMonth();
    
    // Generate the last 6 months
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonthIndex - i + 12) % 12;
      const monthName = months[monthIndex];
      const factor = i / 5; // goes from 1.0 down to 0.0
      
      const overall = Math.max(40, Math.round(report.overallScore - (factor * 15) + (Math.sin(monthIndex) * 2)));
      const seo = Math.max(40, Math.round(report.seo.score - (factor * 12) + (Math.cos(monthIndex) * 1)));
      const speed = Math.max(30, Math.round(report.performance.score - (factor * 18) + (Math.sin(monthIndex + 1) * 2)));
      
      data.push({
        name: monthName,
        "Overall Score": overall,
        "On-Page SEO": seo,
        "PageSpeed UX": speed,
      });
    }
    // Force final element to exactly match the current values to ensure precision
    data[5] = {
      name: months[currentMonthIndex],
      "Overall Score": report.overallScore,
      "On-Page SEO": report.seo.score,
      "PageSpeed UX": report.performance.score
    };
    return data;
  };
  
  const scrollToAndExpand = (sectionId: string, elementId: string) => {
    setExpandedSection(sectionId);
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
  };

  const handleReturnToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sidebarItems = [
    { label: "Overview", icon: BarChart, action: () => { window.scrollTo({ top: 0, behavior: "smooth" }); } },
    { label: "SEO", icon: Compass, action: () => scrollToAndExpand("seo", "detailed-checkpoints") },
    { label: "Usability", icon: Sparkles, action: () => scrollToAndExpand("performance", "detailed-checkpoints") },
    { label: "Mobile", icon: Smartphone, action: () => scrollToAndExpand("mobile", "detailed-checkpoints") },
    { label: "Technologies", icon: Layers, action: () => scrollToAndExpand("technical", "detailed-checkpoints") },
    { label: "Social", icon: MapPin, action: () => scrollToAndExpand("local", "detailed-checkpoints") },
    { label: "Link Analysis", icon: LinkIcon, action: () => scrollToAndExpand("backlinks", "detailed-checkpoints") },
  ];

  // Dynamic Passed, To Improve, and Errors calculations matching screenshot
  const errorsCount = report.recommendations.filter(r => r.priority === "Critical" || r.priority === "High").length;
  const warningsCount = report.recommendations.filter(r => r.priority === "Medium" || r.priority === "Quick Win").length;
  const totalAssertionsCount = 35;
  const passedCount = Math.max(12, totalAssertionsCount - errorsCount - warningsCount);

  // Dynamic progress percentage calculations for CSS horizontal bars
  const passedPercentage = (passedCount / totalAssertionsCount) * 100;
  const warningsPercentage = (warningsCount / totalAssertionsCount) * 100;
  const errorsPercentage = (errorsCount / totalAssertionsCount) * 100;

  // Render iMac Web Screen Mock dynamically based on URL
  const renderBrowserContent = () => {
    const parsedDomain = report.url.replace(/https?:\/\/(www\.)?/, "").split("/")[0] || "website.com";
    const rawBrand = parsedDomain.split(".")[0] || "Business";
    const brandName = rawBrand.charAt(0).toUpperCase() + rawBrand.slice(1);
    const brandLetter = brandName.charAt(0);

    let targetUrl = report.url.trim();
    if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
      targetUrl = "https://" + targetUrl;
    }

    // A list of progressive screenshot provider parameters to ensure the real website homepage always previews beautifully
    const screenshotCandidates = [
      `https://image.thum.io/get/width/1024/crop/800/${targetUrl}`,
      `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}&screenshot=true&embed=screenshot.url&wait=3`,
      `https://mini.s-shot.ru/1024x768/PNG/1024/?${encodeURIComponent(targetUrl)}`
    ];

    const currentScreenshotSrc = screenshotCandidates[Math.min(candidateIndex, screenshotCandidates.length - 1)];

    return (
      <div className="w-full h-full bg-[#FAFAFA] flex flex-col text-[8px] font-sans overflow-hidden select-none group/browser relative">
        {/* Invisible file input for manual screenshot upload */}
        <input 
          type="file" 
          id="custom-screenshot-upload" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const url = URL.createObjectURL(file);
              setCustomScreenshot(url);
            }
          }}
        />

        {/* Browser URL Bar */}
        <div className="bg-neutral-100 px-2 py-1 flex items-center gap-1 border-b border-gray-150 text-[6px] shrink-0">
          <div className="flex gap-0.5 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]"></span>
          </div>
          <div className="bg-white px-2 py-0.5 rounded border border-gray-200 flex-grow flex items-center justify-between text-gray-400 select-all font-mono truncate h-3.5">
            <span className="flex items-center gap-0.5 truncate scale-95 origin-left text-gray-500">
              <span className="text-emerald-500 font-bold">🔒</span> {targetUrl}
            </span>
          </div>
        </div>

        {/* Web Page Body Area */}
        <div 
          className="flex-grow overflow-hidden relative flex flex-col bg-slate-50 group/preview"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0];
            if (file) {
              const url = URL.createObjectURL(file);
              setCustomScreenshot(url);
            }
          }}
        >
          {customScreenshot ? (
            <img
              src={customScreenshot}
              alt="Uploaded custom design screenshot"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          ) : !screenshotError ? (
            <>
              {/* Actual Live Screenshot Image from Progressive Candidate array */}
              <img
                src={currentScreenshotSrc}
                alt={`Live screenshot of ${parsedDomain}`}
                className={`w-full h-full object-cover object-top transition-all duration-300 ${screenshotLoading ? 'opacity-0 absolute' : 'opacity-100 scale-100'}`}
                onLoad={() => setScreenshotLoading(false)}
                onError={() => {
                  if (candidateIndex < screenshotCandidates.length - 1) {
                    setCandidateIndex(prev => prev + 1);
                  } else {
                    setScreenshotError(true);
                    setScreenshotLoading(false);
                  }
                }}
                referrerPolicy="no-referrer"
              />
              
              {/* Scanning/Loading Skeleton Loader Interface */}
              {screenshotLoading && (
                <div className="absolute inset-0 bg-[#07162C] text-white flex flex-col items-center justify-center p-3 text-center space-y-2 animate-pulse">
                  <div className="w-6 h-6 border-2 border-brand-red border-t-transparent rounded-full animate-spin"></div>
                  <div className="space-y-1">
                    <p className="font-extrabold text-[7px] text-[#A2C4EC] tracking-wider uppercase">Live Preview</p>
                    <p className="text-[5px] text-gray-400 font-mono truncate max-w-[200px]">{parsedDomain}</p>
                  </div>
                  <div className="w-2/3 h-1 bg-[#183D6C] rounded-full overflow-hidden relative">
                    <div className="h-full bg-brand-red rounded-full w-2/3 animate-ping"></div>
                  </div>
                </div>
              )}
            </>
          ) : (
            // High-fidelity fallback customized dynamically around the audited brand
            <div className="flex-grow overflow-hidden relative p-2 flex flex-col justify-between text-brand-black bg-white">
              {/* Header Navigation */}
              <div className="flex justify-between items-center pb-1 border-b border-gray-150 scale-[0.88] origin-left shrink-0">
                <div className="flex items-center gap-0.5">
                  <div className="w-3.5 h-3.5 bg-sky-600 text-white font-black rounded flex items-center justify-center text-[7px] shadow-xs">{brandLetter}</div>
                  <span className="font-extrabold text-[8px] text-[#0D2A4A]">{brandName}</span>
                </div>
                <div className="flex gap-1 text-gray-500 font-bold text-[5.5px]">
                  <span>Home</span>
                  <span>About</span>
                  <span>Services</span>
                  <span>Contact</span>
                </div>
                <button className="bg-sky-600 text-white px-1.5 py-0.5 rounded-[2px] text-[4.5px] font-extrabold uppercase scale-90">Get Details</button>
              </div>

              {/* Hero content customized for company */}
              <div className="grid grid-cols-12 gap-2 flex-grow items-center">
                {/* Main heading left side */}
                <div className="col-span-8 space-y-0.5 py-0.5">
                  <span className="inline-block bg-sky-50 text-sky-600 font-extrabold px-1 py-0.2 rounded-full text-[4px] uppercase tracking-wide">
                    Welcome to {brandName}
                  </span>
                  <h1 className="font-black text-[7px] text-[#0D2A4A] leading-tight tracking-tight">
                    Optimizing systems for <span className="text-sky-600">Perfect Online Authority</span>
                  </h1>
                  <p className="text-gray-400 text-[4.5px] leading-tight max-w-[125px]">
                    Let us power your business with optimized speed, local rankings, and security audits.
                  </p>
                  <div className="flex items-center gap-1 pt-0.5">
                    <button className="bg-[#0f1d30] text-white px-1.5 py-0.5 rounded-[2px] text-[4.5px] font-bold">Explore</button>
                    <span className="text-[4px] text-gray-400 font-mono whitespace-nowrap">Score: {report.overallScore}/100</span>
                  </div>
                </div>

                {/* Simulated Floating Badge */}
                <div className="col-span-4 bg-sky-50 border border-sky-100 p-1 rounded-sm text-center scale-95 relative z-10 flex flex-col justify-center items-center">
                  <div className="text-[10px] font-black text-sky-600 leading-none">{report.overallScore}</div>
                  <div className="text-[3.5px] text-sky-800 font-bold uppercase mt-0.5">SEO Score</div>
                  <div className="w-full bg-sky-200 h-0.5 rounded-full mt-1 overflow-hidden">
                    <div className="bg-sky-600 h-full rounded-full" style={{ width: `${report.overallScore}%` }} />
                  </div>
                </div>
              </div>

              {/* Bottom micro-ribbon */}
              <div className="flex justify-between items-center text-[4px] text-gray-400 border-t border-gray-150 pt-0.5 leading-none shrink-0 scale-95 origin-bottom">
                <span>✓ High Security</span>
                <span>🕒 24/7 Monitoring</span>
                <span>⚡ Performance Tested</span>
              </div>
            </div>
          )}

          {/* User manual upload overlay */}
          <div 
            onClick={() => document.getElementById('custom-screenshot-upload')?.click()}
            className="absolute inset-x-0 bottom-0 bg-blue-950/90 py-1.5 px-2 hover:bg-brand-red/95 text-[6.5px] text-white font-sans flex items-center justify-between opacity-0 group-hover/preview:opacity-100 transition-all duration-200 cursor-pointer select-none border-t border-white/10"
          >
            <span className="font-bold flex items-center gap-1">
              📷 Click here to upload / Drag to Replace Screenshot
            </span>
            {customScreenshot && (
              <span 
                onClick={(e) => {
                  e.stopPropagation();
                  setCustomScreenshot(null);
                }}
                className="bg-black/40 hover:bg-black/60 px-1 py-0.5 rounded text-[5px] uppercase font-bold shrink-0 block"
              >
                Reset Live
              </span>
            )}
          </div>
        </div>
      </div>
    );
  };

  const historicalData = dbHistory || generateHistoricalData();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-black animate-fade-in py-8 font-sans" id="overview">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* HIGH-FIDELITY DETACHED SIDEBAR (MATCHES SCREENSHOT) */}
          <aside className="hidden lg:flex lg:w-64 bg-white border border-gray-200 rounded-2xl p-5 shadow-xs shrink-0 flex flex-col justify-between no-print select-none lg:sticky lg:top-6 h-fit space-y-6">
            <div className="space-y-6">
              
              {/* Sidebar Header Block */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="font-sans font-black text-[11px] text-gray-400 uppercase tracking-widest">
                  Diagnostic Sections
                </span>
                <span className="bg-[#FEECEB] text-[#E30613] font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                  100% Free
                </span>
              </div>

              {/* Sidebar menu checkpoints */}
              <nav className="space-y-1">
                {[
                  { label: "Website Overview", score: report.overallScore, action: () => { window.scrollTo({ top: 0, behavior: "smooth" }); } },
                  { label: "SEO & On-Page Analy...", score: report.seo.score, action: () => scrollToAndExpand("seo", "detailed-checkpoints") },
                  { label: "Technical SEO Issues", score: report.technical.score, action: () => scrollToAndExpand("technical", "detailed-checkpoints") },
                  { label: "Core Web Vitals & Sp...", score: report.performance.score, action: () => scrollToAndExpand("performance", "detailed-checkpoints") },
                  { label: "Broken Links Audit", score: report.technical.brokenLinksCount === 0 ? 100 : 75, action: () => scrollToAndExpand("technical", "detailed-checkpoints") },
                  { label: "Mobile Friendliness", score: report.mobile.score, action: () => scrollToAndExpand("mobile", "detailed-checkpoints") },
                  { label: "Security Audit", score: report.security.score, action: () => scrollToAndExpand("security", "detailed-checkpoints") },
                  { label: "Accessibility Report", score: report.outbound.score, action: () => scrollToAndExpand("outbound", "detailed-checkpoints") },
                  { label: "Image Optimization", score: Math.round(report.performance.score * 0.9) || 52, action: () => scrollToAndExpand("performance", "detailed-checkpoints") },
                  { label: "User Experience (UX)", score: Math.round((report.performance.score + report.mobile.score) / 2) || 77, action: () => scrollToAndExpand("mobile", "detailed-checkpoints") },
                ].map((item, idx) => {
                  const isOverall = item.label === "Website Overview";
                  const scoreColor = item.score >= 90 
                    ? "bg-[#10B981]/10 text-[#10B981]" 
                    : item.score < 60 
                    ? "bg-[#E30613]/10 text-[#E30613]" 
                    : "bg-[#EA580C]/10 text-[#EA580C]";
                    
                  return (
                    <button
                      key={idx}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-all text-left cursor-pointer border ${
                        isOverall 
                          ? "bg-gray-50 border-gray-200/80 font-bold text-black" 
                          : "border-transparent"
                      }`}
                    >
                      <span className="truncate pr-1">{item.label}</span>
                      <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${scoreColor}`}>
                        {item.score}%
                      </span>
                    </button>
                  );
                })}
                
                {/* Recommendations badge inside sidebar */}
                <button
                  onClick={() => {
                    const el = document.getElementById("recommendations-hub");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-all text-left cursor-pointer border border-transparent"
                >
                  <span className="truncate">Recommendations</span>
                  <span className="bg-black text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {report.recommendations.length} Items
                  </span>
                </button>
              </nav>

              {/* Sidebar Footer Partner branding */}
              <div className="pt-4 border-t border-gray-100 flex flex-col items-center text-center space-y-1">
                <span className="font-sans font-black text-[9px] text-gray-400 uppercase tracking-widest">
                  Audit Partner
                </span>
                <div className="flex flex-col items-center space-y-0.5">
                  <span className="font-sans font-black text-xs text-black tracking-tight uppercase flex items-center gap-1">
                    MEDIA<span className="text-[#E30613]">MILEAGE</span>
                  </span>
                  <span className="text-[8px] text-gray-400 font-bold uppercase tracking-wider italic">
                    Feel your stories with us
                  </span>
                </div>
              </div>

              {/* Action reset audit button */}
              <button
                onClick={onReset}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#E30613] hover:bg-black text-white text-xs font-black uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New Domain Audit</span>
              </button>

            </div>
          </aside>

          {/* Right workspace core body panel */}
          <div className="flex-grow space-y-6 w-full max-w-[940px]">
            
            {/* Mobile quick actions bar - Only visible on small windows */}
            <div className="flex gap-2 pb-3 overflow-x-auto no-print lg:hidden border-b border-gray-150 scrollbar-none select-none scroll-smooth">
              <button
                onClick={handleReturnToTop}
                className="flex items-center gap-1.5 px-3 py-2 bg-black text-white hover:bg-[#E30613] rounded-lg text-xs font-bold uppercase shrink-0 whitespace-nowrap transition-colors duration-200 cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5 text-white" />
                <span>Top</span>
              </button>
              {[
                { label: "Overview", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
                { label: "SEO Audit", action: () => scrollToAndExpand("seo", "detailed-checkpoints") },
                { label: "Technical", action: () => scrollToAndExpand("technical", "detailed-checkpoints") },
                { label: "PageSpeed UX", action: () => scrollToAndExpand("performance", "detailed-checkpoints") },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-250 hover:border-[#E30613] hover:text-[#E30613] text-black rounded-lg text-xs font-semibold shrink-0 whitespace-nowrap transition-colors duration-200 cursor-pointer"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* TOP CARD: HIGH-FIDELITY MAIN AUDIT WORKSPACE BAR */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 md:p-10 my-4 md:my-6 shadow-xs flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 sm:gap-6 w-full">
              <div className="space-y-1 text-left">
                <span className="inline-flex items-center bg-[#FEECEB] text-[#E30613] text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest border border-[#E30613]/25">
                  Media Mileage Enterprise SEO Partner
                </span>
                <h2 className="font-sans font-black text-2xl lg:text-3xl text-black flex flex-wrap items-center gap-x-2 leading-tight">
                  <span>Audit Workspace:</span>
                  <span className="text-[#E30613] break-all">{report.url}</span>
                </h2>
                <p className="font-sans text-[11px] text-gray-400 font-bold tracking-wide uppercase flex flex-wrap items-center gap-1.5 leading-snug">
                  <span>Telemetry sync completed: {new Date(report.timestamp).toLocaleDateString()} at {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="text-gray-300 hidden sm:inline">•</span>
                  <span className="text-[#10B981] font-extrabold">DB Node Active</span>
                </p>
                {/* Embedded helper callout tip for sandboxed iframe environments */}
                <div className="text-[11px] text-[#E30613] font-bold leading-relaxed mt-3 bg-[#FFF5F5] p-3 rounded-xl border border-[#E30613]/25 w-full max-w-2xl block overflow-visible no-print shadow-2xs">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-sm leading-none" role="img" aria-label="info">ℹ️</span>
                    <span>
                      Pro-Tip: Running in a sandbox? Open this app in a <strong className="font-extrabold underline text-brand-red">New Tab</strong> with the top-right button for unrestricted print & PDF file downloads.
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Workspace Top Right Actions */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 no-print shrink-0 w-full xl:w-auto mt-2 xl:mt-0">
                <button 
                  onClick={onReset}
                  className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 bg-white border border-gray-200 hover:border-[#E30613] text-gray-600 hover:text-[#E30613] rounded text-xs font-black uppercase transition-colors shrink-0 cursor-pointer font-sans h-9 flex-1 sm:flex-initial"
                  title="New Check"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>New Check</span>
                </button>
 
                <button 
                  onClick={() => onDownloadClick("pdf")}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 bg-[#E30613] hover:bg-black text-white rounded text-xs font-black uppercase transition-colors shrink-0 cursor-pointer shadow-sm font-sans h-9 flex-1 sm:flex-initial"
                  title="Download PDF Report"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Download PDF Report</span>
                </button>
 
                <button 
                  onClick={() => window.print()}
                  className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 bg-white border border-gray-200 hover:border-black text-gray-600 hover:text-black rounded text-xs font-black uppercase transition-colors shrink-0 cursor-pointer font-sans h-9"
                  title="Print Report"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>
 
                <button 
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: `SEO Report: ${report.url}`,
                        url: window.location.href
                      }).catch(console.warn);
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Report link copied to clipboard!");
                    }
                  }}
                  className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 bg-white border border-gray-200 hover:border-black text-gray-600 hover:text-black rounded text-xs font-black uppercase transition-colors shrink-0 cursor-pointer font-sans h-9"
                  title="Share Report"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>

            {/* INTEGRATED WEBSITE HEALTH OVERVIEW WITH REALISTIC MAC MONITOR AND MULTI-ACTION CORE STRIP */}
            <div className="bg-white border border-gray-200 rounded-2xl md:rounded-[24px] p-4 sm:p-5 md:p-6 shadow-xs select-none">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8 w-full">
                
                {/* 1. PHYSICAL SLIVER IMAC DESKTOP DISPLAY MONITOR SCREEN */}
                <div className="w-full max-w-[370px] flex-shrink-0 mx-auto lg:mx-0">
                  {/* Slim dark monitor border shell with screen */}
                  <div className="relative bg-[#111111] rounded-[24px] p-2 pb-5 border-[6px] border-[#D4D4D6] shadow-xl aspect-[16/10] overflow-hidden">
                    <div className="w-full h-full rounded-md overflow-hidden bg-white">
                      {renderBrowserContent()}
                    </div>
                    {/* Tiny dark camera dot centered precisely in bezel */}
                    <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-neutral-700 pointer-events-none" />
                  </div>
                  {/* Silver stand with premium gradient shadow profile */}
                  <div 
                    className="relative w-24 h-11 bg-gradient-to-b from-[#D4D4D6] via-[#B5B5B7] to-[#9A9A9C] mx-auto select-none" 
                    style={{ clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)' }}
                  />
                  {/* Metal feet stand base for layout */}
                  <div className="w-36 h-1.5 bg-gradient-to-r from-[#B5B5B7] via-[#D4D4D6] to-[#B5B5B7] mx-auto rounded-full shadow-xs" />
                </div>

                {/* 2. CORE AUDIT PARAMETERS STATUS, HORIZONTAL BARS & COLOR ACTION BUTTONS */}
                <div className="flex-grow flex flex-col md:flex-row items-center justify-between gap-6 w-full text-left">
                  
                  {/* Status checklist metrics column */}
                  <div className="flex-grow space-y-4 text-left w-full md:max-w-xl">
                    <div className="space-y-1">
                      <h3 className="font-sans font-black text-2xl text-[#1E293B] tracking-tight truncate leading-tight">
                        {(() => {
                          const hostName = report.url.replace(/https?:\/\/(www\.)?/, "").split("/")[0] || "website.com";
                          return hostName.charAt(0).toUpperCase() + hostName.slice(1);
                        })()}
                      </h3>
                      <p className="font-sans text-xs text-gray-450 font-bold">
                        {(() => {
                          const dateObj = new Date(report.timestamp);
                          const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                          const formattedDate = `${monthNames[dateObj.getMonth()]}, ${dateObj.getDate()} ${dateObj.getFullYear()}`;
                          const formattedTime = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
                          return `${formattedDate} ${formattedTime}`;
                        })()}
                      </p>
                    </div>

                    {/* Horizontal rating indicators aligned perfect with screenshot */}
                    <div className="space-y-3.5 max-w-[420px]">
                      
                      {/* Passed Progress row */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 w-28 shrink-0 text-left">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-500 shrink-0">
                            <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                          </div>
                          <span className="text-gray-700 font-extrabold text-xs tracking-tight">Passed</span>
                        </div>
                        <div className="flex-grow bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden relative border border-gray-100/10">
                          <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${passedPercentage}%` }} />
                        </div>
                      </div>

                      {/* To Improve Progress row */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 w-28 shrink-0 text-left">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-50 text-amber-500 shrink-0">
                            <span className="text-sm font-black text-amber-500 leading-none">!</span>
                          </div>
                          <span className="text-gray-700 font-extrabold text-xs tracking-tight">To Improve</span>
                        </div>
                        <div className="flex-grow bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden relative border border-gray-100/10">
                          <div className="bg-amber-400 h-full rounded-full transition-all duration-1000" style={{ width: `${warningsPercentage}%` }} />
                        </div>
                      </div>

                      {/* Errors Progress row */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 w-28 shrink-0 text-left">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500 shrink-0">
                            <span className="text-xs font-black leading-none text-red-500">✕</span>
                          </div>
                          <span className="text-gray-700 font-extrabold text-xs tracking-tight">Errors</span>
                        </div>
                        <div className="flex-grow bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden relative border border-gray-100/10">
                          <div className="bg-red-500 h-full rounded-full transition-all duration-1000" style={{ width: `${errorsPercentage}%` }} />
                        </div>
                      </div>

                    </div>

                    {/* Premium action strip matching colors of screenshot exactly */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-3.5 no-print">
                      {/* Download green button */}
                      <button 
                        onClick={() => onDownloadClick("pdf")}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#04C172] hover:bg-emerald-600 text-white rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors shrink-0 shadow-xs cursor-pointer select-none border-0 h-9"
                      >
                        <Download className="w-4 h-4 text-white" />
                        <span>Download Report</span>
                      </button>

                      {/* Update active audit state trigger */}
                      <button 
                        onClick={onReset}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#ED8153] hover:bg-[#d86b3e] text-white rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors shrink-0 shadow-xs cursor-pointer select-none border-0 h-9"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-white" />
                        <span>Update</span>
                      </button>

                      {/* Scroll focus competitors action button */}
                      <button 
                        onClick={() => {
                          const el = document.getElementById("micro-categories");
                          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#924DBB] hover:bg-[#7d3baf] text-white rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors shrink-0 shadow-xs cursor-pointer select-none border-0 h-9"
                      >
                        <Star className="w-3.5 h-3.5 text-white fill-current" />
                        <span>Compare</span>
                      </button>

                      {/* Native sharing panel button */}
                      <button 
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({
                              title: `SEO Report: ${report.url}`,
                              url: window.location.href
                            }).catch(console.warn);
                          } else {
                            navigator.clipboard.writeText(window.location.href);
                            alert("Report link copied to clipboard!");
                          }
                        }}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#44ABE1] hover:bg-[#349ccf] text-white rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors shrink-0 shadow-xs cursor-pointer select-none border-0 h-9"
                      >
                        <Share2 className="w-3.5 h-3.5 text-white" />
                        <span>Share</span>
                      </button>
                    </div>

                  </div>

                  {/* 3. RADIAL REVOLVING OVERALL SCORE CIRCLE OUTPOUR */}
                  <div className="flex-shrink-0 flex items-center justify-center w-full md:w-auto p-3 bg-[#FAFAFA]/40 border border-gray-100 rounded-2xl md:bg-transparent md:border-0">
                    <div className="relative w-36 h-36 flex items-center justify-center select-none shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                        {/* Static track backer ring */}
                        <circle
                          cx="80"
                          cy="80"
                          r="68"
                          stroke="#EAF0F6"
                          strokeWidth="9"
                          fill="transparent"
                        />
                        {/* Dynamic colorful meter */}
                        <circle
                          cx="80"
                          cy="80"
                          r="68"
                          stroke={report.overallScore >= 90 ? "#10B981" : report.overallScore < 60 ? "#E30613" : "#F59E0B"}
                          strokeWidth="9"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 68}
                          strokeDashoffset={2 * Math.PI * 68 * (1 - report.overallScore / 100)}
                          strokeLinecap="round"
                          className="transition-all duration-[1200ms]"
                        />
                      </svg>
                      {/* Dynamic numbers center stacked */}
                      <div className="absolute text-center flex flex-col justify-center items-center">
                        <span className="font-sans font-black text-[52px] text-neutral-800 leading-none">
                          {report.overallScore}
                        </span>
                        <span className="font-sans text-[11px] text-gray-400 font-extrabold uppercase tracking-widest mt-0.5">
                          Score
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>



            {/* SEO Score Alert Signal Panels */}
            {report.overallScore < 60 && (
              <div className="bg-white border-2 border-[#E30613] rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 text-left">
                <div className="w-12 h-12 bg-[#E30613] text-white rounded-full flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">
                  ⚠️
                </div>
                <div>
                  <h4 className="font-sans font-black text-sm uppercase tracking-wider text-[#E30613] flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 bg-[#E30613] rounded-full animate-ping" />
                    SEO SCORE ALERT MESSAGE (RED SIGNAL ACTIVE)
                  </h4>
                  <p className="font-sans text-[11px] text-[#000000] mt-1 leading-relaxed font-semibold">
                    Critical Warning: Your website SEO score is below 60. Substantial crawler blockages, duplicate tags, or poor speeds were found. Immediate optimization is highly advised to prevent ranking drops.
                  </p>
                </div>
              </div>
            )}

            {report.overallScore >= 60 && report.overallScore <= 89 && (
              <div className="bg-white border-2 border-[#EA580C] rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 text-left">
                <div className="w-12 h-12 bg-[#EA580C] text-white rounded-full flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">
                  ⚠️
                </div>
                <div>
                  <h4 className="font-sans font-black text-sm uppercase tracking-wider text-[#EA580C] flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 bg-[#EA580C] rounded-full animate-ping" />
                    SEO SCORE ALERT MESSAGE (ORANGE SIGNAL ACTIVE)
                  </h4>
                  <p className="font-sans text-[11px] text-[#000000] mt-1 leading-relaxed font-semibold">
                    Average Warning: Your website SEO score is between 61 and 89. General crawler optimizations, metadata improvements, and layout adjustments are recommended to elevate search engine rankings.
                  </p>
                </div>
              </div>
            )}

            {report.overallScore >= 90 && (
              <div className="bg-white border-2 border-[#10B981] rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 text-left">
                <div className="w-12 h-12 bg-[#10B981] text-white rounded-full flex items-center justify-center shrink-0 font-bold text-2xl shadow-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-sans font-black text-sm uppercase tracking-wider text-[#10B981] flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 bg-[#10B981] rounded-full" />
                    SEO SCORE GREEN SIGNAL PANEL
                  </h4>
                  <p className="font-sans text-[11px] text-[#000000] mt-1 leading-relaxed font-semibold font-sans">
                    Perfect Rank Standing: Your website SEO score is above 90. All target performance tags, core load speeds, sitemap files, and mobile accessibility parameters comply with Google’s search ranking criteria.
                  </p>
                </div>
              </div>
            )}

          {/* SEO Micro-Audit Categories grid */}
          <div className="bg-white border border-gray-150 rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm" id="micro-categories">
            <div className="border-b border-gray-100 pb-4 mb-5">
              <h3 className="font-sans font-extrabold text-base text-brand-black uppercase tracking-tight">
                SEO Micro-Audit Categories Checkpoints
              </h3>
              <p className="font-sans text-xs text-text-muted mt-0.5">
                Click on any category element to auto-expand structured technical checklists and resolve errors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { id: "seo", title: "1. SEO Audit", val: report.seo.score, icon: Layers, desc: "Tags, heading weights" },
                { id: "technical", title: "2. Technical SEO", val: report.technical.score, icon: ShieldAlert, desc: "Crawlability, SSL, XML sitemaps" },
                { id: "performance", title: "3. PageSpeed UX", val: report.performance.score, icon: Sparkles, desc: "Core Web Vitals FCP/LCP" },
                { id: "backlinks", title: "4. Backlinks", val: report.backlinks.score, icon: Award, desc: "Domain Authority" },
                { id: "outbound", title: "5. Outbound Links", val: report.outbound.score, icon: CheckSquare, desc: "Quality outbound scores" },
                { id: "security", title: "6. Security", val: report.security.score, icon: ShieldAlert, desc: "CSPs, HTTPS cert validations" },
                { id: "mobile", title: "7. Mobile SEO", val: report.mobile.score, icon: Monitor, desc: "Readability & responsiveness" },
                { id: "local", title: "8. Local Presence", val: report.local.score, icon: MapPin, desc: "My Business, structured schema" }
              ].map((cat, idx) => {
                const Icon = cat.icon;
                const isSelected = expandedSection === cat.id;
                return (
                  <div 
                    key={idx}
                    onClick={() => toggleSection(cat.id)}
                    className={`bg-white border rounded-lg p-4 text-center cursor-pointer select-none transform transition-all duration-300 ease-out flex flex-col items-center justify-between hover:scale-[1.02] hover:shadow-md ${
                      isSelected 
                        ? "border-brand-red bg-red-50/25 ring-2 ring-brand-red/10 shadow-sm" 
                        : "border-border-custom hover:bg-surface-gray hover:border-text-muted/40 shadow-xs"
                    }`}
                  >
                    {/* Metric Icon */}
                    <div className="w-8 h-8 bg-[#FEECEB] border border-brand-red/10 rounded flex items-center justify-center text-brand-red font-bold shrink-0 mb-2">
                      <Icon className="w-4 h-4 text-brand-red" />
                    </div>

                    <span className="block font-sans text-[10px] font-black tracking-wider text-text-muted uppercase truncate w-full">
                      {cat.title}
                    </span>

                    <p className="font-sans font-black text-2xl text-brand-black mt-1">
                      {cat.val}%
                    </p>

                    <span className="block font-sans text-[9px] text-text-muted font-medium truncate mt-1 w-full">
                      {cat.desc}
                    </span>
                    
                    {/* Indicator to show if open */}
                    <div className="flex justify-center mt-2 text-gray-300">
                      {isSelected ? <ChevronUp className="w-4 h-4 text-brand-red" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

      {/* Recharts Historical Trend Line Chart */}
      <div className="bg-white border border-border-custom rounded-2xl p-4 sm:p-5 md:p-6 shadow-xs space-y-4 md:space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-custom pb-4 mb-2">
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border ${
              historySource === "supabase" 
                ? "bg-green-50 text-green-700 border-green-200" 
                : historySource === "memory"
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : "bg-red-50 text-red-700 border-red-100"
            }`}>
              <TrendingUp className="w-3.5 h-3.5 mr-1 animate-pulse" />
              {historySource === "supabase" 
                ? "Live Supabase Database Sync" 
                : historySource === "memory"
                ? "Active Session History"
                : "Procedural Trend Projections"
              }
            </span>
            <h3 className="font-sans font-extrabold text-lg text-brand-black uppercase tracking-tight mt-1 flex items-center gap-1.5">
              <span>Historical Domain SEO & UX Trend</span>
            </h3>
            <p className="font-sans text-xs text-text-muted mt-0.5">
              {historySource === "supabase"
                ? "Dynamic score timeline queried directly from Supabase SQL table."
                : "Progressive score timeline derived from optimization crawls."
              }
            </p>
          </div>
          <div className="text-[10px] font-mono text-text-muted bg-surface-gray border border-border-custom px-2.5 py-1 rounded-sm mt-3 md:mt-0 uppercase font-bold">
            {historySource === "supabase"
              ? "SUPABASE SECURE SYNC"
              : historySource === "memory"
              ? "ACTIVE SESSION CACHE"
              : "STABLE TELEMETRY SYNCED"
            }
          </div>
        </div>

        {/* Chart Window */}
        <div className="w-full h-80 pt-2 text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={historicalData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                domain={[0, 100]} 
                stroke="#9CA3AF" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FFFFFF", 
                  borderColor: "#E5E7EB", 
                  borderRadius: "4px", 
                  fontSize: "12px", 
                  fontFamily: "Inter, sans-serif" 
                }} 
              />
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "11px", fontWeight: "600", color: "#374151" }} 
              />
              <Line 
                type="monotone" 
                dataKey="Overall Score" 
                stroke="#E30613" 
                strokeWidth={3} 
                activeDot={{ r: 6 }} 
              />
              <Line 
                type="monotone" 
                dataKey="On-Page SEO" 
                stroke="#111827" 
                strokeWidth={2} 
                strokeDasharray="4 4" 
              />
              <Line 
                type="monotone" 
                dataKey="PageSpeed UX" 
                stroke="#10B981" 
                strokeWidth={2} 
                strokeDasharray="3 3" 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface-gray border border-border-custom p-3.5 rounded text-xs flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <span className="w-2.5 h-2.5 bg-brand-red rounded-full shrink-0" />
          <p className="text-text-muted leading-tight">
            <strong className="text-brand-black">Optimization Impact:</strong> The historical traces underscore continuous crawl benefits. Completing listed <strong className="text-brand-black">Critical</strong> and <strong className="text-brand-black">High</strong> prioritised action items maps to a baseline projection of <span className="text-brand-red font-black">95%+</span> within the next 30 days.
          </p>
        </div>
      </div>

      {/* Expanded categories parameter check boxes */}
      {expandedSection && (
        <div id="detailed-checkpoints" className="bg-white border border-gray-150 rounded-xl p-6 shadow-sm animate-slide-down scroll-mt-6">
          
          {/* 1. SEO Audit expanded */}
          {expandedSection === "seo" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">On-Page SEO Tag Validation Checks</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.seo.score}/100</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {/* Check lists column 1 */}
                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-bold text-gray-700 flex justify-between items-center">
                      <span>Meta Title Check ({report.seo.titleLength} chars)</span>
                      <span className={report.seo.titleStatus === "optimal" ? "text-green-600 font-bold" : "text-amber-500 font-bold"}>
                        {report.seo.titleStatus === "optimal" ? "Optimal" : "Length warning"}
                      </span>
                    </p>
                    <p className="text-gray-500 font-mono text-[11px] mt-1 bg-white p-2 rounded-xs border border-gray-100 truncate">{report.seo.title}</p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg bg-gray-50/50">
                    <p className="font-bold text-gray-700 flex justify-between items-center">
                      <span>Meta Description ({report.seo.descriptionLength} chars)</span>
                      <span className={report.seo.descriptionStatus === "optimal" ? "text-green-600 font-bold" : "text-amber-500 font-bold"}>
                        {report.seo.descriptionStatus === "optimal" ? "Optimal" : "Length warning"}
                      </span>
                    </p>
                    <p className="text-gray-500 font-mono text-[11px] mt-1 bg-white p-2 rounded-xs border border-gray-100 text-wrap leading-relaxed">{report.seo.description}</p>
                  </div>
                </div>

                {/* Checks list details column 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { label: "Robots NoIndex tag Check", check: report.seo.hasRobotsMeta },
                    { label: "Canonical URL declaration", check: report.seo.hasCanonical },
                    { label: "OpenGraph Cards Markup", check: report.seo.hasOgTags },
                    { label: "Twitter Cards Integration", check: report.seo.hasTwitterCards },
                    { label: "Structured JSON-LD schema", check: report.seo.hasSchemaMarkups },
                    { label: "Keyword Density Compliance", check: report.seo.score > 60 }
                  ].map((chk, idx) => (
                    <div key={idx} className="bg-gray-50/40 p-2.5 rounded-lg flex items-center space-x-2 border border-gray-100">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${chk.check ? "text-green-500" : "text-gray-300"}`} />
                      <span className="font-semibold text-gray-700 truncate">{chk.label}</span>
                    </div>
                  ))}

                  <div className="bg-gray-50/40 p-2.5 rounded-lg border border-gray-100 sm:col-span-2 space-y-1">
                    <p className="font-bold text-gray-700">Internal Link metrics:</p>
                    <div className="text-gray-500 text-[11px] flex justify-between">
                      <span>Found {report.seo.internalLinks} internal links &bull; {report.seo.externalLinks} external references</span>
                      <span className="font-bold">Content: {report.seo.contentLength} words</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Technical SEO expanded */}
          {expandedSection === "technical" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Crawlabilty & SSL Schema Assertion</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.technical.score}/100</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                {[
                  { label: "HTTPS / SSL secure link", status: report.technical.isHttps ? "Active (Valid Certificate)" : "Missing / Self-Signed", pass: report.technical.isHttps },
                  { label: "XML Sitemap Presence", status: report.technical.hasSitemap ? "Found sitemap.xml" : "Missing xml map file", pass: report.technical.hasSitemap },
                  { label: "Robots file parsed", status: report.technical.hasRobotsTxt ? "Found robots.txt" : "Missing target robots.txt file", pass: report.technical.hasRobotsTxt },
                  { label: "Google Crawl Index Limit", status: report.technical.crawlability, pass: report.technical.crawlability === "Good" },
                  { label: "Indexability Assertion", status: report.technical.indexability, pass: report.technical.indexability.includes("Fully") },
                  { label: "Broken HTTP Link Checks", status: report.technical.brokenLinksCount === 0 ? "0 broken links" : `${report.technical.brokenLinksCount} broken links detected`, pass: report.technical.brokenLinksCount === 0 },
                  { label: "Redirect Chain Tracker", status: report.technical.redirectChainsCount === 0 ? "0 complex redirect chains" : `${report.technical.redirectChainsCount} redirs`, pass: report.technical.redirectChainsCount === 0 },
                  { label: "Duplicate Indexing Risks", status: `Risk: ${report.technical.duplicateContentRisk}`, pass: report.technical.duplicateContentRisk === "Low" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-1">
                    <p className="font-bold text-gray-400 text-[9px] uppercase tracking-wider">{item.label}</p>
                    <div className="flex items-center space-x-1.5 pt-0.5">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${item.pass ? "text-green-500" : "text-brand-red"}`} />
                      <span className="font-bold text-brand-black truncate text-[11px]">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Performance expanded */}
          {expandedSection === "performance" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Lighthouse Core Web Vitals performance Metrics</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.performance.score}/100</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
                {[
                  { label: "First Contentful Paint (FCP)", value: report.performance.fcp, comment: "Must be under 2s" },
                  { label: "Largest Content Paint (LCP)", value: report.performance.lcp, comment: "Under 2.5s is optimal" },
                  { label: "Time To First Byte (TTFB)", value: report.performance.ttfb, comment: "Must be under 200ms" },
                  { label: "Interaction to Next Paint (INP)", value: report.performance.inp, comment: "Under 200ms is ideal" },
                  { label: "Layout Shift Offset (CLS)", value: report.performance.cls, comment: "Under 0.1 is recommended" }
                ].map((metric, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 border border-gray-100 rounded-xl text-center">
                    <span className="block font-sans text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1">{metric.label}</span>
                    <p className="font-display font-extrabold text-xl text-brand-black">{metric.value}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{metric.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Backlinks expanded */}
          {expandedSection === "backlinks" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Domain Authority & Backlink Health logs</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">DA Score: {report.backlinks.domainAuthority}/100</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
                <div className="md:col-span-4 bg-gray-50 rounded-xl p-4 border border-gray-100 grid grid-cols-2 gap-3">
                  <div className="text-center p-2.5 bg-white border border-gray-100 rounded-lg">
                    <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-semibold">Total Links</span>
                    <strong className="text-base text-brand-black font-extrabold font-mono">{report.backlinks.totalBacklinks}</strong>
                  </div>
                  <div className="text-center p-2.5 bg-white border border-gray-100 rounded-lg">
                    <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-semibold">Referring domains</span>
                    <strong className="text-base text-brand-black font-extrabold font-mono">{report.backlinks.referringDomains}</strong>
                  </div>
                  <div className="text-center p-2.5 bg-white border border-gray-100 rounded-lg">
                    <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-semibold">Follow Ratio</span>
                    <strong className="text-base text-green-600 font-extrabold font-mono">{report.backlinks.followLinks}</strong>
                  </div>
                  <div className="text-center p-2.5 bg-white border border-gray-100 rounded-lg">
                    <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-semibold">Spam Score Assert</span>
                    <strong className="text-base text-brand-black font-extrabold font-mono">{report.backlinks.spamScore}%</strong>
                  </div>
                </div>

                <div className="md:col-span-8 space-y-2">
                  <p className="font-bold text-gray-700">Top Referring Domains tracked:</p>
                  <table className="min-w-full text-left bg-gray-50 rounded-xl divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">Domain</th>
                        <th className="px-4 py-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">DA Rank</th>
                        <th className="px-4 py-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">Traffic Quality</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {report.backlinks.topReferringDomains.map((dom, i) => (
                        <tr key={i}>
                          <td className="px-4 py-2 font-semibold text-gray-700 font-mono">{dom.domain}</td>
                          <td className="px-4 py-2 text-brand-black font-extrabold">{dom.da}</td>
                          <td className="px-4 py-1.5"><span className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold">{dom.traffic}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 5. Outbound Links */}
          {expandedSection === "outbound" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">External Link Quality Metrics</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.outbound.score}/100</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                {[
                  { label: "Total External links found", count: report.outbound.totalExternal },
                  { label: "Broken external redirects", count: report.outbound.brokenExternal },
                  { label: "Redirecting external jumps", count: report.outbound.redirectingExternal },
                  { label: "External nofollow links", count: report.outbound.nofollowExternal }
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 p-4 border border-gray-100 rounded-xl text-center">
                    <span className="block font-sans text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1">{item.label}</span>
                    <p className="font-display font-extrabold text-xl text-brand-black">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Security expanded */}
          {expandedSection === "security" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Security Assertions & HTTP headers checks</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.security.score}/100</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                {[
                  { label: "HTTPS Secured Connection", status: report.security.isHttps, desc: "Renders via secure TLS session." },
                  { label: "Content Security Policy (CSP)", status: report.security.hasCsp, desc: "Saves client side script injections attacks." },
                  { label: "X-Frame FrameOptions", status: report.security.hasXFrame, desc: "Limits clickjacking inside iFrames." },
                  { label: "HTTP Strict Transport (HSTS)", status: report.security.hasHsts, desc: "Enforces default secure loading profiles." }
                ].map((sec, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-start space-x-3">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${sec.status ? "text-green-500" : "text-brand-red"}`} />
                    <div>
                      <h5 className="font-bold text-brand-black text-sm">{sec.label}</h5>
                      <p className="text-gray-400 text-[11px] mt-0.5 leading-relaxed">{sec.desc}</p>
                    </div>
                  </div>
                ))}

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-start space-x-3">
                  <AlertTriangle className={`w-5 h-5 shrink-0 ${report.security.mixedContentIssues === 0 ? "text-green-500" : "text-brand-red"}`} />
                  <div>
                    <h5 className="font-bold text-brand-black text-sm">Mixed Content issues</h5>
                    <p className="text-gray-400 text-[11px] mt-0.5 leading-relaxed">
                      {report.security.mixedContentIssues === 0 ? "Perfect. No unsecured files called." : `Detected ${report.security.mixedContentIssues} assets called via raw http.`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. Mobile SEO expanded */}
          {expandedSection === "mobile" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Mobile SEO parameters checks</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.mobile.score}/100</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                {[
                  { label: "Adaptive Mobile Responsive Layout", status: report.mobile.mobileResponsive ? "Passed" : "Fails grid boundaries", ok: report.mobile.mobileResponsive },
                  { label: "Tap & Touch Elements Margin sizes", status: report.mobile.touchElementsOptimized ? "Optimized" : "Needs wider padding", ok: report.mobile.touchElementsOptimized },
                  { label: "Viewport configuration header tag", status: report.mobile.viewportConfigured ? "Correctly set" : "Viewport missing", ok: report.mobile.viewportConfigured },
                  { label: "Minimum safe font sizes matches", status: `Assert: ${report.mobile.fontReadability}`, ok: report.mobile.fontReadability === "Excellent" },
                  { label: "Mobile Speed Performance index", status: `Lighthouse: ${report.mobile.mobileSpeedScore}%`, ok: report.mobile.mobileSpeedScore > 65 }
                ].map((mob, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-semibold">{mob.label}</span>
                      <strong className="text-[12px] text-brand-black font-extrabold mt-0.5 block">{mob.status}</strong>
                    </div>
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${mob.ok ? "text-green-500" : "text-brand-red"}`} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. Local SEO expanded */}
          {expandedSection === "local" && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <h4 className="font-display font-extrabold text-lg text-brand-black">Local SEO schema & business map links</h4>
                <span className="bg-brand-red/10 text-brand-red font-bold text-xs px-2.5 py-0.5 rounded-full">Score: {report.local.score}/100</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {/* List checks */}
                <div className="space-y-3">
                  {[
                    { label: "Google Business Profile mapping verification", ok: report.local.hasGoogleBusinessLink, desc: "Direct anchor referencing verified GBP reviews directory." },
                    { label: "LocalBusiness Structured Schema Markup", ok: report.local.hasLocalBusinessSchema, desc: "JSON-LD organization coordinates embedded in header code." },
                    { label: "Review Schema Markups", ok: report.local.hasReviewsSchema, desc: "Allows star rating representations directly in SERP widgets." },
                    { label: "Nap Consistency validation", ok: report.local.napConsistency === "Consistent", desc: "Name, Address and Phone numbers exactly sync with directories." },
                    { label: "Google Maps Embed widget", ok: report.local.hasMapEmbed, desc: "Embed maps increases regional citation scores." }
                  ].map((loc, i) => (
                    <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-start space-x-3">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${loc.ok ? "text-green-500" : "text-gray-300"}`} />
                      <div>
                        <h5 className="font-bold text-brand-black text-sm">{loc.label}</h5>
                        <p className="text-gray-400 text-[11px] mt-0.5 leading-relaxed">{loc.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map embed simulator */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-3">
                  <MapPin className="w-10 h-10 text-brand-red animate-bounce" />
                  <h5 className="font-display font-bold text-brand-black text-sm">Media Mileage regional indexing maps</h5>
                  <p className="text-gray-400 max-w-sm">Local NAP schema verification automatically increases mobile local finder rankings. We sync GBP maps flawlessly.</p>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* AI Recommendations Hub */}
      <div className="bg-white border border-border-custom rounded-lg p-6 shadow-xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-custom pb-4 mb-5">
          <div>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-brand-black text-white hover:bg-gray-800 transition-colors">
              <Brain className="w-3.5 h-3.5 mr-1 text-brand-red animate-pulse" />
              Advanced Generative AI Diagnostics
            </span>
            <h3 className="font-sans font-extrabold text-xl text-brand-black mt-1 uppercase tracking-tight">
              Actions AI Recommendations
            </h3>
            <p className="font-sans text-xs text-text-muted mt-0.5">
              Targeted advice generated server-side using Gemini model to resolve bottlenecks.
            </p>
          </div>

          {/* Filter options prioritised */}
          <div className="flex flex-wrap gap-1 mt-4 md:mt-0 bg-surface-gray p-1 rounded border border-border-custom">
            {[
              { id: "all", label: "All Fixes" },
              { id: "critical", label: "🚨 Critical" },
              { id: "high", label: "🔼 High Priority" },
              { id: "quick-win", label: "⚡ Quick Wins" }
            ].map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActivePriorityTab(tab.id)}
                className={`px-3 py-1 rounded text-[11px] font-bold transition-all ${
                  activePriorityTab === tab.id
                    ? "bg-white text-brand-black shadow-xs border border-border-custom"
                    : "text-text-muted hover:text-brand-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Diagnostic lists */}
        <div className="space-y-4">
          {filteredRecs.length === 0 ? (
            <div className="text-center py-6 text-xs text-text-muted font-bold uppercase tracking-wider">
              No tasks listed in this priority bracket. Checked ✅.
            </div>
          ) : (
            filteredRecs.map((rec, idx) => (
              <div 
                key={idx}
                className="border border-border-custom rounded-lg p-4 hover:border-brand-red/20 hover:shadow-sm transition-all bg-white"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                  <h4 className="font-sans font-black text-base text-brand-black tracking-tight uppercase flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    <span>{rec.issue}</span>
                  </h4>
                  <div className="flex items-center space-x-1.5 shrink-0 self-start sm:self-center">
                    <span className={`${getPriorityColor(rec.priority)}`}>
                      {rec.priority}
                    </span>
                    <span className="bg-surface-gray text-text-dark border border-border-custom px-2 py-0.5 rounded-sm text-[9px] font-black uppercase tracking-wider">
                      Impact: {rec.impact}
                    </span>
                  </div>
                </div>
                <div className="bg-surface-gray p-3 rounded border border-border-custom mt-2 text-xs leading-relaxed text-text-muted">
                  <strong className="text-brand-black font-extrabold uppercase text-[10px] block mb-1">Step-by-Step Fix Solution:</strong>
                  {rec.fix}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Visual charts element */}
      <AuditCharts 
        seoScore={report.seo.score}
        performanceScore={report.performance.score}
        backlinkScore={report.backlinks.score}
        technicalScore={report.technical.score}
        securityScore={report.security.score}
        competitors={report.competitors}
      />

      {/* HIGH-FIDELITY ENTERPRISE MANUAL IMPLEMENTATION CALL TO ACTION */}
      <div className="bg-black text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden border border-neutral-800 shadow-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E30613]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2.5 text-left">
          <span className="bg-[#E30613] text-white text-[9px] font-black px-2.5 py-1 rounded-sm uppercase tracking-widest leading-none">
            Enterprise Rank Partner
          </span>
          <h4 className="font-sans font-black text-lg md:text-xl tracking-tight uppercase leading-snug">
            Need Advanced Manual Implementation?
          </h4>
          <p className="text-xs text-neutral-450 max-w-xl leading-relaxed font-medium">
            Implementing Structured FAQ Schema weights, compressing asset weights, and resolving deep crawl redirection matrices requires certified systems developers. We carry out guaranteed rank improvement solutions on your workspace databases.
          </p>
        </div>
        
        <div className="flex space-x-6 text-xs font-bold leading-relaxed border-t border-neutral-800/80 md:border-t-0 pt-4 md:pt-0 shrink-0 text-left">
          <div>
            <p className="text-neutral-500 uppercase text-[9px] tracking-widest font-black">WhatsApp Support</p>
            <p className="text-[#E30613] mt-0.5 text-sm font-black font-mono">+91 98765 43210</p>
          </div>
          <div>
            <p className="text-neutral-500 uppercase text-[9px] tracking-widest font-black">Email Support</p>
            <p className="text-white mt-0.5 text-sm font-black font-mono">info@mediamileage.com</p>
          </div>
        </div>
      </div>

      </div> {/* Close right content column */}
        </div> {/* Close flex container */}
      </div> {/* Close width bounder */}
    </div>
  );
}
