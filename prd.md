
# [PRD] PAI 스터디 트래커 (PAI Study Tracker)

## 1. 프로젝트 개요

* 
**프로젝트 이름**: PAI 스터디 트래커 (PAI Study Tracker) 


* 
**한 줄 설명**: Physical AI Lab(PAI) 스터디원 8명의 패스트캠퍼스 강의 진도를 실시간으로 추적하고, 수강 현황에 맞춰 AI가 격주 수요일 모임 아젠다를 자동 추천해 주는 스터디 전용 웹 서비스 


* 
**유형**: 스터디 전용 협업 웹 서비스 


* 
**타겟 유저**: Physical AI Lab 스터디원 8명 (강동일, 김지하, 박유호, 서지현, 여채원, 원광욱, 유다은, 임진혁) 


* 
**주요 목표**: 엑셀 기반 수동 진도 관리의 불편함을 개선하고, 9주 완강 및 격주 수요일 모임(2:00 PM)의 '레슨런 공유/토론' 선순환을 촉진함 



---

## 2. 개발 방식 및 기술 스택 (Claude Code 전용)

이번 프로젝트는 **Claude Code CLI** 단독 에이전트로 뼈대 생성부터 DB 연동, API 연동 및 Vercel 배포까지 일괄 개발을 진행합니다.

| 구분 | 기술 스택 | 선정 이유 및 역할 |
| --- | --- | --- |
| **개발 도구** | **Claude Code CLI** | CLI 기반으로 파일 생성, 패키지 설치, Supabase 연동, 빌드 검증을 직접 수행하는 자율 개발 에이전트 

 |
| **프론트엔드** | **React + Vite** | 빠른 초기 설정, 가벼운 빌드, 컴포넌트 단위 유연한 개발 환경 

 |
| **스타일링** | **Tailwind CSS + shadcn/ui** | 미니멀하고 정돈된 UI 컴포넌트(카드, 프로그레스 바, 테이블 등) 신속 구축 

 |
| **백엔드/DB** | **Supabase (PostgreSQL)** | 8인 스터디원의 진도 데이터, 과제 제출 링크, 질문 게시글을 리셋 없이 실시간 보존 및 공유 

 |
| **AI 모델** | **Gemini Pro API** | 스터디원들의 실시간 진도 현황 DB 데이터를 읽어와 모임 아젠다를 자동 생성/추천하는 엔진 

 |
| **배포/호스팅** | **Vercel** | GitHub 연동 기반 실시간 웹 사이트 무료 자동 배포 (CI/CD) 

 |

---

## 3. 핵심 기능 요구사항 (Functional Requirements)

### 3.1 상단 헤더 & 모임 D-Day 카운트다운

* **헤더 컴포넌트**: 서비스 타이틀(`PAI Study Tracker`) 및 스터디원 8명 전체 평균 진행률 표시.
* 
**격주 수요일 모임 D-Day 타이머**: 다음 수요일 모임(7/22, 8/5, 8/19 등 14:00)까지 남은 시간을 실시간으로 계산하여 표시.



3.2 [탭 1] 개개인별 강의 수강 현황 (Progress Tracker) 

* **8인 멤버 요약 카드**:
* 8명 스터디원의 프로필 카드가 상단에 나열됨.


* 각 멤버별 종합 달성률(전체 45일 기준 %) 및 주차별 진행 상태 게이지 표시.




* **일일 수강 체크 마트릭스 (Matrix Table)**:
* 엑셀 기반 9주 차, Part 1~13 전체 커리큘럼 항목을 테이블로 제공.


* 
**3단계 원클릭 토글 버튼**: `O` (완료), `△` (진행 중), `X` (미완료) 상태를 클릭 한 번으로 변경.


* 
**실시간 DB 동기화**: 버튼 클릭 시 브라우저가 리프레시되어도 유지되도록 Supabase DB에 즉시 업데이트.





3.3 [탭 2] 격주 모임 아젠다 & 과제 (Meetup & Challenge Hub) 

* 
**회차별 모임 타임라인 (1회차~5회차 카드)**:


* 회차별 권장 수강 범위, 메인 실전 과제 내용 표시.


* 
**실전 과제 제출함**: 스터디원이 직접 빌드한 Vercel 배포 주소 및 GitHub Repository 링크 업로드 및 갤러리 형태로 조회.




* **아젠다 및 질의응답 (Agenda Board)**:
* 강의 실습 중 발생한 에러, 궁금한 점, Discussion 주제를 자유롭게 등록 및 Upvote(투표).




