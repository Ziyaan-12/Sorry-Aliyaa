import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FileText,
  Pause,
  Play,
  Square,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { loadAudioTrack, saveAudioTrack } from '../utils/audioStorage'

const BUNDLED_SONGS = import.meta.glob('../assets/music/*.{mp3,m4a,wav,ogg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const FIRST_BUNDLED_URL = Object.values(BUNDLED_SONGS)[0] ?? null

const FEATURED_SONG_TITLE = 'Line Without a Hook'

const FEATURED_LYRICS = [
  `"She's a, she's a lady, and I am just a boy"`,
  `He's singing, "She's a, she's a lady, and I am just a line without a hook"`,
  `Oh, baby, I am a wreck when I'm without you`,
  `I need you here to stay`,
  `Broke all my bones that day I found you`,
  `Crying at the lake`,
  `Was it something I said to make you feel like you're a burden? Oh`,
  `And if I could take it all back`,
  `I swear that I would pull you from the tide`,
]

// Gentle, original 6/8 felt-chime progression (zero-copyright fallback before a song file is uploaded)
const SOFT_MELODY_FREQS = [
  220.0, 277.18, 329.63, 440.0, 329.63, 277.18,
  246.94, 293.66, 369.99, 440.0, 369.99, 293.66,
  196.0, 246.94, 293.66, 392.0, 293.66, 246.94,
  220.0, 277.18, 329.63, 392.0, 329.63, 277.18,
]

export function MusicPlayer() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioUrlRef = useRef<string | null>(null)

  const ctxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const timerRef = useRef<number | null>(null)
  const stepRef = useRef(0)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [customTrackName, setCustomTrackName] = useState<string | null>(
    FIRST_BUNDLED_URL ? FEATURED_SONG_TITLE : null
  )
  const [expanded, setExpanded] = useState(false)
  const [showLyrics, setShowLyrics] = useState(false)

  // Initialize bundled track synchronously, and restore any custom track uploaded via UI
  useEffect(() => {
    let cancelled = false

    if (FIRST_BUNDLED_URL && !audioRef.current) {
      const bundledAudio = new Audio(FIRST_BUNDLED_URL)
      bundledAudio.loop = true
      audioRef.current = bundledAudio
      setCustomTrackName(FEATURED_SONG_TITLE)
    }

    void loadAudioTrack().then((saved) => {
      if (cancelled || !saved) return
      const url = URL.createObjectURL(saved.blob)
      audioUrlRef.current = url
      const audio = new Audio(url)
      audio.loop = true
      audioRef.current = audio
      setCustomTrackName(saved.name)
    })

    return () => {
      cancelled = true
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
      if (ctxRef.current) void ctxRef.current.close()
      if (audioRef.current) audioRef.current.pause()
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
    }
  }, [])

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        isMuted ? 0 : 0.075,
        ctxRef.current.currentTime,
        0.05
      )
    }
  }, [isMuted])

  const stopOriginalChime = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const playNote = (freq: number) => {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (!ctx || !master) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const noteGain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.exponentialRampToValueAtTime(0.42, now + 0.08)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)

    osc.connect(noteGain)
    noteGain.connect(master)

    osc.start(now)
    osc.stop(now + 1.45)
  }

  const startOriginalChime = async () => {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.value = isMuted ? 0 : 0.075
      master.connect(ctx.destination)
      ctxRef.current = ctx
      masterGainRef.current = master
    }
    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume()
    }

    stopOriginalChime()
    playNote(SOFT_MELODY_FREQS[stepRef.current % SOFT_MELODY_FREQS.length])
    stepRef.current += 1

    timerRef.current = window.setInterval(() => {
      playNote(SOFT_MELODY_FREQS[stepRef.current % SOFT_MELODY_FREQS.length])
      stepRef.current += 1
    }, 680)
  }

  const handleTogglePlay = async () => {
    if (customTrackName && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        await audioRef.current.play()
        setIsPlaying(true)
      }
      return
    }

    if (isPlaying) {
      stopOriginalChime()
      setIsPlaying(false)
    } else {
      await startOriginalChime()
      setIsPlaying(true)
    }
  }

  const handleStop = () => {
    stopOriginalChime()
    stepRef.current = 0
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setIsPlaying(false)
  }

  const handleUploadTrack = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    handleStop()
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current)
    }

    const url = URL.createObjectURL(file)
    audioUrlRef.current = url

    const audio = new Audio(url)
    audio.loop = true
    audio.muted = isMuted
    audioRef.current = audio

    const cleanName = file.name.replace(/\.[^/.]+$/, '')
    setCustomTrackName(cleanName)
    setExpanded(true)
    e.target.value = ''

    await saveAudioTrack({ name: cleanName, blob: file })
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={handleUploadTrack}
        aria-label="Upload Line Without a Hook audio file"
      />

      {/* Expandable handwritten lyric slip */}
      <AnimatePresence>
        {showLyrics && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="paper-grain paper-shadow w-[min(320px,calc(100vw-2rem))] rounded-sm border border-[#806B60]/25 bg-[#FAF7F0] p-4 text-left"
          >
            <div className="mb-2.5 flex items-start justify-between gap-2 border-b border-[#806B60]/15 pb-2">
              <div>
                <p className="font-serif text-base font-medium text-[#443631]">
                  {FEATURED_SONG_TITLE}
                </p>
                <p className="font-hand text-sm text-[#806B60]">
                  lines that reminded me of us ♡
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLyrics(false)}
                aria-label="Close lyrics"
                className="rounded-full p-1 text-[#806B60] hover:bg-[#F3E9DD] hover:text-[#443631] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-1.5 font-sans text-xs leading-relaxed text-[#443631]/90">
              {FEATURED_LYRICS.map((line, idx) => (
                <p key={idx} className={idx >= 2 && idx <= 5 ? 'font-medium text-[#443631]' : ''}>
                  {line}
                </p>
              ))}
            </div>

            {!customTrackName && (
              <div className="mt-3 border-t border-dashed border-[#806B60]/20 pt-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#C58E91]/45 bg-[#F1DCDD]/60 px-3 py-1.5 text-[11px] font-medium text-[#443631] transition-colors hover:bg-[#F1DCDD] cursor-pointer"
                >
                  <Upload className="h-3 w-3" />
                  <span>Attach your MP3 of this song</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="paper-shadow flex items-center gap-2 rounded-full border border-[#806B60]/25 bg-[#FAF7F0]/95 px-3 py-2 backdrop-blur-xs">
        {/* Mini vinyl record button */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          title="Music player controls"
          aria-label="Toggle music player details"
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#443631] text-[#FAF7F0] cursor-pointer"
        >
          <span
            className={`flex h-full w-full items-center justify-center rounded-full border border-[#806B60]/40 ${
              isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full border border-[#FAF7F0]/60 bg-[#C58E91]" />
          </span>
        </button>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause' : 'Play'}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E9DD] text-[#443631] transition-colors hover:bg-[#F1DCDD] cursor-pointer"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>

        {/* Track label */}
        <button
          type="button"
          onClick={() => setShowLyrics((prev) => !prev)}
          title="View song lines"
          className="max-w-[130px] truncate text-left text-xs text-[#443631] sm:max-w-[160px] cursor-pointer"
        >
          <span className="block truncate font-medium">
            {customTrackName ?? FEATURED_SONG_TITLE}
          </span>
          <span className="block text-[10px] text-[#806B60]">
            {customTrackName
              ? isPlaying
                ? 'playing audio'
                : 'ready to play'
              : isPlaying
                ? 'soft chime · view lines'
                : 'tap for lines'}
          </span>
        </button>

        {/* Lyrics toggle */}
        <button
          type="button"
          onClick={() => setShowLyrics((prev) => !prev)}
          aria-label={showLyrics ? 'Hide lyrics' : 'Show lyrics'}
          title="Song lines"
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
            showLyrics
              ? 'bg-[#F1DCDD] text-[#443631]'
              : 'text-[#806B60] hover:bg-[#F3E9DD] hover:text-[#443631]'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
        </button>

        {/* Stop & Mute & Upload when expanded (or always compact icons on sm+) */}
        <div className={`items-center gap-1 ${expanded ? 'flex' : 'hidden sm:flex'}`}>
          <button
            type="button"
            onClick={handleStop}
            aria-label="Stop music"
            title="Stop"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#806B60] transition-colors hover:bg-[#F3E9DD] hover:text-[#443631] cursor-pointer"
          >
            <Square className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#806B60] transition-colors hover:bg-[#F3E9DD] hover:text-[#443631] cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload custom song"
            title="Upload MP3 / audio file"
            className="inline-flex items-center gap-1 rounded-full border border-[#806B60]/25 bg-[#F3E9DD]/80 px-2.5 py-1 text-[11px] font-medium text-[#443631] transition-colors hover:bg-[#F1DCDD] cursor-pointer"
          >
            <Upload className="h-3 w-3" />
            <span className="hidden md:inline">MP3</span>
          </button>
        </div>
      </div>
    </div>
  )
}
