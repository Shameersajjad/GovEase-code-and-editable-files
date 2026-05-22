"use client"

import { 
  ChevronLeft,
  Car,
  User,
  Settings,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Receipt,
  CreditCard,
  Shield,
  Clock
} from "lucide-react"

interface LedgerItem {
  id: string
  title: string
  description?: string
  amount: number
  status: "paid" | "unpaid" | "pending"
  dueDate?: string
}

interface TaxLedgerScreenProps {
  registrationNumber?: string
  ownerName?: string
  vehicleMake?: string
  vehicleYear?: number
  engineCapacity?: string
  ledgerItems?: LedgerItem[]
  onBack?: () => void
  onPayDues?: () => void
}

export function TaxLedgerScreen({
  registrationNumber = "LEA-22-1192",
  ownerName = "Kamran Khan",
  vehicleMake = "Honda Civic",
  vehicleYear = 2022,
  engineCapacity = "1799cc",
  ledgerItems = [
    {
      id: "1",
      title: "Current Token Tax (Year 2025-2026)",
      description: "Annual vehicle registration fee",
      amount: 12000,
      status: "paid"
    },
    {
      id: "2",
      title: "Income Tax Surcharge & Clean Air Cess",
      description: "Environmental and tax compliance",
      amount: 2500,
      status: "unpaid",
      dueDate: "30 Jun 2025"
    }
  ],
  onBack,
  onPayDues
}: TaxLedgerScreenProps) {
  
  const totalDues = ledgerItems
    .filter(item => item.status === "unpaid")
    .reduce((sum, item) => sum + item.amount, 0)

  const formatCurrency = (amount: number) => {
    return `PKR ${amount.toLocaleString()}`
  }

  const getStatusBadge = (status: LedgerItem["status"]) => {
    switch (status) {
      case "paid":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/15 text-primary text-xs font-bold rounded-full uppercase tracking-wide">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.5} />
            Paid
          </span>
        )
      case "unpaid":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full uppercase tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2.5} />
            Unpaid / Outstanding
          </span>
        )
      case "pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wide">
            <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
            Pending
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] min-h-[750px] bg-card rounded-3xl shadow-xl border border-border/50 flex flex-col relative overflow-hidden">
        
        {/* Navigation Header */}
        <div className="px-5 pt-6 pb-4">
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
                Tax Ledger
              </h1>
              <p className="text-sm font-semibold text-primary tracking-wider">
                {registrationNumber}
              </p>
            </div>

            {/* Receipt Icon */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Receipt className="w-5 h-5 text-primary" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-32">
          
          {/* Vehicle Profile Info Card */}
          <div className="bg-secondary/30 rounded-2xl border border-border/50 p-4 mb-5">
            <div className="flex items-center gap-3 mb-4">
              {/* Vehicle Icon */}
              <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <Car className="w-7 h-7 text-white" strokeWidth={1.5} />
              </div>
              
              {/* Vehicle Name & Registration */}
              <div className="flex-1">
                <h2 className="text-base font-bold text-foreground">
                  {vehicleMake} {vehicleYear}
                </h2>
                <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded tracking-wider">
                  {registrationNumber}
                </span>
              </div>
            </div>

            {/* Owner & Engine Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card rounded-xl p-3 border border-border/40">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <User className="w-3.5 h-3.5" strokeWidth={2} />
                  <span className="text-xs">Owner</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{ownerName}</p>
              </div>
              
              <div className="bg-card rounded-xl p-3 border border-border/40">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Settings className="w-3.5 h-3.5" strokeWidth={2} />
                  <span className="text-xs">Engine</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{engineCapacity}</p>
              </div>
            </div>
          </div>

          {/* Ledger Section Header */}
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-primary" strokeWidth={2} />
            <h3 className="text-sm font-semibold text-foreground">Financial History Ledger</h3>
          </div>

          {/* Ledger Items List */}
          <div className="space-y-3">
            {ledgerItems.map((item, index) => (
              <div 
                key={item.id}
                className={`bg-card rounded-2xl border-2 p-4 transition-all ${
                  item.status === "unpaid" 
                    ? "border-amber-200 bg-amber-50/30" 
                    : "border-border/50"
                }`}
              >
                {/* Item Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      item.status === "paid" 
                        ? "bg-primary/10" 
                        : "bg-amber-100"
                    }`}>
                      <span className="text-sm font-bold ${item.status === 'paid' ? 'text-primary' : 'text-amber-700'}">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-foreground leading-tight">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Amount & Status Row */}
                <div className="flex items-center justify-between pt-3 border-t border-border/40">
                  <div>
                    <span className="text-xs text-muted-foreground">Amount</span>
                    <p className={`text-lg font-bold ${
                      item.status === "unpaid" ? "text-amber-700" : "text-foreground"
                    }`}>
                      {formatCurrency(item.amount)}
                    </p>
                  </div>
                  {getStatusBadge(item.status)}
                </div>

                {/* Due Date for Unpaid Items */}
                {item.status === "unpaid" && item.dueDate && (
                  <div className="mt-3 pt-3 border-t border-amber-200/50">
                    <div className="flex items-center gap-2 text-amber-700">
                      <Clock className="w-3.5 h-3.5" strokeWidth={2} />
                      <span className="text-xs font-medium">
                        Due by: {item.dueDate}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Security Notice */}
          <div className="mt-5 bg-secondary/30 rounded-xl p-3 border border-border/50">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={2} />
              <p className="text-xs text-muted-foreground leading-relaxed">
                All payment records are securely synced with Punjab Excise & Taxation Department servers.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed Sticky Checkout Footer */}
        {totalDues > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border/50 px-5 py-4 rounded-b-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
            <div className="flex items-center gap-4">
              {/* Total Dues Info */}
              <div className="flex-1">
                <span className="text-xs text-muted-foreground">Total Dues Obligation</span>
                <p className="text-xl font-bold text-amber-600">
                  {formatCurrency(totalDues)}
                </p>
              </div>
              
              {/* Pay Button */}
              <button
                onClick={onPayDues}
                className="px-6 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold text-sm flex items-center gap-2 transition-all duration-200 shadow-lg shadow-primary/25"
              >
                <CreditCard className="w-4 h-4" strokeWidth={2} />
                <span>Pay Dues Now</span>
              </button>
            </div>
          </div>
        )}

        {/* Bottom Safe Area Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  )
}
