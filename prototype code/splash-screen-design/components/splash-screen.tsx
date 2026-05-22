"use client"

import { useState } from "react"
import { Shield, Car, FileText, CheckCircle } from "lucide-react"

interface SplashScreenProps {
  onGetStarted?: () => void
  onPrivacyClick?: () => void
}

export function SplashScreen({ onGetStarted, onPrivacyClick }: SplashScreenProps) {
  const [language, setLanguage] = useState<"en" | "ur">("en")

  const content = {
    en: {
      tagline: "Simplified Vehicle Tax & Fine Management",
      getStarted: "Get Started",
      privacy: "Privacy Policy & Government Data Terms",
    },
    ur: {
      tagline: "آسان گاڑی ٹیکس اور جرمانے کا انتظام",
      getStarted: "شروع کریں",
      privacy: "رازداری کی پالیسی اور سرکاری ڈیٹا کی شرائط",
    },
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Language Toggle - Absolute Top Right */}
        <div className="absolute top-5 right-5 z-10">
          <button
            onClick={() => setLanguage(language === "en" ? "ur" : "en")}
            className="flex items-center gap-1 bg-secondary hover:bg-secondary/80 transition-colors px-4 py-2 rounded-full border border-border/60 shadow-sm"
            aria-label="Toggle language between English and Urdu"
          >
            <span className={`text-sm font-medium transition-colors ${language === "en" ? "text-primary" : "text-muted-foreground"}`}>
              En
            </span>
            <span className="text-muted-foreground/60 text-sm">/</span>
            <span className={`text-sm font-medium transition-colors ${language === "ur" ? "text-primary" : "text-muted-foreground"}`}>
              اردو
            </span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 pt-16 pb-8">
          
          {/* Vehicle Document Shield Icon */}
          <div className="relative mb-10">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-150" />
            
            {/* Shield Container */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
              
              {/* Inner shield background */}
              <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center relative">
                {/* Shield icon */}
                <Shield className="w-16 h-16 text-primary absolute" strokeWidth={1.5} />
                
                {/* Overlay icons */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-0.5 mt-1">
                    <Car className="w-6 h-6 text-primary/90" strokeWidth={2} />
                    <FileText className="w-4 h-4 text-primary/70" strokeWidth={2} />
                  </div>
                </div>
                
                {/* Checkmark badge */}
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Logo Text */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold tracking-tight mb-3">
              <span className="text-primary">gov</span>
              <span className="text-foreground">Ease</span>
            </h1>
            <p 
              className="text-muted-foreground text-base leading-relaxed max-w-[280px] text-balance"
              dir={language === "ur" ? "rtl" : "ltr"}
            >
              {content[language].tagline}
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-3 mt-4 mb-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Official</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Trusted</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="px-8 pb-8 pt-4">
          {/* Get Started Button */}
          <button
            onClick={onGetStarted}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
            dir={language === "ur" ? "rtl" : "ltr"}
          >
            {content[language].getStarted}
          </button>

          {/* Privacy Policy Link */}
          <button
            onClick={onPrivacyClick}
            className="w-full mt-4 text-center text-sm text-muted-foreground hover:text-foreground transition-colors py-2 underline-offset-4 hover:underline"
            dir={language === "ur" ? "rtl" : "ltr"}
          >
            {content[language].privacy}
          </button>
        </div>

        {/* Subtle bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
