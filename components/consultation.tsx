"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function Consultation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", service: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-secondary/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Schedule Your Free Consultation Today
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Your future deserves thoughtful planning and reliable support. Whether you're creating an estate plan,
                reviewing a property title, or forming a new business, The Law Office of Melissa G. Brown, PLLC is here
                to help.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 md:flex md:flex-wrap md:gap-4">
              <motion.a
                href="tel:214-235-2347"
                className="flex gap-4 p-4 rounded-xl bg-background/50 border border-border hover:border-secondary/50 transition-all"
                whileHover={{ x: 5 }}
              >
                <Phone className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-muted-foreground">214-235-2347</p>
                </div>
              </motion.a>

              <motion.a
                href="mailto:mbrown@melissagbrownattorney.com"
                className="flex gap-4 p-4 rounded-xl bg-background/50 border border-border hover:border-secondary/50 transition-all"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-muted-foreground">mbrown@melissagbrownattorney.com</p>
                </div>
              </motion.a>

              <motion.div
                className="flex gap-4 p-4 rounded-xl bg-background/50 border border-border"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="text-muted-foreground">
                    7300 State Highway 121, Suite 300
                    <br />
                    McKinney, Texas 75070
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex gap-4 p-4 rounded-xl bg-background/50 border border-border"
                whileHover={{ x: 5 }}
              >
                <Clock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Business Hours</p>
                  <p className="text-muted-foreground">
                    Mon - Fri: 8:00 am - 5:00 pm
                    <br />
                    Sat - Sun: Closed
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Legal Disclaimer */}
            <p className="text-xs text-muted-foreground italic border-t border-border pt-4">
              The information you obtain at this site is not, nor is it intended to be, legal advice. You should consult
              an attorney for advice regarding your situation. Reading this site and/or contacting us via our contact
              form does not establish an attorney-client relationship.
            </p>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-2xl bg-background border border-border/50 shadow-lg"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.6 }}
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary"
              >
                Thank you! We'll be in touch soon.
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Full Name *</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email *</label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Phone</label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(214) 000-0000"
                className="rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Service Needed *</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-input border border-input text-foreground"
                required
              >
                <option value="">Select a service</option>
                <option value="estate">Estate Planning</option>
                <option value="real-estate">Real Estate Law</option>
                <option value="business">Business Formation</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your legal needs..."
                className="w-full px-4 py-2 rounded-lg bg-input border border-input text-foreground resize-none h-32 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg h-12 text-base font-medium">
                Schedule Free Consultation
              </Button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
