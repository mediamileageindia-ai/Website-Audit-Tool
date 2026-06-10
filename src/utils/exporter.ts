import { AuditReportResponse } from "../types";

export const triggerOfflineReportDownload = (report: AuditReportResponse, clientInfo: any) => {
  const hostOnly = report.url.replace(/https?:\/\/(www\.)?/, "").split("/")[0] || "website.com";
  const brandName = hostOnly.charAt(0).toUpperCase() + hostOnly.slice(1);
  const printDate = new Date().toLocaleDateString();
  
  const content = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SEO & Performance Audit Report - ${report.url}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=PT+Sans:wght@400;700&display=swap');
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    body {
      font-family: 'Poppins', 'PT Sans', sans-serif;
      background-color: #F4F6F9;
      color: #1A1A1A;
      padding: 40px 20px;
      line-height: 1.5;
    }
    
    .no-print-toolbar {
      max-width: 900px;
      margin: 0 auto 20px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #000000;
      padding: 16px 28px;
      border-radius: 12px;
      color: #FFFFFF;
      box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    }
    
    .toolbar-title {
      font-family: 'Poppins', sans-serif;
      font-weight: 800;
      font-size: 14px;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    
    .toolbar-subtitle {
      font-size: 11px;
      color: #A0AEC0;
      margin-top: 2px;
    }
    
    .print-btn {
      background: #04C172;
      color: #FFFFFF;
      border: none;
      padding: 10px 22px;
      font-size: 11px;
      font-weight: 900;
      border-radius: 6px;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: background 0.2s;
    }
    
    .print-btn:hover {
      background: #039c5b;
    }
    
    .report-container {
      max-width: 900px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 24px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.04);
      padding: 48px;
    }
    
    .text-red {
      color: #E30613;
    }
    
    .header-divider {
      border-bottom: 4px solid #E30613;
      padding-bottom: 24px;
      margin-bottom: 40px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    
    .logo-text {
      font-size: 28px;
      font-weight: 900;
      letter-spacing: -0.5px;
    }
    
    .logo-sub {
      font-size: 10px;
      color: #718096;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-top: 3px;
    }
    
    .meta-col {
      text-align: right;
    }
    
    .meta-title {
      font-size: 10px;
      font-weight: bold;
      color: #A0AEC0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .meta-url {
      font-size: 16px;
      font-weight: 800;
      color: #1A1A1A;
      margin-top: 4px;
      word-break: break-all;
    }
    
    .score-circle {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      border: 10px solid #E30613;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin: 0 auto 16px auto;
    }
    
    .score-num {
      font-size: 48px;
      font-weight: 900;
      color: #1A1A1A;
      line-height: 1;
    }
    
    .score-lbl {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #718096;
      font-weight: bold;
      margin-top: 2px;
    }
    
    .score-section {
      text-align: center;
      margin-bottom: 48px;
    }
    
    .score-title {
      font-size: 22px;
      font-weight: 800;
      color: #1A1A1A;
    }
    
    .score-desc {
      font-size: 13px;
      color: #718096;
      max-width: 520px;
      margin: 8px auto 0 auto;
    }
    
    .card {
      background: #F8FAFC;
      border: 1px solid #EDF2F7;
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 32px;
    }
    
    .client-grid {
      display: grid;
      grid-template-cols: 1fr 1fr;
      gap: 20px;
    }
    
    .section-title {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      border-bottom: 2px solid #E30613;
      padding-bottom: 8px;
      margin-top: 40px;
      margin-bottom: 20px;
    }
    
    .checkpoints-grid {
      display: grid;
      grid-template-cols: repeat(auto-fill, minmax(260px, 1fr));
      gap: 20px;
    }
    
    .chk-card {
      background: #F8FAFC;
      border: 1px solid #EDF2F7;
      border-radius: 12px;
      padding: 20px;
    }
    
    .chk-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: bold;
      font-size: 13px;
    }
    
    .chk-desc {
      font-size: 11px;
      color: #718096;
      margin-top: 4px;
      line-height: 1.4;
    }
    
    .progress-track {
      background: #EDF2F7;
      height: 6px;
      border-radius: 10px;
      margin-top: 10px;
      overflow: hidden;
    }
    
    .progress-bar {
      height: 100%;
      border-radius: 10px;
    }
    
    .rec-card {
      border-left: 4px solid #E30613;
      background: #FFFFFF;
      border-top: 1px solid #EDF2F7;
      border-right: 1px solid #EDF2F7;
      border-bottom: 1px solid #EDF2F7;
      border-radius: 0 12px 12px 0;
      padding: 18px;
      margin-bottom: 16px;
    }
    
    .rec-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 6px;
    }
    
    .rec-issue {
      font-size: 13.5px;
      font-weight: 800;
      color: #1A1A1A;
    }
    
    .badge-priority {
      font-size: 9px;
      font-weight: 950;
      background: #E30613;
      color: #FFFFFF;
      padding: 3px 8px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .rec-fix {
      font-size: 12px;
      color: #4A5568;
      line-height: 1.5;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 12px;
    }
    
    th {
      background: #F7FAFC;
      text-align: left;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #718096;
      padding: 12px 16px;
      border: 1px solid #EDF2F7;
    }
    
    td {
      padding: 12px 16px;
      border: 1px solid #EDF2F7;
      font-size: 12.5px;
    }
    
    .cta-banner {
      background: #E30613;
      color: #FFFFFF;
      padding: 36px 30px;
      border-radius: 16px;
      text-align: center;
      margin-top: 48px;
    }
    
    .cta-title {
      font-size: 20px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .cta-sub {
      font-size: 12px;
      color: #FFECEB;
      max-width: 580px;
      margin: 8px auto 20px auto;
    }
    
    .cta-footer {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 24px;
      font-size: 12px;
      font-family: monospace;
      border-top: 1px solid rgba(255,255,255,0.2);
      padding-top: 16px;
    }
    
    @media (max-width: 640px) {
      .client-grid {
        grid-template-cols: 1fr;
      }
      .no-print-toolbar {
        flex-direction: column;
        gap: 12px;
        text-align: center;
      }
      .report-container {
        padding: 24px;
      }
      .logo-text {
        font-size: 22px;
      }
    }
    
    @media print {
      body {
        background: #FFFFFF !important;
        padding: 0 !important;
      }
      .report-container {
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      .no-print-toolbar, .print-btn {
        display: none !important;
      }
      .cta-banner {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>

  <div class="no-print-toolbar">
    <div>
      <div class="toolbar-title">Media Mileage Official Report PDF Exporter</div>
      <div class="toolbar-subtitle">Guaranteed file export offline companion format</div>
    </div>
    <button class="print-btn" onclick="window.print()">Save PDF / Print</button>
  </div>

  <div class="report-container">
    <div class="header-divider">
      <div>
        <div class="logo-text">MEDIA <span class="text-red">MILEAGE</span></div>
        <div class="logo-sub">Feel your stories with us</div>
      </div>
      <div class="meta-col">
        <div class="meta-title">Verified SEO Telemetry Audit</div>
        <div class="meta-url">${report.url}</div>
        <div style="font-size: 11px; color: #718096; margin-top: 2px;">Generated date: ${printDate}</div>
      </div>
    </div>

    <div class="score-section">
      <div class="score-circle" style="border-color: ${report.overallScore >= 90 ? '#10B981' : report.overallScore < 60 ? '#E30613' : '#F59E0B'}">
        <span class="score-num">${report.overallScore}</span>
        <span class="score-lbl">Score</span>
      </div>
      <h2 class="score-title">Overall Website Optimization Score</h2>
      <p class="score-desc">
        A comprehensive review of the domain's HTML title, descriptions, heading tag structures, images layout, PageSpeed metrics, and security assertions.
      </p>
    </div>

    <div class="card client-grid">
      <div>
        <div class="meta-title">Prepared For</div>
        <h4 style="font-size: 15px; font-weight: 800; margin-top: 4px;">${clientInfo ? clientInfo.name : 'Valued Visitor Guest'}</h4>
        <p style="font-size: 11.5px; color: #718096; margin-top: 2px;">${clientInfo ? clientInfo.companyName : 'Self-Service SEO Audit Session'}</p>
      </div>
      <div style="text-align: right;">
        <div class="meta-title">Auditor Metadata Info</div>
        <div style="font-size: 13px; font-weight: 600; margin-top: 4px;">${clientInfo ? clientInfo.email : 'contact@mediamileage.com'}</div>
        <div style="font-size: 11.5px; color: #718096; margin-top: 2px;">${clientInfo ? clientInfo.mobile : '+91 98765 43210'}</div>
      </div>
    </div>

    <h3 class="section-title">I. Core Web Metrics Breakdown</h3>
    <div class="checkpoints-grid">
      ${[
        { label: "On-Page SEO Score", val: report.seo.score, desc: "Evaluates keyword metadata tags, headings hierarchy, and canonical markers." },
        { label: "Technical crawling status", val: report.technical.score, desc: "Verifies HTTPS status, Robots compliance, and XML file indexes." },
        { label: "PageSpeed Loading UX", val: report.performance.score, desc: "Measures browser paints (FCP, LCP) and visual layout offsets." },
        { label: "Security Assertions", val: report.security.score, desc: "Checks modern SSL certificates and frame security protection." },
        { label: "Mobile Adaptive SEO", val: report.mobile.score, desc: "Checks viewport responsive settings and finger touch regions." },
        { label: "Outbound indexing checks", val: report.outbound.score, desc: "Identifies response signals from outbound links." }
      ].map(c => `
        <div class="chk-card">
          <div class="chk-row">
            <span>${c.label}</span>
            <span class="text-red">${c.val}%</span>
          </div>
          <div class="chk-desc">${c.desc}</div>
          <div class="progress-track">
            <div class="progress-bar" style="width: ${c.val}%; background-color: ${c.val >= 75 ? '#04C172' : c.val < 60 ? '#E30613' : '#F59E0B'}"></div>
          </div>
        </div>
      `).join('')}
    </div>

    <h3 class="section-title">II. On-Page HTML Tag Assertions</h3>
    <div class="card" style="display: grid; grid-template-cols: 1fr; gap: 16px;">
      <div>
        <div class="meta-title">Domain Title Tag (${report.seo.titleLength} Chars)</div>
        <div style="font-family: monospace; font-size: 11.5px; background: #FFFFFF; border: 1px solid #EDF2F7; padding: 12px; border-radius: 8px; margin-top: 6px;">
          ${report.seo.title}
        </div>
      </div>
      <div>
        <div class="meta-title">Domain Description Metas (${report.seo.descriptionLength} Chars)</div>
        <div style="font-family: monospace; font-size: 11.5px; background: #FFFFFF; border: 1px solid #EDF2F7; padding: 12px; border-radius: 8px; margin-top: 6px;">
          ${report.seo.description}
        </div>
      </div>
    </div>

    <h3 class="section-title">III. Google Lighthouse performance benchmarks</h3>
    <table>
      <thead>
        <tr>
          <th>Performance Metric Name</th>
          <th>Telemetry Reading</th>
          <th>Google Core Web Vitals Standard Target</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="font-weight: bold;">First Contentful Paint (FCP)</td>
          <td style="font-family: monospace; color: #E30613; font-weight: bold;">${report.performance.fcp}</td>
          <td style="color: #718096;">Excellent: <= 1.8 seconds</td>
        </tr>
        <tr>
          <td style="font-weight: bold;">Largest Contentful Paint (LCP)</td>
          <td style="font-family: monospace; color: #E30613; font-weight: bold;">${report.performance.lcp}</td>
          <td style="color: #718096;">Excellent: <= 2.5 seconds</td>
        </tr>
        <tr>
          <td style="font-weight: bold;">Initial response TTFB latency</td>
          <td style="font-family: monospace;">${report.performance.ttfb}</td>
          <td style="color: #718096;">Excellent: <= 200 ms</td>
        </tr>
        <tr>
          <td style="font-weight: bold;">Cumulative Layout Shift (CLS)</td>
          <td style="font-family: monospace;">${report.performance.cls}</td>
          <td style="color: #718096;">Excellent: <= 0.10 layout shift</td>
        </tr>
      </tbody>
    </table>

    <h3 class="section-title">IV. AI Priority Action Blueprint</h3>
    <div style="margin-top: 15px;">
      ${report.recommendations.map((rec, i) => `
        <div class="rec-card">
          <div class="rec-header">
            <span class="rec-issue"><strong>${i + 1}. Issue Found:</strong> ${rec.issue}</span>
            <span class="badge-priority" style="background-color: ${rec.priority === 'Critical' ? '#E30613' : rec.priority === 'High' ? '#F59E0B' : '#000000'}">${rec.priority}</span>
          </div>
          <div class="rec-fix"><strong>Action to apply:</strong> ${rec.fix}</div>
        </div>
      `).join('')}
    </div>

    <div class="cta-banner">
      <div class="cta-title">Upgrade Your Local Web Operations Today</div>
      <div class="cta-sub">
        Implementing these advanced redirects, speeding up server paint times, compressing image assets, and establishing local reviews schemas can look daunting. Media Mileage implements these optimizations with certified, guaranteed search upgrades.
      </div>
      <div class="cta-footer">
        <span><strong>WhatsApp helpline:</strong> +91 98765 43210</span>
        <span><strong>Contact:</strong> contact@mediamileage.com</span>
        <span><strong>Address:</strong> mediamileage.com</span>
      </div>
    </div>
  </div>

</body>
</html>`;

  // Direct trigger download as standalone html file
  const blob = new Blob([content], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const trigger = document.createElement("a");
  trigger.href = url;
  trigger.download = `mediamileage_seo_report_${hostOnly}.html`;
  document.body.appendChild(trigger);
  trigger.click();
  document.body.removeChild(trigger);
};
