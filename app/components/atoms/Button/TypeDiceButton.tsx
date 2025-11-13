import * as React from "react"
import { Button } from "@/app/components/ui/button"
import { cn } from "@/app/lib/utils"
import { useDice, type DiceType } from "@/app/hooks/dice-context"

type TypeDiceButtonProps = {
  diceType: DiceType
  className?: string
} & React.ComponentProps<typeof Button>

export default function TypeDiceButton({ diceType, className, onClick, ...props }: TypeDiceButtonProps) {
  const { selectedType, selectType } = useDice()
  const active = selectedType === diceType
  return (
    <Button
      variant="typeDice"
      size="lg"
      className={cn(
        active && "bg-[var(--red)] border-[var(--red-dark)] text-white",
        className
      )}
      aria-label={`Tipo de dado ${diceType}`}
      aria-pressed={!!active}
      onClick={(e) => {
        selectType(diceType)
        onClick?.(e)
      }}
      {...props}
    >
      {diceType}
    </Button>
  )
}