"use client"

import type React from "react"

import { useState } from "react"
import { Upload, Loader2 } from "lucide-react"

const skinConcerns = ["Acne", "Pimples", "Dark spots", "Wrinkles", "Rashes"]
const skinTypes = ["Oily", "Dry", "Combination", "Sensitive"]

interface AnalysisFormProps {
  onSubmit: (results: any) => void
}

export function AnalysisForm({ onSubmit }: AnalysisFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "Not specified",
    skinType: "Combination",
    skinConcern: "Acne",
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    onSubmit({
      ...formData,
      summary: `Based on your ${formData.age} year old ${formData.skinType.toLowerCase()} skin with ${formData.skinConcern.toLowerCase()}, we have developed a personalized skincare routine.`,
      causes: [
        "Environmental factors and pollution",
        "Hormonal changes",
        "Inadequate skincare routine",
        "Stress and lack of sleep",
        "Dietary factors",
      ],
      morningRoutine: [
        "Gentle facial cleanser (lukewarm water)",
        "Hydrating toner",
        "Lightweight moisturizer",
        "SPF 30+ sunscreen",
      ],
      nightRoutine: [
        "Gentle facial cleanser",
        "Targeted treatment serum",
        "Nourishing night cream",
        "Eye cream (optional)",
      ],
      dos: [
        "Keep your skin clean and moisturized",
        "Use sunscreen daily",
        "Stay hydrated",
        "Get adequate sleep",
        "Manage stress through exercise",
      ],
      donts: [
        "Do not touch your face frequently",
        "Avoid harsh scrubbing",
        "Do not skip sunscreen",
        "Avoid excessive heat exposure",
        "Do not pop or pick at blemishes",
      ],
    })
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div className="bg-card rounded-2xl p-8 border border-border space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-2">Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            required
            className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Age and Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              placeholder="25"
              required
              min="13"
              max="120"
              className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Gender</label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Not specified</option>
            </select>
          </div>
        </div>

        {/* Skin Type */}
        <div>
          <label className="block text-sm font-medium mb-3">Skin Type</label>
          <div className="grid grid-cols-2 gap-2">
            {skinTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, skinType: type })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  formData.skinType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Skin Concern */}
        <div>
          <label className="block text-sm font-medium mb-3">Main Skin Concern</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {skinConcerns.map((concern) => (
              <button
                key={concern}
                type="button"
                onClick={() => setFormData({ ...formData, skinConcern: concern })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                  formData.skinConcern === concern
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {concern}
              </button>
            ))}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Upload Skin Image (Optional)</label>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
            <Upload size={32} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-muted-foreground">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
            <input type="file" className="hidden" accept="image/*" />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="animate-spin" size={20} />}
          {loading ? "Analyzing..." : "Analyze Skin"}
        </button>
      </div>
    </form>
  )
}
