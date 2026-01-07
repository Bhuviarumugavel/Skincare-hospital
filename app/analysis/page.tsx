"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnalysisForm } from "@/components/analysis-form"
import { AnalysisResults } from "@/components/analysis-results"

export default function AnalysisPage() {
  const [results, setResults] = useState(null)

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Skin Analysis</h1>
            <p className="text-muted-foreground text-lg">
              Answer a few questions about your skin to get personalized recommendations
            </p>
          </div>

          {!results ? (
            <AnalysisForm onSubmit={setResults} />
          ) : (
            <div className="space-y-6">
              <AnalysisResults results={results} />
              <button
                onClick={() => setResults(null)}
                className="w-full px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors"
              >
                Analyze Again
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
