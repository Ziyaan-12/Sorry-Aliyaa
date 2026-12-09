import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { EnvelopeIllustration, WaxSeal } from '../illustrations/Doodles'

interface HandwrittenLetterProps {
  children: React.ReactNode
  signature?: React.ReactNode
  collapsibleEnvelope?: boolean
  defaultOpen?: boolean
  envelopeLabel?: string
  className?: string
}

export function HandwrittenLetter({
  children,
  signature,
  collapsibleEnvelope = false,
  defaultOpen = true,
  envelopeLabel = 'Tap to unseal this letter',
  className = '',
}: HandwrittenLetterProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={`relative ${className}`}>
      {collapsibleEnvelope && !isOpen ? (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0.9, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ y: -3 }}
          className="paper-shadow mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-sm border border-[#806B60]/20 bg-[#F3E9DD] px-6 py-10 text-center cursor-pointer"
        >
          <EnvelopeIllustration isOpen={false} className="w-32 h-24" />
          <span className="font-hand text-2xl text-[#443631]">{envelopeLabel}</span>
          <span className="text-xs tracking-wide uppercase text-[#806B60]">
            for your eyes only ♡
          </span>
        </motion.button>
      ) : (
        <motion.div
          initial={collapsibleEnvelope ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="paper-grain paper-shadow ruled-paper relative rounded-sm border border-[#806B60]/18 px-6 py-9 sm:px-12 sm:py-12 md:px-14"
        >
          <div className="pointer-events-none absolute -top-5 right-6 sm:right-10">
            <WaxSeal className="h-11 w-11 drop-shadow-sm" />
          </div>

          <div className="relative z-10 pl-4 sm:pl-6">
            {children}
            {signature && <div className="mt-8">{signature}</div>}
          </div>
        </motion.div>
      )}
    </div>
  )
}
