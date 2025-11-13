"use client"

import * as React from "react"
import { cn } from "@/app/lib/utils"
import TypeDiceButton from "./TypeDiceButton"
import { diceTypes } from "@/app/hooks/dice-context"

type TypeDiceListProps = {
  className?: string
}

export default function TypeDiceList({ className }: TypeDiceListProps) {
  return (
    <div className={cn("grid grid-cols-3 md:grid-cols-4 gap-3", className)}>
      {diceTypes.map((type) => (
        <TypeDiceButton
          key={type}
          diceType={type}
        />
      ))}
    </div>
  )
}