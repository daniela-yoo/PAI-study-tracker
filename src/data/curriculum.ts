import type { Chapter } from '@/types'

/**
 * 실제 스터디 진행표 기준 9주차 커리큘럼(34개 체크 항목).
 * Part12/13의 일부 챕터는 스터디에서 한 번에 묶어 체크하기로 해 하나의 행으로 합쳐져 있다
 * (예: Part12-Ch1,2 → 나만의 주소 만들기 + 인터넷에 등록하기).
 */
export interface WeekInfo {
  week: number
  dateRange: string
}

export const WEEK_INFO: WeekInfo[] = [
  { week: 1, dateRange: '6/29~7/3' },
  { week: 2, dateRange: '7/6~7/10' },
  { week: 3, dateRange: '7/13~7/17' },
  { week: 4, dateRange: '7/20~7/24' },
  { week: 5, dateRange: '7/27~7/31' },
  { week: 6, dateRange: '8/3~8/7' },
  { week: 7, dateRange: '8/10~8/14' },
  { week: 8, dateRange: '8/17~8/21' },
  { week: 9, dateRange: '8/24~8/28' },
]

export function getWeekDateRange(week: number): string {
  return WEEK_INFO.find((w) => w.week === week)?.dateRange ?? ''
}

interface RawChapter {
  week: number
  part: number
  ch: string
  title: string
}

const RAW_CURRICULUM: RawChapter[] = [
  { week: 1, part: 1, ch: '1', title: '바이브 코딩' },
  { week: 1, part: 1, ch: '2', title: '필수 용어 이해하기' },
  { week: 1, part: 2, ch: '1', title: 'Antigravity' },
  { week: 1, part: 2, ch: '2', title: 'Claude Code' },
  { week: 1, part: 3, ch: '1', title: '기획의 중요성' },

  { week: 2, part: 4, ch: '1', title: '멀티 링크 프로필 페이지' },
  { week: 2, part: 4, ch: '2', title: '올인원 계산기' },
  { week: 2, part: 4, ch: '3', title: '집중 시간 트래커 캘린더' },

  { week: 3, part: 5, ch: '1', title: '쇼핑몰 리뷰 크롤링 봇' },
  { week: 3, part: 5, ch: '2', title: '뉴스 수집 자동화 봇' },

  { week: 4, part: 5, ch: '3', title: '미팅로그 에이전트' },
  { week: 4, part: 5, ch: '4', title: '주식 기록 자동화' },
  { week: 4, part: 5, ch: '5', title: '데이터 시각화 대시보드' },

  { week: 5, part: 6, ch: '1', title: '디자인의 중요성' },
  { week: 5, part: 6, ch: '2', title: 'AI Studio' },
  { week: 5, part: 6, ch: '3', title: '3D/마우스 반응형 웹사이트' },
  { week: 5, part: 6, ch: '4', title: '인터랙티브 스크롤 웹사이트' },
  { week: 5, part: 6, ch: '5', title: '이벤트 신청 랜딩페이지' },

  { week: 6, part: 7, ch: '1', title: '직장인 심리 테스트 게임' },
  { week: 6, part: 7, ch: '2', title: '나만의 캐릭터 챗봇' },
  { week: 6, part: 8, ch: '1', title: '정보 저장하기' },
  { week: 6, part: 8, ch: '2', title: '프로젝트와 연결하기' },

  { week: 7, part: 9, ch: '1', title: '세상 밖으로 출시하기' },
  { week: 7, part: 10, ch: '1', title: '기본 설정' },
  { week: 7, part: 10, ch: '2', title: 'CRM 서비스' },

  { week: 8, part: 11, ch: '1', title: '디자인 (PRD,프론트/백엔드,테스트)' },
  { week: 8, part: 11, ch: '2', title: '데이터베이스' },
  { week: 8, part: 11, ch: '3', title: '결제 및 배포' },
  { week: 8, part: 12, ch: '1,2', title: '나만의 주소 만들기 + 인터넷에 등록하기' },
  { week: 8, part: 12, ch: '3,4', title: '데이터 분석하기 + 에러,보안 설정하기' },

  { week: 9, part: 13, ch: '1,2', title: 'AI Agent 봇이란? + Telegram 봇 생성' },
  { week: 9, part: 13, ch: '3,4', title: 'Youtube 요약 봇 + 리서치 봇' },
  { week: 9, part: 13, ch: '5', title: '아침 브리핑 봇' },
  { week: 9, part: 13, ch: '6', title: 'Agent 팀 자율 개발' },
]

function buildCurriculum(): Chapter[] {
  return RAW_CURRICULUM.map((item, idx) => ({
    id: `Part${item.part}-Ch${item.ch.replace(/,/g, '_')}`,
    week: item.week,
    part: item.part,
    partLabel: `Part ${item.part}`,
    title: `Part${item.part}.-Ch${item.ch}.${item.title}`,
    order: idx + 1,
  }))
}

export const CURRICULUM: Chapter[] = buildCurriculum()

export const WEEKS = Array.from(new Set(CURRICULUM.map((c) => c.week))).sort((a, b) => a - b)

export function getChaptersByWeek(week: number): Chapter[] {
  return CURRICULUM.filter((c) => c.week === week)
}
