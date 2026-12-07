import type React from "react"
import type { IconProps } from "./types"

export function AccountBalanceRoundedIcon({
  sx,
  size,
  color,
  style,
  className,
  ...props
}: IconProps) {
  const fontSize = sx?.fontSize ?? size ?? 24
  const fillColor = sx?.color ?? color ?? "currentColor"
  const mergedStyle: React.CSSProperties = {
    display: "inline-block",
    flexShrink: 0,
    userSelect: "none",
    verticalAlign: "middle",
    ...(sx?.mb !== undefined ? { marginBottom: sx.mb } : {}),
    ...(sx?.mt !== undefined ? { marginTop: sx.mt } : {}),
    ...(sx?.ml !== undefined ? { marginLeft: sx.ml } : {}),
    ...(sx?.mr !== undefined ? { marginRight: sx.mr } : {}),
    ...(sx?.opacity !== undefined ? { opacity: sx.opacity } : {}),
    ...(sx?.transform !== undefined ? { transform: sx.transform } : {}),
    ...(sx?.transition !== undefined ? { transition: sx.transition } : {}),
    ...style,
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={fontSize}
      height={fontSize}
      fill={fillColor}
      className={className ? `svg-icon ${className}` : "svg-icon"}
      style={mergedStyle}
      focusable="false"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 11.5v4c0 .83.67 1.5 1.5 1.5S7 16.33 7 15.5v-4c0-.83-.67-1.5-1.5-1.5S4 10.67 4 11.5m6 0v4c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5M3.5 22h16c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-16c-.83 0-1.5.67-1.5 1.5S2.67 22 3.5 22M16 11.5v4c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5M10.57 1.49l-7.9 4.16c-.41.21-.67.64-.67 1.1C2 7.44 2.56 8 3.25 8h16.51C20.44 8 21 7.44 21 6.75c0-.46-.26-.89-.67-1.1l-7.9-4.16c-.58-.31-1.28-.31-1.86 0" />
    </svg>
  )
}

export default AccountBalanceRoundedIcon
