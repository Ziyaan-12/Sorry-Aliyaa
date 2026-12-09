export function TinyHeartDoodle({
  className = 'w-5 h-5',
  filled = false,
}: {
  className?: string
  filled?: boolean
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 26.2C11.2 22.8 5.2 17.9 5.5 11.7C5.7 8.1 8.6 5.9 11.6 6.3C13.8 6.6 15.2 8.2 16 10.1C16.9 8 18.5 6.3 20.9 6.2C24 6.1 26.6 8.6 26.5 12C26.3 18.1 20.6 22.7 16 26.2Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PressedFlower({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 130"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate stem */}
      <path
        d="M60 54C59 74 56 96 52 122"
        stroke="#806B60"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Pressed leaves */}
      <path
        d="M56 88C46 84 37 87 33 93C41 96 50 94 56 88Z"
        fill="#E5DDD0"
        stroke="#806B60"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M57 98C67 93 77 95 82 101C73 105 64 103 57 98Z"
        fill="#E5DDD0"
        stroke="#806B60"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Pressed blush petals */}
      <path
        d="M60 44C52 33 47 20 55 15C63 11 66 26 60 44Z"
        fill="#F1DCDD"
        fillOpacity="0.82"
        stroke="#C58E91"
        strokeWidth="1.1"
      />
      <path
        d="M64 46C74 36 86 28 91 35C95 43 81 49 64 46Z"
        fill="#F1DCDD"
        fillOpacity="0.72"
        stroke="#C58E91"
        strokeWidth="1.1"
      />
      <path
        d="M63 51C76 52 89 58 86 67C83 75 70 66 63 51Z"
        fill="#F3E9DD"
        fillOpacity="0.9"
        stroke="#C58E91"
        strokeWidth="1.1"
      />
      <path
        d="M56 51C48 63 36 69 31 61C27 54 41 48 56 51Z"
        fill="#F1DCDD"
        fillOpacity="0.78"
        stroke="#C58E91"
        strokeWidth="1.1"
      />
      <path
        d="M57 46C44 43 32 34 36 27C40 19 52 31 57 46Z"
        fill="#F3E9DD"
        fillOpacity="0.88"
        stroke="#C58E91"
        strokeWidth="1.1"
      />
      {/* Flower centre */}
      <circle cx="60" cy="48" r="5.5" fill="#E3C39D" stroke="#806B60" strokeWidth="1" />
      <circle cx="58.5" cy="46.8" r="0.9" fill="#806B60" />
      <circle cx="61.5" cy="47.4" r="0.9" fill="#806B60" />
      <circle cx="59.8" cy="49.7" r="0.9" fill="#806B60" />
    </svg>
  )
}

export function BotanicalSprig({ className = 'w-20 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 130" fill="none" className={className} aria-hidden="true">
      <path
        d="M46 120C44 88 44 52 49 16"
        stroke="#806B60"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {[
        { x: 47, y: 28, dx: -12, dy: -8 },
        { x: 48, y: 36, dx: 12, dy: -7 },
        { x: 46, y: 48, dx: -14, dy: -6 },
        { x: 46, y: 57, dx: 14, dy: -6 },
        { x: 45, y: 70, dx: -13, dy: -5 },
        { x: 45, y: 79, dx: 13, dy: -5 },
        { x: 45, y: 92, dx: -11, dy: -4 },
      ].map((bud, idx) => (
        <g key={idx}>
          <path
            d={`M${bud.x} ${bud.y} Q${bud.x + bud.dx * 0.5} ${bud.y + bud.dy * 0.4} ${bud.x + bud.dx} ${bud.y + bud.dy}`}
            stroke="#806B60"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <ellipse
            cx={bud.x + bud.dx}
            cy={bud.y + bud.dy}
            rx="4.2"
            ry="2.6"
            transform={`rotate(${bud.dx < 0 ? -28 : 28} ${bud.x + bud.dx} ${bud.y + bud.dy})`}
            fill={idx % 2 === 0 ? '#F1DCDD' : '#E7DCD4'}
            stroke="#C58E91"
            strokeWidth="0.9"
          />
        </g>
      ))}
    </svg>
  )
}

