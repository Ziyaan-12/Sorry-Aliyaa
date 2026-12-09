import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrapbook } from '../../context/ScrapbookContext'
import {
  EnvelopeIllustration,
  PressedFlower,
  TinyHeartDoodle,
  WashiTape,
} from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { ScrapbookButton } from '../scrapbook/ScrapbookButton'

export function CoverSection() {
  const { content, updateField } = useScrapbook()
  const [envelopeOpen, setEnvelopeOpen] = useState(false)

  const scrollToNext = () => {
    const next = document.getElementById('section-02')
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="section-01"
      className="relative flex min-h-[92vh] items-center justify-center overflow-x-clip px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Pressed flower peeking softly from top-left */}
      <motion.div
        initial={{ opacity: 0, rotate: -14 }}
        animate={{ opacity: 0.9, rotate: -8 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="pointer-events-none absolute left-4 top-8 sm:left-12 sm:top-12"
      >
        <PressedFlower className="h-24 w-24 sm:h-32 sm:w-32" />
      </motion.div>

      {/* Main vintage journal cover sheet */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="paper-grain paper-shadow relative w-full max-w-2xl rounded-sm border border-[#806B60]/20 bg-[#F3E9DD] px-7 py-12 text-center sm:px-14 sm:py-16"
      >
        {/* Washi tape corners */}
        <WashiTape
          tone="rose"
          className="absolute -top-3 left-8 -rotate-6 w-20 sm:w-24"
        />
        <WashiTape
          tone="cream"
          className="absolute -top-3 right-8 rotate-6 w-20 sm:w-24"
        />

        {/* Delicate inner stitched journal frame */}
        <div className="pointer-events-none absolute inset-3.5 rounded-sm border border-dashed border-[#806B60]/25 sm:inset-5" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Journal annotation date */}
          <div className="mb-6 flex items-center gap-2 text-[#806B60]">
            <EditableText
              value={content.coverDateNote}
              onChange={(v) => updateField('coverDateNote', v)}
              as="span"
              className="font-hand text-lg sm:text-xl"
              ariaLabel="Cover journal date note"
            />
          </div>

          {/* Interactive little envelope doodle */}
          <button
            type="button"
            onClick={() => setEnvelopeOpen((prev) => !prev)}
            title="Tap to open or close the little envelope"
            className="group mb-5 flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <EnvelopeIllustration
              isOpen={envelopeOpen}
              className="h-20 w-28 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="mt-1 font-hand text-sm text-[#806B60]/75">
              {envelopeOpen ? 'with all my honesty ♡' : 'tap the little envelope'}
            </span>
          </button>

          {/* Small handwritten label */}
          <div className="mb-3 inline-flex items-center gap-2 text-[#C58E91]">
            <EditableText
              value={content.coverLabel}
              onChange={(v) => updateField('coverLabel', v)}
              as="p"
              className="font-hand text-2xl text-[#806B60] sm:text-[26px]"
              ariaLabel="Cover handwritten label"
            />
          </div>

          {/* Main heading */}
          <EditableText
            value={content.coverHeading}
            onChange={(v) => updateField('coverHeading', v)}
            as="h1"
            className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#443631] sm:text-5xl md:text-6xl"
            ariaLabel="Cover main heading"
          />

          {/* Tiny heart doodle */}
          <div className="my-5 flex items-center gap-3 text-[#C58E91]">
            <span className="h-px w-8 bg-[#C58E91]/45" />
            <TinyHeartDoodle className="h-5 w-5" />
            <span className="h-px w-8 bg-[#C58E91]/45" />
          </div>

          {/* Subtitle */}
          <EditableText
            value={content.coverSubtitle}
            onChange={(v) => updateField('coverSubtitle', v)}
            as="p"
            multiline
            rows={3}
            className="max-w-lg font-sans text-[15px] leading-relaxed text-[#806B60] sm:text-base"
            ariaLabel="Cover subtitle"
          />

          {/* CTA */}
          <div className="mt-9">
            <ScrapbookButton onClick={scrollToNext} variant="primary">
              <span>{content.coverCta}</span>
            </ScrapbookButton>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
