import { AnimatePresence, motion } from 'framer-motion'
import { Check, Trash2 } from 'lucide-react'
import type { ChecklistItem } from '../../types/scrapbook'
import { TinyHeartDoodle } from '../illustrations/Doodles'

interface ChecklistItemRowProps {
  item: ChecklistItem
  onToggle: (id: string) => void
  onRemove?: (id: string) => void
}

export function ChecklistItemRow({
  item,
  onToggle,
  onRemove,
}: ChecklistItemRowProps) {
  return (
    <li className="group flex items-center justify-between gap-3 border-b border-[#806B60]/12 py-2.5 last:border-b-0">
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className="flex flex-1 items-start gap-3.5 text-left cursor-pointer"
        aria-pressed={item.checked}
      >
        <span
          className={`relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-300 ${
            item.checked
              ? 'border-[#C58E91] bg-[#F1DCDD] text-[#443631]'
              : 'border-[#806B60]/50 bg-[#FAF7F0] hover:border-[#C58E91]'
          }`}
        >
          <AnimatePresence>
            {item.checked && (
              <motion.span
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Check className="h-3.5 w-3.5 text-[#443631]" strokeWidth={2.3} />
              </motion.span>
            )}
          </AnimatePresence>

          {/* Little heart pop when ticked */}
          <AnimatePresence>
            {item.checked && (
              <motion.span
                initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, y: -16, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute -top-2 left-0 text-[#C58E91]"
              >
                <TinyHeartDoodle filled className="h-3.5 w-3.5" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>

        <span
          className={`font-sans text-[15px] leading-relaxed transition-all duration-300 sm:text-base ${
            item.checked
              ? 'text-[#806B60] line-through decoration-[#C58E91]/70 decoration-1'
              : 'text-[#443631]'
          }`}
        >
          {item.text}
        </span>
      </button>

      {item.isCustom && onRemove && (
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.text}`}
          className="rounded p-1 text-[#806B60]/60 opacity-100 transition-opacity hover:text-[#443631] sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
    </li>
  )
}
