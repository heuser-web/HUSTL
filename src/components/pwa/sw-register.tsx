"use client"

import { useEffect } from "react"

/** Registers /sw.js in production builds (offline shell + web push). */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return
    if (!("serviceWorker" in navigator)) return
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // Registration failure only costs offline support; the app still works.
    })
  }, [])
  return null
}
