import { useEffect, useRef, useState } from 'react'
import { reportSessions } from '../data/dummy'

const session = reportSessions[0]

function likePct(t) {
  const total = t.likes + t.dislikes
  return total > 0 ? Math.round((t.likes / total) * 100) : 0
}

const bpmBands = [
  { label: '~110 BPM', sub: 'Slow',   min: 0,   max: 110 },
  { label: '110~140 BPM', sub: 'Mid', min: 110, max: 140 },
  { label: '140+ BPM', sub: 'Fast',   min: 140, max: 9999 },
]

function bpmAnalysis(tracks) {
  return bpmBands.map(band => {
    const bt = tracks.filter(t => t.bpm >= band.min && t.bpm < band.max)
    if (!bt.length) return { ...band, pct: 0, count: 0 }
    const likes = bt.reduce((s, t) => s + t.likes, 0)
    const all   = bt.reduce((s, t) => s + t.likes + t.dislikes, 0)
    return { ...band, pct: all > 0 ? Math.round((likes / all) * 100) : 0, count: bt.length }
  })
}

function AnimatedBar({ pct, color }) {
  const [width, setWidth] = useState(0)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setWidth(pct) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [pct])

  return (
    <div ref={ref} className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/[0.04]">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${width}%`, background: color }}
      />
    </div>
  )
}

function pctColor(pct) {
  if (pct >= 75) return { text: 'text-emerald-400', bg: 'linear-gradient(90deg,#34d399,#10b981)' }
  if (pct >= 50) return { text: 'text-[#f5c842]',   bg: 'linear-gradient(90deg,#f5c842,#f0a830)' }
  return           { text: 'text-rose-400',          bg: 'linear-gradient(90deg,#f87171,#ef4444)' }
}

export default function ReportPage() {
  const sorted  = [...session.tracks].sort((a, b) => likePct(b) - likePct(a))
  const top3    = sorted.slice(0, 3)
  const bpmData = bpmAnalysis(session.tracks)
  const bestBand = [...bpmData].filter(b => b.count > 0).sort((a, b) => b.pct - a.pct)[0]

  const overallLikes = session.tracks.reduce((s, t) => s + t.likes, 0)
  const overallAll   = session.tracks.reduce((s, t) => s + t.likes + t.dislikes, 0)
  const overallPct   = overallAll > 0 ? Math.round((overallLikes / overallAll) * 100) : 0

  return (
    <div className="min-h-svh bg-[#0d0d0f] text-white max-w-[640px] mx-auto px-4 py-6 space-y-4">

      {/* 헤더 */}
      <div>
        <div className="text-[9px] text-[#6b6b7a] font-bold tracking-widest mb-1">SESSION REPORT</div>
        <div className="text-xl font-black text-white">{session.title}</div>
      </div>

      {/* 세션 요약 카드 */}
      <div
        className="rounded-2xl border border-white/10 p-5"
        style={{ background: 'linear-gradient(145deg, #1e1e26 0%, #16161e 100%)' }}
      >
        <div className="h-0.5 -mt-5 -mx-5 mb-5 bg-gradient-to-r from-transparent via-[#f5c842] to-transparent opacity-60" />
        <div className="grid grid-cols-4 gap-4 text-center mb-5">
          {[
            { label: '총 곡수',   value: `${session.trackCount}곡` },
            { label: '공연 시간', value: session.duration },
            { label: '최대 접속', value: `${session.maxPresence}명` },
            { label: '전체 만족도', value: `${overallPct}%`, highlight: true },
          ].map(item => (
            <div key={item.label}>
              <div className={`text-xl font-black ${item.highlight ? 'text-emerald-400' : 'text-white'}`}>
                {item.value}
              </div>
              <div className="text-[9px] text-[#6b6b7a] mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
        <AnimatedBar pct={overallPct} color="linear-gradient(90deg,#34d399,#10b981)" />
      </div>

      {/* Top 3 */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-4">
        <div className="text-[9px] text-[#f5c842] font-bold tracking-widest mb-3">TOP 3</div>
        <div className="space-y-3">
          {top3.map((t, i) => {
            const pct    = likePct(t)
            const medals = ['🥇', '🥈', '🥉']
            const { text } = pctColor(pct)
            return (
              <div key={t.order} className="flex items-center gap-3">
                <span className="text-2xl">{medals[i]}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-bold truncate">{t.title}</div>
                  <div className="text-[#6b6b7a] text-[11px] truncate">{t.artist} · ♩ {t.bpm} BPM</div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`font-black text-lg ${text}`}>{pct}%</div>
                  <div className="text-[10px] text-[#4a4a5a]">👍 {t.likes}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 전체 플레이리스트 */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-white/[0.05]">
          <span className="text-[9px] text-[#6b6b7a] font-bold tracking-widest">전체 플레이리스트</span>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {session.tracks.map(t => {
            const pct = likePct(t)
            const { text, bg } = pctColor(pct)
            return (
              <div key={t.order} className="px-4 py-3.5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] text-[#4a4a5a] w-4">{t.order}</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-white font-semibold">{t.title}</span>
                    <span className="text-[11px] text-[#6b6b7a] ml-2">{t.artist}</span>
                  </div>
                  <div className="shrink-0 flex items-center gap-2">
                    <span className="text-[10px] text-[#4a4a5a]">♩{t.bpm}</span>
                    <span className={`font-black text-sm ${text}`}>{pct}%</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-7">
                  <div className="flex-1">
                    <AnimatedBar pct={pct} color={bg} />
                  </div>
                  <span className="text-[10px] text-[#4a4a5a] shrink-0">👍{t.likes} 👎{t.dislikes}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* BPM 분석 */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-4">
        <div className="text-[9px] text-[#6b6b7a] font-bold tracking-widest mb-4">BPM 대역별 만족도</div>
        <div className="space-y-4">
          {bpmData.map(band => {
            const { text, bg } = pctColor(band.pct)
            const isBest = bestBand?.label === band.label
            return (
              <div key={band.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-[#9090a0] font-semibold">{band.label}</span>
                    <span className="text-[9px] text-[#4a4a5a]">{band.sub}</span>
                    {isBest && band.count > 0 && (
                      <span className="text-[8px] text-[#f5c842] border border-[#f5c842]/30 bg-[#f5c842]/10 rounded px-1.5 py-0.5 font-bold">BEST</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#4a4a5a]">{band.count}곡</span>
                    <span className={`font-black text-sm ${band.count > 0 ? text : 'text-[#3a3a4a]'}`}>
                      {band.count > 0 ? `${band.pct}%` : '-'}
                    </span>
                  </div>
                </div>
                <AnimatedBar pct={band.count > 0 ? band.pct : 0} color={bg} />
              </div>
            )
          })}
        </div>

        {bestBand?.count > 0 && (
          <div
            className="mt-4 p-3 rounded-xl border border-[#f5c842]/10 text-xs text-[#9090a0] leading-relaxed"
            style={{ background: 'rgba(245,200,66,0.04)' }}
          >
            💡 오늘 청중은 <span className="text-[#f5c842] font-bold">{bestBand.label} ({bestBand.sub})</span> 구간에서
            가장 좋은 반응을 보였어요. 다음 세션에서 이 BPM 대역을 중심으로 셋리스트를 구성해보세요.
          </div>
        )}
      </div>

      <div className="h-4" />
    </div>
  )
}
