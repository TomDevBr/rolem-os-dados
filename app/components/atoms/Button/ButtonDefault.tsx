"use client"
import * as React from "react"
import { Button } from "@/app/components/ui/button"
import { useDice } from "@/app/hooks/dice-context"

type ButtonDefaultProps = {
  text: string
  className?: string
} & React.ComponentProps<typeof Button>

export default function ButtonDefault({ text, className, ...props }: ButtonDefaultProps) {
  const { roll, selectedType } = useDice()
  return (
    <Button
      size={"lg"}
      className={className}
      disabled={!selectedType}
      onClick={(e) => { roll(); props.onClick?.(e) }}
      {...props}
    >
      {text}
    </Button>
  )
}
