import { useState } from 'react'
import type { TechItem } from '../data/tourData'
import { TECH_STACK } from '../data/tourData'

type StackCategory = 'All' | TechItem['category']

const CATEGORIES: StackCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Data & Cloud',
]

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<StackCategory>('All')

  const filteredStack =
    selectedCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="stack"
      className="relative border-t border-white/10 bg-[#05060B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left sticky intro column (matching Aikah spec-table layout) */}
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] tracking-[0.22em] text-white/45 uppercase">
              DEVELOPER CAPABILITIES
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              Tech Stack
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Languages, frameworks, and cloud databases I use to build fast,
              maintainable web applications.
            </p>

            <div
              role="tablist"
              aria-label="Filter tech stack by category"
              className="mt-7 flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`font-mono rounded-full border px-3.5 py-1.5 text-[11px] transition-all ${
                      active
                        ? 'border-white bg-white font-semibold text-[#05060B]'
                        : 'border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {category.toUpperCase()}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right structured spec table (matching Aikah "(20)" table) */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
              <span className="font-display text-3xl font-medium text-white sm:text-5xl">
                ({String(filteredStack.length).padStart(2, '0')})
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                STACK MATRIX · {selectedCategory}
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {filteredStack.map((tech, index) => (
                <div
                  key={tech.id}
                  className="group grid items-start gap-2 py-4 transition-colors hover:bg-white/[0.025] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-2"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="font-mono text-[11px] text-white/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: tech.accentHex }}
                    />
                    <span className="font-display text-base font-medium text-white">
                      {tech.name}
                    </span>
                  </div>

                  <div className="font-mono text-[11px] text-white/55 sm:col-span-3">
                    {tech.category}
                  </div>

                  <div className="text-xs text-white/75 sm:col-span-5 sm:text-sm">
                    <span className="block font-medium text-white/85">
                      {tech.role}
                    </span>
                    <span className="mt-0.5 block text-xs text-white/50">
                      {tech.tourConnection}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
