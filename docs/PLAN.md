# 작업 계획

## ⏸ 홀딩 (2026-03-23)

**사유**: DJ 친구가 Virtual DJ 무료 버전 사용 중.
Network Control Plugin은 **Pro 라이선스** ($19/월 or $299 평생) 이상에서만 지원.

**재개 조건 (둘 중 하나)**:
- DJ 친구가 VDJ Pro 구매 → STEP 3부터 전체 플로우 그대로 진행
- Pro 없이 진행 결정 → 수동 입력 방식(fallback)으로만 운영, Agent(STEP 4) 스킵

**다음에 시작할 곳**: STEP 3 — 백엔드 기반 API

---

## 진행 방식
- 각 단계를 순서대로 완료 후 다음 단계 진행
- 단계 완료 시 [ ] → [x] 체크
- 설계 변경 발생 시 관련 문서 즉시 현행화

---

## STEP 1 — UI 목업 (디자인 우선) ✅ 완료

목표: 코드 작성 전에 화면을 확정한다. 실제 React 컴포넌트로 만들어 브라우저에서 확인.

### 1-1. 청중 페이지 목업
- [x] 기본 레이아웃 (다크 모드, 모바일 375px 기준)
- [x] 이전 곡 / 현재 곡(BPM) / 다음 곡 섹션
- [x] Layer 1 반응 UI (👍 / 👎 버튼, 투표 후 집계 바)
- [x] Layer 2 vibe 팔레트 (슬라이드업, vote 결과에 따라 다른 세트)
- [x] 플레이리스트 히스토리 섹션
- [x] 신청곡 입력 UI
- [x] 접속자 수 표시
- [x] Reaction Rain, Room Pulse, BPM 펄스 애니메이션

### 1-2. DJ 코파일럿 목업
- [x] 세션 시작/종료 버튼
- [x] 현재 곡 + 실시간 vote 비율 바
- [x] vibe 세부 분포 리스트
- [x] 신청곡 목록 (수락/거절 버튼)
- [x] 수동 곡 입력 폼
- [x] 접속자 수
- [x] VDJ 연결 상태 뱃지, 에너지 뱃지

### 1-3. 리포팅 대시보드 목업
- [x] 세션 요약 카드 (곡수/시간/접속자/만족도)
- [x] Top 3 하이라이트
- [x] 곡별 vote 집계 (만족도 색상 구분)
- [x] BPM 대역별 만족도 차트 + 인사이트
- [x] 스크롤 시 바 애니메이션

### 1-4. 목업 검토 및 확정
- [x] 전체 화면 흐름 검토 완료
- [x] UX.md 최종 업데이트

---

## STEP 2 — 프로젝트 세팅 ✅ 완료

목표: 개발 환경 구성 및 폴더 구조 확정

- [x] 모노레포 구조 확정 및 폴더 생성
- [x] backend: FastAPI + Python 3.13 가상환경 + 의존성 설치
- [x] backend: SQLAlchemy 모델 정의 (Session, Track, Reaction, SongRequest)
- [x] backend: Alembic 마이그레이션 → MySQL sway DB 테이블 생성
- [x] backend: .env 설정 (localhost:3306 / root / sway)
- [x] backend: FastAPI 앱 기동 확인 (/health)
- [x] frontend: React + Vite (STEP 1에서 완료)
- [x] agent: 폴더 구조 생성
- [x] 공통 .gitignore 작성

---

## STEP 3 — 백엔드 기반

목표: DB 스키마 및 핵심 API 구현

### 3-1. DB 스키마
- [ ] SQLite 설정 (SQLAlchemy ORM)
- [ ] 모델 정의: DJ, Session, Track, Reaction, Request
- [ ] 마이그레이션 설정 (Alembic)

### 3-2. 핵심 REST API
- [ ] Session API (생성/조회/종료)
- [ ] Track API (생성/현재곡 업데이트/다음곡 업데이트)
- [ ] Reaction API (vote 저장, vibe 저장, 집계 조회)
- [ ] Request API (신청곡 등록/수락/거절)
- [ ] share_code 생성 및 세션 입장 API

### 3-3. WebSocket 서버
- [ ] 연결 관리 (세션별 채널)
- [ ] 이벤트 브로드캐스트 구현
  - track.current / track.next
  - reaction.update / reaction.rain
  - request.new / request.status
  - presence.update

