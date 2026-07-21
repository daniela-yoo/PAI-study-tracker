import type { AiAgendaCard, MeetupRound } from '@/types'

const GEMINI_MODEL = 'gemini-2.0-flash'
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`

export const isGeminiConfigured = Boolean(import.meta.env.VITE_GEMINI_API_KEY)

export interface PartStat {
  part: number
  partLabel: string
  O: number
  delta: number
  X: number
  total: number
  incompleteRatio: number
}

interface GenerateAiAgendaInput {
  meetup: MeetupRound
  overallCompletionRate: number
  weakestParts: PartStat[]
}

function buildPrompt({ meetup, overallCompletionRate, weakestParts }: GenerateAiAgendaInput) {
  const weakPartsText = weakestParts
    .slice(0, 3)
    .map(
      (p) =>
        `- ${p.partLabel}: 완료 ${p.O}건 / 진행중 ${p.delta}건 / 미완료 ${p.X}건 (미완료·진행중 비율 ${Math.round(p.incompleteRatio * 100)}%)`
    )
    .join('\n')

  return `당신은 'Physical AI Lab' 스터디의 진행을 돕는 어시스턴트입니다.
스터디원 8명은 패스트캠퍼스 강의를 9주간 완강하며, 격주 수요일 14시에 오프라인/온라인 모임을 갖습니다.

[이번 모임 정보]
- 회차: ${meetup.round}회차 (${meetup.date} ${meetup.time})
- 학습 범위: ${meetup.weekRange} (${meetup.partRange})
- 제작/데모 서비스: ${meetup.project}

[현재 진도 현황]
- 8인 전체 평균 진행률: ${overallCompletionRate}%
- 미완료/진행중 비율이 높은 파트:
${weakPartsText}

위 데이터를 바탕으로 이번 모임에서 다룰 아젠다를 정확히 4개 생성하세요:
1. 토론 주제 (discussion) 2개 - 진도가 뒤처진 파트나 회차 프로젝트와 관련된 실질적인 토론 주제
2. AI 툴 활용/디버깅 팁 (tip) 1개 - 이번 회차 실습에서 막히기 쉬운 지점에 대한 실전 팁
3. 과제 시연 가이드 (demo-guide) 1개 - 모임에서 어떤 방식으로 과제를 시연/공유하면 좋을지 가이드

각 항목은 title(한 줄, 20자 내외)과 content(2~3문장, 구체적이고 실행 가능하게)로 작성하세요.`
}

/**
 * Gemini API를 호출해 8인 진도 데이터를 기반으로 모임 아젠다 4종을 생성한다.
 * 응답은 DEFAULT_MEETUP_ROUNDS 기반 기본 아젠다를 덮어쓰는 용도로 사용된다.
 */
export async function generateAiAgenda(input: GenerateAiAgendaInput): Promise<AiAgendaCard[]> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('VITE_GEMINI_API_KEY가 설정되지 않았습니다. .env.local을 확인하세요.')
  }

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: buildPrompt(input) }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              type: { type: 'STRING', enum: ['discussion', 'tip', 'demo-guide'] },
              title: { type: 'STRING' },
              content: { type: 'STRING' },
            },
            required: ['type', 'title', 'content'],
          },
        },
      },
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Gemini API 호출 실패 (${response.status}): ${errText}`)
  }

  const data = await response.json()
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) {
    throw new Error('Gemini 응답에서 아젠다 텍스트를 찾을 수 없습니다.')
  }

  const parsed = JSON.parse(text) as AiAgendaCard[]
  return parsed
}
