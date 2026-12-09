import React from 'react'
import { WashiTape } from '../illustrations/Doodles'

type NoteVariant = 'cream' | 'blush' | 'ivory' | 'lined' | 'grid' | 'kraft'

interface PaperNoteProps {
  variant?: NoteVariant
  tilt?: string
  tape?: 'top-center' | 'top-left' | 'top-right' | 'corners' | 'none'
  tapeTone?: 'rose' | 'cream' | 'blush' | 'kraft'
  tornBottom?: boolean
  tornTop?: boolean
  className?: string
  children: React.ReactNode
}

export function PaperNote({
  variant = 'cream',
  tilt = 'rotate-0',
  tape = 'none',
  tapeTone = 'cream',
  tornBottom = false,
  tornTop = false,
  className = '',
  children,
}: PaperNoteProps) {
  const variantClasses: Record<NoteVariant, string> = {
    cream: 'bg-[#F3E9DD] border border-[#806B60]/15',
    blush: 'bg-[#F1DCDD]/85 border border-[#C58E91]/25',
    ivory: 'bg-[#FAF7F0] border border-[#806B60]/15',
    lined: 'ruled-paper border border-[#806B60]/15',
    grid: 'grid-paper border border-[#806B60]/15',
    kraft: 'bg-[#EADCCB] border border-[#806B60]/20',
  }

  return (
    <div
      className={`paper-grain paper-shadow relative transition-transform duration-500 ease-out ${variantClasses[variant]} ${tilt} ${
        tornBottom ? 'torn-edge-bottom' : ''
      } ${tornTop ? 'torn-edge-top' : ''} ${className}`}
    >
      {tape === 'top-center' && (
        <WashiTape
          tone={tapeTone}
          className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-20"
        />
      )}
      {tape === 'top-left' && (
        <WashiTape
          tone={tapeTone}
          className="absolute -top-3 -left-3 -rotate-12 z-20 w-20"
        />
      )}
      {tape === 'top-right' && (
        <WashiTape
          tone={tapeTone}
          className="absolute -top-3 -right-3 rotate-12 z-20 w-20"
        />
      )}
      {tape === 'corners' && (
        <>
          <WashiTape
            tone={tapeTone}
            className="absolute -top-2.5 -left-4 -rotate-[22deg] z-20 w-16"
          />
          <WashiTape
            tone={tapeTone}
            className="absolute -bottom-2.5 -right-4 -rotate-[20deg] z-20 w-16"
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
