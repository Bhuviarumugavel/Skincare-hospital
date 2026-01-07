"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">SK</span>
            </div>
            <span className="font-bold text-foreground hidden sm:inline">SkinCare Plus</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/analysis" className="text-foreground hover:text-primary transition-colors">
              Skin Analysis
            </Link>
            <Link href="/treatments" className="text-foreground hover:text-primary transition-colors">
              Treatments
            </Link>
            <Link href="/appointment" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Home
            </Link>
            <Link href="/analysis" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Skin Analysis
            </Link>
            <Link href="/treatments" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Treatments
            </Link>
            <Link href="/appointment" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
