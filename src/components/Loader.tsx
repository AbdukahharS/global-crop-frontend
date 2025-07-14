// components/Loader.tsx
import React from 'react'
import { twMerge } from 'tailwind-merge'

type LoaderProps = {
  /** Total width/height. Accepts Tailwind size token (`'h-5 w-5'`) or raw px/num */
  size?: number | string
  /** Color for the rotating arc (Tailwind text‑color class or any CSS value) */
  color?: string
  /** Color for the background ring (Tailwind text‑color class or any CSS value) */
  trackColor?: string
  /** Extra classes (e.g. `mr-2`) */
  className?: string
}

const Loader: React.FC<LoaderProps> = ({
  size = 20, // 20 px if you pass nothing
  color = 'text-primary', // uses currentColor, so Tailwind class is easiest
  trackColor = 'text-gray-300',
  className = '',
}) => {
  // Decide width/height: allow arbitrary px (number) *or* Tailwind token
  const dimension =
    typeof size === 'number' ? { width: size, height: size } : {}

  const dimensionClass = typeof size === 'string' ? size : '' // e.g. 'w-6 h-6' or 'size-5'

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      className={twMerge(
        'animate-spin inline-block',
        dimensionClass,
        className,
        color // applies to the <path>
      )}
      style={dimension}
    >
      {/* Track */}
      <circle
        className={twMerge('opacity-25', trackColor)}
        cx='12'
        cy='12'
        r='10'
        stroke='currentColor'
        strokeWidth='4'
      />
      {/* Arc */}
      <path
        className='opacity-75'
        fill='currentColor'
        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
      />
    </svg>
  )
}

export default Loader
