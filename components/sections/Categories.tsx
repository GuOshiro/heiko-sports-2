import Link from 'next/link'
import Image from 'next/image'
import type { Collection } from '@/types/shopify'

interface CategoriesProps {
  collections: Collection[]
}

const FALLBACK_CATEGORIES = [
  { handle: 'tokon',   title: 'TŌKON',  jp: '闘魂', kanji: '闘', count: '4 peças', desc: 'Fighting Spirit', gradient: 'from-[#1a0a0a] to-[#1a0505]' },
  { handle: 'sumo',    title: 'SUMŌ',   jp: '相撲', kanji: '相', count: '3 peças', desc: 'Sumo Collection', gradient: 'from-[#0a0a1a] to-[#080810]' },
  { handle: 'villain', title: 'VILLAIN', jp: '悪', kanji: '悪', count: '2 peças', desc: 'Edição Limitada',  gradient: 'from-[#0d1a0a] to-[#060d04]' },
  { handle: 'budo',    title: 'BUDŌ',   jp: '武道', kanji: '武', count: 'Em breve', desc: 'Arte Marcial',   gradient: 'from-[#1a1a0a] to-[#0d0d04]' },
]

export function Categories({ collections }: CategoriesProps) {
  // Use real Shopify collections if available, else fallback
  const items = collections.length > 0
    ? collections.slice(0, 4).map((col, i) => ({
        handle:   col.handle,
        title:    col.title,
        jp:       FALLBACK_CATEGORIES[i]?.jp ?? '闘',
        kanji:    FALLBACK_CATEGORIES[i]?.kanji ?? '闘',
        count:    `${col.products.length} peças`,
        // desc:     col.description || FALLBACK_CATEGORIES[i]?.desc ?? '',
        gradient: FALLBACK_CATEGORIES[i]?.gradient ?? 'from-brand-dark to-brand-black',
        image:    col.image,
      }))
    : FALLBACK_CATEGORIES.map(c => ({ ...c, image: null }))

  return (
    <section id="colecoes" className="bg-brand-dark border-y border-brand-border px-6 lg:px-20 py-20">
      {/* Header */}
      <div className="mb-12">
        <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-4">
          <span className="w-5 h-px bg-brand-red" />Coleções
        </p>
        <h2 className="font-head leading-[0.95] tracking-[1px]" style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}>
          ESCOLHA<br/>SUA LUTA
          <span className="block font-jp font-black text-brand-muted tracking-[6px] mt-1" style={{ fontSize: '0.6em' }}>
            コレクション
          </span>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-0.5">
        {items.map(cat => (
          <Link
            key={cat.handle}
            href={`/collections/${cat.handle}`}
            className="group relative aspect-[4/5] overflow-hidden"
          >
            {/* BG */}
            <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} transition-transform duration-700 group-hover:scale-[1.03]`}>
              {cat.image && (
                <Image
                  src={cat.image.url}
                  alt={cat.title}
                  fill
                  className="object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                />
              )}
            </div>

            {/* Kanji background */}
            <span className="absolute inset-0 flex items-center justify-center font-jp font-black text-[180px] text-white/[0.05] leading-none group-hover:text-white/[0.1] transition-colors duration-500 pointer-events-none select-none">
              {cat.kanji}
            </span>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            {/* Arrow */}
            <div className="absolute top-6 right-6 w-9 h-9 border border-white/15 rounded-full flex items-center justify-center text-[14px] text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-1">
              ↗
            </div>

            {/* Content */}
            <div className="absolute bottom-7 left-6 right-6">
              <p className="font-jp font-black text-white/15 text-[36px] leading-none mb-[-4px]">
                {cat.jp}
              </p>
              <h3 className="font-head text-[28px] tracking-[2px] mb-1.5">{cat.title}</h3>
              <p className="text-[11px] text-brand-muted tracking-[2px] uppercase">
                {cat.count} · {cat.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
