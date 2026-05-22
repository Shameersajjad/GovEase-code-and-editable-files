"use client"

import { useState } from "react"
import { 
  ChevronLeft, 
  Camera,
  Search,
  CircleDot,
  Circle,
  Car
} from "lucide-react"

interface AddVehicleScreenProps {
  onBack?: () => void
  onFetchRecord?: (plateNumber: string) => void
  onScanCard?: () => void
}

export function AddVehicleScreen({ 
  onBack, 
  onFetchRecord,
  onScanCard 
}: AddVehicleScreenProps) {
  const [plateNumber, setPlateNumber] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const steps = [
    { id: 1, label: "Enter Plate Number", active: true, completed: false },
    { id: 2, label: "Verify Data", active: false, completed: false },
    { id: 3, label: "Saved Success", active: false, completed: false }
  ]

  const formatPlateNumber = (value: string) => {
    // Remove any non-alphanumeric characters
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, "")
    
    // Format as Pakistani plate: ABC-12-1234
    let formatted = ""
    for (let i = 0; i < cleaned.length && i < 10; i++) {
      if (i === 3 || i === 5) {
        formatted += "-"
      }
      formatted += cleaned[i]
    }
    return formatted
  }

  const handlePlateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPlateNumber(e.target.value)
    setPlateNumber(formatted)
  }

  const handleFetchRecord = () => {
    if (plateNumber.length >= 5) {
      onFetchRecord?.(plateNumber)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Navigation Header */}
        <div className="px-4 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-secondary/60 hover:bg-secondary transition-colors rounded-xl flex items-center justify-center"
              aria-label="Go back"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" strokeWidth={1.5} />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Add New Vehicle</h1>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 pb-6">
          <div className="bg-secondary/40 rounded-2xl p-4 border border-border/30">
            <div className="flex items-center justify-between relative">
              {/* Progress Line Background */}
              <div className="absolute top-3 left-6 right-6 h-0.5 bg-border/50" />
              
              {/* Steps */}
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center relative z-10">
                  {/* Step Circle */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mb-2 ${
                    step.active 
                      ? "bg-primary text-primary-foreground" 
                      : step.completed 
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary border border-border text-muted-foreground"
                  }`}>
                    {step.active ? (
                      <CircleDot className="w-3.5 h-3.5" strokeWidth={2.5} />
                    ) : step.completed ? (
                      <Circle className="w-3.5 h-3.5" strokeWidth={2.5} />
                    ) : (
                      <span className="text-xs font-medium">{step.id}</span>
                    )}
                  </div>
                  
                  {/* Step Label */}
                  <span className={`text-[10px] font-medium text-center max-w-[70px] leading-tight ${
                    step.active ? "text-primary" : "text-muted-foreground"
                  }`}>
                    {step.label}
                  </span>
                  
                  {/* Connector Arrow */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-3 -right-8 text-muted-foreground/50 hidden">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="px-6 flex-1 flex flex-col">
          {/* Main Input Section */}
          <div className="mb-6">
            {/* Label */}
            <label 
              htmlFor="plate-number" 
              className="block text-base font-semibold text-foreground mb-3"
            >
              Vehicle Plate Number
            </label>
            <p className="text-sm text-muted-foreground mb-4">
              Enter the registration number exactly as shown on your vehicle plate
            </p>
            
            {/* License Plate Input */}
            <div className={`bg-secondary/30 rounded-2xl border-2 transition-all duration-200 ${
              isFocused 
                ? "border-primary shadow-md shadow-primary/10" 
                : "border-border/50"
            }`}>
              <div className="flex items-center p-4">
                {/* Country Indicator */}
                <div className="bg-primary text-primary-foreground px-2.5 py-3 rounded-lg mr-4 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold leading-none">PK</span>
                  <div className="w-4 h-0.5 bg-primary-foreground/30 my-1" />
                  <Car className="w-3 h-3" strokeWidth={2} />
                </div>
                
                {/* Input Field */}
                <input
                  id="plate-number"
                  type="text"
                  value={plateNumber}
                  onChange={handlePlateChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="e.g., LEA-22-1192"
                  className="flex-1 bg-transparent text-xl font-bold tracking-widest text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium placeholder:tracking-wide focus:outline-none"
                  maxLength={12}
                  aria-describedby="plate-format-hint"
                />
              </div>
            </div>
            
            {/* Format Hint */}
            <p id="plate-format-hint" className="text-xs text-muted-foreground mt-2 px-1">
              Format: 3 letters - 2 digits - 4 digits (e.g., LEA-22-1192)
            </p>
          </div>

          {/* Scan Alternative */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px flex-1 bg-border/50" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Or
              </span>
              <div className="h-px flex-1 bg-border/50" />
            </div>
            
            <button
              onClick={onScanCard}
              className="w-full border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 rounded-2xl p-6 transition-all duration-200 group"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-secondary/70 group-hover:bg-primary/10 rounded-xl flex items-center justify-center transition-colors">
                  <Camera className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth={1.5} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    Scan Registration Smart Card / Invoice barcode
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Auto-fill by scanning your vehicle documents
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Spacer */}
          <div className="flex-1" />
        </div>

        {/* Bottom Action Area */}
        <div className="px-6 pb-8 pt-4">
          {/* Primary Action Button */}
          <button
            onClick={handleFetchRecord}
            disabled={plateNumber.length < 5}
            className={`w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-lg ${
              plateNumber.length >= 5
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/25"
                : "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
            }`}
          >
            <Search className="w-5 h-5" strokeWidth={2} />
            <span>Fetch Vehicle Record</span>
          </button>
          
          {/* Helper Text */}
          <p className="text-xs text-center text-muted-foreground mt-3">
            Data will be fetched from provincial motor vehicle registry
          </p>
        </div>

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
