export interface SeoResults {
  score: number;
  title: string;
  titleLength: number;
  titleStatus: "optimal" | "warning";
  description: string;
  descriptionLength: number;
  descriptionStatus: "optimal" | "warning";
  h1Count: number;
  h2Count: number;
  imagesCount: number;
  missingAltsCount: number;
  hasCanonical: boolean;
  hasRobotsMeta: boolean;
  hasOgTags: boolean;
  hasTwitterCards: boolean;
  hasSchemaMarkups: boolean;
  contentLength: number;
  readabilityScore: number;
  internalLinks: number;
  externalLinks: number;
}

export interface TechnicalResults {
  score: number;
  isHttps: boolean;
  sslValid: boolean;
  hasSitemap: boolean;
  hasRobotsTxt: boolean;
  crawlability: string;
  indexability: string;
  brokenLinksCount: number;
  redirectChainsCount: number;
  canonicalIssues: boolean;
  duplicateContentRisk: "Low" | "Medium" | "High";
  mobileOptimized: boolean;
  cleanUrlStructure: boolean;
}

export interface PerformanceResults {
  score: number;
  fcp: string;
  lcp: string;
  cls: string;
  inp: string;
  ttfb: string;
  accessibilityScore: number;
  bestPracticesScore: number;
}

export interface TopReferringDomain {
  domain: string;
  da: number;
  traffic: string;
}

export interface BacklinkResults {
  score: number;
  totalBacklinks: number;
  referringDomains: number;
  followLinks: number;
  nofollowLinks: number;
  domainAuthority: number;
  spamScore: number;
  topReferringDomains: TopReferringDomain[];
  newBacklinks: number;
  lostBacklinks: number;
}

export interface OutboundResults {
  score: number;
  totalExternal: number;
  brokenExternal: number;
  redirectingExternal: number;
  nofollowExternal: number;
}

export interface SecurityResults {
  score: number;
  isHttps: boolean;
  sslValid: boolean;
  hasHsts: boolean;
  hasXFrame: boolean;
  hasCsp: boolean;
  mixedContentIssues: number;
}

export interface MobileResults {
  score: number;
  mobileResponsive: boolean;
  touchElementsOptimized: boolean;
  mobileSpeedScore: number;
  fontReadability: string;
  viewportConfigured: boolean;
}

export interface LocalResults {
  score: number;
  hasGoogleBusinessLink: boolean;
  hasLocalBusinessSchema: boolean;
  napConsistency: string;
  hasReviewsSchema: boolean;
  hasMapEmbed: boolean;
}

export interface AiSearchResults {
  score: number;
  hasFaqSchema: boolean;
  entityOptimization: string;
  aiOverviewReadiness: string;
  structuredDataCoverage: string;
  semanticSeoReady: boolean;
  contentClustersPresence: string;
  eeatSignalsStrength: string;
}

export interface CompetitorItem {
  url: string;
  seoScore: number;
  speedScore: number;
  contentLength: number;
  keywordsCount: number;
  backlinksCount: number;
}

export interface Recommendation {
  issue: string;
  priority: "Critical" | "High" | "Medium" | "Quick Win";
  impact: "High" | "Medium" | "Low";
  fix: string;
}

export interface AuditReportResponse {
  id: string;
  url: string;
  overallScore: number;
  timestamp: string;
  seo: SeoResults;
  technical: TechnicalResults;
  performance: PerformanceResults;
  backlinks: BacklinkResults;
  outbound: OutboundResults;
  security: SecurityResults;
  mobile: MobileResults;
  local: LocalResults;
  aiSearch: AiSearchResults;
  competitors: CompetitorItem[];
  recommendations: Recommendation[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  mobile: string;
  companyName: string;
  websiteUrl: string;
  auditScore: number;
  timestamp: string;
  assignedTo?: string;
}

export interface AdminStats {
  totalAudits: number;
  todayAudits: number;
  downloadsCount: number;
  leadsCount: number;
  topSites: { url: string; count: number }[];
}
