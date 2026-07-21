-- PAI Study Tracker - Supabase schema (prd.md 5장)
-- Supabase SQL Editor에서 실행하세요.

-- 1. members (스터디원 정보)
CREATE TABLE IF NOT EXISTS members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  nickname VARCHAR(50) NOT NULL,
  avatar_url TEXT
);

-- 2. progress_logs (일일 수강 체크 상태)
CREATE TABLE IF NOT EXISTS progress_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) ON DELETE CASCADE,
  chapter_id VARCHAR(100) NOT NULL, -- 예: "Part1-Ch1"
  status VARCHAR(10) CHECK (status IN ('O', '△', 'X')) DEFAULT 'X',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(member_id, chapter_id)
);

-- 3. submissions (과제 제출 및 갤러리)
CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) ON DELETE CASCADE,
  meetup_round INT NOT NULL, -- 모임 회차 (1~5)
  github_url TEXT,
  demo_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. agendas (모임 아젠다 및 질문 게시판)
CREATE TABLE IF NOT EXISTS agendas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meetup_round INT NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  is_ai_generated BOOLEAN DEFAULT FALSE,
  upvotes INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스: 진도 매트릭스 조회 성능
CREATE INDEX IF NOT EXISTS idx_progress_logs_member ON progress_logs(member_id);
CREATE INDEX IF NOT EXISTS idx_progress_logs_chapter ON progress_logs(chapter_id);
CREATE INDEX IF NOT EXISTS idx_submissions_round ON submissions(meetup_round);
CREATE INDEX IF NOT EXISTS idx_agendas_round ON agendas(meetup_round);

-- 8인 스터디원 초기 데이터 (닉네임은 우선 이름과 동일하게 시드, 추후 수정 가능)
INSERT INTO members (name, nickname) VALUES
  ('강동일', '강동일'),
  ('김지하', '김지하'),
  ('박유호', '박유호'),
  ('서지현', '서지현'),
  ('여채원', '여채원'),
  ('원광욱', '원광욱'),
  ('유다은', '유다은'),
  ('임진혁', '임진혁')
ON CONFLICT DO NOTHING;

-- Row Level Security: 스터디 내부 협업 서비스이므로 anon 키로 전체 read/write 허용.
-- 운영 단계에서 인증을 도입하면 아래 정책을 더 좁은 조건으로 교체하세요.
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE agendas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "members_public_all" ON members FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "progress_logs_public_all" ON progress_logs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "submissions_public_all" ON submissions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "agendas_public_all" ON agendas FOR ALL USING (true) WITH CHECK (true);
