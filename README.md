# Sway

> 재즈 DJ와 청중을 실시간으로 연결하는 감성 피드백 플랫폼
> DJ는 청중의 반응을 읽고, 청중은 공연에 참여한다.

## 개요

스윙댄스 동아리에서 재즈 디제잉을 하는 DJ가 청중의 실시간 반응을 받고,
세션이 끝난 후 데이터를 분석할 수 있는 웹 서비스.

청중은 QR코드로 접속해 현재 곡 정보(제목·아티스트·BPM)를 확인하고,
👍/👎로 반응하거나 감정 이모지로 더 세밀하게 표현한다.

## 핵심 사용자

| 사용자 | 목적 |
|---|---|
| DJ (호스트) | 청중 반응 실시간 파악, 공연 후 데이터 분석 |
| 청중 (게스트) | 현재/이전/다음 곡 확인, 반응 표현, 공연 참여 |
| 운영자 (jjong) | 서비스 유지보수, 장애 대응 |

## 주요 기능

### Phase 1 — MVP
- Virtual DJ 자동 연동 (현재/이전/다음 곡, BPM 실시간 감지)
- 2레이어 반응 시스템 (👍/👎 + 감정 vibe 선택)
- 세션 플레이리스트 히스토리
- DJ 코파일럿 뷰 (실시간 반응 현황, 신청곡 관리)
- 신청곡 시스템
- VDJ 미연결 시 수동 입력 fallback
- Agent 자동 재시작 + 에러 알림

### Phase 2 — 경험 강화
- Room Pulse (BPM·반응 기반 배경 시각화)
- Reaction Rain (실시간 이모지 효과)
- Vibe Card (개인 취향 요약 카드, SNS 공유)
- 에너지 추세 그래프

### Phase 3 — 인사이트
- AI 포스트 세션 분석
- 세션 간 비교
- DJ 성장 대시보드

## 프로젝트 구조

```
sway/
├── agent/        # DJ PC 트레이 앱 (Virtual DJ 연동)
├── backend/      # FastAPI 서버
├── frontend/     # React 앱 (청중/DJ/리포팅 페이지)
└── docs/         # 설계 문서
```

## 기술 스택

| 영역 | 기술 |
|---|---|
| Agent | Python + pystray |
| Backend | FastAPI + WebSocket |
| DB | SQLite → PostgreSQL |
| Frontend | React + Vite |
| 배포 | Railway or Fly.io |

## 문서

- [작업 계획](docs/PLAN.md)
- [아키텍처](docs/ARCHITECTURE.md)
- [데이터 모델](docs/DATA_MODEL.md)
- [UX 설계](docs/UX.md)
- [로드맵](docs/ROADMAP.md)
