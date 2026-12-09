import React, { createContext, useContext, useState } from 'react'
import { DEFAULT_CONTENT, DEFAULT_POLAROIDS } from '../data/defaultContent'
import { useLocalStorageState } from '../hooks/useLocalStorageState'
import type { PolaroidData, ScrapbookContent, TextFieldKey } from '../types/scrapbook'

interface ScrapbookContextValue {
  content: ScrapbookContent
  updateField: (key: TextFieldKey, value: string) => void
  updateLittleThing: (id: string, field: 'title' | 'body', value: string) => void
  resetAllContent: () => void
  editMode: boolean
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>
  polaroids: Record<string, PolaroidData>
  updatePolaroidImage: (id: string, file: File) => Promise<void>
  updatePolaroidCaption: (id: string, caption: string) => void
  removePolaroidImage: (id: string) => void
}

const ScrapbookContext = createContext<ScrapbookContextValue | null>(null)

/**
 * Downscales an uploaded image file so multiple Polaroids fit safely in localStorage.
 */
async function compressImageFile(file: File, maxDimension = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read image file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image file.'))
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(reader.result as string)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.84))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function ScrapbookProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useLocalStorageState<ScrapbookContent>(
    'little-book-content-v1',
    DEFAULT_CONTENT
  )
  const [polaroids, setPolaroids] = useLocalStorageState<Record<string, PolaroidData>>(
    'little-book-polaroids-v2',
    DEFAULT_POLAROIDS
  )
  const [editMode, setEditMode] = useState(false)

  const updateField = (key: TextFieldKey, value: string) => {
    setContent((prev) => ({ ...prev, [key]: value }))
  }

  const updateLittleThing = (id: string, field: 'title' | 'body', value: string) => {
    setContent((prev) => ({
      ...prev,
      sec4Items: prev.sec4Items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }))
  }

  const resetAllContent = () => {
    setContent(DEFAULT_CONTENT)
  }

  const updatePolaroidImage = async (id: string, file: File) => {
    const dataUrl = await compressImageFile(file)
    setPolaroids((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { id, caption: '', dateNote: '' }),
        imageDataUrl: dataUrl,
        dateNote: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      },
    }))
  }

  const updatePolaroidCaption = (id: string, caption: string) => {
    setPolaroids((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { id, imageDataUrl: null, dateNote: '' }),
        caption,
      },
    }))
  }

  const removePolaroidImage = (id: string) => {
    setPolaroids((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { id, caption: '' }),
        imageDataUrl: null,
        dateNote: 'tap to add photo',
      },
    }))
  }

  return (
    <ScrapbookContext.Provider
      value={{
        content,
        updateField,
        updateLittleThing,
        resetAllContent,
        editMode,
        setEditMode,
        polaroids,
        updatePolaroidImage,
        updatePolaroidCaption,
        removePolaroidImage,
      }}
    >
      {children}
    </ScrapbookContext.Provider>
  )
}

export function useScrapbook() {
  const ctx = useContext(ScrapbookContext)
  if (!ctx) {
    throw new Error('useScrapbook must be used inside ScrapbookProvider')
  }
  return ctx
}
