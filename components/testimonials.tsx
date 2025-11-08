"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Business Owner",
    content:
      "Melissa's guidance on estate planning was invaluable. She made a complex process clear and manageable. I feel confident knowing my family's future is protected.",
    rating: 5,
    image: "/images/professional-woman-headshot-oeWO.webp",
  },
  {
    name: "Michael Chen",
    role: "Real Estate Investor",
    content:
      "Exceptional service and attention to detail. Melissa protected my interests throughout the transaction. Her expertise in title review saved me from a costly mistake.",
    rating: 5,
    image: "/images/professional-man-headshot-MFLlOg.webp",
  },
  {
    name: "Jennifer Davis",
    role: "Executive",
    content:
      "Professional, responsive, and truly dedicated to her clients. Highly recommended for all legal needs. Melissa treats you like family, not just another case.",
    rating: 5,
    image: "/images/professional-woman-headshot-oeWO.webp",
  },
  {
    name: "Robert Martinez",
    role: "Business Owner",
    content:
      "Melissa helped me structure my business correctly from the start. The time she invested in understanding my vision was remarkable. Worth every penny.",
    rating: 5,
    image: "/images/professional-man-headshot-MFLlOg.webp",
  },
  {
    name: "Linda Wilson",
    role: "Estate Planning Client",
    content:
      "Clear, compassionate, and thorough. Melissa answered every question without rushing. Now I have peace of mind knowing my affairs are in order.",
    rating: 5,
    image: "/images/professional-woman-headshot-oeWO.webp",
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Show 3 items on desktop, 1 on mobile
  const getVisibleItems = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768
    return isMobile ? 1 : 3
  }

  const visibleItems = getVisibleItems()

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Clients Trust Melissa G. Brown</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what satisfied clients have to say about working with us
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6 md:gap-8"
              animate={{ x: -currentIndex * (100 / visibleItems) + "%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div key={index} className="flex-none w-full md:w-1/3 min-h-96" whileHover={{ y: -5 }}>
                  <div className="h-full p-8 rounded-2xl bg-background border border-border/50 hover:border-secondary/50 transition-all duration-300 flex flex-col">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {Array(testimonial.rating)
                        .fill(null)
                        .map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                        ))}
                    </div>

                    {/* Quote */}
                    <p className="text-foreground mb-6 leading-relaxed flex-grow">"{testimonial.content}"</p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              onClick={prevSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {Array(testimonials.length)
              .fill(null)
              .map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIndex ? "bg-primary w-8" : "bg-border"
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
