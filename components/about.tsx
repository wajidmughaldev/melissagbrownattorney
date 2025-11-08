"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award, Lightbulb, Users } from "lucide-react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: "-100px" })

  const highlights = [
    {
      icon: Award,
      title: "Proven Track Record",
      description:
        "With decades of experience, Melissa has built a reputation for thorough, ethical, and effective legal counsel.",
    },
    {
      icon: Lightbulb,
      title: "Strategic Thinking",
      description:
        "She anticipates issues before they arise, ensuring your documents are accurate, compliant, and future-proof.",
    },
    {
      icon: Users,
      title: "Personal Attention",
      description:
        "Your needs matter. Melissa provides clear answers, not complicated jargon, making law understandable and accessible.",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden h-96 md:h-full"
          >
            <img
              src="/images/lawyer-working-at-desk-office-pr.webp"
              alt="Melissa G. Brown - Building Confidence Through Legal Clarity"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Building Confidence Through Legal Clarity
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When legal documents and decisions start to feel overwhelming, confusion and uncertainty can creep in.
                You may wonder—Am I protecting my family the right way? Is my business set up correctly? What if I make
                a mistake with my real estate transaction?
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                You deserve clear answers, not complicated jargon. That's where Melissa steps in—with over 27 years of
                hands-on legal experience, she brings both precision and compassion to every case.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Experience That Works for You</h3>
              <p className="text-muted-foreground leading-relaxed">
                Melissa G. Brown began her career in 1997 after earning her law degree in Oklahoma. Though originally
                from Oklahoma, she quickly made Texas her home and has since built deep roots in North Texas through
                family, friends, and community. After decades working as a corporate real estate title attorney, Melissa
                chose to use her extensive experience to serve the local community directly.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, her practice focuses on Estate Planning, Real Estate Law, and Business Formation—three areas
                where clear legal support makes all the difference.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon
                return (
                  <motion.div
                    key={highlight.title}
                    className="flex gap-4 p-4 rounded-lg bg-background border border-border/50 hover:border-secondary/50 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <Icon className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">{highlight.title}</h4>
                      <p className="text-sm text-muted-foreground">{highlight.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
