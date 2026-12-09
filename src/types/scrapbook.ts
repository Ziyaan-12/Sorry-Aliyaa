export interface PolaroidData {
  id: string
  imageDataUrl: string | null
  caption: string
  dateNote: string
}

export interface ChecklistItem {
  id: string
  text: string
  checked: boolean
  isCustom?: boolean
}

export interface LittleThingNote {
  id: string
  title: string
  body: string
}

export interface ScrapbookContent {
  coverLabel: string
  coverHeading: string
  coverSubtitle: string
  coverDateNote: string
  coverCta: string

  sec2Heading: string
  sec2Body: string
  sec2MarginNote: string

  sec3Heading: string
  sec3NoteOne: string
  sec3NoteTwo: string
  sec3Statement: string
  sec3Annotation: string

  sec4Heading: string
  sec4Items: LittleThingNote[]
  sec4ClosingLine: string

  sec5Heading: string
  sec5Promise: string
  sec5FollowUp: string
  sec5SmallNote: string

  sec6Heading: string
  sec6Subtitle: string
  sec6ListTitle: string
  sec6BottomNote: string

  sec7Heading: string
  sec7Letter: string
  sec7Signature: string

  sec8SmallHeading: string
  sec8Question: string
  sec8YesMessage: string
  sec8YesClosing: string
  sec8NoMessage: string
}

export type TextFieldKey = Exclude<keyof ScrapbookContent, 'sec4Items'>
