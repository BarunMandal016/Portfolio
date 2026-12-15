"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="flex flex-col items-center justify-center gap-4 min-h-[50vh] px-6 text-center">
      <TriangleAlert className="size-8 text-amber-400" />
      <h1 className="text-xl font-bold">Something went wrong</h1>
      <p className="text-sm text-muted-foreground max-w-md">
        This page hit an unexpected error. Try again, or head back to another
        page from the menu.
      </p>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        Try again
      </Button>
    </section>
  )
}
