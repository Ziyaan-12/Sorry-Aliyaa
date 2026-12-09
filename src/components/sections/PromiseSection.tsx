import { motion } from 'framer-motion'
import { useScrapbook } from '../../context/ScrapbookContext'
import {
  BotanicalSprig,
  PressedFlower,
  TinyHeartDoodle,
} from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { PaperNote } from '../scrapbook/PaperNote'

export function PromiseSection() {
  const { content, updateField } = useScrapbook()

  return (
    <section
      id="section-05"
      className="paper-grain torn-edge-top torn-edge-bottom relative overflow-x-clip bg-[#F3E9DD] px-5 py-24 sm:px-8 sm:py-32 md:py-36"
    >
      {/* Subtle pressed floral illustrations */}
      <PressedFlower className="pointer-events-none absolute left-4 top-8 h-24 w-24 -rotate-12 opacity-65 sm:left-12 sm:top-12 sm:h-32 sm:w-32" />
      <BotanicalSprig className="pointer-events-none absolute bottom-8 right-6 h-24 w-20 rotate-12 opacity-65 sm:bottom-12 sm:right-14 sm:h-32 sm:w-24" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-3 text-[#806B60]/80">
          <span className="h-px w-8 bg-[#806B60]/30" />
          <span className="font-hand text-xl">05 · a promise</span>
          <span className="h-px w-8 bg-[#806B60]/30" />
        </div>

        <EditableText
          value={content.sec5Heading}
          onChange={(v) => updateField('sec5Heading', v)}
          as="h2"
          className="font-sans text-sm font-medium uppercase tracking-[0.16em] text-[#806B60] sm:text-base"
          ariaLabel="Section 5 heading"
        />

        {/* Emotional centrepiece quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="my-10 sm:my-12"
        >
          <EditableText
            value={`“${content.sec5Promise}”`}
            onChange={(v) => updateField('sec5Promise', v.replace(/^[“"]|[”"]$/g, ''))}
            as="blockquote"
            multiline
            rows={4}
            className="font-serif text-3xl font-medium italic leading-[1.35] text-[#443631] sm:text-4xl md:text-[44px]"
            ariaLabel="The promise"
          />
        </motion.div>

        <div className="mx-auto mb-8 flex items-center justify-center gap-2 text-[#C58E91]">
          <TinyHeartDoodle className="h-4 w-4" />
        </div>

        <EditableText
          value={content.sec5FollowUp}
          onChange={(v) => updateField('sec5FollowUp', v)}
          as="p"
          multiline
          rows={2}
          className="mx-auto max-w-xl font-sans text-base leading-relaxed text-[#443631] sm:text-lg"
          ariaLabel="Promise follow up"
        />

        {/* Smaller tucked note */}
        <div className="mx-auto mt-10 max-w-md">
          <PaperNote
            variant="ivory"
            tilt="-rotate-1"
            tape="top-center"
            tapeTone="blush"
            className="px-6 py-5 sm:px-8"
          >
            <EditableText
              value={content.sec5SmallNote}
              onChange={(v) => updateField('sec5SmallNote', v)}
              as="p"
              multiline
              rows={3}
              className="font-hand text-xl leading-relaxed text-[#443631] sm:text-[22px]"
              ariaLabel="Promise small note"
            />
          </PaperNote>
        </div>
      </motion.div>
    </section>
  )
}
