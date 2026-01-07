import { Clock, DollarSign } from "lucide-react"
import Link from "next/link"

interface TreatmentCardProps {
  treatment: {
    id: number
    name: string
    description: string
    duration: string
    cost: string
    icon: string
  }
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{treatment.icon}</div>

      <h3 className="text-2xl font-bold mb-2">{treatment.name}</h3>
      <p className="text-muted-foreground mb-6">{treatment.description}</p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-foreground">
          <Clock size={18} className="text-primary" />
          <span>
            <strong>Duration:</strong> {treatment.duration}
          </span>
        </div>
        <div className="flex items-center gap-2 text-foreground">
          <DollarSign size={18} className="text-primary" />
          <span>
            <strong>Cost:</strong> {treatment.cost}
          </span>
        </div>
      </div>

      <Link
        href="/appointment"
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-center block"
      >
        Consult Doctor
      </Link>
    </div>
  )
}
