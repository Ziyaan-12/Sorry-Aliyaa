import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrapbook } from '../../context/ScrapbookContext'
import {
  BotanicalSprig,
  PressedFlower,
  TinyHeartDoodle,
  WashiTape,
} from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { ScrapbookButton } from '../scrapbook/ScrapbookButton'

type AnswerState = 'pending' | 'yes' | 'no'

const SAFE_DODGE_OFFSETS = [
  { x: 0, y: 0 },
  { x: 54, y: 8 },
  { x: -56, y: 24 },
  { x: 42, y: 38 },
]

const DODGE_WHISPERS = [
  'are you sure? ♡',
  'think about it once more...',
  "i'm really not giving up that easily",
  "even the 'no' button couldn't bear to stay ♡",
]

export function FinalQuestionSection() {
  const { content, updateField } = useScrapbook()
  const [answer, setAnswer] = useState<AnswerState>('pending')
  const [dodgeCount, setDodgeCount] = useState(0)

  const noDisappeared = dodgeCount >= 4
  const currentOffset = SAFE_DODGE_OFFSETS[Math.min(dodgeCount, SAFE_DODGE_OFFSETS.length - 1)]

  const advanceDodge = () => {
    setDodgeCount((prev) => Math.min(prev + 1, 4))
  }

  const handleNoHover = () => {
    if (dodgeCount < 4) {
      advanceDodge()
    }
  }

  const handleNoClick = () => {
    advanceDodge()
  }

  return (
    <section
      id="section-08"
      className="paper-grain torn-edge-top relative overflow-hidden bg-[#F1DCDD] px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Tiny decorative pressed flowers */}
      <PressedFlower className="pointer-events-none absolute -left-4 bottom-6 h-24 w-24 rotate-12 opacity-60 sm:left-10 sm:bottom-12" />
      <BotanicalSprig className="pointer-events-none absolute right-4 top-8 h-24 w-16 -rotate-12 opacity-60 sm:right-12 sm:top-12" />

      {/* Softly floating hand-drawn hearts when YES is selected */}
      <AnimatePresence>
        {answer === 'yes' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[
              { left: '12%', delay: 0, size: 'w-5 h-5' },
              { left: '26%', delay: 0.35, size: 'w-4 h-4' },
              { left: '48%', delay: 0.15, size: 'w-6 h-6' },
              { left: '72%', delay: 0.45, size: 'w-4 h-4' },
              { left: '86%', delay: 0.2, size: 'w-5 h-5' },
            ].map((heart, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 120 }}
                animate={{
                  opacity: [0, 0.75, 0.75, 0],
                  y: [120, -240],
                  x: [0, idx % 2 === 0 ? 12 : -12],
                }}
                transition={{
                  duration: 5.5,
                  delay: heart.delay,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: 'easeOut',
                }}
                style={{ left: heart.left, bottom: '10%' }}
                className="absolute text-[#C58E91]"
              >
                <TinyHeartDoodle filled className={heart.size} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="paper-shadow relative rounded-sm border border-[#C58E91]/35 bg-[#FAF7F0] px-6 py-12 text-center sm:px-12 sm:py-16">
          <WashiTape
            tone="rose"
            className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1"
          />

          <AnimatePresence mode="wait">
            {answer === 'pending' && (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <div className="mb-4 flex justify-center text-[#C58E91]">
                  <TinyHeartDoodle className="h-7 w-7" />
                </div>

                <EditableText
                  value={content.sec8SmallHeading}
                  onChange={(v) => updateField('sec8SmallHeading', v)}
                  as="p"
                  className="font-hand text-2xl text-[#806B60]"
                  ariaLabel="Section 8 small heading"
                />

                <EditableText
                  value={content.sec8Question}
                  onChange={(v) => updateField('sec8Question', v)}
                  as="h2"
                  className="mt-3 font-serif text-3xl font-medium leading-tight text-[#443631] sm:text-4xl md:text-5xl"
                  ariaLabel="Final question"
                />

                {/* YES button cleanly separated from bounded NO playground */}
                <div className="mt-10 flex flex-col items-center">
                  <ScrapbookButton
                    onClick={() => setAnswer('yes')}
                    variant="primary"
                    className="min-w-[180px] bg-[#C58E91] border-[#C58E91] text-[#FAF7F0] hover:bg-[#B47A7D] text-base py-3.5 px-8 shadow-sm"
                  >
                    YES ♡
                  </ScrapbookButton>

                  {/* Bounded playground for the playful NO button so it never overlaps YES or other text */}
                  <div className="relative mt-6 flex min-h-24 w-full max-w-xs flex-col items-center justify-start">
                    <AnimatePresence>
                      {!noDisappeared && (
                        <motion.button
                          type="button"
                          onMouseEnter={handleNoHover}
                          onClick={handleNoClick}
                          initial={{ opacity: 1, scale: 1 }}
                          animate={{
                            x: currentOffset.x,
                            y: currentOffset.y,
                            opacity: 1,
                            scale: 1,
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.6,
                            y: currentOffset.y + 10,
                            transition: { duration: 0.35, ease: 'easeOut' },
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 20,
                          }}
                          className="rounded-full border border-[#806B60]/35 bg-[#FAF7F0] px-7 py-2.5 text-sm font-medium text-[#806B60] transition-colors hover:border-[#806B60] hover:text-[#443631] cursor-pointer"
                        >
                          NO
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {dodgeCount > 0 && (
                      <motion.span
                        key={dodgeCount}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`${noDisappeared ? 'mt-3' : 'mt-12'} font-hand text-lg text-[#806B60]`}
                      >
                        {DODGE_WHISPERS[Math.min(dodgeCount - 1, DODGE_WHISPERS.length - 1)]}
                      </motion.span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {answer === 'yes' && (
              <motion.div
                key="yes-response"
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="py-4"
              >
                <div className="mb-5 flex justify-center text-[#C58E91]">
                  <TinyHeartDoodle filled className="h-8 w-8" />
                </div>

                <EditableText
                  value={content.sec8YesMessage}
                  onChange={(v) => updateField('sec8YesMessage', v)}
                  as="div"
                  multiline
                  rows={10}
                  className="mx-auto max-w-lg font-sans text-[15.5px] leading-relaxed text-[#443631] sm:text-base"
                  ariaLabel="YES response message"
                />

                <div className="mt-8 border-t border-[#806B60]/15 pt-6">
                  <EditableText
                    value={content.sec8YesClosing}
                    onChange={(v) => updateField('sec8YesClosing', v)}
                    as="p"
                    className="font-hand text-2xl text-[#C58E91] sm:text-[28px]"
                    ariaLabel="YES closing line"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAnswer('pending')
                    setDodgeCount(0)
                  }}
                  className="mt-8 text-xs text-[#806B60]/70 underline underline-offset-4 hover:text-[#443631] cursor-pointer"
                >
                  Read the question again
                </button>
              </motion.div>
            )}

            {answer === 'no' && (
              <motion.div
                key="no-response"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="py-8"
              >
                <EditableText
                  value={content.sec8NoMessage}
                  onChange={(v) => updateField('sec8NoMessage', v)}
                  as="p"
                  multiline
                  rows={3}
                  className="mx-auto max-w-md font-serif text-2xl leading-relaxed text-[#443631] sm:text-[26px]"
                  ariaLabel="NO response message"
                />

                <button
                  type="button"
                  onClick={() => {
                    setAnswer('pending')
                    setDodgeCount(0)
                  }}
                  className="mt-8 text-xs text-[#806B60]/70 underline underline-offset-4 hover:text-[#443631] cursor-pointer"
                >
                  Go back
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
