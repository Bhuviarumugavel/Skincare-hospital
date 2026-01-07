import { CheckCircle, AlertCircle } from "lucide-react"

interface AnalysisResultsProps {
  results: any
}

export function AnalysisResults({ results }: AnalysisResultsProps) {
  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-border">
        <h2 className="text-2xl font-bold mb-4">Your Skin Analysis</h2>
        <p className="text-foreground text-lg">{results.summary}</p>
      </div>

      {/* Possible Causes */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertCircle className="text-accent" size={24} />
          Possible Causes
        </h3>
        <ul className="space-y-2">
          {results.causes.map((cause: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span className="text-foreground">{cause}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Skincare Routines */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-xl font-bold mb-4">Morning Routine</h3>
          <ol className="space-y-3">
            {results.morningRoutine.map((step: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm font-bold flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-xl font-bold mb-4">Night Routine</h3>
          <ol className="space-y-3">
            {results.nightRoutine.map((step: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-secondary text-secondary-foreground rounded-full text-sm font-bold flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Do's and Don'ts */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
            <CheckCircle size={24} />
            Do's
          </h3>
          <ul className="space-y-2">
            {results.dos.map((tip: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-1">✓</span>
                <span className="text-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-accent">
            <AlertCircle size={24} />
            Don'ts
          </h3>
          <ul className="space-y-2">
            {results.donts.map((tip: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">✕</span>
                <span className="text-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
