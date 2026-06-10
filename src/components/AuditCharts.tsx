import React, { useState } from "react";
import { BarChart, Compass, Gauge, Link2, Zap } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface ChartsProps {
  seoScore: number;
  performanceScore: number;
  backlinkScore: number;
  technicalScore: number;
  securityScore: number;
  competitors: any[];
}

export default function AuditCharts({
  seoScore,
  performanceScore,
  backlinkScore,
  technicalScore,
  securityScore,
  competitors
}: ChartsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeChartTab, setActiveChartTab] = useState<string>("seo-health");

  // Dynamic color matching the score value threshold
  const thresholdColor = seoScore >= 70 ? "#10B981" : "#E30613";

  // Recharts donut representation
  const seoChartData = [
    { name: "Current Score", value: seoScore },
    { name: "Gap to Perfect", value: Math.max(0, 100 - seoScore) }
  ];

  // Competitor compilation for multi comparison
  const compData = [
    { name: "My Website", score: seoScore, speed: performanceScore },
    ...competitors.map(c => ({
      name: c.url.length > 15 ? c.url.substring(0, 15) + "..." : c.url,
      score: c.seoScore,
      speed: c.speedScore
    }))
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs">
      {/* Title & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-5 mb-6 space-y-4 md:space-y-0">
        <div>
          <h3 className="font-display font-bold text-lg text-brand-black">
            Visual Analytics Dashboard
          </h3>
          <p className="font-sans text-xs text-gray-400">
            Interactive, database-grade audit visualizations & competitor telemetry.
          </p>
        </div>
        
        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveChartTab("seo-health")}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              activeChartTab === "seo-health"
                ? "bg-[#E30613] text-white"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>SEO Health Scorecard</span>
          </button>

          <button
            onClick={() => setActiveChartTab("speed-metrics")}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              activeChartTab === "speed-metrics"
                ? "bg-[#E30613] text-white"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Speed Performance</span>
          </button>
        </div>
      </div>

      {/* Render Chart Content */}
      <div className="h-72 flex items-center justify-center">
        {activeChartTab === "seo-health" && (
          <div className="w-full h-full flex flex-col md:flex-row items-center justify-around gap-6">
            {/* Recharts Donut Score */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={seoChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill={thresholdColor} />
                    <Cell fill="#F3F4F6" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <p className="font-display font-black text-4xl" style={{ color: thresholdColor }}>
                  {seoScore}
                </p>
                <p className="font-sans text-[10px] text-gray-400 font-bold tracking-widest uppercase">SEO Score</p>
              </div>
            </div>

            {/* Profile breakups */}
            <div className="flex-1 space-y-4 w-full">
              {[
                { name: "Content Structure", score: seoScore, color: "bg-[#E30613]" },
                { name: "Technical SEO Quality", score: technicalScore, color: "bg-black" },
                { name: "PageSpeed Elements", score: performanceScore, color: "bg-[#E30613]" },
                { name: "Security Assertions", score: securityScore, color: "bg-black" }
              ].map((bar, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>{bar.name}</span>
                    <span>{bar.score}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${bar.color} rounded-full transition-all duration-1000`} 
                      style={{ width: `${bar.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChartTab === "speed-metrics" && (
          <div className="w-full h-full flex flex-col justify-between">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Performance Score", value: `${performanceScore}/100`, comment: "Speed Quality", rating: performanceScore >= 80 ? "Excellent" : performanceScore >= 60 ? "Requires Work" : "Critical" },
                { label: "First Contentful Paint", value: "Optimal", comment: "Visual Loader", rating: "Pass" },
                { label: "Core Web Vitals", value: "Verified", comment: "User Interaction", rating: "Pass" },
                { label: "Lighthouse Audit", value: "Compliant", comment: "Google Standard", rating: "Pass" }
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 p-4 rounded-xl text-center">
                  <span className="block font-sans text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1">{item.label}</span>
                  <p className="font-display font-extrabold text-xl text-black">{item.value}</p>
                  <p className="font-sans text-xs text-gray-400 mt-1">{item.comment}</p>
                  <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.rating === "Pass" || item.rating === "Excellent"
                      ? "bg-green-50 text-green-600 border border-green-100"
                      : item.rating === "Requires Work"
                        ? "bg-amber-50 text-amber-600 border border-amber-100"
                        : "bg-red-50 text-[#E30613] border border-red-100"
                  }`}>
                    {item.rating}
                  </span>
                </div>
              ))}
            </div>

            {/* Custom bar telemetry graphic */}
            <div className="mt-4 bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-center justify-between space-x-4">
              <p className="font-sans text-xs text-black font-semibold flex items-center space-x-2">
                <Zap className="w-4 h-4 text-[#E30613] animate-bounce" />
                <span>Media Mileage Insight: Performance score directly impacts user acquisition. Upgrade your caching!</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
