"use client"

import { 
  Bell, 
  User, 
  Car, 
  AlertTriangle, 
  CheckCircle, 
  Receipt, 
  History, 
  Search, 
  CreditCard,
  ChevronRight,
  Fuel,
  Calendar
} from "lucide-react"

interface DashboardScreenProps {
  onProfileClick?: () => void
  onNotificationClick?: () => void
  onVehicleClick?: (vehicleId: string) => void
  onQuickActionClick?: (action: string) => void
}

export function DashboardScreen({ 
  onProfileClick, 
  onNotificationClick, 
  onVehicleClick,
  onQuickActionClick 
}: DashboardScreenProps) {
  const user = {
    name: "Kamran Khan",
    notificationCount: 1
  }

  const vehicles = [
    {
      id: "1",
      make: "Honda",
      model: "Civic",
      registration: "LEA-22-1192",
      color: "#1a1a2e",
      year: "2022",
      hasWarning: true,
      warningText: "1 Active E-Challan Fine",
      fuelType: "Petrol"
    },
    {
      id: "2",
      make: "Toyota",
      model: "Corolla",
      registration: "ICT-24-4567",
      color: "#f5f5f5",
      year: "2024",
      hasWarning: false,
      complianceText: "Token Tax: Valid until July 2026",
      fuelType: "Petrol"
    }
  ]

  const quickActions = [
    { id: "pay-tax", label: "Pay Token Tax", icon: CreditCard },
    { id: "view-history", label: "View Fine History", icon: History },
    { id: "verify-plate", label: "Verify Plate", icon: Search },
    { id: "driving-license", label: "Digital Driving License", icon: Receipt }
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[700px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Header Panel */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            {/* Greeting Section */}
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-0.5">Welcome back,</p>
              <h1 className="text-xl font-bold text-foreground tracking-tight">
                {user.name}
              </h1>
            </div>
            
            {/* Action Icons */}
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <button
                onClick={onNotificationClick}
                className="relative w-11 h-11 bg-secondary/60 hover:bg-secondary transition-colors rounded-xl flex items-center justify-center"
                aria-label={`Notifications - ${user.notificationCount} unread`}
              >
                <Bell className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                {user.notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">
                      {user.notificationCount}
                    </span>
                  </span>
                )}
              </button>
              
              {/* Profile Icon */}
              <button
                onClick={onProfileClick}
                className="w-11 h-11 bg-primary/10 hover:bg-primary/20 transition-colors rounded-xl flex items-center justify-center border border-primary/20"
                aria-label="View profile"
              >
                <User className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* My Garage Section */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-foreground">My Garage</h2>
            </div>
            {/* Constraint Indicator Badge */}
            <div className="bg-secondary/70 px-3 py-1.5 rounded-full">
              <span className="text-xs font-medium text-muted-foreground">
                Vehicles Registered: <span className="text-foreground font-semibold">2</span> of <span className="text-foreground font-semibold">10</span> Maximum
              </span>
            </div>
          </div>
        </div>

        {/* Vehicle Cards */}
        <div className="px-6 pb-4 flex flex-col gap-3 flex-1">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              onClick={() => onVehicleClick?.(vehicle.id)}
              className="w-full bg-secondary/40 hover:bg-secondary/60 border border-border/50 rounded-2xl p-4 transition-all duration-200 text-left group"
            >
              <div className="flex items-start gap-4">
                {/* Vehicle Icon/Color */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border border-border/50"
                  style={{ backgroundColor: vehicle.color === "#f5f5f5" ? "#f0f0f0" : vehicle.color }}
                >
                  <Car 
                    className={vehicle.color === "#f5f5f5" ? "text-gray-600" : "text-white"} 
                    strokeWidth={1.5}
                    size={28}
                  />
                </div>
                
                {/* Vehicle Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-foreground text-base">
                      {vehicle.make} {vehicle.model}
                    </h3>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                  </div>
                  
                  {/* Registration */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-mono font-semibold text-muted-foreground tracking-wide">
                      {vehicle.registration}
                    </span>
                    <span className="text-xs text-muted-foreground/70">
                      {vehicle.year}
                    </span>
                  </div>
                  
                  {/* Meta info */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5 text-muted-foreground/70" />
                      <span className="text-xs text-muted-foreground/70">{vehicle.fuelType}</span>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  {vehicle.hasWarning ? (
                    <div className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 text-amber-600 px-3 py-1.5 rounded-lg">
                      <AlertTriangle className="w-4 h-4" strokeWidth={2} />
                      <span className="text-xs font-semibold">{vehicle.warningText}</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/30 text-primary px-3 py-1.5 rounded-lg">
                      <CheckCircle className="w-4 h-4" strokeWidth={2} />
                      <span className="text-xs font-semibold">{vehicle.complianceText}</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Actions Grid */}
        <div className="px-6 pb-8 mt-auto">
          <h2 className="text-base font-semibold text-foreground mb-4">Quick Actions</h2>
          
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => onQuickActionClick?.(action.id)}
                className="flex flex-col items-center gap-2 p-3 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl transition-all duration-200 group min-h-[88px]"
                aria-label={action.label}
              >
                <div className="w-10 h-10 bg-primary/10 group-hover:bg-primary/20 rounded-xl flex items-center justify-center transition-colors">
                  <action.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-medium text-muted-foreground group-hover:text-foreground text-center leading-tight transition-colors">
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
