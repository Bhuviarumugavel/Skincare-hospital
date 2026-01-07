import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Marketing Executive",
    content: "The skin analysis was incredibly accurate. I received personalized recommendations that actually worked!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Software Developer",
    content: "Great experience with the dermatologist consultation. Very professional and helpful.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Graphic Designer",
    content: "My acne treatment plan has been a game-changer. Clear results in just 6 weeks!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-muted-foreground text-lg">Real results from real people</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">{`"${testimonial.content}"`}</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
