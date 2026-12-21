// 묶음 데이터. 문장을 더할 때는 여기만 고치고 tools/make_audio.py를 실행한다.
// alt: 같은 질문을 다르게 묻는 말(말하기 점검에서 섞어 나온다).
// long의 once: 반복 재생하지 않는 음성(모의시험).
// x: 1이면 보강 문장(기본 문장 뒤에 이어 말한다). tag: 질문 카드 머리에 붙는 말.
// w: 누를 수 있는 단어 덩어리 [표시 글자, 뜻]. 덩어리를 이으면 en과 같아야 한다.
// PLAN: 2월 면접까지 7묶음 노선(261222_영어면접-드릴-계획_r2.md). 시작일이 바뀌면 여기만 고친다.
window.PLAN = {
  goal: "2월 면접",
  stops: [
    { id: "b1", name: "자기소개·경력", from: "2026-12-20" },
    { id: "b2", name: "막힐 때 표현", from: "2026-12-27" },
    { id: "b3", name: "일상 질문", from: "2027-01-03" },
    { id: "b4", name: "듣고 요약", from: "2027-01-10" },
    { id: "b5", name: "의견", from: "2027-01-17" },
    { id: "b6", name: "가정", from: "2027-01-24" },
    { id: "b7", name: "그림·도표", from: "2027-01-31" }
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
      { file: "audio/b1-drill.m4a", title: "기본 드릴", note: "처음 9문장. 따라 하기, 혼자 말하기, 질문에 답하기" },
      { file: "audio/b1-drill2.m4a", title: "보강 드릴", note: "새 문장 20개. 따라 하기, 혼자 말하기, 길게 답하기" },
      { file: "audio/b1-mine.m4a", title: "내가 할 말", note: "질문 7개와 답 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b1-mock.m4a", title: "모의 면접", note: "질문 뒤 30초 동안 혼자 답하기. 두 바퀴" },
      { file: "audio/spa1.m4a", title: "진단 모의시험", note: "처음 듣는 질문 9개. 녹음하면서 한 번만", once: true }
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
            w: [["I work on", "~에서 일합니다 (팀·프로젝트 앞에는 on)"], ["the AI transformation team", "AI 전환팀 (AX팀)"], ["at Daelim.", "대림에서 (회사 앞에는 at)"]] },
          { id: "b1-q1-3", x: 1, en: "Before that, I worked in construction for nine years.", ko: "그 전에는 건설 일을 9년 했습니다.",
            w: [["Before that,", "그 전에는"], ["I worked", "일했습니다"], ["in construction", "건설 분야에서 (분야 앞에는 in)"], ["for nine years.", "9년 동안"]] },
          { id: "b1-q1-4", x: 1, en: "My last project was an apartment complex in Wonju.", ko: "마지막 현장은 원주의 아파트 단지였습니다.",
            w: [["My last project", "제 마지막 프로젝트 (last = 마지막)"], ["was", "~였습니다"], ["an apartment complex", "아파트 단지 (complex = 단지)"], ["in Wonju.", "원주에 있는"]] },
          { id: "b1-q1-5", x: 1, en: "Now I want to manage construction from the owner's side.", ko: "이제는 발주자 쪽에서 공사를 관리하고 싶습니다.",
            w: [["Now", "이제"], ["I want to", "~하고 싶습니다"], ["manage construction", "공사를 관리하다"], ["from the owner's side.", "발주자 쪽에서 (owner = 건물 주인, 발주자)"]] }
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
            w: [["I worked on", "~을 맡아 일했습니다"], ["four", "넷"], ["housing projects.", "주택 프로젝트 (housing = 주택)"]] },
          { id: "b1-q2-3", x: 1, en: "I started as a site engineer in 2017.", ko: "2017년에 현장 시공 기사로 시작했습니다.",
            w: [["I started", "시작했습니다"], ["as a site engineer", "현장 기사로 (as = ~로서)"], ["in 2017.", "2017년에 (twenty seventeen)"]] },
          { id: "b1-q2-4", x: 1, en: "Two years later, I moved to project administration.", ko: "2년 뒤 공무로 옮겼습니다.",
            w: [["Two years later,", "2년 뒤에"], ["I moved to", "~로 옮겼습니다"], ["project administration.", "공무 (프로젝트 관리 업무)"]] },
          { id: "b1-q2-5", x: 1, en: "The biggest project was in Seongnam, about one trillion won.", ko: "가장 큰 현장은 성남이었고 약 1조 원 규모였습니다.",
            w: [["The biggest project", "가장 큰 프로젝트"], ["was in Seongnam,", "성남에 있었습니다"], ["about", "약"], ["one trillion won.", "1조 원 (trillion = 조)"]] }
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
            w: [["I managed", "관리했습니다"], ["contracts,", "계약"], ["costs,", "원가, 비용"], ["and permits.", "그리고 인허가 (permit = 허가)"]] },
          { id: "b1-q3-3", x: 1, en: "The project had 572 apartments in six buildings.", ko: "6개 동 572세대 현장이었습니다.",
            w: [["The project had", "그 프로젝트에는 ~가 있었습니다"], ["572 apartments", "572세대 (five hundred seventy-two)"], ["in six buildings.", "6개 동에"]] },
          { id: "b1-q3-4", x: 1, en: "The contract was about 120 billion won.", ko: "도급액은 약 1,200억 원이었습니다.",
            w: [["The contract", "계약, 도급"], ["was about", "약 ~였습니다"], ["120 billion won.", "1,200억 원 (billion = 10억, 실제 1,222억)"]] },
          { id: "b1-q3-5", x: 1, en: "I was there from pre-construction to completion.", ko: "착공 전부터 준공까지 그 현장에 있었습니다.",
            w: [["I was there", "거기 있었습니다"], ["from pre-construction", "착공 전 단계부터 (pre = 전)"], ["to completion.", "준공까지 (completion = 완료)"]] }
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
            w: [["I met with", "~와 만났습니다 (meet의 과거)"], ["city officials", "시청 공무원 (official = 공무원)"], ["myself.", "제가 직접"]] },
          { id: "b1-q4-4", x: 1, en: "We finally started construction in May 2023.", ko: "2023년 5월에 드디어 착공했습니다.",
            w: [["We finally", "우리는 드디어"], ["started construction", "착공했습니다"], ["in May 2023.", "2023년 5월에 (twenty twenty-three)"]] },
          { id: "b1-q4-5", x: 1, en: "After that, we finished on time, in October 2025.", ko: "그 뒤 2025년 10월에 공기 안에 준공했습니다.",
            w: [["After that,", "그 뒤에"], ["we finished", "끝냈습니다, 준공했습니다"], ["on time,", "제때, 공기 안에"], ["in October 2025.", "2025년 10월에 (twenty twenty-five)"]] }
        ]
      },
      {
        tag: "자기소개 뒤에",
        q: { id: "b1-q5", en: "What do you do on the AI team?", ko: "AI 팀에서는 무슨 일을 하나요?",
          w: [["What do you do", "무슨 일을 하나요 (지금 하는 일은 do)"], ["on the AI team?", "AI 팀에서"]],
          alt: [{ id: "b1-q5-alt1", en: "Tell me about your current work.", ko: "지금 하는 일을 말해 주세요.", w: [["Tell me", "말해 주세요"], ["about your current work.", "지금 하는 일에 대해 (current = 현재의)"]] }] },
        a: [
          { id: "b1-q5-1", x: 1, en: "I lead a project to automate cost estimates.", ko: "견적을 자동화하는 프로젝트를 이끌고 있습니다.",
            w: [["I lead", "이끌고 있습니다 (지금 일이라 현재형, 발음은 '리드')"], ["a project", "프로젝트를"], ["to automate", "자동화하는 (automate = 자동화하다)"], ["cost estimates.", "견적 (estimate = 견적, 추정)"]] },
          { id: "b1-q5-2", x: 1, en: "The system reads bid documents and enters the data automatically.", ko: "시스템이 수주 자료를 읽고 데이터를 자동으로 입력합니다.",
            w: [["The system", "시스템이"], ["reads", "읽습니다"], ["bid documents", "수주·입찰 자료 (bid = 입찰)"], ["and enters", "그리고 입력합니다"], ["the data", "데이터를"], ["automatically.", "자동으로"]] },
          { id: "b1-q5-3", x: 1, en: "Then a person checks the result.", ko: "그런 다음 담당자가 결과를 확인합니다.",
            w: [["Then", "그런 다음"], ["a person", "사람이, 담당자가"], ["checks", "확인합니다"], ["the result.", "결과를"]] }
        ]
      },
      {
        tag: "자기소개 뒤에",
        q: { id: "b1-q6", en: "Why did you move to the AI team?", ko: "왜 AI 팀으로 옮겼나요?",
          w: [["Why", "왜"], ["did you move", "옮겼나요"], ["to the AI team?", "AI 팀으로"]],
          alt: [{ id: "b1-q6-alt1", en: "How did you join the AI team?", ko: "AI 팀에는 어떻게 들어가게 됐나요?", w: [["How", "어떻게"], ["did you join", "들어갔나요 (join = 합류하다)"], ["the AI team?", "AI 팀에"]] }] },
        a: [
          { id: "b1-q6-1", x: 1, en: "After Wonju, I was assigned to a new project.", ko: "원주 뒤에 새 현장으로 발령받았습니다.",
            w: [["After Wonju,", "원주 뒤에"], ["I was assigned", "발령받았습니다 (assign = 배정하다)"], ["to a new project.", "새 프로젝트로"]] },
          { id: "b1-q6-2", x: 1, en: "While I was preparing for it, the company moved me to the AI team.", ko: "그 현장을 준비하던 중에 회사가 저를 AI 팀으로 옮겼습니다.",
            w: [["While", "~하던 중에"], ["I was preparing for it,", "제가 그것을 준비하고 있었습니다 (prepare = 준비하다)"], ["the company", "회사가"], ["moved me", "저를 옮겼습니다"], ["to the AI team.", "AI 팀으로"]] },
          { id: "b1-q6-3", x: 1, en: "On the team, I cover housing construction.", ko: "팀에서는 주택 건축 분야를 맡고 있습니다.",
            w: [["On the team,", "팀에서"], ["I cover", "맡고 있습니다 (cover = 담당하다)"], ["housing construction.", "주택 건축"]] }
        ]
      },
      {
        tag: "원주 뒤에",
        q: { id: "b1-q7", en: "Why was the start delayed?", ko: "착공은 왜 늦어졌나요?",
          w: [["Why", "왜"], ["was the start", "착공이"], ["delayed?", "늦어졌나요"]],
          alt: [{ id: "b1-q7-alt1", en: "What caused the delay?", ko: "지연의 원인은 무엇이었나요?", w: [["What caused", "무엇이 일으켰나요 (cause = 원인이 되다)"], ["the delay?", "그 지연을"]] }] },
        a: [
          { id: "b1-q7-1", x: 1, en: "Permits took longer than planned.", ko: "인허가가 계획보다 오래 걸렸습니다.",
            w: [["Permits", "인허가가"], ["took longer", "더 오래 걸렸습니다"], ["than planned.", "계획보다"]] },
          { id: "b1-q7-2", x: 1, en: "We also had local complaints in early 2022.", ko: "2022년 초에는 지역 민원도 있었습니다.",
            w: [["We also had", "~도 있었습니다"], ["local complaints", "지역 민원 (complaint = 불만, 민원)"], ["in early 2022.", "2022년 초에 (twenty twenty-two)"]] },
          { id: "b1-q7-3", x: 1, en: "During that time, I handled the permit and contract talks.", ko: "그 기간에 저는 인허가와 도급계약 협의를 맡았습니다.",
            w: [["During that time,", "그 기간 동안"], ["I handled", "맡아 처리했습니다 (handle = 다루다)"], ["the permit and contract talks.", "인허가와 계약 협의 (talks = 협의)"]] }
        ]
      }
    ]
  }
];
