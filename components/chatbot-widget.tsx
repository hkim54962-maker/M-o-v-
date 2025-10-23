"use client"

import { useEffect } from "react"

export default function ChatbotWidget() {
  useEffect(() => {
    // Load Botpress script
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/23/04/20251023044730-HR739U47.json"
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return <div id="bp-web-widget-container" className="fixed bottom-4 right-4 z-40" />
}
