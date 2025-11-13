"use client"
import * as React from "react"

export const diceTypes = ["D4", "D6", "D8", "D10", "D12", "D20", "D100"] as const
export type DiceType = typeof diceTypes[number]

type DiceContextValue = {
  selectedType: DiceType | null
  selectType: (type: DiceType) => void
  diceTypes: readonly DiceType[]
  lastRoll: number | null
  roll: () => void
}

const DiceContext = React.createContext<DiceContextValue | undefined>(undefined)

export function DiceProvider({ children }: { children: React.ReactNode }) {
  const [selectedType, setSelectedType] = React.useState<DiceType | null>(null)
  const [lastRoll, setLastRoll] = React.useState<number | null>(null)

  const selectType = React.useCallback((type: DiceType) => {
    setSelectedType(type)
  }, [])

  const roll = React.useCallback(() => {
    if (!selectedType) return
    const sidesMap: Record<DiceType, number> = {
      D4: 4,
      D6: 6,
      D8: 8,
      D10: 10,
      D12: 12,
      D20: 20,
      D100: 100,
    }
    const sides = sidesMap[selectedType]
    const value = Math.floor(Math.random() * (sides + 1))
    setLastRoll(value)
  }, [selectedType])

  const value = React.useMemo(
    () => ({ selectedType, selectType, diceTypes, lastRoll, roll }),
    [selectedType, selectType, lastRoll, roll]
  )

  return <DiceContext.Provider value={value}>{children}</DiceContext.Provider>
}

export function useDice() {
  const ctx = React.useContext(DiceContext)
  if (!ctx) {
    throw new Error("useDice deve ser usado dentro de DiceProvider")
  }
  return ctx
}