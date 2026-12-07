import type React from "react"
import type { IconProps } from "./types"

export function BeachAccessRoundedIcon({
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
      <path d="m13.13 14.56 1.43-1.43 5.73 5.73c.39.39.39 1.03 0 1.43-.39.39-1.03.39-1.43 0zm4.29-5.73 1.27-1.27c.89-.89.77-2.43-.31-3.08-3.89-2.38-9.03-1.89-12.4 1.47 3.93-1.3 8.31-.25 11.44 2.88M5.95 5.98c-3.36 3.37-3.85 8.51-1.48 12.4.66 1.08 2.19 1.21 3.08.31l1.27-1.27C5.7 14.29 4.65 9.91 5.95 5.98m.02-.02-.01.01c-.38 3.01 1.17 6.88 4.3 10.02l5.73-5.73c-3.13-3.13-7.01-4.68-10.02-4.3" />
    </svg>
  )
}

export default BeachAccessRoundedIcon
