"use client"

import { 
  CheckCircle2,
  Car,
  LayoutDashboard,
  Plus,
  AlertTriangle,
  Shield,
  FileCheck
} from "lucide-react"

interface VehicleSuccessScreenProps {
  vehicleName?: string
  registrationNumber?: string
  taxStatus?: string
  currentVehicleCount?: number
  maxVehicleLimit?: number
  onGoToDashboard?: () => void
  onAddAnother?: () => void
}

export function VehicleSuccessScreen({
  vehicleName = "Honda Civic",
  registrationNumber = "LEA-22-1192",
  taxStatus = "Synced & Active",
  currentVehicleCount = 3,
  maxVehicleLimit = 10,
  onGoToDashboard,
  onAddAnother
}: VehicleSuccessScreenProps) {
  const capacityPercentage = (currentVehicleCount / maxVehicleLimit) * 100
  const isNearLimit = capacityPercentage >= 70

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Success Header Section */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-6">
          
          {/* Celebratory Success Icon */}
          <div className="relative mb-6">
            {/* Outer Ring Animation */}
            <div className="absolute inset-0 w-28 h-28 rounded-full bg-primary/10 animate-pulse" />
            <div className="absolute inset-2 w-24 h-24 rounded-full bg-primary/15" />
            
            {/* Main Circle */}
            <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
              <CheckCircle2 className="w-14 h-14 text-primary-foreground" strokeWidth={2} />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md">
              <Car className="w-3 h-3 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-foreground text-center mb-2">
            Vehicle Linked Successfully!
          </h1>
          <p className="text-sm text-muted-foreground text-center max-w-[280px]">
            Your vehicle has been registered and synced with government records
          </p>
        </div>

        {/* Content Section */}
        <div className="px-6 pb-6 space-y-4">
          
          {/* Garage Capacity Alert Card */}
          <div className={`rounded-2xl border-2 p-4 ${
            isNearLimit 
              ? "bg-amber-50 border-amber-200" 
              : "bg-secondary/30 border-border/50"
          }`}>
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isNearLimit 
                  ? "bg-amber-100" 
                  : "bg-primary/10"
              }`}>
                {isNearLimit ? (
                  <AlertTriangle className="w-5 h-5 text-amber-600" strokeWidth={2} />
                ) : (
                  <Shield className="w-5 h-5 text-primary" strokeWidth={2} />
                )}
              </div>
              
              <div className="flex-1">
                <h3 className={`text-sm font-semibold mb-1 ${
                  isNearLimit ? "text-amber-800" : "text-foreground"
                }`}>
                  Garage Capacity Alert
                </h3>
                <p className={`text-sm ${
                  isNearLimit ? "text-amber-700" : "text-muted-foreground"
                }`}>
                  You have registered <span className="font-bold">{currentVehicleCount}</span> out of your <span className="font-bold">{maxVehicleLimit}</span> maximum allowable vehicles.
                </p>
                
                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="w-full h-2 bg-border/50 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isNearLimit 
                          ? "bg-amber-500" 
                          : "bg-primary"
                      }`}
                      style={{ width: `${capacityPercentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className={`text-xs ${isNearLimit ? "text-amber-600" : "text-muted-foreground"}`}>
                      {maxVehicleLimit - currentVehicleCount} slots remaining
                    </span>
                    <span className={`text-xs font-medium ${isNearLimit ? "text-amber-600" : "text-primary"}`}>
                      {capacityPercentage.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Linked Asset Summary Card */}
          <div className="bg-secondary/30 rounded-2xl border border-border/50 p-4">
            <div className="flex items-center gap-2 mb-4">
              <FileCheck className="w-4 h-4 text-primary" strokeWidth={2} />
              <h3 className="text-sm font-semibold text-foreground">Linked Asset Summary</h3>
            </div>
            
            <div className="bg-card rounded-xl border border-border/40 p-4">
              {/* Vehicle Info Row */}
              <div className="flex items-center gap-4">
                {/* Vehicle Icon */}
                <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Car className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>
                
                {/* Vehicle Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-base font-bold text-foreground">
                      {vehicleName}
                    </h4>
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      New
                    </span>
                  </div>
                  
                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Registration:</span>
                      <span className="text-xs font-bold text-foreground tracking-wider bg-secondary/60 px-2 py-0.5 rounded">
                        {registrationNumber}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Tax Status:</span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                        {taxStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Area */}
        <div className="px-6 pb-8 pt-2 mt-auto">
          {/* Primary Action - Go to Dashboard */}
          <button
            onClick={onGoToDashboard}
            className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-primary/25"
          >
            <LayoutDashboard className="w-5 h-5" strokeWidth={2} />
            <span>Go to Dashboard</span>
          </button>
          
          {/* Secondary Action - Add Another */}
          <button
            onClick={onAddAnother}
            className="w-full mt-4 py-3 text-primary hover:text-primary/80 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            <span>Add Another Vehicle</span>
          </button>
        </div>

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
