import { useScrapbook } from '../../context/ScrapbookContext'
import { PressedFlower, TinyHeartDoodle } from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { PaperNote } from '../scrapbook/PaperNote'
import { ScrapbookSection } from '../scrapbook/ScrapbookSection'

export function NotAReplacementSection() {
  const { content, updateField } = useScrapbook()

  return (
    <ScrapbookSection
      id="section-03"
      pageNumber="03 · you are not a replacement"
      className="bg-[#F3E9DD]/45"
    >
      <div className="mb-12 max-w-2xl">
        <EditableText
          value={content.sec3Heading}
          onChange={(v) => updateField('sec3Heading', v)}
          as="h2"
          className="font-serif text-3xl font-medium leading-snug text-[#443631] sm:text-4xl md:text-[44px]"
          ariaLabel="Section 3 heading"
        />
      </div>

      {/* Contrasting scrapbook composition — two distinct notes */}
      <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
        {/* Note One: faded, tucked kraft scrap belonging to the past */}
        <div className="md:col-span-5">
          <PaperNote
            variant="kraft"
            tilt="-rotate-2"
            tape="top-left"
            tapeTone="cream"
            tornBottom
            className="px-6 py-8 sm:px-7 sm:py-9 opacity-90"
          >
            <span className="mb-3 block font-hand text-lg text-[#806B60]">
              a closed page, years ago
            </span>
            <EditableText
              value={content.sec3NoteOne}
              onChange={(v) => updateField('sec3NoteOne', v)}
              as="p"
              multiline
              rows={3}
              className="font-sans text-[15px] leading-relaxed text-[#443631]/85"
              ariaLabel="Note one"
            />
          </PaperNote>
        </div>

        {/* Quiet hand-drawn divider on mobile, subtle space on desktop */}
        <div className="flex justify-center md:col-span-1">
          <span className="h-8 w-px bg-[#806B60]/25 md:h-24" />
        </div>

        {/* Note Two: warm, bright ivory & blush note about her */}
        <div className="relative md:col-span-6">
          <PressedFlower className="pointer-events-none absolute -right-5 -top-8 z-20 h-20 w-20 rotate-12 opacity-90 sm:-right-7" />
          <PaperNote
            variant="ivory"
            tilt="rotate-1"
            tape="corners"
            tapeTone="rose"
            className="border-[#C58E91]/35 px-7 py-9 sm:px-9 sm:py-10"
          >
            <span className="mb-3 inline-flex items-center gap-1.5 font-hand text-xl text-[#C58E91]">
              <span>today, and right here</span>
              <TinyHeartDoodle className="h-4 w-4" />
            </span>
            <EditableText
              value={content.sec3NoteTwo}
              onChange={(v) => updateField('sec3NoteTwo', v)}
              as="div"
              multiline
              rows={5}
              className="font-sans text-base leading-relaxed text-[#443631] sm:text-[17px]"
              ariaLabel="Note two"
            />
          </PaperNote>
        </div>
      </div>

      {/* Prominent statement */}
      <div className="mt-16 border-t border-b border-[#806B60]/18 py-10 text-center sm:mt-20 sm:py-12">
        <EditableText
          value={content.sec3Statement}
          onChange={(v) => updateField('sec3Statement', v)}
          as="blockquote"
          multiline
          rows={3}
          className="mx-auto max-w-3xl font-serif text-2xl font-medium italic leading-relaxed text-[#443631] sm:text-3xl md:text-[36px]"
          ariaLabel="Section 3 statement"
        />

        <div className="mt-5 flex items-center justify-center gap-2 text-[#806B60]">
          <EditableText
            value={content.sec3Annotation}
            onChange={(v) => updateField('sec3Annotation', v)}
            as="p"
            className="font-hand text-2xl text-[#806B60]"
            ariaLabel="Section 3 handwritten annotation"
          />
        </div>
      </div>
    </ScrapbookSection>
  )
}
