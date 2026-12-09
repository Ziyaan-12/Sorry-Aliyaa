import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { useScrapbook } from '../../context/ScrapbookContext'
import { DEFAULT_CHECKLIST } from '../../data/defaultContent'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'
import type { ChecklistItem } from '../../types/scrapbook'
import { TinyHeartDoodle, WashiTape } from '../illustrations/Doodles'
import { ChecklistItemRow } from '../scrapbook/ChecklistItemRow'
import { EditableText } from '../scrapbook/EditableText'
import { PolaroidPhoto } from '../scrapbook/PolaroidPhoto'
import { ScrapbookSection } from '../scrapbook/ScrapbookSection'

export function BucketListSection() {
  const { content, updateField } = useScrapbook()
  const [items, setItems] = useLocalStorageState<ChecklistItem[]>(
    'little-book-checklist-v1',
    DEFAULT_CHECKLIST
  )
  const [newPlan, setNewPlan] = useState('')

  const completedCount = items.filter((item) => item.checked).length
  const progressPercent = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleAdd = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = newPlan.trim()
    if (!trimmed) return
    setItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        text: trimmed,
        checked: false,
        isCustom: true,
      },
    ])
    setNewPlan('')
  }

  return (
    <ScrapbookSection id="section-06" pageNumber="06 · our little plans for 2027">
      <div className="mb-12 max-w-2xl">
        <EditableText
          value={content.sec6Heading}
          onChange={(v) => updateField('sec6Heading', v)}
          as="h2"
          className="font-serif text-3xl font-medium leading-snug text-[#443631] sm:text-4xl md:text-[42px]"
          ariaLabel="Section 6 heading"
        />
        <EditableText
          value={content.sec6Subtitle}
          onChange={(v) => updateField('sec6Subtitle', v)}
          as="p"
          multiline
          rows={2}
          className="mt-3 font-sans text-base leading-relaxed text-[#806B60]"
          ariaLabel="Section 6 subtitle"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Notebook checklist sheet */}
        <div className="lg:col-span-8">
          <div className="paper-grain paper-shadow grid-paper relative rounded-sm border border-[#806B60]/20 px-6 py-8 sm:px-10 sm:py-10">
            <WashiTape
              tone="rose"
              className="absolute -top-3 left-10 -rotate-2 z-20"
            />
            <WashiTape
              tone="cream"
              className="absolute -top-3 right-10 rotate-2 z-20"
            />

            <div className="relative z-10">
              {/* List header + completion counter */}
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#806B60]/20 pb-4">
                <EditableText
                  value={content.sec6ListTitle}
                  onChange={(v) => updateField('sec6ListTitle', v)}
                  as="h3"
                  className="font-hand text-2xl text-[#443631] sm:text-[28px]"
                  ariaLabel="2027 bucket list title"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1DCDD]/70 px-3 py-1 font-sans text-xs font-medium text-[#443631]">
                  <TinyHeartDoodle filled={completedCount > 0} className="h-3.5 w-3.5 text-[#C58E91]" />
                  <span>
                    {completedCount} of {items.length} ticked
                  </span>
                </span>
              </div>

              {/* Minimal progress bar */}
              <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[#E8DDD1]">
                <div
                  className="h-full rounded-full bg-[#C58E91] transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Checklist items */}
              <ul className="divide-y divide-transparent">
                {items.map((item) => (
                  <ChecklistItemRow
                    key={item.id}
                    item={item}
                    onToggle={toggleItem}
                    onRemove={removeItem}
                  />
                ))}
              </ul>

              {/* Add custom plan */}
              <form
                onSubmit={handleAdd}
                className="mt-6 flex flex-col gap-2.5 border-t border-dashed border-[#806B60]/25 pt-5 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  value={newPlan}
                  onChange={(e) => setNewPlan(e.target.value)}
                  placeholder="Add something else you'd like us to do..."
                  aria-label="Add custom 2027 plan"
                  className="flex-1 rounded-full border border-[#806B60]/30 bg-[#FAF7F0] px-4 py-2 text-sm text-[#443631] placeholder:text-[#806B60]/65 focus:border-[#C58E91] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#806B60]/35 bg-[#F3E9DD] px-4 py-2 text-sm font-medium text-[#443631] transition-colors hover:bg-[#EAE0D2] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to list</span>
                </button>
              </form>

              {/* Handwritten bottom note */}
              <div className="mt-7 text-center sm:text-left">
                <EditableText
                  value={content.sec6BottomNote}
                  onChange={(v) => updateField('sec6BottomNote', v)}
                  as="p"
                  className="font-hand text-2xl text-[#806B60]"
                  ariaLabel="Bucket list bottom handwritten note"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tucked Polaroid for future photos */}
        <div className="flex flex-col items-center gap-4 lg:col-span-4 lg:pt-10">
          <PolaroidPhoto id="bucketList" tilt="rotate-2" tapeTone="kraft" />
          <p className="max-w-[230px] text-center font-hand text-lg text-[#806B60]">
            saving a little space for the memories we haven&apos;t made yet
          </p>
        </div>
      </div>
    </ScrapbookSection>
  )
}
