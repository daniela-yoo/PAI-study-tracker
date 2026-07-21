import type { Chapter } from '@/types'

/**
 * 실제 강의 커리큘럼(PDF 강의계획서) 기준 Part 1~13의 CH 목록.
 * "9주 완강 로드맵"(prd.md 4장)의 주차별 Part 그룹핑과 맞춰 각 CH에 주차를 배정한다.
 */
interface PartDef {
  part: number
  title: string
  chapters: string[]
}

const PARTS: PartDef[] = [
  { part: 1, title: '바이브코딩의 기초', chapters: ['바이브코딩', '필수 용어 이해하기'] },
  { part: 2, title: '실전 도구 익히기', chapters: ['Antigravity', 'Claude code'] },
  { part: 3, title: '기획', chapters: ['기획의 중요성'] },
  {
    part: 4,
    title: '유틸리티 서비스',
    chapters: ['멀티 링크 프로필 페이지', '올인원 계산기', '집중 시간 트래커 캘린더'],
  },
  {
    part: 5,
    title: '업무 자동화 도구',
    chapters: [
      '쇼핑몰 리뷰 크롤링 자동화 봇',
      '뉴스 수집 자동화 봇',
      '미팅로그 에이전트',
      '주식 기록 자동화',
      '데이터 시각화 대시보드',
    ],
  },
  {
    part: 6,
    title: '인터랙티브 웹',
    chapters: [
      '디자인의 중요성',
      'AI studio',
      '3D/마우스 반응형 웹사이트',
      '인터랙티브 스크롤 웹사이트',
      '이벤트 신청 랜딩페이지',
    ],
  },
  { part: 7, title: '재미&게임', chapters: ['직장인 심리 테스트 게임', '나만의 캐릭터 챗봇'] },
  { part: 8, title: '데이터베이스', chapters: ['정보 저장하기', '프로젝트와 연결하기'] },
  { part: 9, title: '배포', chapters: ['세상 밖으로 출시하기'] },
  { part: 10, title: 'CRM 서비스', chapters: ['기본 설정', 'CRM 서비스'] },
  {
    part: 11,
    title: '지식 상품 판매 사이트 만들기',
    chapters: ['디자인', '데이터베이스', '결제 및 배포'],
  },
  {
    part: 12,
    title: '운영하기',
    chapters: ['나만의 주소 만들기', '인터넷에 등록하기', '데이터 분석하기', '에러 및 보안 설정하기'],
  },
  {
    part: 13,
    title: 'Claude Code를 OpenClaw처럼 쓰는 방법',
    chapters: [
      'AI Agent 봇이란?',
      'Telegram 봇 생성하기',
      '[미니 프로젝트 1] Youtube 요약 봇',
      '[미니 프로젝트 2] 리서치 봇',
      '[미니 프로젝트 3] 아침 브리핑 봇',
      '[최종 프로젝트] Agent 팀 자율 개발',
    ],
  },
]

/** part -> 기본 주차. Part 5만 CH 인덱스에 따라 3주차/4주차로 나뉜다(아래 buildCurriculum 참고). */
const PART_WEEK: Record<number, number> = {
  1: 1,
  2: 1,
  3: 2,
  4: 2,
  6: 5,
  7: 6,
  8: 6,
  9: 7,
  10: 7,
  11: 7,
  12: 8,
  13: 9,
}

function weekForChapter(part: number, chapterIndex: number): number {
  if (part === 5) return chapterIndex < 3 ? 3 : 4 // CH01~03 -> 3주차, CH04~05 -> 4주차
  return PART_WEEK[part]
}

function buildCurriculum(): Chapter[] {
  const chapters: Chapter[] = []
  let order = 0

  for (const partDef of PARTS) {
    partDef.chapters.forEach((chapterTitle, idx) => {
      const chNumber = idx + 1
      order += 1
      chapters.push({
        id: `Part${partDef.part}-Ch${chNumber}`,
        week: weekForChapter(partDef.part, idx),
        part: partDef.part,
        partLabel: `Part ${partDef.part}`,
        title: `Part${partDef.part}.-Ch${chNumber}.${chapterTitle}`,
        order,
      })
    })
  }

  return chapters
}

export const CURRICULUM: Chapter[] = buildCurriculum()

export const WEEKS = Array.from(new Set(CURRICULUM.map((c) => c.week))).sort((a, b) => a - b)

export function getChaptersByWeek(week: number): Chapter[] {
  return CURRICULUM.filter((c) => c.week === week)
}
