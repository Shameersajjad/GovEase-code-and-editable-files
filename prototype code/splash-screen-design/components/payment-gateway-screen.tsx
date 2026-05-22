"use client"

import { useState } from "react"
import { 
  ChevronLeft,
  CreditCard,
  Smartphone,
  Shield,
  Lock,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
  Building2,
  Wallet,
  Car
} from "lucide-react"

interface PaymentGatewayScreenProps {
  paymentFor?: string
  registrationNumber?: string
  subtotal?: number
  onBack?: () => void
  onAuthorizePayment?: () => void
}

export function PaymentGatewayScreen({
  paymentFor = "Token Tax Surcharge",
  registrationNumber = "LEA-22-1192",
  subtotal = 2500,
  onBack,
  onAuthorizePayment
}: PaymentGatewayScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [showPsid, setShowPsid] = useState(false)
  const [copied, setCopied] = useState(false)

  const psidNumber = "12345678901234567"

  const formatCurrency = (amount: number) => {
    return `PKR ${amount.toLocaleString()}`
  }

  const handleCopyPsid = () => {
    navigator.clipboard.writeText(psidNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const paymentMethods = [
    {
      id: "card",
      name: "Direct Pay with Debit/Credit Card",
      icon: CreditCard,
      description: "Visa, Mastercard, UnionPay",
      color: "bg-blue-600"
    },
    {
      id: "easypaisa",
      name: "Instantly Checkout via EasyPaisa Wallet",
      icon: Wallet,
      description: "Mobile wallet payment",
      color: "bg-emerald-500"
    },
    {
      id: "jazzcash",
      name: "Instantly Checkout via JazzCash Wallet",
      icon: Smartphone,
      description: "Mobile wallet payment",
      color: "bg-red-500"
    }
  ]

  const progressSteps = [
    { number: 1, label: "Record Details", completed: true },
    { number: 2, label: "Secure Gateway", active: true },
    { number: 3, label: "Issued Receipt", completed: false }
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[780px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Navigation Header */}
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
                Secure Payment
              </h1>
              <p className="text-xs text-muted-foreground">
                Complete your transaction
              </p>
            </div>

            {/* Lock Icon */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-primary" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Progress Track */}
        <div className="px-5 py-4 bg-secondary/20 border-b border-border/50">
          <div className="flex items-center justify-between">
            {progressSteps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                {/* Step */}
                <div className="flex flex-col items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step.completed 
                        ? "bg-primary text-primary-foreground" 
                        : step.active 
                          ? "bg-primary text-primary-foreground ring-4 ring-primary/20" 
                          : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {step.completed && !step.active ? (
                      <Check className="w-4 h-4" strokeWidth={3} />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span 
                    className={`text-[10px] mt-1.5 font-medium text-center leading-tight ${
                      step.active || step.completed 
                        ? "text-primary" 
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector */}
                {index < progressSteps.length - 1 && (
                  <div 
                    className={`w-10 h-0.5 mx-1 mt-[-18px] ${
                      step.completed ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-32">
          
          {/* Liability Summary Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 mb-5 text-white relative overflow-hidden">
            {/* Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Car className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">Payment For</span>
                  <p className="text-sm font-semibold text-white">{paymentFor}</p>
                  <span className="text-xs text-primary font-mono">({registrationNumber})</span>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10 my-4" />

              {/* Amount Breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Subtotal</span>
                  <span className="text-sm font-medium text-white">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Processing Fee</span>
                  <span className="text-sm font-medium text-primary">FREE</span>
                </div>
              </div>

              {/* Total */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold text-white">Total Payable</span>
                  <span className="text-2xl font-bold text-primary">{formatCurrency(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods Section */}
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Select Payment Method</h3>
            
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    selectedMethod === method.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <method.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-foreground">{method.name}</p>
                    <p className="text-xs text-muted-foreground">{method.description}</p>
                  </div>

                  {/* Selection Indicator */}
                  <div 
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedMethod === method.id
                        ? "border-primary bg-primary"
                        : "border-border"
                    }`}
                  >
                    {selectedMethod === method.id && (
                      <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* PSID Accordion */}
          <div className="mb-5">
            <button
              onClick={() => setShowPsid(!showPsid)}
              className="w-full p-4 rounded-xl border border-dashed border-border hover:border-primary/50 transition-colors flex items-center justify-between bg-secondary/20"
            >
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
                <span className="text-sm font-medium text-muted-foreground">
                  Alternative: View 17-Digit PSID Number for External ATM Transfer
                </span>
              </div>
              {showPsid ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
              )}
            </button>

            {/* PSID Content */}
            {showPsid && (
              <div className="mt-3 p-4 bg-secondary/30 rounded-xl border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">PSID Number</span>
                  <button
                    onClick={handleCopyPsid}
                    className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" strokeWidth={2} />
                        <span className="text-xs font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" strokeWidth={2} />
                        <span className="text-xs font-medium">Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-white rounded-lg p-3 border border-border">
                  <p className="text-lg font-mono font-bold text-foreground tracking-widest text-center">
                    {psidNumber}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  Use this PSID at any ATM, bank branch, or mobile banking app to complete payment. The transaction will reflect within 24-48 hours.
                </p>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="bg-secondary/30 rounded-xl p-3 border border-border/50">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={2} />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your payment is protected with bank-grade 256-bit SSL encryption. We do not store your card details.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed Action Button */}
        <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border/50 px-5 py-4 rounded-b-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <button
            onClick={onAuthorizePayment}
            disabled={!selectedMethod}
            className={`w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2.5 transition-all duration-200 ${
              selectedMethod
                ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-secondary text-muted-foreground cursor-not-allowed"
            }`}
          >
            <Lock className="w-5 h-5" strokeWidth={2} />
            <span>Authorize Secure Payment</span>
          </button>
          
          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-4 mt-3">
            <span className="text-[10px] text-muted-foreground">PCI DSS Compliant</span>
            <span className="text-muted-foreground/30">|</span>
            <span className="text-[10px] text-muted-foreground">256-bit SSL</span>
            <span className="text-muted-foreground/30">|</span>
            <span className="text-[10px] text-muted-foreground">SBP Regulated</span>
          </div>
        </div>

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>
    </div>
  )
}
