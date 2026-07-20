import type { Source } from '../types'

const config: Record<Source, { bg: string; text: string }> = {
  SeLoger:   { bg: 'bg-blue-100 text-blue-700',   text: 'SeLoger' },
  Bienici:   { bg: 'bg-violet-100 text-violet-700', text: 'Bienici' },
  PAP:       { bg: 'bg-orange-100 text-orange-700', text: 'PAP' },
  Leboncoin: { bg: 'bg-amber-100 text-amber-700',  text: 'Leboncoin' },
}

export default function SourceBadge({ source }: { source: Source }) {
  const { bg, text } = config[source]
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${bg}`}>
      {text}
    </span>
  )
}
