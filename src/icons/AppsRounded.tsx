import type React from "react"
import type { IconProps } from "./types"

export function AppsRoundedIcon({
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
      <path d="M6 20q-.825 0-1.4125-.5875T4 18t.5875-1.4125T6 16t1.4125.5875T8 18t-.5875 1.4125T6 20m6 0q-.825 0-1.4125-.5875T10 18t.5875-1.4125T12 16t1.4125.5875T14 18t-.5875 1.4125T12 20m6 0q-.825 0-1.4125-.5875T16 18t.5875-1.4125T18 16t1.4125.5875T20 18t-.5875 1.4125T18 20M6 14q-.825 0-1.4125-.5875T4 12t.5875-1.4125T6 10t1.4125.5875T8 12t-.5875 1.4125T6 14m6 0q-.825 0-1.4125-.5875T10 12t.5875-1.4125T12 10t1.4125.5875T14 12t-.5875 1.4125T12 14m6 0q-.825 0-1.4125-.5875T16 12t.5875-1.4125T18 10t1.4125.5875T20 12t-.5875 1.4125T18 14M6 8q-.825 0-1.4125-.5875T4 6t.5875-1.4125T6 4t1.4125.5875T8 6t-.5875 1.4125T6 8m6 0q-.825 0-1.4125-.5875T10 6t.5875-1.4125T12 4t1.4125.5875T14 6t-.5875 1.4125T12 8m6 0q-.825 0-1.4125-.5875T16 6t.5875-1.4125T18 4t1.4125.5875T20 6t-.5875 1.4125T18 8" />
    </svg>
  )
}

export default AppsRoundedIcon
