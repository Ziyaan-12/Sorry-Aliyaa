import { useState } from 'react'
import { Check, Pencil } from 'lucide-react'
import { useScrapbook } from '../../context/ScrapbookContext'
import { PressedFlower } from '../illustrations/Doodles'
import { EditableText } from '../scrapbook/EditableText'
import { HandwrittenLetter } from '../scrapbook/HandwrittenLetter'
import { ScrapbookSection } from '../scrapbook/ScrapbookSection'

export function FinalLetterSection() {
  const { content, updateField, editMode } = useScrapbook()
  const [editingLetter, setEditingLetter] = useState(false)

  return (
    <ScrapbookSection
      id="section-07"
      pageNumber="07 · a letter i really want you to read"
      className="bg-[#F3E9DD]/40"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <EditableText
          value={content.sec7Heading}
          onChange={(v) => updateField('sec7Heading', v)}
          as="h2"
          className="font-serif text-3xl font-medium leading-snug text-[#443631] sm:text-4xl md:text-[42px]"
          ariaLabel="Section 7 heading"
        />

        {!editMode && (
          <button
            type="button"
            onClick={() => setEditingLetter((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#806B60]/30 bg-[#FAF7F0] px-3.5 py-1.5 text-xs font-medium text-[#806B60] transition-colors hover:border-[#C58E91] hover:text-[#443631] cursor-pointer"
          >
            {editingLetter ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C58E91]" />
                <span>Done editing letter</span>
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit letter</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="relative mx-auto max-w-3xl">
        <PressedFlower className="pointer-events-none absolute -bottom-10 -left-8 z-20 hidden h-28 w-28 -rotate-12 opacity-80 sm:block" />

        <HandwrittenLetter
          signature={
            <EditableText
              value={content.sec7Signature}
              onChange={(v) => updateField('sec7Signature', v)}
              forceEditable={editingLetter}
              as="p"
              className="font-hand text-2xl text-[#443631] sm:text-[28px]"
              ariaLabel="Letter signature"
            />
          }
        >
          <EditableText
            value={content.sec7Letter}
            onChange={(v) => updateField('sec7Letter', v)}
            forceEditable={editingLetter}
            as="div"
            multiline
            rows={18}
            className="font-sans text-[15.5px] leading-[2.15] text-[#443631] sm:text-[16.5px] sm:leading-[2.2]"
            ariaLabel="Main letter content"
          />
        </HandwrittenLetter>
      </div>
    </ScrapbookSection>
  )
}
