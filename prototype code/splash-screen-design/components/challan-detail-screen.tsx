"use client"

import { 
  ChevronLeft,
  AlertTriangle,
  Camera,
  MapPin,
  Clock,
  Calendar,
  Car,
  Shield,
  ExternalLink,
  CheckCircle2,
  FileWarning
} from "lucide-react"

interface ChallanDetailScreenProps {
  challanId?: string
  registrationNumber?: string
  violationType?: string
  violationDescription?: string
  fineAmount?: number
  dueDate?: string
  daysRemaining?: number
  location?: string
  timestamp?: string
  cameraId?: string
  onBack?: () => void
  onClearViolation?: () => void
}

export function ChallanDetailScreen({
  challanId = "CH-99281A",
  registrationNumber = "LEA-22-1192",
  violationType = "Speeding",
  violationDescription = "Over 80 Km/h in Safe City Monitored Zone",
  fineAmount = 2000,
  dueDate = "May 25, 2026",
  daysRemaining = 6,
  location = "Mall Road Intersection",
  timestamp = "May 19, 2026 at 14:32:07",
  cameraId = "SC-MR-CAM-047",
  onBack,
  onClearViolation
}: ChallanDetailScreenProps) {

  const formatCurrency = (amount: number) => {
    return `PKR ${amount.toLocaleString()}`
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[750px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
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
            
            {/* Centered Title */}
            <div className="flex-1 text-center">
              <h1 className="text-lg font-bold text-foreground">
                Challan Details
              </h1>
              <p className="text-sm font-mono font-semibold text-amber-600 tracking-wider">
                #{challanId}
              </p>
            </div>

            {/* Placeholder for symmetry */}
            <div className="w-10 h-10" />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-32">
          
          {/* Main Alert Box - Amber/Red Tinted */}
          <div className="bg-gradient-to-br from-amber-50 to-red-50 border-2 border-amber-300 rounded-2xl p-5 mb-5 relative overflow-hidden">
            {/* Warning Pattern Overlay */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/30 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-red-200/20 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              {/* Alert Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <AlertTriangle className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">
                    Traffic Violation
                  </span>
                  <h2 className="text-lg font-bold text-amber-900">
                    E-Challan Notice
                  </h2>
                </div>
              </div>

              {/* Violation Category */}
              <div className="mb-4 pb-4 border-b border-amber-200">
                <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">
                  Violation Category
                </span>
                <p className="text-base font-bold text-amber-900 mt-1">
                  {violationType}
                </p>
                <p className="text-sm text-amber-700 mt-0.5">
                  ({violationDescription})
                </p>
              </div>

              {/* Fine Amount */}
              <div className="mb-4 pb-4 border-b border-amber-200">
                <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">
                  Penalty Assessment
                </span>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {formatCurrency(fineAmount)}
                </p>
              </div>

              {/* Due Date */}
              <div className="bg-white/60 rounded-xl p-3 border border-amber-200">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-amber-600" strokeWidth={2} />
                  <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">
                    Payment Deadline
                  </span>
                </div>
                <p className="text-base font-bold text-amber-900">
                  {dueDate}
                </p>
                <div className="flex items-center gap-2 mt-2 text-red-600">
                  <Clock className="w-4 h-4" strokeWidth={2} />
                  <span className="text-sm font-semibold">
                    Late fine surcharges apply in {daysRemaining} days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence Verification Container */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <Camera className="w-4 h-4 text-primary" strokeWidth={2} />
              <h3 className="text-sm font-semibold text-foreground">Evidence Verification</h3>
            </div>

            <div className="bg-slate-800 rounded-2xl overflow-hidden border-2 border-slate-600">
              {/* Camera Frame Header */}
              <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-xs font-mono text-slate-400">SAFE CITY CAM</span>
                </div>
                <span className="text-xs font-mono text-slate-500">{cameraId}</span>
              </div>

              {/* Camera Image Placeholder */}
              <div className="aspect-video bg-slate-700 flex flex-col items-center justify-center p-6 relative">
                {/* Grid Overlay Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_calc(100%_-_1px),rgba(255,255,255,0.05)_100%)] bg-[length:100%_20px]" />
                
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-slate-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-8 h-8 text-slate-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm text-slate-300 font-medium mb-1">
                    Automated Camera Image Capture
                  </p>
                  <p className="text-xs text-slate-500 max-w-[220px] mx-auto">
                    Plate {registrationNumber} logged at {location}
                  </p>
                </div>

                {/* Corner Brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-primary/60" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-primary/60" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-primary/60" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-primary/60" />
              </div>

              {/* Camera Frame Footer */}
              <div className="bg-slate-900 px-4 py-3 border-t border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" strokeWidth={2} />
                    <span className="text-xs text-slate-400">{location}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{timestamp}</span>
                </div>
              </div>
            </div>

            {/* View Full Evidence Link */}
            <button className="w-full mt-3 py-2.5 flex items-center justify-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <ExternalLink className="w-4 h-4" strokeWidth={2} />
              <span className="text-sm font-medium">View Full Evidence Report</span>
            </button>
          </div>

          {/* Vehicle Reference */}
          <div className="bg-secondary/30 rounded-xl p-3 border border-border/50 flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <Car className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <span className="text-xs text-muted-foreground">Linked Vehicle</span>
              <p className="text-sm font-bold text-foreground tracking-wider">{registrationNumber}</p>
            </div>
            <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded">
              VIOLATION
            </span>
          </div>

          {/* Security Notice */}
          <div className="mt-5 bg-secondary/30 rounded-xl p-3 border border-border/50">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={2} />
              <p className="text-xs text-muted-foreground leading-relaxed">
                E-Challan records are verified through Punjab Safe Cities Authority and linked to your CNIC for compliance tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed Action Button */}
        <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border/50 px-5 py-4 rounded-b-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <button
            onClick={onClearViolation}
            className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold text-base flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg shadow-primary/25"
          >
            <CheckCircle2 className="w-5 h-5" strokeWidth={2} />
            <span>Clear Violation & Generate Code ID</span>
          </button>
          
          {/* Payment Note */}
          <p className="text-center text-xs text-muted-foreground mt-3">
            Secure payment powered by JazzCash / Easypaisa / Bank Transfer
          </p>
        </div>

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </div>
    </div>
  )
}