* **🤖 AI 실시간 아젠다 자동 추천기 (AI Agenda Generator)**:
* 
**작동 로직**: `[AI 아젠다 추천받기]` 버튼 클릭 시, 현재 8인의 평균 진도율 및 미완료(X)/진행 중(△) 비율이 가장 높은 파트 데이터를 분석하여 Gemini API로 전달.


* 
**결과 출력**: 이번 모임 2:00 PM에 논의할 최적의 '토론 주제 2개 + AI 툴 활용/디버깅 팁 1개 + 과제 시연 가이드 1개'를 카드 형태로 자동 생성.





---

## 4. 9주 완강 로드맵 및 격주 모임 아젠다 매핑

| 회차 | 모임 일시 

 | 학습 범위 (주차) 

 | 제작 및 데모할 메인 서비스 

 | 메인 아젠다 & 레슨런 공유 포인트 

 |
| --- | --- | --- | --- | --- |
| **1회차** | <br>**7/22 (수) 14:00** 

 | <br>**1~2주차** (Part 1~4) 

 | <br>**유틸리티 서비스** (멀티링크 / 올인원 계산기 / 집중 트래커) 

 | Claude Code & Antigravity 커스텀 룰/스킬 세팅 및 PRD 프롬프팅 레슨런 공유 

 |
| **2회차** | **8/5 (수) 14:00** | <br>**3~4주차** (Part 5) 

 | <br>**업무 자동화 도구** (크롤링 / 뉴스 / 미팅로그 / 주식 봇) 

 | 백엔드/프론트엔드 분리 구현, API 키 설정 및 자동화 디버깅 노하우 공유 

 |
| **3회차** | **8/19 (수) 14:00** | <br>**5~6주차** (Part 6~8) 

 | <br>**인터랙티브 웹 / 게임 / DB 서비스** (심리테스트, 챗봇, Supabase 연동) 

 | AI Studio & Spline으로 'AI 티 안 나는' 디자인 뽑기 및 Supabase DB 연동 경험 공유 

 |
| **4회차** | **9/2 (수) 14:00** | <br>**7~8주차** (Part 9~12) 

 | <br>**실제 운영 가능한 SaaS / 지식 상품 판매 사이트** 

 | Vercel 배포, 도메인/SEO 자동화 및 CRM 이메일(Resend)/결제 연동 트러블슈팅 

 |
| **5회차** | **9/16 (수) 14:00** | <br>**9주차** (Part 13) 

 | <br>**AI Agent 서비스 & Multi-Agent 시스템** (Telegram/Discord 봇) 

 | Claude Code CLI를 활용한 AI 에이전트 구축 시연 및 9주 완강 총회고 

 |

---

## 5. 데이터베이스 설계 (Supabase DB Schema)

Claude Code가 Supabase에 구성해야 할 핵심 테이블 구조입니다.

```sql
-- 1. members (스터디원 정보)
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  nickname VARCHAR(50) NOT NULL,
  avatar_url TEXT
);

-- 2. progress_logs (일일 수강 체크 상태)
CREATE TABLE progress_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) ON DELETE CASCADE,
  chapter_id VARCHAR(100) NOT NULL, -- 예: "Part 1-Ch1"
  status VARCHAR(10) CHECK (status IN ('O', '△', 'X')) DEFAULT 'X',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(member_id, chapter_id)
);

-- 3. submissions (과제 제출 및 갤러리)
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) ON DELETE CASCADE,
  meetup_round INT NOT NULL, -- 모임 회차 (1~5)
  github_url TEXT,
  demo_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. agendas (모임 아젠다 및 질문 게시판)
CREATE TABLE agendas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meetup_round INT NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  is_ai_generated BOOLEAN DEFAULT FALSE,
  upvotes INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

```

---

## 6. 디자인 가이드 & 개발 제약 사항 (Design & Constraints)

1. **디자인 시스템**:
* 
**컬러**: Black, White & Slate Gray 중심의 미니멀리즘 인터페이스 (Dark Mode 지원).


* 
**반응성**: 수강 체크 클릭 시 별도의 저장 버튼 없이 즉시 반영되는 **Instant Feedback** UI 구현.


* 
**이모지 사용 제한**: UI 텍스트 내 이모지 사용을 금지하고, `Lucide React` 아이콘만 깔끔하게 적용.




2. **데이터 지속성 (Data Persistence)**:
* LocalStorage가 아닌 **Supabase DB**를 사용하여 8명의 상태 변화가 실시간 공유/보존되도록 설정.




3. **환경 변수 관리**:
* Supabase URL, Anon Key 및 Gemini API Key는 `.env.local` 파일에 기재하여 보안 유지.


