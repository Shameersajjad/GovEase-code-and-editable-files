"use client"

import { useState } from "react"
import { ChevronLeft, Search, Car, Server, ShieldCheck, Info } from "lucide-react"

interface GuestSearchScreenProps {
  onBack?: () => void
  onSearch?: (registrationNumber: string) => void
}

export function GuestSearchScreen({ onBack, onSearch }: GuestSearchScreenProps) {
  const [registrationNumber, setRegistrationNumber] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (registrationNumber.trim()) {
      onSearch?.(registrationNumber)
    }
  }

  // Format input to match Pakistani plate structure
  const formatRegistrationNumber = (value: string) => {
    // Remove all non-alphanumeric characters
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, "")
    
    // Format as: ABC - 12 - 1234 (letters - digits - digits)
    let formatted = ""
    const letters = cleaned.match(/^[A-Z]+/)?.[0] || ""
    const numbers = cleaned.slice(letters.length)
    
    if (letters) {
      formatted = letters.slice(0, 3)
    }
    if (numbers.length > 0) {
      formatted += " - " + numbers.slice(0, 2)
    }
    if (numbers.length > 2) {
      formatted += " - " + numbers.slice(2, 6)
    }
    
    return formatted || value.toUpperCase()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRegistrationNumber(e.target.value)
    setRegistrationNumber(formatted)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between px-4 pt-6 pb-4">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors p-2 -ml-2 rounded-xl hover:bg-secondary/50"
            aria-label="Go back to landing screen"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2} />
            <span className="text-sm font-medium">Back</span>
          </button>
          
          {/* Guest Badge */}
          <div className="bg-secondary/60 px-3 py-1.5 rounded-full">
            <span className="text-xs font-medium text-muted-foreground">Guest Access</span>
          </div>
        </div>

        {/* Header Section */}
        <div className="px-8 pt-4 pb-8 text-center">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-6 bg-secondary/50 rounded-2xl flex items-center justify-center border border-border/50">
            <Car className="w-10 h-10 text-primary" strokeWidth={1.5} />
          </div>
          
          {/* Title - Large for accessibility */}
          <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">
            Quick Vehicle Verification
          </h1>
          
          {/* Subtitle */}
          <p className="text-muted-foreground text-base">
            Check tax status and fine records instantly
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex-1 px-8 flex flex-col">
          {/* Instruction Label - High Contrast & Large */}
          <div className="mb-4">
            <label 
              htmlFor="registration" 
              className="block text-lg font-semibold text-foreground mb-1"
            >
              Enter Vehicle Registration Number
            </label>
            <p className="text-sm text-muted-foreground">
              Use the format shown below for accurate results
            </p>
          </div>

          {/* Large Input Field - License Plate Style */}
          <div className="relative mb-6">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-primary/10 rounded-l-xl flex items-center justify-center border-r border-border/50">
              <span className="text-primary font-bold text-sm">PK</span>
            </div>
            <input
              id="registration"
              type="text"
              value={registrationNumber}
              onChange={handleInputChange}
              placeholder="LEA - 22 - 1192"
              className="w-full bg-input border-2 border-border rounded-xl py-5 pl-20 pr-4 text-xl font-bold text-foreground placeholder:text-muted-foreground/40 placeholder:font-semibold tracking-wider focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-center"
              aria-describedby="format-hint"
              autoComplete="off"
              autoCapitalize="characters"
            />
          </div>

          {/* Format Hint */}
          <div 
            id="format-hint" 
            className="flex items-start gap-2 mb-6 p-3 bg-secondary/40 rounded-xl"
          >
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">Format:</span> City Code (2-3 letters) + Year (2 digits) + Number (4 digits)
            </p>
          </div>

          {/* Spacer */}
          <div className="flex-1 min-h-6" />

          {/* Action Button - Dark Blue Secondary */}
          <div className="pb-6">
            <button
              type="submit"
              disabled={!registrationNumber.trim()}
              className="w-full bg-[#1e3a5f] hover:bg-[#15293f] disabled:bg-muted disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-[#1e3a5f]/20 hover:shadow-xl hover:shadow-[#1e3a5f]/30 active:scale-[0.98] disabled:shadow-none flex items-center justify-center gap-3 text-lg"
            >
              <Search className="w-5 h-5" strokeWidth={2} />
              Search Database
            </button>
          </div>

          {/* Micro-copy Information Card */}
          <div className="pb-8">
            <div className="bg-secondary/40 border border-border/50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Server className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">Note:</span> Real-time verification is synced directly with provincial Excise &amp; Taxation servers.
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" strokeWidth={2} />
                    <span className="text-xs font-medium text-primary">Secure Connection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Subtle bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#1e3a5f]/40 to-transparent" />
      </div>
    </div>
  )
}
