// 묶음 데이터. 문장을 더할 때는 여기만 고치고 tools/make_audio.py를 실행한다.
// alt: 같은 질문을 다르게 묻는 말(말하기 점검에서 섞어 나온다).
// w: 누를 수 있는 단어 덩어리 [표시 글자, 뜻]. 덩어리를 이으면 en과 같아야 한다.
// PLAN: 2월 면접까지 7묶음 노선(261221_영어면접-드릴-계획_r1.md). 시작일이 바뀌면 여기만 고친다.
window.PLAN = {
  goal: "2월 면접",
  stops: [
    { id: "b1", name: "자기소개·경력", from: "2026-12-20" },
    { id: "b2", name: "막힐 때 표현", from: "2026-12-27" },
    { id: "b3", name: "성과·협의", from: "2027-01-03" },
    { id: "b4", name: "지원 동기", from: "2027-01-10" },
    { id: "b5", name: "일상", from: "2027-01-17" },
    { id: "b6", name: "의견·가정", from: "2027-01-24" },
    { id: "b7", name: "묘사·비교", from: "2027-01-31" }
  ],
  mock: "2027-02-07"
};
window.BUNDLES = [
  {
    id: "b1",
    title: "1묶음 · 자기소개와 경력",
    started: "2026-12-20",
    test: "2026-12-26",
    long: [
      { file: "audio/b1-drill.m4a", title: "드릴", note: "따라 하기, 혼자 말하기, 질문에 답하기 (11분 50초)" },
      { file: "audio/b1-mine.m4a", title: "내가 할 말", note: "질문 뒤 답 문장만. 천천히 한 번, 보통 속도로 한 번 (2분 17초)" }
    ],
    rescue: {
      id: "b1-r", en: "Let me think for a second.", ko: "잠깐 생각해 보겠습니다.",
      w: [["Let me", "제가 ~할게요 (let = ~하게 두다)"], ["think", "생각하다"], ["for a second.", "잠깐 (second = 초)"]]
    },
    items: [
      {
        q: { id: "b1-q1", en: "Could you briefly introduce yourself?", ko: "간단히 자기소개를 해 주시겠어요?",
          w: [["Could you", "~해 주시겠어요?"], ["briefly", "간단히"], ["introduce", "소개하다"], ["yourself?", "당신 자신 (introduce yourself = 자기소개하다)"]],
          alt: [{ id: "b1-q1-alt1", en: "Tell me about yourself.", ko: "자기소개를 해 주세요.", w: [["Tell me", "말해 주세요"], ["about yourself.", "당신에 대해"]] }] },
        a: [
          { id: "b1-q1-1", en: "I'm Min Gue Park.", ko: "저는 박민규입니다.",
            w: [["I'm", "저는 ~입니다 (I am의 줄임)"], ["Min Gue Park.", "박민규 (이름을 먼저, 성을 뒤에)"]] },
          { id: "b1-q1-2", en: "I work on the AI transformation team at Daelim.", ko: "대림 AI 전환팀에서 일합니다.",
            w: [["I work on", "~에서 일합니다 (팀·프로젝트 앞에는 on)"], ["the AI transformation team", "AI 전환팀 (AX팀)"], ["at Daelim.", "대림에서 (회사 앞에는 at)"]] }
        ]
      },
      {
        q: { id: "b1-q2", en: "Where did you work before?", ko: "전에는 어디서 일했나요?",
          w: [["Where", "어디서"], ["did you work", "일했나요 (did = 과거 질문)"], ["before?", "전에"]],
          alt: [{ id: "b1-q2-alt1", en: "What companies have you worked for?", ko: "어떤 회사에서 일했나요?", w: [["What companies", "어떤 회사들"], ["have you worked for?", "에서 일해 왔나요 (work for = ~에 다니다)"]] }] },
        a: [
          { id: "b1-q2-1", en: "I worked at DL E&C for nine years.", ko: "DL이앤씨에서 9년 일했습니다.",
            w: [["I worked", "일했습니다 (work의 과거)"], ["at DL E&C", "DL이앤씨에서"], ["for nine years.", "9년 동안 (기간 앞에는 for)"]] },
          { id: "b1-q2-2", en: "I worked on four housing projects.", ko: "주택 프로젝트 네 곳을 했습니다.",
            w: [["I worked on", "~을 맡아 일했습니다"], ["four", "넷"], ["housing projects.", "주택 프로젝트 (housing = 주택)"]] }
        ]
      },
      {
        q: { id: "b1-q3", en: "What did you do there?", ko: "거기서 무슨 일을 했나요?",
          w: [["What", "무엇을"], ["did you do", "했나요"], ["there?", "거기서"]],
          alt: [{ id: "b1-q3-alt1", en: "What was your role there?", ko: "거기서 맡은 역할이 뭐였나요?", w: [["What was", "무엇이었나요"], ["your role", "당신의 역할"], ["there?", "거기서"]] }] },
        a: [
          { id: "b1-q3-1", en: "In Wonju, I led the project administration team.", ko: "원주에서 공무팀을 이끌었습니다.",
            w: [["In Wonju,", "원주에서"], ["I led", "이끌었습니다 (lead의 과거, 발음은 '레드')"], ["the project administration team.", "공무팀 (administration = 관리, 행정)"]] },
          { id: "b1-q3-2", en: "I managed contracts, costs, and permits.", ko: "계약, 원가, 인허가를 관리했습니다.",
            w: [["I managed", "관리했습니다"], ["contracts,", "계약"], ["costs,", "원가, 비용"], ["and permits.", "그리고 인허가 (permit = 허가)"]] }
        ]
      },
      {
        q: { id: "b1-q4", en: "What was the most difficult project?", ko: "가장 어려웠던 프로젝트는 무엇이었나요?",
          w: [["What was", "무엇이었나요"], ["the most difficult", "가장 어려운"], ["project?", "프로젝트, 현장"]],
          alt: [{ id: "b1-q4-alt1", en: "What was the biggest challenge in your career?", ko: "경력에서 가장 큰 어려움은 무엇이었나요?", w: [["What was", "무엇이었나요"], ["the biggest challenge", "가장 큰 어려움 (challenge = 도전, 어려운 일)"], ["in your career?", "당신의 경력에서"]] }] },
        a: [
          { id: "b1-q4-1", en: "The hardest project was Wonju.", ko: "가장 힘든 프로젝트는 원주였습니다.",
            w: [["The hardest", "가장 힘든 (hard의 최상급)"], ["project", "프로젝트"], ["was Wonju.", "원주였습니다"]] },
          { id: "b1-q4-2", en: "The start was delayed because permits took a long time.", ko: "인허가가 오래 걸려 착공이 늦어졌습니다.",
            w: [["The start", "착공 (시작)"], ["was delayed", "늦어졌습니다 (delay = 늦추다)"], ["because", "~ 때문에"], ["permits", "인허가가"], ["took a long time.", "오래 걸렸습니다 (take time = 시간이 걸리다)"]] },
          { id: "b1-q4-3", en: "I met with city officials myself.", ko: "제가 직접 시청 공무원을 만났습니다.",
            w: [["I met with", "~와 만났습니다 (meet의 과거)"], ["city officials", "시청 공무원 (official = 공무원)"], ["myself.", "제가 직접"]] }
        ]
      }
    ]
  }
];
