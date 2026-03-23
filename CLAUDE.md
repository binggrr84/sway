# Sway — Claude 작업 컨텍스트

## 프로젝트 개요

스윙댄스 동아리에서 재즈 DJ를 하는 친구를 위한 실시간 청중 피드백 플랫폼.
Virtual DJ 소프트웨어와 연동해 현재 곡 정보를 청중에게 보여주고,
청중의 반응을 수집해 DJ에게 리포팅한다.

운영자(jjong)가 현장 없이도 유지보수할 수 있는 안정성이 중요.

## 작업 규칙

### 문서 관리 (최우선)
- 기획, 논의, 개발 등 **모든 작업 전** README.md, CLAUDE.md, docs/ 를 먼저 확인한다
- 논의나 개발 중 내용이 바뀌면 **즉시 관련 문서를 현행화**한다
- 문서와 실제 코드/설계가 항상 일치하도록 유지한다

### 개발 순서
- agent → backend → frontend 순으로 진행
- MVP(Phase 1) 완성 후 Phase 2, 3 순차 진행
- 백엔드와 에이전트는 Python(FastAPI), 프론트는 React + Vite
- DB는 SQLite로 시작, 추후 PostgreSQL 전환 고려

## 핵심 개념

- **Session**: DJ가 시작/종료하는 공연 단위
- **current / next track**: 크로스페이더 기준 덱 A/B 중 판별
- **vote**: 청중의 핵심 반응 — `like` or `dislike` (필수, Layer 1)
- **vibe**: 감정 표현 — vote 후 선택 가능한 이모지 (선택, Layer 2)
  - like 후: best(🌊) / perfect(🕺) / hotter(🔥) / chills(💫)
  - dislike 후: faster(⚡) / rest(😮‍💨) / meh(😐) / nope(🙈)
- **Room Pulse**: BPM + vote 집계 기반 배경 시각화 (Phase 2)
- **Vibe Card**: 세션 종료 후 청중 개인 취향 요약 카드 (Phase 2)

## 주요 외부 연동

- **Virtual DJ Network Control Plugin**: `http://127.0.0.1:8080`
  - `/query?script=deck 1 get_title` 형태로 덱 정보 조회
  - `/query?script=get_crossfader` 로 현재 메인 덱 판별
  - Pro 라이선스 필요, VDJ 2023+ 지원

## 사용 환경

- 장소: 스윙댄스 동아리 클럽 (어둠, 소음)
- 청중: 춤추다가 잠깐 폰 꺼내는 사람 → 3초 안에 끝나야 함
- UI: 다크 모드 기본, 모바일 우선, 큰 터치 영역

## 참고 문서

- [아키텍처](docs/ARCHITECTURE.md)
- [데이터 모델](docs/DATA_MODEL.md)
- [UX 설계](docs/UX.md)
- [로드맵](docs/ROADMAP.md)