### 3-4. 리포팅 API
- [ ] 세션별 곡 집계
- [ ] vibe 세부 집계
- [ ] BPM 대역별 만족도
- [ ] Top 3 조회

---

## STEP 4 — Agent

목표: Virtual DJ 연동 및 안정적인 곡 감지

- [ ] VDJ HTTP API 폴링 구현 (2초 간격)
- [ ] 크로스페이더 기반 current/next 판별 로직
- [ ] 곡 전환 감지 및 서버 Push
- [ ] 연결 끊김 시 자동 재시도 루프
- [ ] 크래시 자동 재시작 (watchdog)
- [ ] 시스템 트레이 앱 UI (pystray)
  - 트레이 아이콘 상태 표시 (연결됨/연결 안됨/에러)
  - 우클릭 메뉴 (상태 확인, 재시작, 종료)
- [ ] 에러 발생 시 운영자 알림 발송

---

## STEP 5 — 프론트엔드 (목업 → 실제 연동)

목표: STEP 1 목업을 백엔드와 연동

### 5-1. 공통
- [ ] 디자인 시스템 (색상, 타이포, 컴포넌트)
- [ ] WebSocket 훅 구현
- [ ] 라우팅 구조 (청중 / DJ / 리포팅)

### 5-2. 청중 페이지
- [ ] 세션 입장 (share_code / QR)
- [ ] 실시간 곡 정보 (WebSocket)
- [ ] 2레이어 반응 UI 연동
- [ ] 플레이리스트 히스토리
- [ ] 신청곡 제출
- [ ] 접속자 수 실시간 표시

### 5-3. DJ 코파일럿
- [ ] 세션 시작/종료
- [ ] 실시간 반응 현황 (WebSocket)
- [ ] 신청곡 목록 + 수락/거절
- [ ] 수동 곡 입력 (fallback)

### 5-4. 리포팅 대시보드
- [ ] 세션 목록
- [ ] 곡별 집계 테이블
- [ ] BPM 차트
- [ ] vibe 드릴다운

---

## STEP 6 — 통합 테스트

목표: 전체 흐름을 실제처럼 테스트

- [ ] Agent ↔ Backend ↔ Frontend 전체 연동 테스트
- [ ] 곡 전환 시나리오 테스트
- [ ] 다수 청중 동시 접속 테스트 (WebSocket)
- [ ] VDJ 미연결 → 수동 입력 fallback 테스트
- [ ] Agent 크래시 → 자동 재시작 테스트
- [ ] 모바일 브라우저 실사용 테스트 (어두운 환경)

---

## STEP 7 — 배포

목표: DJ 친구가 실제 공연에서 쓸 수 있는 환경 구성

- [ ] 백엔드 배포 (Railway or Fly.io)
- [ ] 프론트엔드 배포 (Vercel or 백엔드와 함께)
- [ ] 도메인 설정
- [ ] Agent 배포 패키지 (DJ 친구 PC용 설치 파일)
- [ ] 환경변수 및 시크릿 관리
- [ ] 에러 알림 연동 (운영자)

---

## STEP 8 — 경험 강화 (Phase 2)

목표: 서비스를 공연의 일부로 만들기

- [ ] Room Pulse (BPM·vote 기반 배경 시각화)
- [ ] Reaction Rain (실시간 이모지 효과)
- [ ] Vibe Card (세션 종료 후 개인 취향 카드, 이미지 저장·공유)
- [ ] DJ 에너지 추세 그래프
- [ ] DJ 세션 요약 카드 (SNS 공유용)

---

## STEP 9 — AI 인사이트 (Phase 3)

목표: 데이터로 더 나은 DJ 만들기

- [ ] 포스트 세션 AI 분석 (BPM 패턴, 에너지 흐름, 이탈 구간)
- [ ] 세션 간 비교
- [ ] DJ 성장 대시보드

---

## 현재 진행 단계

```
[x] STEP 1  UI 목업
[x] STEP 2  프로젝트 세팅
[ ] STEP 3  백엔드 기반      ← 현재
[ ] STEP 4  Agent
[ ] STEP 5  프론트엔드 연동
[ ] STEP 6  통합 테스트
[ ] STEP 7  배포
[ ] STEP 8  경험 강화
[ ] STEP 9  AI 인사이트
```
