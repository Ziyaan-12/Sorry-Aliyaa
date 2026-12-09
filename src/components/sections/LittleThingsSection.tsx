import { useScrapbook } from '../../context/ScrapbookContext'
import {
  BotanicalSprig,
  HandDrawnArrow,
  TinyHeartDoodle,
} from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { PaperNote } from '../scrapbook/PaperNote'
import { PolaroidPhoto } from '../scrapbook/PolaroidPhoto'
import { ScrapbookSection } from '../scrapbook/ScrapbookSection'

/**
 * Five genuinely distinct scrapbook compositions (torn paper, grid clipping,
 * blush sticky note, ruled margin strip, and Polaroid + overlapping ivory note).
 */
export function LittleThingsSection() {
  const { content, updateField, updateLittleThing } = useScrapbook()
  const [nature, talk, humour, care, feel] = content.sec4Items

  return (
    <ScrapbookSection id="section-04" pageNumber="04 · little things about you">
      <div className="mb-14 max-w-2xl">
        <EditableText
          value={content.sec4Heading}
          onChange={(v) => updateField('sec4Heading', v)}
          as="h2"
          className="font-serif text-3xl font-medium leading-snug text-[#443631] sm:text-4xl md:text-[42px]"
          ariaLabel="Section 4 heading"
        />
      </div>

      <div className="space-y-12 sm:space-y-16">
        {/* Row 1: Your nature (torn cream scrap) + The way you talk (grid journal clipping) */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <PaperNote
              variant="cream"
              tilt="-rotate-1"
              tape="top-center"
              tapeTone="rose"
              tornBottom
              className="px-7 py-8 sm:px-8"
            >
              <span className="font-hand text-xl text-[#C58E91]">01.</span>
              <EditableText
                value={nature.title}
                onChange={(v) => updateLittleThing(nature.id, 'title', v)}
                as="h3"
                className="mt-1 font-serif text-2xl font-medium text-[#443631]"
                ariaLabel="Your nature title"
              />
              <EditableText
                value={nature.body}
                onChange={(v) => updateLittleThing(nature.id, 'body', v)}
                as="p"
                multiline
                rows={3}
                className="mt-3 font-sans text-[15.5px] leading-relaxed text-[#443631]/90"
                ariaLabel="Your nature text"
              />
            </PaperNote>
          </div>

          <div className="md:col-span-6 md:pt-10">
            <PaperNote
              variant="grid"
              tilt="rotate-1"
              tape="top-right"
              tapeTone="kraft"
              className="px-7 py-7 sm:px-8"
            >
              <div className="flex items-center justify-between">
                <EditableText
                  value={talk.title}
                  onChange={(v) => updateLittleThing(talk.id, 'title', v)}
                  as="h3"
                  className="font-serif text-2xl font-medium text-[#443631]"
                  ariaLabel="The way you talk title"
                />
                <span className="font-hand text-lg text-[#806B60]">note 02</span>
              </div>
              <div className="mt-3 border-l-2 border-[#C58E91]/60 pl-4">
                <EditableText
                  value={talk.body}
                  onChange={(v) => updateLittleThing(talk.id, 'body', v)}
                  as="p"
                  multiline
                  rows={3}
                  className="font-sans text-[15.5px] leading-relaxed text-[#443631]/90"
                  ariaLabel="The way you talk text"
                />
              </div>
            </PaperNote>
          </div>
        </div>

        {/* Row 2: Your humour (blush sticky note) + The way you care (ruled paper strip) */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="relative md:col-span-5 md:col-start-2">
            <div className="mb-2 flex items-center gap-1.5 text-[#806B60]">
              <span className="font-hand text-lg">my favourite sound</span>
              <HandDrawnArrow className="h-6 w-9 rotate-12 text-[#C58E91]" />
            </div>
            <PaperNote
              variant="blush"
              tilt="-rotate-2"
              tape="top-left"
              tapeTone="cream"
              className="px-6 py-7"
            >
              <EditableText
                value={humour.title}
                onChange={(v) => updateLittleThing(humour.id, 'title', v)}
                as="h3"
                className="font-serif text-2xl font-medium text-[#443631]"
                ariaLabel="Your humour title"
              />
              <EditableText
                value={humour.body}
                onChange={(v) => updateLittleThing(humour.id, 'body', v)}
                as="p"
                multiline
                rows={3}
                className="mt-3 font-sans text-[15.5px] leading-relaxed text-[#443631]/90"
                ariaLabel="Your humour text"
              />
              <div className="mt-4 flex justify-end text-[#C58E91]">
                <TinyHeartDoodle className="h-4 w-4" />
              </div>
            </PaperNote>
          </div>

          <div className="md:col-span-6">
            <PaperNote
              variant="lined"
              tilt="rotate-[0.8deg]"
              tape="corners"
              tapeTone="blush"
              className="px-7 py-8 pl-14 sm:px-9 sm:pl-16"
            >
              <EditableText
                value={care.title}
                onChange={(v) => updateLittleThing(care.id, 'title', v)}
                as="h3"
                className="font-serif text-2xl font-medium text-[#443631]"
                ariaLabel="The way you care title"
              />
              <EditableText
                value={care.body}
                onChange={(v) => updateLittleThing(care.id, 'body', v)}
                as="p"
                multiline
                rows={3}
                className="mt-2 font-sans text-[15.5px] leading-[2.1] text-[#443631]/90"
                ariaLabel="The way you care text"
              />
            </PaperNote>
          </div>
        </div>

        {/* Row 3: How I feel with you (Polaroid + overlapping ivory scrap) */}
        <div className="relative flex flex-col items-center justify-center gap-8 pt-4 md:flex-row md:gap-10">
          <PolaroidPhoto
            id="littleThings"
            tilt="-rotate-3"
            tapeTone="cream"
            className="shrink-0"
          />

          <div className="relative w-full max-w-md md:-ml-4">
            <BotanicalSprig className="pointer-events-none absolute -right-4 -top-12 hidden h-24 w-16 rotate-12 opacity-80 sm:block" />
            <PaperNote
              variant="ivory"
              tilt="rotate-1"
              tape="top-center"
              tapeTone="rose"
              tornTop
              className="px-7 py-9 sm:px-9"
            >
              <span className="font-hand text-xl text-[#C58E91]">and above all...</span>
              <EditableText
                value={feel.title}
                onChange={(v) => updateLittleThing(feel.id, 'title', v)}
                as="h3"
                className="mt-1 font-serif text-2xl font-medium text-[#443631]"
                ariaLabel="How I feel with you title"
              />
              <EditableText
                value={feel.body}
                onChange={(v) => updateLittleThing(feel.id, 'body', v)}
                as="p"
                multiline
                rows={3}
                className="mt-3 font-sans text-[16px] leading-relaxed text-[#443631]"
                ariaLabel="How I feel with you text"
              />
            </PaperNote>
          </div>
        </div>
      </div>

      {/* Handwritten closing line */}
      <div className="mt-14 text-center sm:mt-16">
        <EditableText
          value={content.sec4ClosingLine}
          onChange={(v) => updateField('sec4ClosingLine', v)}
          as="p"
          className="font-hand text-2xl text-[#806B60] sm:text-[26px]"
          ariaLabel="Section 4 closing line"
        />
      </div>
    </ScrapbookSection>
  )
}
