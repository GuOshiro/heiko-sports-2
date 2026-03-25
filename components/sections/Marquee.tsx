const ITEMS = [
  '闘魂 Fighting Spirit',
  'HEIKO SPORTS',
  '相撲 Sumo Collection',
  '悪 Villain Drop',
  '平衡 Equilíbrio',
  'MADE IN FIGHT',
]

export function Marquee() {
  // Duplicate for seamless loop
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div className="bg-brand-red py-3.5 overflow-hidden whitespace-nowrap select-none">
      <div className="inline-flex animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 text-[11px] font-bold tracking-[3px] uppercase px-8">
            {item}
            <span className="font-jp text-[16px] opacity-50">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
