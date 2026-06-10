# Media Mileage India - Supabase Database & Auth Setup Guide

This guide details the database integration, credentials layout, user authentication system, and security configuration created for your Media Mileage official audit application.

---

## 1. Connected Credentials

Your application is pre-configured and connected to your active live Supabase database with the primary details provided:

*   **Database URL**: `https://cegzoopwrmzyjgfhgkqo.supabase.co`
*   **Anon Public API Key**: Fully integrated with standard fallbacks on both client & server.
*   **Authentication Flow**: Email/Password supported natively securely.

---

## 2. Table Schemas Created

The migration script (`/supabase_migration.sql`) implements three core tables under the public schema of your project to store all dynamic telemetry:

### A. Table: `audit_reports`
Stores fully analyzed on-page SEO, crawling metadata, Lighthouse speed index, and AI priorities.
*   `id` (`TEXT`, Primary Key): e.g. `report-1780918885`
*   `url` (`TEXT`): Target domain name audited.
*   `overall_score` (`INTEGER`): Cumulative optimization score.
*   `seo_score`, `technical_score`, `performance_score`, `backlinks_score`, `outbound_score`, `security_score`, `mobile_score`, `local_score`, `ai_search_score` (`INTEGER`)
*   `timestamp` (`TIMESTAMPTZ`): Generated timestamp.
*   `full_report` (`JSONB`): Comprehensive breakdown payload.

### B. Table: `crm_leads`
Captures business owners requesting PDF report exports.
*   `id` (`TEXT`, Primary Key): Lead identifier.
*   `name` (`TEXT`): Client name.
*   `email` (`TEXT`): Business email contact.
*   `mobile` (`TEXT`): WhatsApp/phone contact.
*   `company_name` (`TEXT`): Business title.
*   `website_url` (`TEXT`): Target crawl url.
*   `audit_score` (`INTEGER`): Score.
*   `assigned_to` (`TEXT`): Sales Team or specific representative.
*   `timestamp` (`TIMESTAMPTZ`)

### C. Table: `downloads`
Analyzes marketing report exports and metrics.
*   `id` (`UUID`, Primary Key)
*   `report_id` (`TEXT`, Foreign Key with Cascade)
*   `lead_id` (`TEXT`, Foreign Key with Cascade)
*   `timestamp` (`TIMESTAMPTZ`)

### D. Table: `profiles`
Maps signed-up personnel user accounts to local system roles (`super_admin`, `sales_representative`, `viewer`).

---

## 3. Row Level Security (RLS) Policies

To protect your business pipelines and leads, secure **Row Level Security (RLS)** is applied:

1.  **Audit Reports**:
    *   **Select/Insert**: Anyone (public) can read and run crawler audits.
    *   **All Actions**: Grant to logged-in agency representatives to update or purge records.
2.  **CRM Leads**:
    *   **Insert**: Anyone can fill in the lead-generation download triggers.
    *   **Select/Update/Delete (PII Protection)**: Only signed-in agency representatives with verified authentication can view, filter, assign, or delete leads.

---

## 4. Setup Instruction steps in your Supabase Console

To deploy the schema to your live database instantly:

1.  Go to the **Supabase Dashboard** (`https://supabase.com/dashboard`).
2.  Open your project: **mediamileageindia-ai's Project** (`cegzoopwrmzyjgfhgkqo`).
3.  Click on the **SQL Editor** tab from the left sidebar.
4.  Open `/supabase_migration.sql` from your code directory, copy the SQL content, paste it into the editor, and click **Run**.
5.  All tables, security constraints, performance indexes, real-time triggers, and baseline lead records will be deployed.

---

## 5. Personnel Authorization (Signup & Login)

You can use the brand new **CRM LOGIN PANEL** within the header menu of the website to:
*   **Sign Up**: Create secondary sales representative profiles directly.
*   **Log In**: Authenticate securely using your email & password.
*   **Forgot Password**: Input your mail to dispatch a security reset token securely.
*   **State Management**: Session status is persisted securely on device refresh.
*   **Admin Designation**: If the super admin signs in with `mediamileageindia@gmail.com`, their profile email indicator transforms to say **"Logged In Admin"**.

---

## 6. Storage Buckets (Optional File Setup)

If you request to backup raw PDFs inside Supabase Storage, execute this inside matching policies:

1.  Go to the **Storage** tab.
2.  Click **New Bucket** with the slug name: `reports-bucket`.
3.  Set the toggle to **Public** (or private with authenticated viewing policies).
