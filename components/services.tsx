"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { FileText, Home, Building2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "estate-planning",
    icon: FileText,
    title: "Estate Planning",
    subtitle: "Protecting What You Love Most",
    description:
      "What happens to your assets, home, and loved ones if something unexpected occurs? Estate planning gives you peace of mind knowing everything is in order.",
    details:
      "Melissa helps clients prepare wills, trusts, powers of attorney, affidavits of heirship, and advanced directives, all tailored to each family's unique situation. With her guidance, you'll create a plan that reflects your wishes clearly—so your family never has to guess.",
    note: "Estate planning isn't just for the wealthy; it's for anyone who wants to protect their future. Melissa makes the process approachable and understandable, no matter your level of experience.",
    features: ["Wills & Trusts", "Asset Protection", "Powers of Attorney", "Affidavits of Heirship"],
    image: "/images/estate-planning-documents-legal.webp",
  },
  {
    id: "real-estate",
    icon: Home,
    title: "Real Estate Law",
    subtitle: "Secure Every Transaction",
    description:
      "Buying or selling property involves complex paperwork, contracts, and title details. Melissa's background as a title attorney gives her an edge when reviewing chains of title, deeds, seller-financing documents, and real estate contracts.",
    details:
      "She ensures that every deal is built on solid legal ground, reducing risk and preventing costly mistakes. Whether you're a homeowner, investor, or business owner, Melissa's sharp eye for detail helps you move forward with confidence.",
    features: ["Transactions", "Contract Review", "Title Review", "Dispute Resolution"],
    image: "/images/real-estate-property-house-trans.webp",
  },
  {
    id: "business-formation",
    icon: Building2,
    title: "Business Formation",
    subtitle: "Start Smart, Grow Strong",
    description:
      "Starting a business is exciting—but the paperwork and legal structure can be intimidating. Melissa assists entrepreneurs in filing formation documents, drafting bylaws or operating agreements, and preparing resolutions that align with Texas law.",
    details:
      "With her guidance, you'll choose the right entity, understand your obligations, and avoid potential pitfalls. When your business starts on a strong legal foundation, you can focus on growth rather than worry about compliance.",
    features: ["Entity Setup", "Bylaws & Operating Agreements", "Compliance Planning", "Contract Drafting"],
    image: "/images/business-startup-entrepreneur-su.webp",
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="services" className="py-20 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Legal Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive legal expertise across key practice areas
          </p>
        </motion.div>

        {/* Services */}
        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0
            return (
              <motion.div
                key={service.id}
                id={service.id}
                variants={cardVariants}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                {/* Image */}
                <motion.div
                  className={`relative h-96 rounded-2xl overflow-hidden ${!isEven && "md:order-last"}`}
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </motion.div>

                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 rounded-lg bg-secondary/10">
                        <Icon className="w-6 h-6 text-secondary" />
                      </div>
                      <span className="text-sm font-semibold text-secondary">{service.title}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{service.subtitle}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{service.details}</p>

                  <p className="text-muted-foreground italic">{service.note}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
                      Learn More
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
