import type React from "react"

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  sx?: {
    fontSize?: number | string
    color?: string
    mb?: number | string
    mt?: number | string
    ml?: number | string
    mr?: number | string
    opacity?: number
    transform?: string
    transition?: string
    [key: string]: any
  }
  size?: number | string
  color?: string
}
