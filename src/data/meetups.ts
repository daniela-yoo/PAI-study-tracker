import type { MeetupRound } from '@/types'

/**
 * 실제 스터디 진행표 기준 격주 수요일 모임 아젠다. 진도가 무거운 주제(업무 자동화 도구,
 * 게임형 서비스, 서비스 배포, CRM 서비스, AI Agent)는 2회차에 걸쳐 나눠 진행한다.
 * AI 아젠다 생성기가 호출되면 이 배열을 최신 AI 생성 결과로 덮어쓰는 구조로 사용된다.
 */
export const DEFAULT_MEETUP_ROUNDS: MeetupRound[] = [
  {
    round: 1,
    date: '2026-07-08',
    time: '14:00',
    weekRange: '1주차',
    weeks: [1],
    partRange: 'Part 1~3',
    project: '바이브코딩 기초 & Claude Code / Antigravity 세팅',
    agendaFocus: '클로드 기본기',
  },
  {
    round: 2,
    date: '2026-07-22',
    time: '14:00',
    weekRange: '2주차',
    weeks: [2],
    partRange: 'Part 4',
    project: '유틸리티 서비스 (멀티링크 / 올인원 계산기 / 집중 트래커)',
    agendaFocus: '가벼운 유틸리티 서비스 제작 및 레슨런 공유',
  },
  {
    round: 3,
    date: '2026-08-05',
    time: '14:00',
    weekRange: '3~4주차',
    weeks: [3, 4],
    partRange: 'Part 5',
    project: '업무 자동화 도구 (크롤링 / 뉴스 / 미팅로그 / 주식봇 / 대시보드)',
    agendaFocus: '업무 자동화 도구 제작 및 레슨런 공유 (1부)',
  },
  {
    round: 4,
    date: '2026-08-19',
    time: '14:00',
    weekRange: '3~4주차',
    weeks: [3, 4],
    partRange: 'Part 5',
    project: '업무 자동화 도구 (크롤링 / 뉴스 / 미팅로그 / 주식봇 / 대시보드)',
    agendaFocus: '업무 자동화 도구 제작 및 레슨런 공유 (2부)',
  },
  {
    round: 5,
    date: '2026-09-02',
    time: '14:00',
    weekRange: '6주차',
    weeks: [6],
    partRange: 'Part 7~8',
    project: '재미&게임 서비스 + 데이터베이스 연동',
    agendaFocus: '게임형 서비스 제작 및 레슨런 공유 (1부)',
  },
  {
    round: 6,
    date: '2026-09-16',
    time: '14:00',
    weekRange: '6주차',
    weeks: [6],
    partRange: 'Part 7~8',
    project: '재미&게임 서비스 + 데이터베이스 연동',
    agendaFocus: '게임형 서비스 제작 및 레슨런 공유 (2부)',
  },
  {
    round: 7,
    date: '2026-09-30',
    time: '14:00',
    weekRange: '7주차',
    weeks: [7],
    partRange: 'Part 9~10',
    project: '서비스 배포 & CRM 서비스',
    agendaFocus: '서비스 배포 제작 및 레슨런 공유 (1부)',
  },
  {
    round: 8,
    date: '2026-10-14',
    time: '14:00',
    weekRange: '7주차',
    weeks: [7],
    partRange: 'Part 9~10',
    project: '서비스 배포 & CRM 서비스',
    agendaFocus: '서비스 배포 제작 및 레슨런 공유 (2부)',
  },
  {
    round: 9,
    date: '2026-10-28',
    time: '14:00',
    weekRange: '7주차',
    weeks: [7],
    partRange: 'Part 10',
    project: 'CRM 서비스',
    agendaFocus: 'CRM 서비스 제작 및 레슨런 공유 (1부)',
  },
  {
    round: 10,
    date: '2026-11-11',
    time: '14:00',
    weekRange: '7주차',
    weeks: [7],
    partRange: 'Part 10',
    project: 'CRM 서비스',
    agendaFocus: 'CRM 서비스 제작 및 레슨런 공유 (2부)',
  },
  {
    round: 11,
    date: '2026-11-25',
    time: '14:00',
    weekRange: '9주차',
    weeks: [9],
    partRange: 'Part 13',
    project: 'AI Agent 서비스 & Multi-Agent 시스템 (Telegram/Discord 봇)',
    agendaFocus: 'AI Agent 제작 및 레슨런 공유 (1부)',
  },
  {
    round: 12,
    date: '2026-12-09',
    time: '14:00',
    weekRange: '9주차',
    weeks: [9],
    partRange: 'Part 13',
    project: 'AI Agent 서비스 & Multi-Agent 시스템 (Telegram/Discord 봇)',
    agendaFocus: 'AI Agent 제작 및 레슨런 공유 (2부)',
  },
]

export function getNextMeetup(rounds: MeetupRound[] = DEFAULT_MEETUP_ROUNDS, now: Date = new Date()) {
  const upcoming = rounds
    .map((r) => ({ round: r, dateTime: new Date(`${r.date}T${r.time}:00+09:00`) }))
    .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())

  const next = upcoming.find((r) => r.dateTime.getTime() > now.getTime())
  return next ?? upcoming[upcoming.length - 1]
}
