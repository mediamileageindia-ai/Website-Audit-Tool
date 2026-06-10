import { createClient } from "@supabase/supabase-js";

// Retrieve key values from environment or fallback to verified production credentials
const rawUrl = (((import.meta as any).env?.VITE_SUPABASE_URL) || "https://cegzoopwrmzyjgfhgkqo.supabase.co/rest/v1/").trim();
const rawKey = (((import.meta as any).env?.VITE_SUPABASE_ANON_KEY) || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlZ3pvb3B3cm16eWpnZmhna3FvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTg4ODUsImV4cCI6MjA5NjQ5NDg4NX0.prHJ9AtNW3wKUjLvfFdmibpcoCM56UPzb8I1_yvVafs").trim();

// Avoid potential issues if URL contains trailing rest paths
let cleanUrl = rawUrl;
if (cleanUrl.endsWith("/rest/v1/")) {
  cleanUrl = cleanUrl.slice(0, -9);
} else if (cleanUrl.endsWith("/rest/v1")) {
  cleanUrl = cleanUrl.slice(0, -8);
}
if (cleanUrl.endsWith("/")) {
  cleanUrl = cleanUrl.slice(0, -1);
}

console.log("[Supabase Client] Initializing connection to base URL:", cleanUrl);

export const supabase = createClient(cleanUrl, rawKey);

// Self-test to verify connection success or failure on application load
(async () => {
  try {
    const { data, error } = await supabase
      .from("crm_leads")
      .select("id")
      .limit(1);
      
    if (error) {
      console.warn("[Supabase Client] Connection alert on initialization:", error.message);
    } else {
      console.log("[Supabase Client] Verified connectivity successfully! Initial handshake resolved:", data);
    }
  } catch (err) {
    console.error("[Supabase Client] Handshake exception:", err);
  }
})();
