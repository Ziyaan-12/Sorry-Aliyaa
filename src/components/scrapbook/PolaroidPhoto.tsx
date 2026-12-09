import React, { useRef } from 'react'
import { ImagePlus, RefreshCw, X } from 'lucide-react'
import { useScrapbook } from '../../context/ScrapbookContext'
import { TinyHeartDoodle, WashiTape } from '../illustrations/Doodles'

interface PolaroidPhotoProps {
  id: string
  tilt?: string
  tapeTone?: 'rose' | 'cream' | 'blush' | 'kraft'
  className?: string
}

/**
 * Interactive Polaroid frame supporting real local image upload, replacement,
 * removal, and editable handwritten caption persisted in localStorage.
 */
export function PolaroidPhoto({
  id,
  tilt = '-rotate-2',
  tapeTone = 'rose',
  className = '',
}: PolaroidPhotoProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const {
    polaroids,
    updatePolaroidImage,
    updatePolaroidCaption,
    removePolaroidImage,
    editMode,
  } = useScrapbook()

  const data = polaroids[id] ?? {
    id,
    imageDataUrl: null,
    caption: 'a favourite moment',
    dateNote: 'tap to add photo',
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await updatePolaroidImage(id, file)
    e.target.value = ''
  }

  return (
    <div
      className={`group polaroid-shadow relative w-full max-w-[260px] bg-[#FAF7F0] p-3 pb-5 border border-[#806B60]/15 transition-all duration-500 ease-out hover:rotate-0 hover:-translate-y-1 ${tilt} ${className}`}
    >
      <WashiTape
        tone={tapeTone}
        className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-1 z-20 w-20"
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label={`Upload photo for ${data.caption}`}
      />

      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#F3E9DD] border border-[#806B60]/10">
        {data.imageDataUrl ? (
          <>
            <img
              src={data.imageDataUrl}
              alt={data.caption || 'Scrapbook Polaroid'}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[#443631]/0 transition-colors duration-300 group-hover:bg-[#443631]/15" />
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                title="Replace photo"
                className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F0]/95 px-2.5 py-1 text-xs text-[#443631] shadow-sm hover:bg-white cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Replace</span>
              </button>
              <button
                type="button"
                onClick={() => removePolaroidImage(id)}
                title="Remove photo"
                aria-label="Remove photo"
                className="inline-flex items-center justify-center rounded-full bg-[#FAF7F0]/95 p-1.5 text-[#806B60] shadow-sm hover:text-[#443631] cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-4 text-center text-[#806B60] transition-colors hover:bg-[#EFE3D3]/70 cursor-pointer"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#C58E91] bg-[#FAF7F0]/70 text-[#C58E91]">
              <ImagePlus className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <span className="font-hand text-xl leading-tight text-[#806B60]">
              add a photo here
            </span>
            <span className="text-[11px] tracking-wide text-[#806B60]/75">
              click to upload from device
            </span>
          </button>
        )}
      </div>

      <div className="mt-3 px-1 text-center">
        {editMode ? (
          <input
            type="text"
            value={data.caption}
            onChange={(e) => updatePolaroidCaption(id, e.target.value)}
            aria-label="Edit Polaroid caption"
            className="w-full rounded border border-dashed border-[#C58E91] bg-[#FAF7F0] px-1.5 py-0.5 text-center font-hand text-lg text-[#443631] focus:outline-none"
          />
        ) : (
          <p className="font-hand text-xl leading-snug text-[#443631]">
            {data.caption}
          </p>
        )}
        <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[11px] text-[#806B60]/75">
          <span>{data.dateNote}</span>
          <TinyHeartDoodle className="h-3 w-3 text-[#C58E91]" />
        </div>
      </div>
    </div>
  )
}
