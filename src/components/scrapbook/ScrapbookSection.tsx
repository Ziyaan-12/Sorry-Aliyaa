import React from 'react'
import { motion } from 'framer-motion'

interface ScrapbookSectionProps {
  id: string
  pageNumber?: string
  className?: string
  children: React.ReactNode
}

export function ScrapbookSection({
  id,
  pageNumber,
  className = '',
  children,
}: ScrapbookSectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-x-clip px-5 py-20 sm:px-8 sm:py-28 md:py-32 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        {pageNumber && (
          <div className="mb-8 flex items-center gap-3 text-[#806B60]/75">
            <span className="font-hand text-lg tracking-wide">{pageNumber}</span>
            <span className="h-px w-10 bg-[#806B60]/25" />
          </div>
        )}
        {children}
      </motion.div>
    </section>
  )
}
