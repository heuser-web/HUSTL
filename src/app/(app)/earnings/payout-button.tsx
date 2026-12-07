"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function PayoutButton({ label }: { label: string }) {
  const [sent, setSent] = useState(false)
  return (
    <Button
      size="lg"
      variant={sent ? "outline" : "default"}
      disabled={sent}
      onClick={() => {
        setSent(true)
        toast.success("Payout started. It usually lands in 1–2 business days.")
      }}
    >
      {sent ? "Payout on its way" : label}
    </Button>
  )
}
