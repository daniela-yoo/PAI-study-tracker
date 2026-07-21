import type { MeetupRound } from '@/types'

/**
 * prd.md 4장 "9주 완강 로드맵 및 격주 모임 아젠다 매핑" 표를 그대로 반영한 기본(Default) 아젠다.
 * AI 아젠다 생성기가 호출되면 이 배열을 최신 AI 생성 결과로 덮어쓰는 구조로 사용된다.
 */
export const DEFAULT_MEETUP_ROUNDS: MeetupRound[] = [
  {
    round: 1,
    date: '2026-07-22',
    time: '14:00',
    weekRange: '1~2주차',
    weeks: [1, 2],
    partRange: 'Part 1~4',
    project: '유틸리티 서비스 (멀티링크 / 올인원 계산기 / 집중 트래커)',
    agendaFocus: 'Claude Code & Antigravity 커스텀 룰/스킬 세팅 및 PRD 프롬프팅 레슨런 공유',
  },
  {
    round: 2,
    date: '2026-08-05',
    time: '14:00',
    weekRange: '3~4주차',
    weeks: [3, 4],
    partRange: 'Part 5',
    project: '업무 자동화 도구 (크롤링 / 뉴스 / 미팅로그 / 주식 봇)',
    agendaFocus: '백엔드/프론트엔드 분리 구현, API 키 설정 및 자동화 디버깅 노하우 공유',
  },
  {
    round: 3,
    date: '2026-08-19',
    time: '14:00',
    weekRange: '5~6주차',
    weeks: [5, 6],
    partRange: 'Part 6~8',
    project: '인터랙티브 웹 / 게임 / DB 서비스 (심리테스트, 챗봇, Supabase 연동)',
    agendaFocus: "AI Studio & Spline으로 'AI 티 안 나는' 디자인 뽑기 및 Supabase DB 연동 경험 공유",
  },
  {
    round: 4,
    date: '2026-09-02',
    time: '14:00',
    weekRange: '7~8주차',
    weeks: [7, 8],
    partRange: 'Part 9~12',
    project: '실제 운영 가능한 SaaS / 지식 상품 판매 사이트',
    agendaFocus: 'Vercel 배포, 도메인/SEO 자동화 및 CRM 이메일(Resend)/결제 연동 트러블슈팅',
  },
  {
    round: 5,
    date: '2026-09-16',
    time: '14:00',
    weekRange: '9주차',
    weeks: [9],
    partRange: 'Part 13',
    project: 'AI Agent 서비스 & Multi-Agent 시스템 (Telegram/Discord 봇)',
    agendaFocus: 'Claude Code CLI를 활용한 AI 에이전트 구축 시연 및 9주 완강 총회고',
  },
]

export function getNextMeetup(rounds: MeetupRound[] = DEFAULT_MEETUP_ROUNDS, now: Date = new Date()) {
  const upcoming = rounds
    .map((r) => ({ round: r, dateTime: new Date(`${r.date}T${r.time}:00+09:00`) }))
    .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())

  const next = upcoming.find((r) => r.dateTime.getTime() > now.getTime())
  return next ?? upcoming[upcoming.length - 1]
}
