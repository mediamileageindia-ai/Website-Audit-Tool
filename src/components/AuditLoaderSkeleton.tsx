import React from "react";
import { 
  Compass, Terminal, RefreshCw, Layers, ShieldAlert, Sparkles, 
  Award, CheckSquare, Monitor, MapPin, CheckCircle2 
} from "lucide-react";

interface AuditLoaderSkeletonProps {
  url: string;
  currentStepIndex: number;
  steps: string[];
}

export default function AuditLoaderSkeleton({ url, currentStepIndex, steps }: AuditLoaderSkeletonProps) {
  const totalSteps = steps.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);
  const phaseNumber = currentStepIndex + 1;
  const currentStepText = steps[currentStepIndex] || "Auditing...";

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-black animate-fade-in py-8 font-sans select-none" id="skeleton-loader">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Skeleton Top Alert Indicator */}
        <div className="mb-6 bg-amber-50/60 border border-amber-200/50 rounded-xl p-3.5 flex items-center gap-3 animate-pulse">
          <div className="w-5 h-5 bg-amber-200 rounded-full shrink-0 flex items-center justify-center">
            <RefreshCw className="w-3 h-3 text-amber-700 animate-spin" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="h-3 bg-amber-200/80 rounded w-1/4" />
            <div className="h-2.5 bg-amber-200/50 rounded w-1/2" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* HIGH-FIDELITY SIDEBAR SKELETON (MATCHES REAL SIDEBAR) */}
          <aside className="w-full lg:w-64 bg-white border border-gray-200 rounded-2xl p-5 shadow-xs shrink-0 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Sidebar Header Block Skeleton */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="font-sans font-black text-[11px] text-gray-400 uppercase tracking-widest">
                  Diagnostic Sections
                </span>
                <span className="bg-[#FEECEB] text-[#E30613] font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                  100% Free
                </span>
              </div>

              {/* Sidebar Menu Skeletons */}
              <nav className="space-y-2.5">
                {[
                  { label: "Website Overview", defaultPct: "..." },
                  { label: "SEO & On-Page Analysis", defaultPct: "76%" },
                  { label: "Technical SEO Issues", defaultPct: "36%" },
                  { label: "Core Web Vitals & Speed", defaultPct: "99%" },
                  { label: "Broken Links Audit", defaultPct: "100%" },
                  { label: "Mobile Friendliness", defaultPct: "36%" },
                  { label: "Security Audit", defaultPct: "68%" },
                  { label: "Accessibility Report", defaultPct: "49%" },
                  { label: "Image Optimization", defaultPct: "89%" },
                  { label: "User Experience (UX)", defaultPct: "68%" },
                ].map((item, idx) => {
                  const isOverall = idx === 0;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-gray-400 border ${
                        isOverall 
                          ? "bg-gray-50 border-gray-200/85 font-extrabold text-black" 
                          : "border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <div className="w-2.5 h-2.5 rounded bg-gray-100 animate-pulse shrink-0" />
                        <span className="truncate pr-1 text-gray-300">{item.label}</span>
                      </div>
                      <div className="w-8 h-4.5 bg-gray-100 rounded animate-pulse shrink-0" />
                    </div>
                  );
                })}
                
                {/* Recommendations badge skeleton */}
                <div className="flex items-center justify-between px-3 py-2 rounded-lg text-xs border border-transparent">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded bg-gray-100 animate-pulse" />
                    <span className="text-gray-300">Recommendations</span>
                  </div>
                  <div className="w-12 h-5 bg-gray-200 rounded-full animate-pulse" />
                </div>
              </nav>

              {/* Sidebar Footer Partner branding */}
              <div className="pt-4 border-t border-gray-100 flex flex-col items-center text-center space-y-1">
                <span className="font-sans font-black text-[9px] text-gray-300 uppercase tracking-widest">
                  Audit Partner
                </span>
                <div className="flex flex-col items-center space-y-0.5">
                  <span className="font-sans font-black text-xs text-gray-300 tracking-tight uppercase">
                    MEDIA<span className="text-gray-200">MILEAGE</span>
                  </span>
                </div>
              </div>

            </div>
          </aside>

          {/* RIGHT WORKSPACE AREA SKELETON */}
          <div className="flex-1 w-full space-y-6">
            
            {/* SKELETON CORE WORKSPACE BAR */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 md:p-10 my-4 md:my-6 shadow-xs flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 sm:gap-6 w-full">
              <div className="space-y-3.5 text-left flex-1 w-full">
                <span className="inline-flex items-center bg-[#FEECEB] text-[#E30613] text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest border border-[#E30613]/25 animate-pulse">
                  Media Mileage Enterprise SEO Partner
                </span>
                
                <h2 className="font-display font-black text-2xl tracking-tight leading-none text-black flex flex-wrap items-center gap-2">
                  <span>Audit Workspace:</span>
                  <span className="text-[#E30613] break-all animate-pulse">{url || "Fetching target..."}</span>
                </h2>

                {/* HIGH FIDELITY PROGRESS METRIC (MATCHES SCREENSHOT) */}
                <div className="pt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider">
                    <span className="text-gray-400">
                      Crawl Phase <span className="text-[#E30613] animate-pulse">{phaseNumber}</span> of {totalSteps}
                    </span>
                    <span className="text-[#E30613]">{progressPercent}%</span>
                  </div>
                  
                  {/* Progress bar line */}
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-200/50">
                    <div 
                      className="bg-[#E30613] h-full rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  
                  <p className="font-sans text-xs text-gray-500 italic font-semibold animate-pulse">
                    {currentStepText}
                  </p>
                </div>

                {/* Sandbox Warning notice skeleton */}
                <p className="text-[10px] text-gray-400 font-bold leading-relaxed pt-1.5 flex items-center gap-1 mt-1 bg-gray-50/50 px-2.5 py-1 rounded border border-gray-150 w-full animate-pulse">
                  <span>ℹ️ Audit Engine executing. Keeping remote server session stable for live score aggregation.</span>
                </p>
              </div>

              {/* Workspace Top Right Actions Skeleton */}
              <div className="flex flex-wrap items-center gap-2 shrink-0 w-full xl:w-auto mt-2 xl:mt-0">
                <div className="h-9 w-28 bg-gray-100 border border-gray-200 rounded animate-pulse" />
                <div className="h-9 w-44 bg-gray-200 rounded animate-pulse" />
                <div className="h-9 w-20 bg-gray-100 rounded animate-pulse" />
                <div className="h-9 w-20 bg-gray-100 rounded animate-pulse" />
              </div>
            </div>

            {/* REAL-TIME SIMULATED CRAWLER LOGS STREAM BOX */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-3.5">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-[#E30613]" />
                  <h4 className="font-sans font-black text-xs uppercase tracking-wider text-black">
                    Live Crawl Logs & Diagnostics Channel
                  </h4>
                </div>
                <span className="text-[9px] text-[#E30613] font-bold uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded border border-red-100/40 animate-pulse">
                  Stream Connected
                </span>
              </div>
              
              <div className="bg-gray-950 border border-gray-900 p-4 rounded-xl text-left font-mono text-[10px] text-gray-400 space-y-2 h-44 overflow-y-auto shadow-inner">
                <div className="flex items-center space-x-1.5 text-[#10B981] font-bold">
                  <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full animate-ping mr-1" />
                  <span>SYSTEM TELEMETRY SHELL ACTIVE:</span>
                </div>
                {steps.slice(0, currentStepIndex + 1).map((step, idx) => (
                  <p key={idx} className="leading-relaxed animate-fade-in">
                    <span className="text-[#E30613]">&gt; </span> {step}
                    {idx === currentStepIndex && (
                      <span className="inline-block w-1.5 h-3 bg-gray-400 ml-1 animate-pulse" />
                    )}
                  </p>
                ))}
              </div>
            </div>

            {/* SKELETON RADIAL GRAND OVERALL CARD */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between shadow-xs">
              <div className="relative w-44 h-44 flex items-center justify-center animate-pulse">
                {/* SVG Gray Ring */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="88"
                    cy="88"
                    r="68"
                    stroke="#F3F4F6"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="88"
                    cy="88"
                    r="68"
                    stroke="#E5E7EB"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 * (1 - 0.35)}
                    strokeLinecap="round"
                    className="stroke-gray-300"
                  />
                </svg>
                <div className="absolute text-center bg-gray-50/50 p-2 rounded-full">
                  <Compass className="w-10 h-10 text-gray-300 mx-auto animate-spin" />
                  <p className="font-sans text-[8px] text-gray-400 font-bold tracking-widest uppercase mt-0.5">Assessing...</p>
                </div>
              </div>

              <div className="flex-1 w-full space-y-4">
                <div className="space-y-1.5">
                  <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse" />
                  <div className="h-2.5 bg-gray-100 rounded w-2/3 animate-pulse" />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="bg-gray-50/70 border border-gray-100 rounded-lg p-3 space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-1/2 animate-pulse" />
                      <div className="h-4.5 bg-gray-100 rounded w-1/3 animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SKELETON WEB CATEGORIES CHECKPOINTS */}
            <div className="space-y-4">
              <div className="space-y-1 bg-white border border-gray-200 rounded-t-2xl p-4 border-b-0">
                <div className="h-4.5 bg-gray-200 rounded w-1/4 animate-pulse" />
                <div className="h-2.5 bg-gray-100 rounded w-2/5 animate-pulse" />
              </div>

              {/* Category check cards (8 Cards) Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-2">
                {[
                  { text: "SEO Audit", icon: Layers },
                  { text: "Technical SEO", icon: ShieldAlert },
                  { text: "PageSpeed UX", icon: Sparkles },
                  { text: "Backlinks Evaluation", icon: Award },
                  { text: "Outbound Network", icon: CheckSquare },
                  { text: "Security Assessment", icon: ShieldAlert },
                  { text: "Mobile SEO Vitals", icon: Monitor },
                  { text: "Local Search Presence", icon: MapPin }
                ].map((cat, idx) => {
                  const Icon = cat.icon;
                  return (
                    <div 
                      key={idx}
                      className="bg-white border border-gray-200 rounded-lg p-4 text-center flex flex-col items-center justify-between space-y-2 shadow-xs"
                    >
                      <div className="w-8 h-8 bg-gray-50 border border-gray-150 rounded flex items-center justify-center text-gray-300 font-bold shrink-0 animate-pulse">
                        <Icon className="w-4 h-4 text-gray-300" />
                      </div>

                      <div className="h-2.5 bg-gray-200 rounded w-2/3 animate-pulse" />
                      <div className="h-6 bg-gray-100 rounded w-1/3 animate-pulse" />
                      <div className="h-2 bg-gray-100 rounded w-4/5 animate-pulse" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SKELETON ADDITIONAL DATA CARD */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-3 animate-pulse">
              <div className="h-4.5 bg-gray-200 rounded w-1/5 shrink-0" />
              <div className="space-y-2 pt-2">
                <div className="h-3.5 bg-gray-100 rounded w-full" />
                <div className="h-3.5 bg-gray-100 rounded w-5/6" />
                <div className="h-3.5 bg-gray-100 rounded w-11/12" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
