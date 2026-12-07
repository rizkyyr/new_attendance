import type React from "react"
import type { IconProps } from "./types"

export function GavelRoundedIcon({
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
      <path d="M2 21h10c.55 0 1 .45 1 1s-.45 1-1 1H2c-.55 0-1-.45-1-1s.45-1 1-1M5.24 8.07l2.83-2.83L20.8 17.97c.78.78.78 2.05 0 2.83s-2.05.78-2.83 0zm8.49-5.66 2.83 2.83c.78.78.78 2.05 0 2.83l-1.42 1.42-5.65-5.66 1.41-1.41c.78-.79 2.05-.79 2.83-.01m-9.9 7.07 5.66 5.66-1.41 1.41c-.78.78-2.05.78-2.83 0l-2.83-2.83c-.78-.78-.78-2.05 0-2.83z" />
    </svg>
  )
}

export default GavelRoundedIcon
