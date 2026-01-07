export function HeroImage() {
  return (
    <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary opacity-20" />
        <p className="text-muted-foreground">Beautiful skin starts here</p>
      </div>
    </div>
  )
}