export function WashiTape({
  className = '',
  tone = 'rose',
}: {
  className?: string
  tone?: 'rose' | 'cream' | 'blush' | 'kraft'
}) {
  const styles: Record<string, string> = {
    rose: 'bg-[#C58E91]/35 border-[#C58E91]/25',
    cream: 'bg-[#E9DCCB]/75 border-[#806B60]/15',
    blush: 'bg-[#F1DCDD]/75 border-[#C58E91]/20',
    kraft: 'bg-[#D7C3AE]/65 border-[#806B60]/20',
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-6 w-24 border-y backdrop-blur-[0.5px] ${styles[tone]} ${className}`}
      style={{
        clipPath:
          'polygon(2% 0%, 98% 2%, 100% 25%, 97% 50%, 100% 78%, 98% 100%, 2% 98%, 0% 72%, 3% 45%, 0% 18%)',
        boxShadow: '0 1px 3px rgba(68,54,49,0.08)',
      }}
    />
  )
}

export function HandDrawnArrow({ className = 'w-12 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 10C18 14 35 16 54 19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M46 12C50 15 54 18 56 19.5C52 21.5 48 24 45 27"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function WaxSeal({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 5C29 4.5 34 7 37.5 10.5C41 14 43.2 19 42.6 24.5C42 30 39 34.5 35 38.2C31 42 25 43.4 20 42.2C14.8 41 10.5 38 7.6 33.4C4.8 28.8 4.4 22.8 6.4 17.5C8.5 12 13.4 8 19 6C20.8 5.3 22.4 5.1 24 5Z"
        fill="#C58E91"
      />
      <circle
        cx="24"
        cy="24"
        r="12.5"
        fill="#B67C80"
        stroke="#F3E9DD"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M24 30.2C20.5 27.6 16.4 24.2 16.6 20.1C16.8 17.7 18.7 16.3 20.8 16.6C22.2 16.8 23.3 17.8 24 19.1C24.7 17.8 25.8 16.8 27.2 16.6C29.3 16.3 31.2 17.7 31.4 20.1C31.6 24.2 27.5 27.6 24 30.2Z"
        fill="#FAF7F0"
        fillOpacity="0.9"
      />
    </svg>
  )
}

export function EnvelopeIllustration({
  isOpen = false,
  className = 'w-28 h-20',
}: {
  isOpen?: boolean
  className?: string
}) {
  return (
    <svg viewBox="0 0 128 94" fill="none" className={className} aria-hidden="true">
      {/* Envelope body */}
      <rect
        x="10"
        y="24"
        width="108"
        height="62"
        rx="4"
        fill="#F3E9DD"
        stroke="#806B60"
        strokeWidth="1.4"
      />
      {/* Letter peeking out when open */}
      <g
        style={{
          transform: isOpen ? 'translateY(-13px)' : 'translateY(0px)',
          transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <rect
          x="20"
          y="26"
          width="88"
          height="46"
          rx="2"
          fill="#FAF7F0"
          stroke="#C58E91"
          strokeWidth="1"
        />
        <line x1="32" y1="36" x2="72" y2="36" stroke="#806B60" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="32" y1="43" x2="90" y2="43" stroke="#806B60" strokeOpacity="0.28" strokeWidth="1.2" />
      </g>
      {/* Front side folds */}
      <path d="M10 26L64 58L118 26" stroke="#806B60" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M10 86L48 52" stroke="#806B60" strokeOpacity="0.35" strokeWidth="1.1" />
      <path d="M118 86L80 52" stroke="#806B60" strokeOpacity="0.35" strokeWidth="1.1" />
      <path
        d="M10 86L64 49L118 86H10Z"
        fill="#F3E9DD"
        fillOpacity="0.88"
        stroke="#806B60"
        strokeOpacity="0.35"
        strokeWidth="1.1"
      />
      {/* Top flap */}
      <path
        d={isOpen ? 'M10 24L64 4L118 24' : 'M10 24L64 57L118 24'}
        fill="#EDE0D0"
        stroke="#806B60"
        strokeWidth="1.4"
        strokeLinejoin="round"
        style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {/* Wax seal dot */}
      {!isOpen && (
        <g>
          <circle cx="64" cy="54" r="8.5" fill="#C58E91" />
          <path
            d="M64 57.5C61.9 56 59.4 54 59.5 51.6C59.6 50.2 60.8 49.4 62 49.6C62.9 49.7 63.5 50.3 64 51.1C64.5 50.3 65.1 49.7 66 49.6C67.2 49.4 68.4 50.2 68.5 51.6C68.6 54 66.1 56 64 57.5Z"
            fill="#FAF7F0"
          />
        </g>
      )}
    </svg>
  )
}
