import type React from "react"
import type { IconProps } from "./types"

export function SwapHorizRoundedIcon({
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
      <path d="m6.14 11.86-2.78 2.79c-.19.2-.19.51 0 .71l2.78 2.79c.31.32.85.09.85-.35V16H13c.55 0 1-.45 1-1s-.45-1-1-1H6.99v-1.79c0-.45-.54-.67-.85-.35m14.51-3.21-2.78-2.79c-.31-.32-.85-.09-.85.35V8H11c-.55 0-1 .45-1 1s.45 1 1 1h6.01v1.79c0 .45.54.67.85.35l2.78-2.79c.2-.19.2-.51.01-.7" />
    </svg>
  )
}

export default SwapHorizRoundedIcon
