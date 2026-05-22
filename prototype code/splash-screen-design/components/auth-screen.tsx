"use client"

import { useState } from "react"
import { Mail, Lock, Eye, EyeOff, Fingerprint, ScanFace, ShieldCheck } from "lucide-react"

interface AuthScreenProps {
  onLogin?: (email: string, password: string) => void
  onSignUp?: (email: string, password: string) => void
  onForgotPassword?: () => void
  onBiometricLogin?: () => void
}

export function AuthScreen({ 
  onLogin, 
  onSignUp, 
  onForgotPassword, 
  onBiometricLogin 
}: AuthScreenProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeTab === "login") {
      onLogin?.(email, password)
    } else {
      onSignUp?.(email, password)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Top Section - Logo & Subtitle */}
        <div className="pt-10 pb-6 px-8 text-center">
          {/* Logo */}
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            <span className="text-primary">gov</span>
            <span className="text-foreground">Ease</span>
          </h1>
          
          {/* Micro-copy Subtitle */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" strokeWidth={2} />
            <span className="text-sm font-medium">Secure Citizen Portal</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-8 mb-6">
          <div className="bg-secondary/60 p-1 rounded-xl flex">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === "login"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === "signup"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex-1 px-8 flex flex-col">
          <div className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Mail className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full bg-input border border-border rounded-xl py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Lock className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your secure password"
                  className="w-full bg-input border border-border rounded-xl py-3.5 pl-12 pr-12 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Field (Sign Up Only) */}
            {activeTab === "signup" && (
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Lock className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full bg-input border border-border rounded-xl py-3.5 pl-12 pr-12 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <Eye className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot Password Link (Login Only) */}
            {activeTab === "login" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          {/* Spacer */}
          <div className="flex-1 min-h-6" />

          {/* Bottom Actions */}
          <div className="pb-8 space-y-5">
            {/* Primary Action Button */}
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
            >
              {activeTab === "login" ? "Secure Log In" : "Create Account"}
            </button>

            {/* Divider */}
            {activeTab === "login" && (
              <>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-3 text-muted-foreground">or continue with</span>
                  </div>
                </div>

                {/* Biometric Login Button */}
                <button
                  type="button"
                  onClick={onBiometricLogin}
                  className="w-full flex items-center justify-center gap-3 bg-secondary hover:bg-secondary/80 border border-border/60 text-foreground font-medium py-3.5 px-6 rounded-xl transition-all duration-200 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2">
                    <ScanFace className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    <span className="text-muted-foreground/40">/</span>
                    <Fingerprint className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <span>Biometric Login (FaceID / Fingerprint)</span>
                </button>
              </>
            )}

            {/* Terms Notice for Sign Up */}
            {activeTab === "signup" && (
              <p className="text-xs text-center text-muted-foreground leading-relaxed">
                By creating an account, you agree to our{" "}
                <button type="button" className="text-primary hover:underline">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button type="button" className="text-primary hover:underline">
                  Privacy Policy
                </button>
              </p>
            )}
          </div>
        </form>

        {/* Subtle bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
