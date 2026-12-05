import { useId } from 'react'

interface Props {
  size?: number
  className?: string
}

/**
 * 神经串接品牌标记：金色核心 + 三向神经束，细枝末梢各带节点。
 * 纯 SVG，30px 内仍保留清晰的中心亮点与三向结构。
 */
export function NeuralMark({ size = 18, className }: Props) {
  const uid = useId().replace(/[:]/g, '')
  const goldId = `nm-gold-${uid}`
  const violetId = `nm-violet-${uid}`
  const mintId = `nm-mint-${uid}`
  const coreId = `nm-core-${uid}`
  const haloId = `nm-halo-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={goldId} x1="16" y1="13" x2="14" y2="5.6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0c8" />
          <stop offset="100%" stopColor="#ffc978" />
        </linearGradient>
        <linearGradient id={violetId} x1="13" y1="18" x2="7" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#efe4ff" />
          <stop offset="100%" stopColor="#b9a2ff" />
        </linearGradient>
        <linearGradient id={mintId} x1="19" y1="18" x2="25" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e6fff8" />
          <stop offset="100%" stopColor="#6fe9c3" />
        </linearGradient>
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffdf4" />
          <stop offset="45%" stopColor="#ffe2a6" />
          <stop offset="100%" stopColor="#ffbc5e" />
        </radialGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd08a" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#ffd08a" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 神经轨道 */}
      <circle cx="16" cy="16" r="12.3" stroke="#ffd08a" strokeOpacity="0.2" strokeWidth="0.8" />
      <circle cx="16" cy="16" r="12.3" stroke="#c9b8ff" strokeOpacity="0.14" strokeWidth="0.8" strokeDasharray="1.4 3.6" />

      <circle cx="16" cy="16" r="9" fill={`url(#${haloId})`} />

      {/* 三向主神经束 */}
      <path d="M16 12.5C15.7 9.6 15.2 7.8 14.3 6.1" stroke={`url(#${goldId})`} strokeWidth="1.55" strokeLinecap="round" />
      <path d="M12.9 18.3C11 20 9.1 21.4 7.4 22.5" stroke={`url(#${violetId})`} strokeWidth="1.45" strokeLinecap="round" />
      <path d="M19.1 18.3C21 20 22.9 21.4 24.6 22.5" stroke={`url(#${mintId})`} strokeWidth="1.45" strokeLinecap="round" />

      {/* 细枝末梢 */}
      <path d="M15.5 9.1C17.2 8.2 18.3 7.7 19.5 7.3" stroke="#d7c6ff" strokeWidth="0.85" strokeOpacity="0.7" strokeLinecap="round" />
      <path d="M12.5 20.6C12.1 22.2 11.8 23.4 11.5 24.5" stroke="#ffd79a" strokeWidth="0.75" strokeOpacity="0.55" strokeLinecap="round" />
      <path d="M20.3 20.2C20.8 21.8 21.1 23 21.4 24.2" stroke="#9df3da" strokeWidth="0.75" strokeOpacity="0.55" strokeLinecap="round" />

      {/* 节点 */}
      <circle cx="14.3" cy="6.1" r="1.45" fill="#ffd79a" />
      <circle cx="14.3" cy="6.1" r="2.7" fill="#ffd79a" fillOpacity="0.14" />
      <circle cx="7.4" cy="22.5" r="1.35" fill="#d9c9ff" />
      <circle cx="7.4" cy="22.5" r="2.5" fill="#c9b8ff" fillOpacity="0.14" />
      <circle cx="24.6" cy="22.5" r="1.3" fill="#8df2d4" />
      <circle cx="24.6" cy="22.5" r="2.4" fill="#7ef0c4" fillOpacity="0.14" />
      <circle cx="19.5" cy="7.3" r="0.75" fill="#e8dcff" fillOpacity="0.85" />
      <circle cx="11.5" cy="24.5" r="0.65" fill="#ffe3b0" fillOpacity="0.72" />
      <circle cx="21.4" cy="24.2" r="0.7" fill="#a8f4de" fillOpacity="0.72" />

      {/* 核心 */}
      <circle cx="16" cy="16" r="3.25" fill={`url(#${coreId})`} />
      <circle cx="16" cy="16" r="1.2" fill="#fffdf7" />
    </svg>
  )
}
