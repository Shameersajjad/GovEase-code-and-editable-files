"use client"

import { useState } from "react"
import { 
  ChevronLeft,
  Copy,
  Check,
  Building2,
  CreditCard,
  Smartphone,
  Loader2,
  Info,
  Clock,
  FileText,
  Banknote
} from "lucide-react"

interface PsidScreenProps {
  psidCode?: string
  paymentFor?: string
  registrationNumber?: string
  amount?: number
  onBack?: () => void
}

export function PsidScreen({
  psidCode = "1002 9928 1182 7712 0",
  paymentFor = "Token Tax Surcharge",
  registrationNumber = "LEA-22-1192",
  amount = 2500,
  onBack
}: PsidScreenProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyCode = () => {
    const codeWithoutSpaces = psidCode.replace(/\s/g, '')
    navigator.clipboard.writeText(codeWithoutSpaces)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const formatCurrency = (value: number) => {
    return `PKR ${value.toLocaleString()}`
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[780px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Header Panel */}
        <div className="px-5 pt-6 pb-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            {/* Back Button */}
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-secondary/50 hover:bg-secondary flex items-center justify-center transition-colors"
              aria-label="Go back"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" strokeWidth={2} />
            </button>
            
            {/* Title */}
            <div className="flex-1">
              <h1 className="text-lg font-bold text-foreground">
                Payment Code Reference
              </h1>
              <p className="text-xs text-muted-foreground">
                PSID for external bank transfer
              </p>
            </div>

            {/* Document Icon */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          
          {/* Instruction Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-blue-600" strokeWidth={2} />
              </div>
              <p className="text-sm text-blue-800 leading-relaxed">
                Please use the unique payment code generated below to clear your dues via any Bank ATM, Mobile Banking App, or physical cash counter.
              </p>
            </div>
          </div>

          {/* Payment Summary Mini Card */}
          <div className="bg-secondary/30 rounded-xl p-4 mb-6 border border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Payment For</p>
                <p className="text-sm font-semibold text-foreground mt-0.5">{paymentFor}</p>
                <span className="text-xs text-primary font-mono">({registrationNumber})</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Amount</p>
                <p className="text-xl font-bold text-primary mt-0.5">{formatCurrency(amount)}</p>
              </div>
            </div>
          </div>

          {/* PSID Code Widget - HCI High Visibility */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-foreground">17-Digit PSID Code</span>
              <span className="text-xs text-muted-foreground px-2 py-0.5 bg-secondary rounded-full">One-Time Use</span>
            </div>
            
            {/* Main Code Display */}
            <div className="bg-white rounded-2xl border-2 border-primary/30 p-5 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  currentColor 10px,
                  currentColor 11px
                )`
              }} />
              
              {/* Code Display */}
              <div className="relative z-10">
                <p className="text-3xl font-mono font-bold text-foreground tracking-[0.2em] text-center leading-relaxed select-all">
                  {psidCode}
                </p>
              </div>

              {/* Code Highlight Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            </div>

            {/* Copy Button - Oversized for Error Prevention */}
            <button
              onClick={handleCopyCode}
              className={`w-full mt-4 py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-3 transition-all duration-300 ${
                copied 
                  ? "bg-primary/10 text-primary border-2 border-primary"
                  : "bg-secondary hover:bg-secondary/80 text-foreground border-2 border-border hover:border-primary/50"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-6 h-6" strokeWidth={2.5} />
                  <span>Code Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-6 h-6" strokeWidth={2} />
                  <span>Copy Code to Clipboard</span>
                </>
              )}
            </button>
          </div>

          {/* Payment Channels Info */}
          <div className="mb-6">
            <span className="text-sm font-semibold text-foreground block mb-3">Accepted Payment Channels</span>
            
            <div className="grid grid-cols-3 gap-3">
              {/* ATM */}
              <div className="bg-secondary/30 rounded-xl p-3 flex flex-col items-center text-center border border-border/50">
                <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center mb-2">
                  <CreditCard className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-medium text-foreground">Bank ATM</span>
              </div>

              {/* Mobile Banking */}
              <div className="bg-secondary/30 rounded-xl p-3 flex flex-col items-center text-center border border-border/50">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-2">
                  <Smartphone className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-medium text-foreground">Mobile App</span>
              </div>

              {/* Bank Counter */}
              <div className="bg-secondary/30 rounded-xl p-3 flex flex-col items-center text-center border border-border/50">
                <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center mb-2">
                  <Building2 className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-medium text-foreground">Cash Counter</span>
              </div>
            </div>
          </div>

          {/* Validity Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
              <div>
                <p className="text-sm font-semibold text-amber-800">Code Valid for 72 Hours</p>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  This PSID expires after 72 hours. Complete your payment before expiry to avoid generating a new code.
                </p>
              </div>
            </div>
          </div>

          {/* Spacer for status section */}
          <div className="h-24" />
        </div>

        {/* Fixed Status Section at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border/50 rounded-b-3xl">
          {/* Dynamic System State Loop Status */}
          <div className="px-5 py-4">
            <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-4">
              {/* Animated Spinner */}
              <div className="relative">
                <Loader2 className="w-8 h-8 text-primary animate-spin" strokeWidth={2} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Banknote className="w-4 h-4 text-white" strokeWidth={2} />
                </div>
              </div>

              {/* Status Text */}
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">Status: Awaiting Payment</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  Waiting for external bank transaction confirmation alert status feedback link loop...
                </p>
              </div>

              {/* Pulsing Indicator */}
              <div className="flex-shrink-0">
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
              </div>
            </div>

            {/* Help Text */}
            <p className="text-xs text-muted-foreground text-center mt-3">
              Transaction typically reflects within 24-48 business hours
            </p>
          </div>

          {/* Bottom Accent */}
          <div className="h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>
      </div>
    </div>
  )
}
