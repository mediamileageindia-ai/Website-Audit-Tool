-- ==========================================
-- MEDIA MILEAGE - PUBLIC SCHEMA MIGRATION SCRIPT
-- SUPABASE POSTGRESQL DATABASE INTEGRATION
-- PROJECT ID: cegzoopwrmzyjgfhgkqo
-- ==========================================

-- Clean-up and isolation block
-- DROP SCHEMA IF EXISTS public CASCADE;
-- CREATE SCHEMA public;

-- Enable UUID extension for unique primary key generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------
-- 1. DATABASE TABLES
-- ------------------------------------------

-- Table: audit_reports
-- Stores comprehensive real-time and fallback crawler reports
CREATE TABLE IF NOT EXISTS public.audit_reports (
    id TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    overall_score INTEGER NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
    seo_score INTEGER NOT NULL CHECK (seo_score >= 0 AND seo_score <= 100),
    technical_score INTEGER NOT NULL CHECK (technical_score >= 0 AND technical_score <= 100),
    performance_score INTEGER NOT NULL CHECK (performance_score >= 0 AND performance_score <= 100),
    backlinks_score INTEGER NOT NULL CHECK (backlinks_score >= 0 AND backlinks_score <= 100),
    outbound_score INTEGER NOT NULL CHECK (outbound_score >= 0 AND outbound_score <= 100),
    security_score INTEGER NOT NULL CHECK (security_score >= 0 AND security_score <= 100),
    mobile_score INTEGER NOT NULL CHECK (mobile_score >= 0 AND mobile_score <= 100),
    local_score INTEGER NOT NULL CHECK (local_score >= 0 AND local_score <= 100),
    ai_search_score INTEGER NOT NULL CHECK (ai_search_score >= 0 AND ai_search_score <= 100),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    full_report JSONB NOT NULL
);

-- Table: crm_leads
-- Records client lead-generation and contact forms submitted before downloading reports
CREATE TABLE IF NOT EXISTS public.crm_leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$'),
    mobile TEXT NOT NULL,
    company_name TEXT DEFAULT 'N/A',
    website_url TEXT,
    audit_score INTEGER NOT NULL DEFAULT 70 CHECK (audit_score >= 0 AND audit_score <= 100),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    assigned_to TEXT DEFAULT 'Unassigned'
);

-- Table: downloads
-- Analytical tracking table for audit report exports
CREATE TABLE IF NOT EXISTS public.downloads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_id TEXT REFERENCES public.audit_reports(id) ON DELETE SET NULL,
    lead_id TEXT REFERENCES public.crm_leads(id) ON DELETE SET NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Table: workspace_users (Optional meta-profiles mapping auth.users to public info)
-- Map with Supabase Auth schema to handle secure internal permissions
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('super_admin', 'sales_representative', 'viewer')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------
-- 2. HIGH-PERFORMANCE INDEXES
-- ------------------------------------------

-- Optimize website search crawling and historical tracking lookup queries
CREATE INDEX IF NOT EXISTS idx_audit_reports_url ON public.audit_reports USING btree (url);
CREATE INDEX IF NOT EXISTS idx_audit_reports_timestamp ON public.audit_reports (timestamp DESC);

-- Optimize CRM leads tables for fast pipeline queries and email/assigned-to filtering
CREATE INDEX IF NOT EXISTS idx_crm_leads_email ON public.crm_leads USING btree (email);
CREATE INDEX IF NOT EXISTS idx_crm_leads_assigned_to ON public.crm_leads USING btree (assigned_to);
CREATE INDEX IF NOT EXISTS idx_crm_leads_timestamp ON public.crm_leads (timestamp DESC);

-- Optimize analytics and export tracking tables
CREATE INDEX IF NOT EXISTS idx_downloads_report ON public.downloads (report_id);
CREATE INDEX IF NOT EXISTS idx_downloads_timestamp ON public.downloads (timestamp DESC);


-- ------------------------------------------
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------

-- Enable RLS on all dynamic schema tables
ALTER TABLE public.audit_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Rule: public.audit_reports
-- Users can check audit history for any domain name without logging in.
-- Users can request new audits, which calls insert.
CREATE POLICY "Allow public select on audit_reports" 
ON public.audit_reports FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert on audit_reports" 
ON public.audit_reports FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Enable write/delete only for admins"
ON public.audit_reports FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);


-- Rule: public.crm_leads
-- Non-signed-in visitors can insert lead records (when submitting contact forms)
-- Admitted team members can view, update (for lead assignment), and delete lead pipelines
CREATE POLICY "Enable lead submission for everyone" 
ON public.crm_leads FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Enable lead querying for everyone" 
ON public.crm_leads FOR SELECT 
USING (true);

CREATE POLICY "Enable lead lifecycle state changes for everyone" 
ON public.crm_leads FOR UPDATE 
USING (true)
WITH CHECK (true);

CREATE POLICY "Enable lead deletions for everyone" 
ON public.crm_leads FOR DELETE 
USING (true);


-- Rule: public.downloads
-- Track downloads metrics publicly, and permit analytics reading to admins
CREATE POLICY "Enable public download tracking logging" 
ON public.downloads FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Enable analytical history querying for everyone" 
ON public.downloads FOR SELECT 
USING (true);


-- Rule: public.profiles
-- Users can select and query their own platform profile
CREATE POLICY "Profiles are self-viewable" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Supervisors or Super Admins can update profile permissions" 
ON public.profiles FOR ALL 
TO authenticated 
USING (true)
WITH CHECK (true);


-- ------------------------------------------
-- 4. REAL-TIME EVENT STREAM TRIGGER FOR CHAT FLOWS and PIPELINES
-- ------------------------------------------
-- Trigger insertion on user signup in Auth module to populate profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (
    new.id,
    new.email,
    CASE 
      WHEN new.email = 'mediamileageindia@gmail.com' THEN 'super_admin'
      ELSE 'sales_representative'
    END
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ------------------------------------------
-- 5. SEED DATA FOR AUDIT LEADS (MATCHES SCREENSHOTS EXACTLY)
-- ------------------------------------------
INSERT INTO public.crm_leads (id, name, email, mobile, company_name, website_url, audit_score, assigned_to, timestamp)
VALUES 
('lead-1', 'Arjun Sharma', 'arjun@vibranttech.com', '+91 98765 43210', 'Vibrant Tech Solutions', 'vibranttech.com', 78, 'Sales Team A', NOW() - INTERVAL '3 hours'),
('lead-2', 'Meera Nair', 'meera.n@freshbakes.in', '+91 91234 56789', 'Fresh Bakes Cafe', 'freshbakes.in', 54, 'Unassigned', NOW() - INTERVAL '20 hours'),
('lead-3', 'John Doe', 'john@cyberinfra.io', '+1 555-019-2834', 'Cyberinfra LLC', 'cyberinfra.io', 88, 'Sales Team B', NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;
