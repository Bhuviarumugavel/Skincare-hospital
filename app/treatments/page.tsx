import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TreatmentCard } from "@/components/treatment-card"

const treatments = [
  {
    id: 1,
    name: "Acne Treatment",
    description: "Targeted treatment plan for acne-prone skin with proven results",
    duration: "4-8 weeks",
    cost: "$200-400",
    icon: "🎯",
  },
  {
    id: 2,
    name: "Pigmentation Treatment",
    description: "Advanced treatment to reduce dark spots and even skin tone",
    duration: "6-12 weeks",
    cost: "$300-600",
    icon: "✨",
  },
  {
    id: 3,
    name: "Anti-aging Treatment",
    description: "Comprehensive anti-aging program with visible results",
    duration: "8-12 weeks",
    cost: "$400-800",
    icon: "⏳",
  },
  {
    id: 4,
    name: "Laser Therapy",
    description: "Advanced laser treatment for skin rejuvenation and resurfacing",
    duration: "3-6 months",
    cost: "$500-1200",
    icon: "💫",
  },
]

export default function TreatmentsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Our Treatments</h1>
            <p className="text-muted-foreground text-lg">Choose from our range of professional skincare treatments</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
