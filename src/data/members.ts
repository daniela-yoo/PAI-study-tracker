import type { Member } from '@/types'

/**
 * id는 Supabase members 테이블의 실제 UUID(gen_random_uuid())와 동일해야 한다.
 * progress_logs.member_id / submissions.member_id가 이 값을 참조(FK)하기 때문에,
 * 슬러그 등 임의 문자열을 쓰면 DB write가 조용히 실패하고 낙관적 업데이트가 롤백된다.
 */
export const MEMBERS: Member[] = [
  { id: 'dbd42bee-8e2c-4e00-8301-f2e9c0948f64', name: '강동일', nickname: 'Nate' },
  { id: '7e5bde90-e961-40ae-9eeb-3143484d9074', name: '김지하', nickname: 'Emma' },
  { id: 'fc3f73dc-1c64-4fd5-b09e-a6713df9f547', name: '박유호', nickname: 'William' },
  { id: '3a78468f-68f6-48e1-b387-fe8ccbc086e9', name: '서지현', nickname: 'Courtney' },
  { id: '2db42448-9ed2-4f94-9ab1-4c657922a369', name: '여채원', nickname: 'Charlotte' },
  { id: 'f92f654e-0384-46cb-a406-0603a1d3c9c9', name: '원광욱', nickname: 'Jalen' },
  { id: 'a23788d1-38ad-4589-a403-55ff6d0861a4', name: '유다은', nickname: 'Daniela' },
  { id: '1daa06ca-84ab-4f42-91ae-3ddc30eb54c4', name: '임진혁', nickname: 'Bryce' },
]
