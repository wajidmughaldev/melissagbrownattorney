"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  isScrolled: boolean
}

export default function Header({ isScrolled }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: "Real Estate", href: "#real-estate" },
    { label: "Estate Planning", href: "#estate-planning" },
    { label: "Business Formation", href: "#business-formation" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a href="#" className="flex items-center gap-2 group cursor-pointer" whileHover={{ scale: 1.05 }}>
            {/* <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-lg">MB</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-foreground">Melissa G. Brown</p>
              <p className="text-xs text-muted-foreground">PLLC</p>
            </div> */}
          
          <img src="/images/a4ec93c1-2ab5-4dea-b730-04ca2cbee21e.png" alt="" className="w-50"  />
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Desktop CTA with Phone */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:214-235-2347"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <Phone size={18} />
              <span>214-235-2347</span>
            </a>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
                Free Consultation
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.nav
          className="md:hidden overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={isMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-4 py-4 space-y-3 border-t border-border">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="tel:214-235-2347" className="block px-4 py-2 text-sm font-medium text-primary">
              <Phone size={18} className="inline mr-2" />
              214-235-2347
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
              Free Consultation
            </Button>
          </div>
        </motion.nav>
      </div>
    </motion.header>
  )
}
