import { useEffect, useMemo, useState } from 'react'

interface PixelGreetingProps {
  text: string
}

const PIXEL_GLYPHS = ['█', '▓', '▒', '░', '▄', '▀', '▪', '▫']

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function buildWordTokens(text: string) {
  const words = text.split(' ')
  return words.map((word, wordIndex) => {
    const startIndex = words
      .slice(0, wordIndex)
      .reduce((sum, item) => sum + item.length, 0)
    return {
      word,
      chars: word.split('').map((char, localIdx) => ({
        char,
        globalIdx: startIndex + localIdx,
        localIdx,
      })),
    }
  })
}

export function PixelGreeting({ text }: PixelGreetingProps) {
  const totalSteps = text.length + 10
  const [runId, setRunId] = useState(0)
  const [step, setStep] = useState(() =>
    prefersReducedMotion() ? totalSteps : 0,
  )

  useEffect(() => {
    if (prefersReducedMotion()) return

    let current = 0
    const interval = window.setInterval(() => {
      current += 1
      setStep(current)
      if (current >= totalSteps) {
        window.clearInterval(interval)
      }
    }, 52)

    return () => window.clearInterval(interval)
  }, [runId, totalSteps])

  const wordTokens = useMemo(() => buildWordTokens(text), [text])

  const handleReplay = () => {
    if (prefersReducedMotion()) return
    setStep(0)
    setRunId((prev) => prev + 1)
  }

  return (
    <span
      key={runId}
      onClick={handleReplay}
      title="Click to replay pixelize animation"
      className="inline-flex cursor-pointer flex-wrap items-center justify-center gap-x-[0.34em]"
    >
      {wordTokens.map(({ word, chars }, wordIdx) => (
        <span
          key={`${word}-${wordIdx}`}
          className="inline-flex whitespace-nowrap"
        >
          {chars.map(({ char, globalIdx, localIdx }) => {
            const lockAt = globalIdx + 4
            const isLocked = step >= lockAt
            const isScrambling = !isLocked && step >= Math.max(0, globalIdx - 3)
            const glyph =
              PIXEL_GLYPHS[(step + globalIdx * 3 + localIdx) % PIXEL_GLYPHS.length]

            return (
              <span
                key={`${globalIdx}-${char}`}
                className="relative inline-flex items-center justify-center"
              >
                {!isLocked && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[2px] p-[2px]"
                  >
                    <span className="animate-pixel-cell bg-[#2EE6D6]/85" />
                    <span
                      className="animate-pixel-cell bg-[#8E84FF]/80"
                      style={{ animationDelay: '70ms' }}
                    />
                    <span
                      className="animate-pixel-cell bg-white/75"
                      style={{ animationDelay: '120ms' }}
                    />
                    <span
                      className="animate-pixel-cell bg-[#38BDF8]/80"
                      style={{ animationDelay: '40ms' }}
                    />
                  </span>
                )}

                {isLocked ? (
                  <span className="animate-pixel-lock inline-block text-white">
                    {char}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`font-mono inline-block transition-opacity duration-150 ${
                      isScrambling
                        ? 'text-[#7BF4EA] opacity-95'
                        : 'text-[#8E84FF]/70 opacity-65'
                    }`}
                  >
                    {glyph}
                  </span>
                )}
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}
