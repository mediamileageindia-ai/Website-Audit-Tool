import React, { useState, useEffect } from "react";
import { 
  Compass, Eye, RefreshCw, AlertCircle, Play, FileText, CheckCircle2, 
  Sparkles, Download, Database, Mail, Phone, Clock, Terminal, ShieldAlert 
} from "lucide-react";
import Header from "./components/Header";
import AuditDashboard from "./components/AuditDashboard";
import AdminPanel from "./components/AdminPanel";
import LeadPopup from "./components/LeadPopup";
import AuditPDFView from "./components/AuditPDFView";
import EducationalHub from "./components/EducationalHub";
import AuditLoaderSkeleton from "./components/AuditLoaderSkeleton";
import AuditHomeLoader from "./components/AuditHomeLoader";
import { AuditReportResponse } from "./types";
import { triggerOfflineReportDownload } from "./utils/exporter";

const SIMULATED_PROGRESS_STEPS = [
  "Inbound request detected. Establishing secure sandbox crawler connection...",
  "Retrieving DNS validation logs and checking SSL validity flags...",
  "Fetching website page html content layers...",
  "Parsing meta tags, keyword densities and heading configurations...",
  "Interfacing with Google Lighthouse telemetry engine to fetch PageSpeed Core Web Vitals metrics...",
  "Executing backlink and index authority evaluations...",
  "Connecting to Google Safe Browsing and calculating security assertion coefficients...",
  "Connecting to Gemini AI server to formulate custom structural recommendations..."
];

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [url, setUrl] = useState("");
  const [comp1, setComp1] = useState("");
  const [comp2, setComp2] = useState("");
  const [comp3, setComp3] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeReport, setActiveReport] = useState<AuditReportResponse | null>(null);
  
  const [clientInfo, setClientInfo] = useState<{
    name: string;
    email: string;
    mobile: string;
    companyName: string;
  } | undefined>(undefined);
  
  const [showLeadPopup, setShowLeadPopup] = useState(false);
  const [pendingPrintMode, setPendingPrintMode] = useState(false);

  // Sync simulated progress steps during loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      setCurrentStepIndex(0);
      interval = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev < SIMULATED_PROGRESS_STEPS.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Clean-up or trigger check run
  const handleRunAudit = async (customUrl?: string) => {
    const targetUrl = customUrl ? customUrl.trim() : url.trim();
    if (!targetUrl) {
      setErrorMsg("Please enter a valid website URL relative to audit.");
      return;
    }
    
    setErrorMsg("");
    setLoading(true);
    setActiveReport(null);

    // Filter competitor entries
    const comps = [comp1, comp2, comp3].map(c => c.trim()).filter(Boolean);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: targetUrl,
          competitors: comps
        })
      });

      if (!response.ok) {
        throw new Error("Target site crawl failed. Network validation error.");
      }

      const reportData: AuditReportResponse = await response.json();
      setActiveReport(reportData);
    } catch (err: any) {
      setErrorMsg("Crawl connection failed. The target server was unresponsive or blocked automated analysis. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setActiveReport(null);
    setErrorMsg("");
    setUrl("");
    setComp1("");
    setComp2("");
    setComp3("");
  };

  // Triggers PDF printer or opens Download gates popup
  const handleDownloadClick = async (format: "pdf" | "docx" | "csv") => {
    if (!clientInfo) {
      // Trigger Lead collector first
      setShowLeadPopup(true);
      return;
    }

    // Client logged. Increment download counts on the server
    try {
      await fetch("/api/admin/increment-downloads", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId: activeReport?.id,
          leadId: clientInfo?.id || null
        })
      });
    } catch (e) {
      console.warn("Telemetry offline");
    }

    if (format === "pdf") {
      // Direct printing focused wrapper
      try {
        window.focus();
        window.print();
      } catch (err) {
        console.warn("Direct inline print command failed", err);
      }
      // Guarantee instant file download action
      if (activeReport) {
        triggerOfflineReportDownload(activeReport, clientInfo);
      }
    } else {
      // Create mock file downloads for secondary types (CSV, DOCX) as requested on spec
      const filename = `mediamileage_seo_audit_${url || "website"}.${format}`;
      const mockContent = `Branded Media Mileage Report\nFormat: ${format.toUpperCase()}\nTarget URL: ${activeReport?.url}\nOverall Score: ${activeReport?.overallScore}\nGenerated On: ${new Date().toLocaleDateString()}`;
      
      const element = document.createElement("a");
      const file = new Blob([mockContent], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = filename;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  const handleLeadSubmitted = (info: { name: string; email: string; mobile: string; companyName: string }) => {
    setClientInfo(info);
    // Instant trigger pdf print & download right after submission
    setTimeout(() => {
      try {
        window.focus();
        window.print();
      } catch (err) {
        console.warn("Submit print failed", err);
      }
      if (activeReport) {
        triggerOfflineReportDownload(activeReport, info);
      }
    }, 500);
  };

  const handleQuickDemoClick = (demoUrl: string) => {
    setUrl(demoUrl);
    handleRunAudit(demoUrl);
  };

  // Full-Screen Premium Audit Dashboard view if activeReport is initialized
  if (activeReport && !loading) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] font-sans text-brand-black antialiased flex flex-col">
        <div className="no-print flex-grow">
          <AuditDashboard
            report={activeReport}
            onDownloadClick={handleDownloadClick}
            onReset={handleReset}
            clientInfo={clientInfo}
          />
        </div>

        {/* Printable Premium PDF representation - hidden via CSS on regular screen but rendered on print */}
        <div className="hidden print:block font-sans">
          <AuditPDFView 
            report={activeReport} 
            clientInfo={clientInfo} 
          />
        </div>

        {/* LEAD GATED POPUP MODAL */}
        <LeadPopup
          isOpen={showLeadPopup}
          onClose={() => setShowLeadPopup(false)}
          onSubmitLead={handleLeadSubmitted}
          websiteUrl={activeReport.url}
          score={activeReport.overallScore}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-brand-black flex flex-col antialiased">
      
      {/* Standard Header navigation - non-printable */}
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        onReset={handleReset} 
      />

      {/* CORE MIDDLE VIEW OR PRINT CONTROLLERS */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* CRM Admin Dashboard panel Toggle State */}
        {isAdmin ? (
          <div className="no-print">
            <AdminPanel />
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Loading Indicator State */}
            {loading && (
              <AuditHomeLoader 
                currentStepIndex={currentStepIndex} 
                steps={SIMULATED_PROGRESS_STEPS} 
              />
            )}

            {/* ERROR ALERTS */}
            {errorMsg && !loading && (
              <div className="max-w-lg mx-auto p-4 bg-red-50 border border-red-100 rounded-xl flex items-start space-x-3 text-brand-red text-xs no-print">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <div>
                  <h4 className="font-bold uppercase tracking-wide">Crawl Failure</h4>
                  <p className="mt-0.5 leading-relaxed">{errorMsg}</p>
                </div>
              </div>
            )}

            {/* LANDING PAGE - HERO INPUT SHEETS (Renders when activeReport is null) */}
            {!activeReport && !loading && (
              <div className="max-w-4xl mx-auto space-y-12 py-8 no-print animate-fade-in">
                
                {/* Visual Typography Headline */}
                <div className="text-center space-y-4 max-w-2xl mx-auto p-8 rounded-lg bg-linear-to-br from-white to-surface-gray border border-border-custom">
                  <div className="inline-flex items-center space-x-1 px-3 py-1 rounded bg-brand-red text-white text-[10px] font-black tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    <span>Free SEO Audit Suite</span>
                  </div>
                  
                  <h1 className="text-4xl sm:text-5xl font-sans font-black tracking-tight leading-tight text-brand-black">
                    Free Website <span className="text-brand-red">SEO Audit</span> Tool
                  </h1>
                  
                  <p className="text-sm text-text-muted font-normal max-w-xl mx-auto leading-relaxed">
                    Analyze SEO, Technical Issues, Page Speed, Mobile Optimization, Backlinks, Security & AI Search Readiness in One Report. Get a Complete SEO, Performance, Backlink & Website Health Audit in Minutes – 100% Free
                  </p>

                  <div className="flex flex-wrap justify-center gap-4 pt-2">
                    <span className="text-xs text-green-600 font-bold flex items-center gap-1">✓ Free Report</span>
                    <span className="text-xs text-green-600 font-bold flex items-center gap-1">✓ AI Recommendations</span>
                    <span className="text-xs text-green-600 font-bold flex items-center gap-1">✓ No Signup Required</span>
                    <span className="text-xs text-green-600 font-bold flex items-center gap-1">✓ PDF Download</span>
                  </div>
                </div>

                {/* Primary Input Container Panel */}
                <div className="bg-white border border-border-custom rounded-lg p-6 sm:p-8 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-brand-red/5 rounded-full blur-3xl" />
                  
                  <div className="space-y-6">
                    {/* URL text input */}
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-text-muted uppercase tracking-wider">
                        Enter Website URL to Analyze
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          required
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          placeholder="e.g. mediamileage.com or tesla.com"
                          className="flex-grow pl-4 pr-3 py-3 border border-border-custom rounded hover:border-text-muted/40 focus:outline-hidden focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red text-sm text-brand-black select-all transition-all"
                        />
                        <button
                          onClick={() => handleRunAudit()}
                          className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold tracking-wider px-6 py-3.5 rounded uppercase transition-all shadow-xs focus:outline-hidden flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Run Free Audit</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Features Badges checklist */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                  {[
                    { title: "Free Report", desc: "No signup, instantly ready" },
                    { title: "No Signup Required", desc: "Direct web analytics" },
                    { title: "PDF Download", desc: "Sleek professional reports" },
                    { title: "AI Recommendations", desc: "Action items by Gemini" }
                  ].map((badge, idx) => (
                    <div key={idx} className="bg-white border border-border-custom rounded-lg p-4 text-center">
                      <CheckCircle2 className="w-5 h-5 text-brand-red mx-auto mb-2" />
                      <h4 className="font-sans font-extrabold text-xs text-brand-black">✓ {badge.title}</h4>
                      <p className="font-sans text-[10px] text-text-muted mt-0.5">{badge.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Express 1-click Quick Demo list */}
                <div className="text-center pt-5 space-y-3">
                  <p className="font-sans text-[11px] font-bold text-text-muted uppercase tracking-widest">
                    Or select a fast preset website to inspect outcomes instantly:
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["tesla.com", "apple.com", "github.com", "nike.com"].map((demoName, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuickDemoClick(demoName)}
                        className="bg-surface-gray border border-border-custom text-text-dark hover:text-brand-red hover:bg-brand-red/5 hover:border-brand-red text-[11px] font-bold px-3.5 py-1.5 rounded-full tracking-wide uppercase cursor-pointer transition-all"
                      >
                        {demoName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Educational Hub representing simplifiedseotools overview and FAQs */}
                <EducationalHub />

              </div>
            )}

          </div>
        )}
      </main>

      {/* LEAD GATED POPUP MODAL */}
      <LeadPopup
        isOpen={showLeadPopup}
        onClose={() => setShowLeadPopup(false)}
        onSubmitLead={handleLeadSubmitted}
        websiteUrl={activeReport?.url || url}
        score={activeReport?.overallScore || 0}
      />

      {/* FOOTER - non-printable */}
      <footer className="bg-gray-50 border-t border-gray-100 py-8 no-print mt-12 bg-radial from-white via-white to-gray-50/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex justify-center items-center space-x-1 font-display font-extrabold text-sm uppercase tracking-tight">
            <span>MEDIA</span>
            <span className="text-brand-red">MILEAGE</span>
          </div>
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
            Enterprise Website SEO Performance Diagnostic Engine. Powered by Google AI Studio & PageSpeed Core APIs.
          </p>
          <p className="text-[9px] text-gray-300 font-medium">
            &copy; {new Date().getFullYear()} Media Mileage India. All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
