"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import SavingsTips from "@/components/savings-tips"
import ExpenseTracking from "@/components/expense-tracking"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ChatbotWidget from "@/components/chatbot-widget"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <SavingsTips />
      <ExpenseTracking />
      <Contact />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
