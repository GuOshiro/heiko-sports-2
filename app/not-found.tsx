import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-6">
      <span className="font-jp text-[120px] font-black leading-none"
        style={{ background: 'linear-gradient(135deg, #e0151a, #9b0e12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
        無
      </span>
      <div>
        <h1 className="font-head text-[48px] tracking-[2px] mb-2">404 — NÃO ENCONTRADO</h1>
        <p className="text-brand-muted text-[14px]">Esta página não existe ou foi movida.</p>
      </div>
      <Link
        href="/"
        className="mt-4 inline-flex items-center gap-2 bg-brand-red text-white px-8 py-4 text-[12px] font-bold tracking-[3px] uppercase rounded hover:bg-[#c01015] transition-colors"
      >
        Voltar ao Início
      </Link>
    </div>
  )
}
