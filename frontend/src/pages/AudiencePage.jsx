import { useState, useEffect, useCallback } from 'react'
import { Music2, Users, ChevronDown, ChevronUp, Send } from 'lucide-react'
import {
  currentSession, prevTrack, currentTrack, nextTrack,
  history, vibeData,
} from '../data/dummy'

const VOTE_PALETTE = {
  like:    vibeData.like,
  dislike: vibeData.dislike,
}

function useFloaters() {
  const [floaters, setFloaters] = useState([])

  const spawn = useCallback((emoji, count = 6) => {
    const next = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      emoji,
      x: 8 + Math.random() * 84,
      delay: Math.random() * 0.4,
    }))
    setFloaters(prev => [...prev, ...next])
    setTimeout(() => setFloaters(prev => prev.filter(f => !next.find(n => n.id === f.id))), 2600)
  }, [])

  return { floaters, spawn }
}

export default function AudiencePage() {
  const [vote, setVote]             = useState(null)
  const [vibe, setVibe]             = useState(null)
  const [showVibe, setShowVibe]     = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [showRequest, setShowRequest] = useState(false)
  const [requestTitle, setRequestTitle] = useState('')
  const [requestArtist, setRequestArtist] = useState('')
  const [bpmTick, setBpmTick]       = useState(false)
  const { floaters, spawn }         = useFloaters()

  // BPM 펄스 (BPM 기반 interval)
  useEffect(() => {
    const interval = 60000 / currentTrack.bpm
    const timer = setInterval(() => setBpmTick(t => !t), interval)
    return () => clearInterval(timer)
  }, [])

  const totalVotes = currentTrack.likes + currentTrack.dislikes +
    (vote === 'like' ? 1 : 0) + (vote === 'dislike' ? 1 : 0)
  const likeCount  = currentTrack.likes + (vote === 'like' ? 1 : 0)
  const likeRatio  = totalVotes > 0 ? Math.round((likeCount / totalVotes) * 100) : 0

  // Room Pulse: vote 상태 기반 배경 색상
  const pulseColor = !vote
    ? 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(245,200,66,0.06) 0%, transparent 70%)'
    : vote === 'like'
      ? 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(52,211,153,0.12) 0%, transparent 70%)'
      : 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(99,102,241,0.10) 0%, transparent 70%)'

  function handleVote(type) {
    if (vote) return
    setVote(type)
    setShowVibe(true)
    spawn(type === 'like' ? '👍' : '👎')
    setTimeout(() => setShowVibe(false), 5000)
  }

  function handleVibe(item) {
    setVibe(item.key)
    setShowVibe(false)
    spawn(item.emoji, 4)
  }

  const palette = vote ? VOTE_PALETTE[vote] : []
  const selectedVibe = palette.find(v => v.key === vibe)

  return (
    <div
      className="min-h-svh flex flex-col max-w-[390px] mx-auto transition-all duration-1000"
      style={{ background: `#0d0d0f`, position: 'relative', overflow: 'hidden' }}
    >
      {/* Room Pulse 배경 */}
      <div
        className="pointer-events-none fixed inset-0 transition-all duration-1000"
        style={{ background: pulseColor, zIndex: 0 }}
      />

      {/* Reaction Rain */}
      {floaters.map(f => (
        <span
          key={f.id}
          className="floater"
          style={{ left: `${f.x}%`, animationDelay: `${f.delay}s` }}
        >
          {f.emoji}
        </span>
      ))}

      <div className="relative z-10 flex flex-col flex-1">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-5 pt-6 pb-3">
          <div>
            <span className="text-white font-black tracking-widest text-xl">SWAY</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <Users size={11} className="text-emerald-400" />
            <span className="text-emerald-400 text-xs font-semibold">{currentSession.presence}</span>
          </div>
        </div>

        {/* 이전 곡 */}
        <div className="mx-4 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-2">
          <div className="text-[9px] text-[#6b6b7a] font-bold tracking-widest mb-0.5">PREVIOUS</div>
          <div className="text-sm text-[#6b6b7a] truncate font-medium">
            {prevTrack.title}
            <span className="font-normal text-[#4a4a5a]"> — {prevTrack.artist}</span>
          </div>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-[#4a4a5a]">
            <span>👍 {prevTrack.likes}</span>
            <span>👎 {prevTrack.dislikes}</span>
            <span>·</span>
            <span>♩ {prevTrack.bpm} BPM</span>
          </div>
        </div>

        {/* 현재 곡 */}
        <div className="mx-4 rounded-2xl border border-white/10 overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #1e1e26 0%, #16161e 100%)' }}
        >
          {/* 상단 라인 */}
          <div className="h-0.5 bg-gradient-to-r from-transparent via-[#f5c842] to-transparent opacity-60" />

          <div className="p-5">
            {/* NOW PLAYING 뱃지 */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5 items-end h-3">
                {[1, 0.6, 1, 0.4, 0.8].map((h, i) => (
                  <div
                    key={i}
                    className="w-0.5 bg-[#f5c842] rounded-full transition-all duration-300"
                    style={{
                      height: `${h * 12}px`,
                      opacity: bpmTick ? h : h * 0.5,
                    }}
                  />
                ))}
              </div>
              <span className="text-[9px] text-[#f5c842] font-bold tracking-widest">NOW PLAYING</span>
            </div>

            {/* 트랙 정보 */}
            <div className="mb-5">
              <div className="text-[1.6rem] font-black text-white leading-tight tracking-tight">
                {currentTrack.title}
              </div>
              <div className="text-[#9090a0] mt-1 text-sm">{currentTrack.artist}</div>
              <div className="flex items-center gap-2 mt-3">
                <div
                  className="flex items-center gap-1.5 bg-[#f5c842]/10 border border-[#f5c842]/20 rounded-full px-3 py-1"
                  style={{ animation: `bpmPulse ${60 / currentTrack.bpm}s ease-in-out infinite` }}
                >
                  <Music2 size={11} className="text-[#f5c842]" />
                  <span className="text-[#f5c842] font-bold text-xs">{currentTrack.bpm} BPM</span>
                </div>
              </div>
            </div>

            {/* 투표 전 */}
            {!vote && (
              <div>
                <div className="text-[10px] text-[#4a4a5a] text-center mb-3 tracking-widest">
                  이 곡 어때요?
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleVote('like')}
                    className="group py-5 rounded-2xl border border-white/[0.08] active:scale-95 transition-all duration-150 hover:border-emerald-500/40 hover:bg-emerald-500/5"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">👍</div>
                    <div className="text-xs text-[#6b6b7a] font-medium group-hover:text-emerald-400 transition-colors">좋아</div>
                  </button>
                  <button
                    onClick={() => handleVote('dislike')}
                    className="group py-5 rounded-2xl border border-white/[0.08] active:scale-95 transition-all duration-150 hover:border-rose-500/40 hover:bg-rose-500/5"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">👎</div>
                    <div className="text-xs text-[#6b6b7a] font-medium group-hover:text-rose-400 transition-colors">별로</div>
                  </button>
                </div>
              </div>
            )}

            {/* 투표 후 */}
            {vote && (
              <div>
                {/* 내 반응 뱃지 */}
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                    vote === 'like'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
                  }`}>
                    <span>{vote === 'like' ? '👍' : '👎'}</span>
                    <span>{vote === 'like' ? '좋아요 눌렀어요' : '별로예요'}</span>
                    {selectedVibe && <span>{selectedVibe.emoji}</span>}
                  </div>
                </div>

                {/* 집계 바 */}
                <div className="mb-1 flex justify-between text-[10px] text-[#6b6b7a]">
                  <span>👍 {likeRatio}%</span>
                  <span>{totalVotes}명 참여</span>
                  <span>{100 - likeRatio}% 👎</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden border border-white/[0.06]">
                  <div
                    className="h-full rounded-full bar-grow"
                    style={{
                      width: `${likeRatio}%`,
                      background: 'linear-gradient(90deg, #34d399, #10b981)',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Vibe 팔레트 */}
            {showVibe && (
              <div className="vibe-panel mt-4 pt-4 border-t border-white/[0.06]">
                <div className="text-[9px] text-[#4a4a5a] text-center mb-3 tracking-widest">
                  어떤 느낌이야? <span className="text-[#3a3a4a]">(선택 안 해도 돼요)</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {palette.map(v => (
                    <button
                      key={v.key}
                      onClick={() => handleVibe(v)}
                      className="flex flex-col items-center py-3 rounded-xl border border-white/[0.06] active:scale-90 transition-all hover:border-white/20 hover:bg-white/[0.04]"
                      style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                      <span className="text-xl leading-none">{v.emoji}</span>
                      <span className="text-[8px] text-[#6b6b7a] mt-1.5 leading-tight text-center">{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 하단 라인 */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        {/* 다음 곡 */}
        <div className="mx-4 mt-2 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[9px] text-[#4a4a5a] font-bold tracking-widest mb-0.5">UP NEXT</div>
              <div className="text-sm text-[#6b6b7a] font-medium">{nextTrack.title}</div>
              <div className="text-[11px] text-[#4a4a5a] mt-0.5">{nextTrack.artist}</div>
            </div>
            <div className="text-[10px] text-[#4a4a5a] shrink-0">♩ {nextTrack.bpm} BPM</div>
          </div>
        </div>

        {/* 히스토리 */}
        <div className="mx-4 mt-2 rounded-xl border border-white/[0.05] overflow-hidden bg-white/[0.02]">
          <button
            onClick={() => setShowHistory(h => !h)}
            className="w-full flex items-center justify-between px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-[#6b6b7a] font-bold tracking-widest">오늘 플레이리스트</span>
              <span className="text-[9px] text-[#3a3a4a]">{history.length}곡</span>
            </div>
            {showHistory
              ? <ChevronUp size={13} className="text-[#4a4a5a]" />
              : <ChevronDown size={13} className="text-[#4a4a5a]" />
            }
          </button>
          {showHistory && (
            <div className="px-4 pb-4 space-y-3 border-t border-white/[0.04]">
              <div className="h-2" />
              {history.map((t, i) => {
                const total = t.likes + t.dislikes
                const pct   = total > 0 ? Math.round((t.likes / total) * 100) : 0
                return (
                  <div key={t.id} className="flex items-center gap-3">
                    <span className="text-[#4a4a5a] text-xs w-4 text-right">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] text-[#9090a0] font-medium truncate">{t.title}</div>
                      <div className="text-[10px] text-[#4a4a5a] truncate">{t.artist}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className={`text-xs font-bold ${pct >= 80 ? 'text-emerald-400' : 'text-[#6b6b7a]'}`}>
                        👍 {pct}%
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* 신청곡 */}
        <div className="mx-4 mt-2 mb-8">
          {!showRequest ? (
            <button
              onClick={() => setShowRequest(true)}
              className="w-full py-3.5 rounded-xl border border-white/[0.06] text-[#6b6b7a] text-sm font-medium flex items-center justify-center gap-2 hover:border-white/[0.12] hover:text-[#9090a0] transition-all"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <Music2 size={14} />
              신청곡 하기
            </button>
          ) : (
            <div className="vibe-panel border border-white/[0.08] rounded-2xl p-4 space-y-2.5"
              style={{ background: 'linear-gradient(145deg, #1e1e26 0%, #16161e 100%)' }}
            >
              <div className="text-[9px] text-[#6b6b7a] font-bold tracking-widest">신청곡</div>
              <input
                placeholder="곡 제목"
                value={requestTitle}
                onChange={e => setRequestTitle(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-white placeholder-[#3a3a4a] outline-none focus:border-white/20"
              />
              <input
                placeholder="아티스트 (선택)"
                value={requestArtist}
                onChange={e => setRequestArtist(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-white placeholder-[#3a3a4a] outline-none focus:border-white/20"
              />
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => { setShowRequest(false); setRequestTitle(''); setRequestArtist('') }}
                  className="py-3 rounded-xl border border-white/[0.06] text-[#6b6b7a] text-sm"
                >
                  취소
                </button>
                <button
                  onClick={() => { setShowRequest(false); setRequestTitle(''); setRequestArtist('') }}
                  className="py-3 rounded-xl text-[#0d0d0f] text-sm font-bold flex items-center justify-center gap-1.5"
                  style={{ background: 'linear-gradient(135deg, #f5c842, #f0a830)' }}
                >
                  <Send size={13} /> 신청
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
