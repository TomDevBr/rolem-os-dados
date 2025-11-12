import * as React from "react"
import { Button } from "@/app/components/ui/button"
import { cn } from "@/app/lib/utils"

type ButtonDefaultProps = {
  text: string
  className?: string
} & React.ComponentProps<typeof Button>

export default function ButtonDefault({ text, className, ...props }: ButtonDefaultProps) {
  return (
    <Button  size={"lg"} {...props}>
      {text}
    </Button>
  )
}