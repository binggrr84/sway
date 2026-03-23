# 시스템 아키텍처

## 전체 구조

```
┌──────────────────────────────────────┐
│  Virtual DJ (DJ PC)                  │
│  Network Control Plugin (HTTP API)   │
│  http://127.0.0.1:8080               │
└────────────────┬─────────────────────┘
                 │ 로컬 폴링 (2초 간격)
┌────────────────▼─────────────────────┐
│  Sway Agent (DJ PC 트레이 앱)         │
│  · 덱 A/B 상태 조회                   │
│  · 크로스페이더로 current/next 판별    │
│  · 곡 전환 감지 시 서버 Push           │
│  · VDJ 미실행 시 대기, 재연결 자동 시도│
│  · 연결 실패 시 DJ에게 수동 입력 안내  │
└────────────────┬─────────────────────┘
                 │ HTTPS POST
┌────────────────▼─────────────────────┐
│  Sway 백엔드 (FastAPI)                │
│  · 세션 / 트랙 / 반응 / 신청곡 관리   │
│  · WebSocket 실시간 브로드캐스트      │
│  · REST API (리포팅)                  │
│  · 에러 알림 발송 (운영자)            │
└──────┬─────────────────────┬──────────┘
       │                     │
┌──────▼──────┐    ┌─────────▼────────┐
│ 청중 페이지  │    │ DJ 코파일럿      │
│             │    │                  │
│ 이전 곡     │    │ 세션 시작/종료   │
│ 현재 곡+BPM │    │ 실시간 vote 비율 │
│ 다음 곡     │    │ vibe 분포        │
│ 히스토리    │    │ 에너지 추세      │
│ 반응 (2레이어)   │ 신청곡 목록     │
│ 신청곡      │    │ 접속자 수        │
│ Room Pulse  │    │ 수동 곡 입력     │
└─────────────┘    └──────────────────┘
                            │
                   ┌────────▼─────────┐
                   │ 리포팅 대시보드   │
                   │ 세션 아카이브     │
                   │ 곡별 vote/vibe 차트│
                   │ BPM 대역별 분석   │
                   │ AI 인사이트       │
                   │ Vibe Card 생성   │
                   └──────────────────┘
```

---

## Sway Agent 상세

DJ PC에 설치되는 경량 백그라운드 트레이 앱.

```
시작
 └─ 서버 연결 확인
 └─ VDJ HTTP API 연결 시도
      │
      ├─ 연결 실패 → 30초마다 재시도, 트레이 아이콘 경고 표시
      │              DJ 코파일럿에 "수동 입력 모드" 활성화
      │
      └─ 연결 성공 → 서버에 Session 생성
           │
           └─ 2초마다 폴링:
                · deck 1, deck 2 정보 조회 (title, artist, bpm)
                · get_crossfader 값으로 current/next 판별
                · current track 변경 감지 →
                    이전 곡 ended_at 기록 + 새 곡 played_at → 서버 Push
                · next track 변경 감지 →
                    서버 next_track 업데이트
                · 연결 끊기면 자동 재시도 루프 진입
```

---

## Virtual DJ API 연동

| 쿼리 | 설명 |
|---|---|
| `deck 1 get_title` | 덱 A 트랙 제목 |
| `deck 1 get_artist` | 덱 A 아티스트 |
| `deck 1 get_bpm` | 덱 A BPM |
| `deck 2 get_title` | 덱 B 트랙 제목 |
| `deck 2 get_artist` | 덱 B 아티스트 |
| `deck 2 get_bpm` | 덱 B BPM |
| `get_crossfader` | 크로스페이더 값 (0.0=덱A / 1.0=덱B) |
| `deck 1 get_play` | 덱 A 재생 여부 |

크로스페이더 < 0.5 → 덱 A = current, 덱 B = next
크로스페이더 ≥ 0.5 → 덱 B = current, 덱 A = next

---

## WebSocket 이벤트

| 이벤트 | 방향 | 설명 |
|---|---|---|
| `session.start` | 서버 → 클라이언트 | 세션 시작 |
| `session.end` | 서버 → 클라이언트 | 세션 종료 |
| `track.current` | 서버 → 클라이언트 | 현재 곡 변경 (title, artist, bpm) |
| `track.next` | 서버 → 클라이언트 | 다음 곡 변경 |
| `reaction.update` | 서버 → 클라이언트 | vote/vibe 집계 실시간 업데이트 |
| `reaction.rain` | 서버 → 클라이언트 | 개별 반응 이벤트 (Reaction Rain용) |
| `request.new` | 서버 → DJ | 신청곡 수신 알림 |
| `request.status` | 서버 → 클라이언트 | 신청곡 수락/거절 결과 |
| `presence.update` | 서버 → 클라이언트 | 접속자 수 변경 |

---

## 안정성 설계

### Agent 장애 대응
- VDJ 미실행 또는 연결 끊김 → 자동 재연결 루프 (30초 간격)
- 서버 연결 실패 → 로컬 버퍼링 후 재연결 시 일괄 전송
- 크래시 시 자동 재시작 (OS 레벨 watchdog 또는 프로세스 감시)

### 수동 입력 Fallback
VDJ 연동이 안 될 경우 DJ 코파일럿에서 직접 입력 가능:
```
제목: [          ]
아티스트: [      ]
BPM: [    ]
[곡 시작]
```

### 에러 알림
서버 다운, Agent 장시간 미연결 등 이상 상황 발생 시
운영자(jjong)에게 알림 발송 (Slack 웹훅 or 이메일).
