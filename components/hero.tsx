"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-primary/15 to-secondary/15 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ left: "5%", top: "10%" }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-secondary/15 to-primary/15 blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ right: "5%", bottom: "10%" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-5">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <div className="space-y-8">
            {/* Tagline */}
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
                27+ Years of Legal Excellence
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight"
            >
              Protect Your Future With an Attorney Who{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Understands Your Goals
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground leading-relaxed">
              Life moves fast, and so do the legal decisions that shape your future. At The Law Office of Melissa G.
              Brown, PLLC in McKinney, TX, you'll find a trusted legal partner who listens, understands, and helps you
              make the right choices for your family, property, and business.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-12 text-base group">
                  Schedule Your Free Consultation
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Highlights */}
            <motion.div variants={itemVariants} className="space-y-3 pt-4">
              {[
                "Estate Planning, Real Estate & Business Law",
                "Free Consultations Available",
                "Serving North Texas Since 1997",
              ].map((highlight) => (
                <div key={highlight} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Hero Image */}
          <motion.div variants={itemVariants} className="relative h-96 md:h-full rounded-2xl overflow-hidden">
            <img
              src="/images/professional-lawyer-woman-office.webp"
              alt="Melissa G. Brown - Attorney"
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/20 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-20 border-t border-border/50"
        >
          {[
            { label: "27+", value: "Years Experience" },
            { label: "500+", value: "Clients Served" },
            { label: "99%", value: "Client Satisfaction" },
            { label: "24/7", value: "Support" },
          ].map((stat) => (
            <motion.div key={stat.label} className="text-center " whileHover={{ y: -5 }}>
              <p className="text-2xl sm:text-3xl font-bold text-primary">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
