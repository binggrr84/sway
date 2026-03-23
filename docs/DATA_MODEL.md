# 데이터 모델

## 엔티티 관계

```
DJ
 └── sessions[]
       ├── tracks[]
       │     └── reactions[]  (vote + optional vibe)
       └── requests[]         (신청곡)
```

---

## 상세 스키마

### DJ
```
DJ {
  id          string    (uuid)
  name        string
  created_at  datetime
}
```

### Session
```
Session {
  id               string    (uuid)
  dj_id            string
  title            string    (예: "2026-03-22 스윙댄스 클럽 세트")
  status           enum      live | ended
  started_at       datetime
  ended_at         datetime?
  current_track_id string?   (실시간)
  next_track_id    string?   (실시간)
  share_code       string    (QR코드용 단축 코드, 6자리)
}
```

### Track
```
Track {
  id          string    (uuid)
  session_id  string
  title       string
  artist      string
  bpm         float?    (스윙댄스 맥락에서 핵심 정보)
  deck        enum      A | B
  played_at   datetime  (메인 덱 전환 시각)
  ended_at    datetime? (다음 곡 전환 시각)
  order       int       (세션 내 재생 순서)
  is_manual   boolean   (VDJ 미연결 시 DJ가 수동 입력한 경우)
}
```

### Reaction
```
Reaction {
  id          string    (uuid)
  track_id    string
  session_id  string
  vote        enum      like | dislike          (Layer 1, 필수)
  vibe        enum?     (Layer 2, 선택 — 아래 vibe 타입 참고)
  created_at  datetime
}
```

#### Vibe 타입 (vote에 따라 다른 팔레트)

vote = `like` 일 때:
| vibe | 이모지 | 표현 | 의미 |
|---|---|---|---|
| `best` | 🌊 | 최고야 | 오늘 최고의 곡 |
| `perfect` | 🕺 | 딱 좋아 | 템포·분위기 완벽 |
| `hotter` | 🔥 | 더 달아 | 더 뜨겁게 올려줘 |
| `chills` | 💫 | 소름이야 | 전율, 황홀함 |

vote = `dislike` 일 때:
| vibe | 이모지 | 표현 | 의미 |
|---|---|---|---|
| `faster` | ⚡ | 더빠르게 | 템포가 너무 낮아 |
| `rest` | 😮‍💨 | 쉬어가자 | 에너지가 너무 높거나 지침 |
| `meh` | 😐 | 그냥별로 | 취향 아님 |
| `nope` | 🙈 | 이건아냐 | 강한 거부감 |

> 한 사람은 한 곡에 vote 1회, vibe 1회만 가능. 곡이 바뀌면 초기화.

### Request (신청곡)
```
Request {
  id          string    (uuid)
  session_id  string
  title       string    (자유 입력)
  artist      string?
  status      enum      pending | accepted | passed
  created_at  datetime
  updated_at  datetime
}
```

---

## 리포팅용 집계 쿼리

```sql
-- 곡별 vote 집계 (메인 지표)
SELECT
  t.title, t.artist, t.bpm, t.order,
  SUM(CASE WHEN r.vote = 'like'    THEN 1 ELSE 0 END) as likes,
  SUM(CASE WHEN r.vote = 'dislike' THEN 1 ELSE 0 END) as dislikes,
  COUNT(*) as total,
  ROUND(SUM(CASE WHEN r.vote = 'like' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1) as like_pct
FROM tracks t
JOIN reactions r ON r.track_id = t.id
WHERE t.session_id = :session_id
GROUP BY t.id
ORDER BY t.order;

-- 곡별 vibe 세부 집계 (드릴다운)
SELECT t.title, r.vote, r.vibe, COUNT(*) as count
FROM tracks t
JOIN reactions r ON r.track_id = t.id
WHERE t.session_id = :session_id AND r.vibe IS NOT NULL
GROUP BY t.id, r.vote, r.vibe
ORDER BY t.order, count DESC;

-- BPM 대역별 만족도 (스윙댄스 인사이트)
SELECT
  CASE
    WHEN t.bpm < 120 THEN '~120 (Slow)'
    WHEN t.bpm < 140 THEN '120~140 (Medium)'
    ELSE '140+ (Fast)'
  END as bpm_range,
  ROUND(AVG(CASE WHEN r.vote = 'like' THEN 100.0 ELSE 0 END), 1) as like_pct,
  COUNT(DISTINCT t.id) as track_count
FROM tracks t
JOIN reactions r ON r.track_id = t.id
WHERE t.session_id = :session_id AND t.bpm IS NOT NULL
GROUP BY bpm_range;

-- 세션 Top 3 곡
SELECT t.title, t.artist,
  SUM(CASE WHEN r.vote = 'like' THEN 1 ELSE 0 END) as likes
FROM tracks t
JOIN reactions r ON r.track_id = t.id
WHERE t.session_id = :session_id
GROUP BY t.id
ORDER BY likes DESC
LIMIT 3;
```
