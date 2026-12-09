import { useEffect, useState } from 'react'
import { Check, Pencil, RotateCcw } from 'lucide-react'
import { useScrapbook } from '../context/ScrapbookContext'

const CHAPTERS = [
  { id: 'section-01', label: '01 · Cover' },
  { id: 'section-02', label: '02 · Explain' },
  { id: 'section-03', label: '03 · Only You' },
  { id: 'section-04', label: '04 · Little Things' },
  { id: 'section-05', label: '05 · Promise' },
  { id: 'section-06', label: '06 · 2027 Plans' },
  { id: 'section-07', label: '07 · Letter' },
  { id: 'section-08', label: '08 · Question' },
]

export function JournalNav() {
  const { editMode, setEditMode, resetAllContent } = useScrapbook()
  const [activeId, setActiveId] = useState('section-01')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    )

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Subtle top-right author edit toggle */}
      <div className="fixed right-4 top-4 z-40 flex items-center gap-2 sm:right-6 sm:top-5">
        {editMode && (
          <button
            type="button"
            onClick={resetAllContent}
            title="Reset text back to original draft"
            className="inline-flex items-center gap-1 rounded-full border border-[#806B60]/25 bg-[#FAF7F0]/95 px-3 py-1.5 text-xs text-[#806B60] shadow-sm transition-colors hover:text-[#443631] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset text</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setEditMode((prev) => !prev)}
          title={editMode ? 'Preview as reader' : 'Edit text & captions before sharing'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm transition-all cursor-pointer ${
            editMode
              ? 'border-[#C58E91] bg-[#F1DCDD] text-[#443631]'
              : 'border-[#806B60]/20 bg-[#FAF7F0]/85 text-[#806B60] hover:border-[#806B60]/45 hover:text-[#443631]'
          }`}
        >
          {editMode ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#443631]" />
              <span>Done editing</span>
            </>
          ) : (
            <>
              <Pencil className="h-3 w-3" />
              <span className="hidden sm:inline">Edit book</span>
            </>
          )}
        </button>
      </div>

      {/* Discreet desktop bookmark index */}
      <nav
        aria-label="Scrapbook chapters"
        className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex xl:flex-col xl:gap-2.5"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollTo(chapter.id)}
              className={`group flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                isActive ? 'text-[#443631]' : 'text-[#806B60]/60 hover:text-[#443631]'
              }`}
            >
              <span
                className={`h-px transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#C58E91]'
                    : 'w-3 bg-[#806B60]/35 group-hover:w-5'
                }`}
              />
              <span
                className={`font-hand text-base transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                }`}
              >
                {chapter.label}
              </span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
