import { useState } from 'react'
import { Users, Music2, Check, X, Square, Play, Wifi, WifiOff, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import {
  currentSession, currentTrack, nextTrack,
  vibeData, songRequests,
} from '../data/dummy'

const totalVotes = currentTrack.likes + currentTrack.dislikes
const likeRatio  = Math.round((currentTrack.likes / totalVotes) * 100)

function EnergyBadge({ pct }) {
  if (pct >= 75) return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
      <TrendingUp size={11} className="text-emerald-400" />
      <span className="text-[10px] text-emerald-400 font-semibold">반응 좋아요</span>
    </div>
  )
  if (pct >= 50) return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#f5c842]/10 border border-[#f5c842]/20 rounded-full">
      <Minus size={11} className="text-[#f5c842]" />
      <span className="text-[10px] text-[#f5c842] font-semibold">반응 보통</span>
    </div>
  )
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full">
      <TrendingDown size={11} className="text-rose-400" />
      <span className="text-[10px] text-rose-400 font-semibold">반응 낮음</span>
    </div>
  )
}

export default function DJPage() {
  const [sessionActive, setSessionActive] = useState(true)
  const [requests, setRequests]           = useState(songRequests)
  const [showManual, setShowManual]       = useState(false)
  const [vdjConnected]                    = useState(true) // 시뮬레이션
  const [manualTitle, setManualTitle]     = useState('')
  const [manualArtist, setManualArtist]   = useState('')
  const [manualBpm, setManualBpm]         = useState('')

  function handleRequest(id, status) {
    setRequests(r => r.map(req => req.id === id ? { ...req, status } : req))
  }

  const allVibes = [...vibeData.like, ...vibeData.dislike]
  const maxVibe  = Math.max(...allVibes.map(v => v.count), 1)
  const pendingCount = requests.filter(r => r.status === 'pending').length

  return (
    <div className="min-h-svh bg-[#0d0d0f] text-white max-w-[480px] mx-auto px-4 py-5 space-y-3">

      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-black tracking-widest text-xl">SWAY</span>
          <span className="text-[10px] text-[#4a4a5a] font-bold tracking-widest border border-[#2a2a32] rounded px-1.5 py-0.5">DJ</span>
        </div>
        <div className="flex items-center gap-2">
          {/* VDJ 연결 상태 */}
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
            vdjConnected
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
          }`}>
            {vdjConnected
              ? <><Wifi size={10} /> VDJ 연결됨</>
              : <><WifiOff size={10} /> VDJ 미연결</>
            }
          </div>
          {/* 세션 토글 */}
          <button
            onClick={() => setSessionActive(s => !s)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              sessionActive
                ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25'
                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
            }`}
          >
            {sessionActive ? <><Square size={10} /> 종료</> : <><Play size={10} /> 시작</>}
          </button>
        </div>
      </div>

      {/* 접속자 */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-emerald-400 text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <Users size={12} />
          <span className="font-semibold">{currentSession.presence}명 접속 중</span>
        </div>
        <EnergyBadge pct={likeRatio} />
      </div>

      {/* 현재 곡 카드 */}
      <div
        className="rounded-2xl border border-white/10 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1e1e26 0%, #16161e 100%)' }}
      >
        <div className="h-0.5 bg-gradient-to-r from-transparent via-[#f5c842] to-transparent opacity-60" />
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-0.5 items-end h-3">
              {[1, 0.6, 1, 0.4, 0.8].map((h, i) => (
                <div key={i} className="w-0.5 bg-[#f5c842] rounded-full"
                  style={{ height: `${h * 12}px` }} />
              ))}
            </div>
            <span className="text-[9px] text-[#f5c842] font-bold tracking-widest">NOW PLAYING</span>
          </div>

          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="min-w-0">
              <div className="text-xl font-black text-white leading-tight">{currentTrack.title}</div>
              <div className="text-[#9090a0] text-sm mt-0.5">{currentTrack.artist}</div>
              <div className="flex items-center gap-1.5 mt-2 bg-[#f5c842]/10 border border-[#f5c842]/20 rounded-full px-2.5 py-1 w-fit">
                <Music2 size={10} className="text-[#f5c842]" />
                <span className="text-[#f5c842] text-xs font-bold">{currentTrack.bpm} BPM</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-3xl font-black text-white">{likeRatio}%</div>
              <div className="text-xs text-[#6b6b7a] mt-0.5">👍 만족도</div>
            </div>
          </div>

          {/* 메인 vote 바 */}
          <div className="mb-1 flex justify-between text-[10px] text-[#6b6b7a]">
            <span>👍 {currentTrack.likes}명</span>
            <span>총 {totalVotes}명</span>
            <span>{currentTrack.dislikes}명 👎</span>
          </div>
          <div className="h-3 rounded-full bg-white/5 overflow-hidden border border-white/[0.06] relative">
            <div
              className="h-full rounded-full bar-grow"
              style={{
                width: `${likeRatio}%`,
                background: 'linear-gradient(90deg, #34d399, #10b981)',
              }}
            />
          </div>

          {/* Vibe 분포 */}
          <div className="mt-4 space-y-2">
            {allVibes.map(v => {
              const isLike = vibeData.like.some(x => x.key === v.key)
              return (
                <div key={v.key} className="flex items-center gap-2.5">
                  <span className="text-sm w-5">{v.emoji}</span>
                  <span className="text-[10px] text-[#6b6b7a] w-14">{v.label}</span>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bar-grow ${isLike ? 'bg-emerald-500/50' : 'bg-indigo-500/50'}`}
                      style={{ width: `${(v.count / maxVibe) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#4a4a5a] w-4 text-right">{v.count}</span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      {/* 다음 곡 */}
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl px-4 py-3">
        <div className="text-[9px] text-[#4a4a5a] font-bold tracking-widest mb-1">UP NEXT</div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white text-sm font-semibold">{nextTrack.title}</div>
            <div className="text-[#6b6b7a] text-xs">{nextTrack.artist}</div>
          </div>
          <div className="text-xs text-[#4a4a5a]">♩ {nextTrack.bpm} BPM</div>
        </div>
      </div>

      {/* 신청곡 */}
      <div className="border border-white/[0.06] rounded-2xl overflow-hidden bg-white/[0.02]">
        <div className="px-4 py-3 border-b border-white/[0.05] flex items-center justify-between">
          <span className="text-[9px] text-[#6b6b7a] font-bold tracking-widest">신청곡</span>
          {pendingCount > 0 && (
            <span className="bg-[#f5c842] text-[#0d0d0f] text-[9px] font-black px-2 py-0.5 rounded-full">
              {pendingCount}건
            </span>
          )}
        </div>
        {requests.length === 0 ? (
          <div className="px-4 py-6 text-center text-xs text-[#4a4a5a]">신청곡이 없어요</div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {requests.map(req => (
              <div key={req.id} className="flex items-center gap-3 px-4 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium truncate">{req.title}</div>
                  {req.artist && <div className="text-xs text-[#6b6b7a] truncate">{req.artist}</div>}
                </div>
                {req.status === 'pending' ? (
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleRequest(req.id, 'accepted')}
                      className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20 transition-colors active:scale-90"
                    >
                      <Check size={13} />
                    </button>
                    <button
                      onClick={() => handleRequest(req.id, 'passed')}
                      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#6b6b7a] flex items-center justify-center hover:bg-white/[0.08] transition-colors active:scale-90"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <span className={`text-xs shrink-0 font-medium ${
                    req.status === 'accepted' ? 'text-emerald-400' : 'text-[#4a4a5a]'
                  }`}>
                    {req.status === 'accepted' ? '✓ 수락' : '패스'}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 수동 입력 */}
      <div className="border border-white/[0.06] rounded-2xl overflow-hidden bg-white/[0.02]">
        <button
          onClick={() => setShowManual(m => !m)}
          className="w-full flex items-center justify-between px-4 py-3"
        >
          <span className="text-[9px] text-[#6b6b7a] font-bold tracking-widest">수동 곡 입력</span>
          <span className={`text-[9px] px-2 py-0.5 rounded border ${
            vdjConnected
              ? 'text-[#3a3a4a] border-[#2a2a32]'
              : 'text-rose-400 border-rose-500/30 bg-rose-500/10'
          }`}>
            {vdjConnected ? 'VDJ 연결됨' : 'VDJ 미연결'}
          </span>
        </button>
        {showManual && (
          <div className="px-4 pb-4 space-y-2 border-t border-white/[0.04]">
            <div className="h-1" />
            <input
              placeholder="곡 제목"
              value={manualTitle}
              onChange={e => setManualTitle(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-white placeholder-[#3a3a4a] outline-none focus:border-white/20"
            />
            <input
              placeholder="아티스트"
              value={manualArtist}
              onChange={e => setManualArtist(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-white placeholder-[#3a3a4a] outline-none focus:border-white/20"
            />
            <input
              placeholder="BPM"
              value={manualBpm}
              onChange={e => setManualBpm(e.target.value)}
              type="number"
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-3.5 py-3 text-sm text-white placeholder-[#3a3a4a] outline-none focus:border-white/20"
            />
            <button
              className="w-full py-3 rounded-xl text-[#0d0d0f] text-sm font-black mt-1"
              style={{ background: 'linear-gradient(135deg, #f5c842, #f0a830)' }}
            >
              곡 시작
            </button>
          </div>
        )}
      </div>

      <div className="h-2" />
    </div>
  )
}
