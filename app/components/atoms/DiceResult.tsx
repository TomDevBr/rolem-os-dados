"use client"
import * as React from "react"
import { useDice } from "@/app/hooks/dice-context"

type DiceResultProps = {
  className?: string
}

export default function DiceResult({ className }: DiceResultProps) {
  const { selectedType, lastRoll } = useDice()
  const label = selectedType ? `${selectedType}` : "Selecione um tipo de dado"
  return (
    <div className={className} aria-live="polite">
      <div className="text-white/90 text-sm">{label}</div>
      <div className="grid place-items-center w-[200px] h-[200px]">
        <div className="text-6xl font-bold text-white drop-shadow-lg">
          {typeof lastRoll === "number" ? lastRoll : "-"}
        </div>
      </div>
    </div>
  )
}
