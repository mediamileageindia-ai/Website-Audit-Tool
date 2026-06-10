import React from "react";

interface AuditHomeLoaderProps {
  currentStepIndex: number;
  steps: string[];
}

export default function AuditHomeLoader({ currentStepIndex, steps }: AuditHomeLoaderProps) {
  const totalSteps = steps.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);
  const phaseNumber = currentStepIndex + 1;
  const currentStepText = steps[currentStepIndex] || "Executing Real-Time Website Audit...";

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-6 no-print my-12 animate-fade-in flex flex-col items-center">
      <div className="w-full space-y-4">
        {/* Main large display title */}
        <h2 className="font-sans font-black text-3xl sm:text-4xl text-black tracking-tight leading-tight select-none">
          Executing Real-Time Website Audit
        </h2>
        
        {/* Progress labels & track container */}
        <div className="pt-2.5 space-y-3.5 text-left">
          <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-[#9DA8B6] select-none">
            <span>
              CRAWL{"  "}PHASE{"  "}{phaseNumber}{"  "}OF{"  "}{totalSteps}
            </span>
            <span className="text-[#E30613]">{progressPercent}%</span>
          </div>
          
          {/* Progress bar line */}
          <div className="w-full h-3.5 bg-[#F1F3F5] rounded-full overflow-hidden p-0.5 border border-gray-200/40 shadow-inner">
            <div 
              className="bg-[#E30613] h-full rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          
          {/* Dynamic description info label */}
          <p className="text-center font-sans text-sm text-[#4E5E72] font-semibold pt-1 leading-relaxed animate-pulse">
            {currentStepText}
          </p>
        </div>
      </div>
    </div>
  );
}
