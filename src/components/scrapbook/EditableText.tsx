import { useScrapbook } from '../../context/ScrapbookContext'

interface EditableTextProps {
  value: string
  onChange: (value: string) => void
  className?: string
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'blockquote' | 'div'
  multiline?: boolean
  forceEditable?: boolean
  rows?: number
  ariaLabel?: string
}

/**
 * Renders pure typography in reader mode, and an inline editable field when Author Mode
 * (or section-level editing) is active.
 */
export function EditableText({
  value,
  onChange,
  className = '',
  as: Tag = 'p',
  multiline = false,
  forceEditable = false,
  rows = 4,
  ariaLabel,
}: EditableTextProps) {
  const { editMode } = useScrapbook()
  const isEditing = editMode || forceEditable

  if (!isEditing) {
    return (
      <Tag className={`${className} whitespace-pre-line`}>
        {value}
      </Tag>
    )
  }

  if (multiline) {
    return (
      <textarea
        aria-label={ariaLabel}
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className={`${className} w-full resize-y rounded-md border border-dashed border-[#C58E91] bg-[#FAF7F0]/85 px-3 py-2 text-[#443631] focus:border-[#806B60] focus:outline-none`}
      />
    )
  }

  return (
    <input
      type="text"
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${className} w-full rounded-md border border-dashed border-[#C58E91] bg-[#FAF7F0]/85 px-2.5 py-1 text-[#443631] focus:border-[#806B60] focus:outline-none`}
    />
  )
}
