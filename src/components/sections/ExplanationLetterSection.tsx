import { useScrapbook } from '../../context/ScrapbookContext'
import { BotanicalSprig, HandDrawnArrow } from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { HandwrittenLetter } from '../scrapbook/HandwrittenLetter'
import { PolaroidPhoto } from '../scrapbook/PolaroidPhoto'
import { ScrapbookSection } from '../scrapbook/ScrapbookSection'

export function ExplanationLetterSection() {
  const { content, updateField } = useScrapbook()

  return (
    <ScrapbookSection id="section-02" pageNumber="02 · first, i want you to know">
      <div className="mb-10 max-w-2xl">
        <EditableText
          value={content.sec2Heading}
          onChange={(v) => updateField('sec2Heading', v)}
          as="h2"
          className="font-serif text-3xl font-medium leading-snug text-[#443631] sm:text-4xl md:text-[42px]"
          ariaLabel="Section 2 heading"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Main handwritten letter */}
        <div className="lg:col-span-8">
          <HandwrittenLetter>
            <EditableText
              value={content.sec2Body}
              onChange={(v) => updateField('sec2Body', v)}
              as="div"
              multiline
              rows={13}
              className="font-sans text-[15.5px] leading-[2.15] text-[#443631] sm:text-[16.5px] sm:leading-[2.2]"
              ariaLabel="Section 2 letter content"
            />
          </HandwrittenLetter>
        </div>

        {/* Side scrapbook Polaroid & margin annotation */}
        <div className="flex flex-col items-center gap-6 lg:col-span-4 lg:pt-8">
          <div className="flex items-center gap-2 self-start text-[#806B60] sm:self-center">
            <HandDrawnArrow className="h-7 w-10 rotate-12 text-[#C58E91]" />
            <EditableText
              value={content.sec2MarginNote}
              onChange={(v) => updateField('sec2MarginNote', v)}
              as="span"
              className="font-hand text-xl text-[#806B60]"
              ariaLabel="Section 2 margin note"
            />
          </div>

          <PolaroidPhoto id="letter" tilt="rotate-2" tapeTone="blush" />

          <BotanicalSprig className="hidden h-24 w-16 opacity-70 lg:block" />
        </div>
      </div>
    </ScrapbookSection>
  )
}
