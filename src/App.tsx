import { MotionConfig } from 'framer-motion'
import { JournalNav } from './components/JournalNav'
import { MusicPlayer } from './components/MusicPlayer'
import { BucketListSection } from './components/sections/BucketListSection'
import { CoverSection } from './components/sections/CoverSection'
import { ExplanationLetterSection } from './components/sections/ExplanationLetterSection'
import { FinalLetterSection } from './components/sections/FinalLetterSection'
import { FinalQuestionSection } from './components/sections/FinalQuestionSection'
import { LittleThingsSection } from './components/sections/LittleThingsSection'
import { NotAReplacementSection } from './components/sections/NotAReplacementSection'
import { PromiseSection } from './components/sections/PromiseSection'
import { ScrapbookProvider } from './context/ScrapbookContext'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrapbookProvider>
        <div className="min-h-screen bg-[#FAF7F0] text-[#443631]">
          <JournalNav />

          <main>
            <CoverSection />
            <ExplanationLetterSection />
            <NotAReplacementSection />
            <LittleThingsSection />
            <PromiseSection />
            <BucketListSection />
            <FinalLetterSection />
            <FinalQuestionSection />
          </main>

          <footer className="bg-[#F1DCDD] pb-20 pt-2 text-center sm:pb-10">
            <p className="font-hand text-lg text-[#806B60]/85">
              made with patience, honesty, and my own hands ♡
            </p>
            <p className="mt-1 font-hand text-xl text-[#806B60]">
              with love maaz ♡
            </p>
          </footer>

          <MusicPlayer />
        </div>
      </ScrapbookProvider>
    </MotionConfig>
  )
}

export default App
