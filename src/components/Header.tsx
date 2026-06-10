import React, { useState, useEffect } from "react";
import { Database, LogIn, LogOut, ShieldCheck, Key, User, Mail, Lock, Eye, EyeOff, RefreshCw } from "lucide-react";
import { supabase } from "../utils/supabaseClient";

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  onReset: () => void;
}

export default function Header({ isAdmin, setIsAdmin, onReset }: HeaderProps) {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  const [currentUserEmail, setCurrentUserEmail] = useState("");

  // Persistent Session verification on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsAdmin(true);
        setCurrentUserEmail(session.user.email || "");
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setIsAdmin(true);
        setCurrentUserEmail(session.user.email || "");
      } else {
        setIsAdmin(false);
        setCurrentUserEmail("");
      }
    });

    return () => subscription.unsubscribe();
  }, [setIsAdmin]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (authMode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: username.trim().toLowerCase(),
          password: password,
        });

        if (error) {
          throw new Error(error.message);
        }

        setIsAdmin(true);
        setShowLogin(false);
        setUsername("");
        setPassword("");
      } else if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: username.trim().toLowerCase(),
          password: password,
        });

        if (error) {
          throw new Error(error.message);
        }

        setSuccessMsg("Account created successfully! Check your email or try logging in.");
        setAuthMode("login");
      } else if (authMode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(username.trim().toLowerCase(), {
          redirectTo: window.location.origin,
        });

        if (error) {
          throw new Error(error.message);
        }

        setSuccessMsg("Password reset email sent! Please check your inbox.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Authentication failed. Please verify credentials.");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    onReset();
  };

  return (
    <header className="sticky top-0 z-40 bg-black border-b-4 border-[#E30613] shadow-md no-print min-h-[70px] flex flex-col justify-center relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center py-3 sm:py-0 sm:h-[70px] gap-4 sm:gap-2">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer select-none shrink-0"
            onClick={onReset}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded bg-[#E30613] text-white font-sans font-black text-2xl tracking-tight">
              M
            </div>
            <div>
              <div className="flex items-center leading-none">
                <span className="font-sans font-black text-2xl text-white tracking-tight">
                  MEDIA
                </span>
                <span className="font-sans font-black text-2xl text-[#E30613] tracking-tight">
                  MILEAGE
                </span>
              </div>
              <p className="font-sans text-[9px] text-white/70 font-bold tracking-widest uppercase mt-1">
                Digital Growth Partners
              </p>
            </div>
          </div>

          {/* CRM Action Panel & Navigation */}
          <div className="flex items-center space-x-3 shrink-0">
            {isAdmin ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Logged In Admin</span>
                  <span className="text-xs text-white font-mono font-bold truncate max-w-[200px]">
                    {currentUserEmail || "mediamileageindia@gmail.com"}
                  </span>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1.5 px-4 py-2 bg-transparent border border-[#E30613] text-white hover:bg-[#E30613] rounded text-xs font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout CRM</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setShowLogin(!showLogin);
                    setAuthMode("login");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded text-xs font-black tracking-wide uppercase transition-all duration-200 border cursor-pointer ${
                    showLogin
                      ? "bg-white text-black border-white"
                      : "bg-[#E30613] text-white border-[#E30613] hover:bg-white hover:text-black hover:border-white"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>CRM LOGIN PANEL</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-out or Dropdown Inline Authentication Shelf */}
      {showLogin && !isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto no-print">
          <div className="relative bg-white w-full max-w-[450px] rounded-[24px] shadow-2xl border-t-[6px] border-[#E30613] p-8 md:p-10 text-center animate-fade-in text-black space-y-6">
            
            {/* Close Modal X action */}
            <button
              type="button"
              onClick={() => {
                setShowLogin(false);
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors text-lg font-bold cursor-pointer"
              aria-label="Close"
            >
              ✕
            </button>

            {/* HIGH-FIDELITY BRAND HEADER */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center">
                <span className="font-sans font-black text-2xl text-[#E30613] tracking-tight">Media Mile</span>
                <span className="font-sans font-black text-xl text-[#E30613] border border-[#E30613] rounded-full w-6 h-6 flex items-center justify-center text-xs leading-none bg-[#FEECEB] mx-0.5 select-none font-mono">e</span>
                <span className="font-sans font-black text-2xl text-[#E30613] tracking-tight">ge</span>
              </div>
              <span className="text-[10px] text-[#E30613] font-extrabold tracking-wide uppercase mt-1">
                Fuel your stories with us
              </span>
            </div>

            {/* CRM ADMIN TOWER BANNER */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-center gap-1.5 text-black">
                <Lock className="w-4 h-4 text-[#E30613]" />
                <span className="font-sans font-black text-sm uppercase tracking-wider text-black">
                  {authMode === "login" && "CRM ADMIN LOGIN"}
                  {authMode === "signup" && "CREATE CRM ACCOUNT"}
                  {authMode === "forgot" && "FORGOT PASSWORD"}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 font-bold max-w-xs mx-auto leading-normal">
                {authMode === "login" && "Sign in with your secure credentials to access lead pipelines and marketing diagnostic engines."}
                {authMode === "signup" && "Establish a new secure personnel access token to manage live SEO crawls and CRM reports."}
                {authMode === "forgot" && "Submit your email address to dispatch an authorized password reset security token."}
              </p>
            </div>

            {/* AUTHENTICATION FORM */}
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              
              {/* Administrator email address field */}
              <div className="space-y-1.5">
                <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. mediamileageindia@gmail.com"
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-200 hover:border-gray-300 focus:border-[#E30613] text-black rounded-xl text-xs sm:text-sm focus:outline-hidden transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Password token field (only for login or signup) */}
              {authMode !== "forgot" && (
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">
                    SECURITY PASSWORD
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Key className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      id="password-input"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="block w-full pl-11 pr-11 py-3 bg-white border border-gray-200 hover:border-gray-300 focus:border-[#E30613] text-black rounded-xl text-xs sm:text-sm focus:outline-hidden transition-all placeholder:text-gray-400"
                    />
                    {/* Eye toggle button */}
                    <button
                      type="button"
                      onClick={() => {
                        const input = document.getElementById("password-input") as HTMLInputElement;
                        if (input) {
                          input.type = input.type === "password" ? "text" : "password";
                        }
                      }}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Success, Notification, or Error Alerts */}
              {successMsg && (
                <div className="text-center text-[10px] text-green-700 font-extrabold uppercase tracking-wider bg-green-50 py-2.5 rounded-lg border border-green-200 px-3">
                  ✓ {successMsg}
                </div>
              )}

              {errorMsg && (
                <div className="text-center text-[10px] text-[#E30613] font-black uppercase tracking-wider bg-red-50 py-2.5 rounded-lg border border-[#E30613]/20 px-3">
                  ⚠️ {errorMsg}
                </div>
              )}

              {/* Mode switching options */}
              <div className="flex flex-col gap-2 pt-1 text-xs font-bold text-gray-500">
                {authMode === "login" && (
                  <>
                    <button
                      type="button"
                      onClick={() => { setAuthMode("signup"); setErrorMsg(""); setSuccessMsg(""); }}
                      className="hover:text-[#E30613] text-left transition-colors cursor-pointer"
                    >
                      Don't have an access token? <span className="text-[#E30613] underline">Register Here</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode("forgot"); setErrorMsg(""); setSuccessMsg(""); }}
                      className="hover:text-[#E30613] text-left transition-colors cursor-pointer"
                    >
                      Forgot access password? <span className="text-[#E30613] underline">Reset password</span>
                    </button>
                  </>
                )}
                {authMode === "signup" && (
                  <button
                    type="button"
                    onClick={() => { setAuthMode("login"); setErrorMsg(""); setSuccessMsg(""); }}
                    className="hover:text-[#E30613] text-left transition-colors cursor-pointer"
                  >
                    Already have a token? <span className="text-[#E30613] underline">Back to Login</span>
                  </button>
                )}
                {authMode === "forgot" && (
                  <button
                    type="button"
                    onClick={() => { setAuthMode("login"); setErrorMsg(""); setSuccessMsg(""); }}
                    className="hover:text-[#E30613] text-left transition-colors cursor-pointer"
                  >
                    Remember your details? <span className="text-[#E30613] underline">Back to Login</span>
                  </button>
                )}
              </div>

              {/* Primary Unlock panel Action Button */}
              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-black text-white text-[11px] font-black uppercase tracking-widest py-3 rounded-xl transition-colors cursor-pointer shadow-md"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {authMode === "login" && "UNLOCK CRM SYSTEM"}
                    {authMode === "signup" && "CREATE PERSONNEL IDENTITY"}
                    {authMode === "forgot" && "DISPATCH RESET LINK"}
                  </span>
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    setShowLogin(false);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="w-full text-center text-[10px] text-gray-400 hover:text-gray-600 uppercase tracking-wider font-extrabold py-1 transition-colors block cursor-pointer"
                >
                  Cancel Authorization
                </button>
              </div>
            </form>

            {/* Custom Shield footer badge logo */}
            <div className="pt-2 border-t border-gray-100 text-center select-none animate-pulse-slow">
              <span className="text-[9px] text-gray-400 font-extrabold tracking-wide uppercase">
                Protected by Media Mileage Access Governance Shield
              </span>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
