// 묶음 데이터. 문장을 더할 때는 여기만 고치고 tools/make_audio.py를 실행한다.
// alt: 같은 질문을 다르게 묻는 말(말하기 점검에서 섞어 나온다).
// long의 once: 반복 재생하지 않는 음성(모의시험).
// x: 1이면 보강 문장(기본 문장 뒤에 이어 말한다). tag: 질문 카드 머리에 붙는 말.
// note: 문장 탭 맨 위에 보이는 안내. reply: 모의 면접에서 after 뒤에 답할 시간을 한 번 더 준다.
// fresh: 카드에 없는 처음 듣는 질문과 예시 답(긴 음성 "처음 듣는 질문"으로만 나온다).
// unit: 카드 단위 이름(없으면 "질문"). said: 말하기 점검 안내 셋째 줄. askKo·mockKo·mockSec·fixed·after는 tools/make_long.py 참고.
// w: 누를 수 있는 단어 덩어리 [표시 글자, 뜻]. 덩어리를 이으면 en과 같아야 한다.
// PLAN: 2월 면접까지 7묶음 노선(261222_영어면접-드릴-계획_r2.md). 시작일이 바뀌면 여기만 고친다.
window.PLAN = {
  goal: "2월 면접",
  stops: [
    { id: "b1", name: "자기소개·경력", from: "2026-12-20" },
    { id: "b2", name: "막힐 때 표현", from: "2026-12-23" },
    { id: "b3", name: "일상 질문", from: "2026-12-24" },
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
          { id: "b1-q2-5", x: 1, en: "The biggest contract was in Seongnam, about one trillion won.", ko: "도급액이 가장 큰 현장은 성남이었고, 약 1조 원이었습니다.",
            w: [["The biggest contract", "가장 큰 도급 계약 (contract = 계약, 여기서는 도급액)"], ["was in Seongnam,", "성남에 있었습니다"], ["about", "약"], ["one trillion won.", "1조 원 (trillion = 조)"]] }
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
  },
  {
    id: "b2",
    title: "2묶음 · 막힐 때 표현",
    started: "2026-12-23",
    test: "2026-12-26",
    unit: "상황",
    said: "익힌 말이 바로 나왔으면 \"말했다\"",
    askKo: "이제 면접관 말을 듣고, 방금 익힌 말로 답하세요.",
    mockKo: "모의 면접입니다. 면접관 말이 끝나고 신호음이 나면, 익힌 말로 답하세요. 답하고 나면 면접관이 이어서 말합니다.",
    mockSec: 12,
    fixed: true,
    long: [
      { file: "audio/b2-drill.m4a", title: "막힐 때 드릴", note: "상황 9개, 문장 21개. 따라 하기, 혼자 말하기, 듣고 답하기" },
      { file: "audio/b2-mine.m4a", title: "내가 할 말", note: "면접관 말과 내 말 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b2-mock.m4a", title: "모의 면접", note: "면접관 말 뒤 12초 동안 답하기. 두 바퀴" },
      { file: "audio/spa1.m4a", title: "진단 모의시험", note: "처음 듣는 질문 9개. 녹음하면서 한 번만", once: true }
    ],
    items: [
      {
        tag: "첫 인사",
        q: { id: "b2-q1", en: "How are you today?", ko: "오늘 기분이 어떠세요?", after: "Good. Let's begin.",
          w: [["How are you", "어떻게 지내세요"], ["today?", "오늘"]],
          alt: [{ id: "b2-q1-alt1", en: "How's it going?", ko: "어떻게 지내세요?", after: "Good. Let's begin.", w: [["How's it going?", "어떻게 지내세요 (How are you와 같은 인사)"]] }] },
        a: [
          { id: "b2-q1-1", en: "I'm good, thank you.", ko: "잘 지냅니다, 감사합니다.",
            w: [["I'm good,", "잘 지냅니다"], ["thank you.", "감사합니다"]] },
          { id: "b2-q1-2", en: "I'm a little nervous, but I'm okay.", ko: "조금 긴장했지만 괜찮습니다.",
            w: [["I'm", "저는 ~합니다"], ["a little nervous,", "조금 긴장한 (nervous = 긴장한)"], ["but", "하지만"], ["I'm okay.", "괜찮습니다"]] }
        ]
      },
      {
        tag: "못 들었을 때",
        q: { id: "b2-q2", en: "What would you say has changed the most in your industry over the last ten years?", ko: "지난 10년 동안 업계에서 가장 많이 바뀐 것이 무엇이라고 보시나요?",
          after: "Sure. What has changed the most in your industry?", reply: 1,
          w: [["What would you say", "무엇이라고 보시나요"], ["has changed the most", "가장 많이 바뀌었다"], ["in your industry", "당신의 업계에서 (industry = 업계, 산업)"], ["over the last ten years?", "지난 10년 동안"]],
          alt: [{ id: "b2-q2-alt1", en: "How do you usually deal with stress when things get really busy at work?", ko: "일이 아주 바쁠 때 스트레스를 보통 어떻게 다루시나요?",
            after: "Sure. How do you deal with stress at work?", reply: 1,
            w: [["How do you usually", "보통 어떻게"], ["deal with stress", "스트레스를 다루다 (deal with = 다루다)"], ["when things get really busy", "일이 아주 바빠질 때"], ["at work?", "직장에서"]] }] },
        a: [
          { id: "b2-q2-1", en: "Sorry, could you say that again?", ko: "죄송하지만 다시 한 번 말씀해 주시겠어요?",
            w: [["Sorry,", "죄송합니다"], ["could you", "~해 주시겠어요?"], ["say that", "그것을 말하다"], ["again?", "다시"]] },
          { id: "b2-q2-2", en: "Could you speak a little more slowly, please?", ko: "조금만 더 천천히 말씀해 주시겠어요?",
            w: [["Could you", "~해 주시겠어요?"], ["speak", "말하다"], ["a little more slowly,", "조금 더 천천히 (slowly = 천천히)"], ["please?", "부탁합니다"]] }
        ]
      },
      {
        tag: "질문을 이해 못 했을 때",
        q: { id: "b2-q3", en: "What do you do to unwind after work?", ko: "퇴근 뒤에 긴장을 풀려고 무엇을 하시나요?",
          after: "Sure. How do you relax after work?", reply: 1,
          w: [["What do you do", "무엇을 하나요"], ["to unwind", "긴장을 풀려고 (unwind = 긴장을 풀다, 쉬다)"], ["after work?", "퇴근 뒤에"]],
          alt: [{ id: "b2-q3-alt1", en: "How do you unwind on weekends?", ko: "주말에는 어떻게 긴장을 푸시나요?",
            after: "Sure. How do you relax on weekends?", reply: 1,
            w: [["How do you unwind", "어떻게 긴장을 푸나요 (unwind = 긴장을 풀다)"], ["on weekends?", "주말에"]] }] },
        a: [
          { id: "b2-q3-1", en: "Sorry, I didn't understand the question.", ko: "죄송하지만 질문을 이해하지 못했습니다.",
            w: [["Sorry,", "죄송합니다"], ["I didn't understand", "이해하지 못했습니다 (understand = 이해하다)"], ["the question.", "질문을"]] },
          { id: "b2-q3-2", en: "Could you say it in a different way?", ko: "다른 말로 해 주시겠어요?",
            w: [["Could you", "~해 주시겠어요?"], ["say it", "그것을 말하다"], ["in a different way?", "다른 방식으로 (different = 다른)"]] },
          { id: "b2-q3-3", en: "What does \"unwind\" mean?", ko: "\"unwind\"가 무슨 뜻인가요?",
            w: [["What does \"unwind\" mean?", "\"unwind\"가 무슨 뜻인가요? (틀: What does + 모르는 단어 + mean?)"]] }
        ]
      },
      {
        tag: "질문을 확인할 때",
        q: { id: "b2-q4", en: "How do you get along with the people you work with?", ko: "함께 일하는 사람들과 어떻게 지내시나요?", after: "Yes, that's right.",
          w: [["How do you", "어떻게 ~하나요"], ["get along with", "~와 잘 지내다"], ["the people", "사람들"], ["you work with?", "당신이 함께 일하는"]],
          alt: [{ id: "b2-q4-alt1", en: "What are the people on your team like?", ko: "팀 사람들은 어떤가요?", after: "Yes, that's right.",
            w: [["What are the people on your team", "당신 팀 사람들은"], ["like?", "어떤가요 (What ~ like? = ~는 어떤가요. 여기서 like는 좋아하다가 아니다)"]] }] },
        a: [
          { id: "b2-q4-1", en: "Let me make sure I understand.", ko: "제가 맞게 이해했는지 확인하겠습니다.",
            w: [["Let me", "제가 ~할게요"], ["make sure", "확실히 하다"], ["I understand.", "제가 이해한 것을"]] },
          { id: "b2-q4-2", en: "You're asking about my coworkers, right?", ko: "제 동료를 물으시는 거죠?",
            w: [["You're asking about", "~을 묻고 계시죠 (ask about = ~을 묻다)"], ["my coworkers,", "제 동료 (이 자리를 바꿔 쓴다)"], ["right?", "맞죠?"]] }
        ]
      },
      {
        tag: "생각할 시간이 필요할 때",
        q: { id: "b2-q5", en: "If you could live in any country, where would you live?", ko: "어느 나라에서든 살 수 있다면 어디에서 살겠어요?", after: "Of course. No rush.",
          w: [["If you could live", "살 수 있다면"], ["in any country,", "어느 나라에서든"], ["where would you live?", "어디에서 살겠어요"]],
          alt: [{ id: "b2-q5-alt1", en: "What would you do if you won the lottery?", ko: "복권에 당첨되면 무엇을 하겠어요?", after: "Of course. No rush.",
            w: [["What would you do", "무엇을 하겠어요"], ["if you won", "당첨된다면 (win의 과거)"], ["the lottery?", "복권"]] }] },
        a: [
          { id: "b2-q5-1", en: "Let me think for a second.", ko: "잠깐 생각해 보겠습니다.",
            w: [["Let me", "제가 ~할게요 (let = ~하게 두다)"], ["think", "생각하다"], ["for a second.", "잠깐 (second = 초)"]] },
          { id: "b2-q5-2", en: "That's a difficult question.", ko: "어려운 질문이네요.",
            w: [["That's", "그것은 ~입니다"], ["a difficult question.", "어려운 질문 (difficult = 어려운)"]] },
          { id: "b2-q5-3", en: "I've never thought about it before.", ko: "전에는 생각해 본 적이 없습니다.",
            w: [["I've never", "한 번도 ~한 적이 없습니다 (I have의 줄임)"], ["thought about it", "그것을 생각해 본 (think의 과거분사)"], ["before.", "전에"]] }
        ]
      },
      {
        tag: "말하다가 막혔을 때",
        q: { id: "b2-q6", en: "Take your time.", ko: "천천히 하세요.", after: "No problem.",
          w: [["Take your time.", "천천히 하세요 (시간을 충분히 쓰세요)"]],
          alt: [{ id: "b2-q6-alt1", en: "It's okay. Go ahead.", ko: "괜찮습니다. 계속하세요.", after: "No problem.",
            w: [["It's okay.", "괜찮습니다"], ["Go ahead.", "계속하세요"]] }] },
        a: [
          { id: "b2-q6-1", en: "Sorry, let me say that again.", ko: "죄송합니다, 다시 말하겠습니다.",
            w: [["Sorry,", "죄송합니다"], ["let me", "제가 ~할게요"], ["say that again.", "그것을 다시 말하다"]] },
          { id: "b2-q6-2", en: "I don't know the word in English.", ko: "영어로 그 단어를 모르겠습니다.",
            w: [["I don't know", "모릅니다"], ["the word", "그 단어를"], ["in English.", "영어로"]] },
          { id: "b2-q6-3", en: "Let me explain it in a simple way.", ko: "쉽게 풀어서 말하겠습니다.",
            w: [["Let me", "제가 ~할게요"], ["explain it", "그것을 설명하다"], ["in a simple way.", "쉬운 방식으로 (simple = 단순한)"]] }
        ]
      },
      {
        tag: "잘 모르는 주제일 때",
        q: { id: "b2-q7", en: "What do you think about space travel?", ko: "우주여행을 어떻게 생각하시나요?", after: "That's fine. Go ahead.",
          w: [["What do you think", "어떻게 생각하시나요"], ["about space travel?", "우주여행에 대해 (space = 우주)"]],
          alt: [{ id: "b2-q7-alt1", en: "What do you think about modern art?", ko: "현대 미술을 어떻게 생각하시나요?", after: "That's fine. Go ahead.",
            w: [["What do you think", "어떻게 생각하시나요"], ["about modern art?", "현대 미술에 대해"]] }] },
        a: [
          { id: "b2-q7-1", en: "I don't know much about that.", ko: "그것은 잘 모릅니다.",
            w: [["I don't know", "모릅니다"], ["much", "많이"], ["about that.", "그것에 대해"]] },
          { id: "b2-q7-2", en: "But I'll try to answer.", ko: "하지만 답해 보겠습니다.",
            w: [["But", "하지만"], ["I'll try", "해 보겠습니다 (I will의 줄임)"], ["to answer.", "답하는 것을"]] }
        ]
      },
      {
        tag: "답을 끝낼 때",
        q: { id: "b2-q8", en: "Is there anything else you'd like to add?", ko: "더 하실 말씀이 있나요?", after: "All right.",
          w: [["Is there", "~이 있나요"], ["anything else", "다른 것, 더 할 말"], ["you'd like to add?", "덧붙이고 싶은 (add = 더하다)"]],
          alt: [{ id: "b2-q8-alt1", en: "Anything else?", ko: "더 있나요?", after: "All right.", w: [["Anything else?", "더 있나요?"]] }] },
        a: [
          { id: "b2-q8-1", en: "No, that's all.", ko: "아니요, 이상입니다.",
            w: [["No,", "아니요"], ["that's all.", "그게 전부입니다"]] },
          { id: "b2-q8-2", en: "That's all I wanted to say.", ko: "드리고 싶은 말은 그게 전부입니다.",
            w: [["That's all", "그게 전부입니다"], ["I wanted to say.", "제가 말하고 싶었던"]] }
        ]
      },
      {
        tag: "끝인사",
        q: { id: "b2-q9", en: "That's the end of the test. Thank you.", ko: "시험은 여기까지입니다. 감사합니다.", after: "You too. Goodbye.",
          w: [["That's the end", "끝입니다"], ["of the test.", "시험의"], ["Thank you.", "감사합니다"]],
          alt: [{ id: "b2-q9-alt1", en: "We're finished. Thanks for coming in today.", ko: "끝났습니다. 오늘 와 주셔서 감사합니다.", after: "You too. Goodbye.",
            w: [["We're finished.", "끝났습니다"], ["Thanks for coming in", "와 주셔서 감사합니다"], ["today.", "오늘"]] }] },
        a: [
          { id: "b2-q9-1", en: "Thank you for your time.", ko: "시간 내 주셔서 감사합니다.",
            w: [["Thank you", "감사합니다"], ["for your time.", "시간을 내 주셔서"]] },
          { id: "b2-q9-2", en: "Have a nice day.", ko: "좋은 하루 보내세요.",
            w: [["Have", "보내세요"], ["a nice day.", "좋은 하루"]] }
        ]
      }
    ]
  },
  {
    id: "b3",
    title: "3묶음 · 일상 질문",
    started: "2026-12-24",
    test: "2026-12-30",
    mockSec: 20,
    note: "답은 틀을 익히는 예시입니다. 내 사실과 다르면 내 말로 바꿔 말하세요.",
    long: [
      { file: "audio/b3-drill.m4a", title: "일상 질문 드릴", note: "질문 8개, 문장 24개. 답, 이유, 예 순서로 세 문장" },
      { file: "audio/b3-mine.m4a", title: "내가 할 말", note: "질문 8개와 답 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b3-mock.m4a", title: "모의 면접", note: "질문 뒤 20초 동안 혼자 답하기. 두 바퀴" },
      { file: "audio/b3-fresh.m4a", title: "처음 듣는 질문", note: "외운 답이 없는 질문 20개. 20초 답한 뒤 예시 답 듣기", once: true },
      { file: "audio/spa1.m4a", title: "진단 모의시험", note: "처음 듣는 질문 9개. 녹음하면서 한 번만", once: true }
    ],
    rescue: {
      id: "b3-r", en: "Sorry, could you say that again?", ko: "죄송하지만 다시 한 번 말씀해 주시겠어요?",
      w: [["Sorry,", "죄송합니다"], ["could you", "~해 주시겠어요?"], ["say that", "그것을 말하다"], ["again?", "다시"]]
    },
    items: [
      {
        tag: "습관 · I usually ~",
        q: { id: "b3-q1", en: "What do you usually do on weekends?", ko: "주말에는 보통 무엇을 하시나요?",
          w: [["What do you usually do", "보통 무엇을 하나요"], ["on weekends?", "주말에 (요일·주말 앞에는 on)"]],
          alt: [{ id: "b3-q1-alt1", en: "How do you spend your weekends?", ko: "주말을 어떻게 보내시나요?", w: [["How do you spend", "어떻게 보내나요 (spend = 시간을 쓰다)"], ["your weekends?", "당신의 주말을"]] }] },
        a: [
          { id: "b3-q1-1", en: "I usually stay home and rest on weekends.", ko: "주말에는 보통 집에서 쉽니다.",
            w: [["I usually", "저는 보통 (틀: I usually + 하는 일)"], ["stay home", "집에 있다"], ["and rest", "그리고 쉬다"], ["on weekends.", "주말에"]] },
          { id: "b3-q1-2", en: "Because I'm busy during the week.", ko: "평일에는 바쁘기 때문입니다.",
            w: [["Because", "왜냐하면 (이유를 붙이는 말)"], ["I'm busy", "저는 바쁩니다"], ["during the week.", "평일 동안"]] },
          { id: "b3-q1-3", en: "Sometimes I go for a walk near my house.", ko: "가끔 집 근처를 산책합니다.",
            w: [["Sometimes", "가끔"], ["I go for a walk", "산책하러 갑니다"], ["near my house.", "집 근처에서"]] }
        ]
      },
      {
        tag: "좋아하는 것 · I like ~ because ~",
        q: { id: "b3-q2", en: "What kind of food do you like?", ko: "어떤 음식을 좋아하시나요?",
          w: [["What kind of food", "어떤 종류의 음식 (kind = 종류)"], ["do you like?", "좋아하나요"]],
          alt: [{ id: "b3-q2-alt1", en: "What's your favorite food?", ko: "가장 좋아하는 음식이 뭔가요?", w: [["What's", "무엇인가요 (What is의 줄임)"], ["your favorite food?", "가장 좋아하는 음식 (favorite = 가장 좋아하는)"]] }] },
        a: [
          { id: "b3-q2-1", en: "I like Korean food.", ko: "한식을 좋아합니다.",
            w: [["I like", "저는 ~을 좋아합니다"], ["Korean food.", "한국 음식"]] },
          { id: "b3-q2-2", en: "My favorite is kimchi stew, because it's spicy and warm.", ko: "김치찌개를 가장 좋아합니다. 맵고 따뜻해서요.",
            w: [["My favorite is", "제가 가장 좋아하는 것은"], ["kimchi stew,", "김치찌개 (stew = 찌개)"], ["because", "~ 때문에"], ["it's spicy", "맵고 (spicy = 매운)"], ["and warm.", "따뜻해서"]] },
          { id: "b3-q2-3", en: "I eat it about once a week.", ko: "일주일에 한 번쯤 먹습니다.",
            w: [["I eat it", "그것을 먹습니다"], ["about", "약"], ["once a week.", "일주일에 한 번 (once = 한 번)"]] }
        ]
      },
      {
        tag: "걸리는 시간 · It takes ~",
        q: { id: "b3-q3", en: "How do you get to work?", ko: "회사에는 어떻게 가시나요?",
          w: [["How", "어떻게"], ["do you get to work?", "회사에 가나요 (get to = ~에 도착하다)"]],
          alt: [{ id: "b3-q3-alt1", en: "How do you commute?", ko: "출퇴근은 어떻게 하시나요?", w: [["How do you", "어떻게 ~하나요"], ["commute?", "통근하다"]] }] },
        a: [
          { id: "b3-q3-1", en: "I drive to work.", ko: "차를 몰고 출근합니다.",
            w: [["I drive", "운전해서 갑니다"], ["to work.", "회사로"]] },
          { id: "b3-q3-2", en: "It takes about fifty minutes.", ko: "50분쯤 걸립니다.",
            w: [["It takes", "(시간이) 걸립니다 (틀: It takes + 시간)"], ["about fifty minutes.", "약 50분"]] },
          { id: "b3-q3-3", en: "I listen to English lessons on the way.", ko: "가는 길에 영어 수업을 듣습니다.",
            w: [["I listen to", "~을 듣습니다"], ["English lessons", "영어 수업"], ["on the way.", "가는 길에"]] }
        ]
      },
      {
        tag: "여가 · In my free time, I ~",
        q: { id: "b3-q4", en: "What do you do in your free time?", ko: "시간이 날 때 무엇을 하시나요?",
          w: [["What do you do", "무엇을 하나요"], ["in your free time?", "여가 시간에 (free time = 남는 시간)"]],
          alt: [{ id: "b3-q4-alt1", en: "Do you have any hobbies?", ko: "취미가 있으신가요?", w: [["Do you have", "~이 있나요"], ["any hobbies?", "취미 (hobby의 복수)"]] }] },
        a: [
          { id: "b3-q4-1", en: "In my free time, I go running.", ko: "시간이 나면 달리기를 합니다.",
            w: [["In my free time,", "시간이 날 때"], ["I go running.", "달리러 갑니다 (go + ~ing = ~하러 가다)"]] },
          { id: "b3-q4-2", en: "I like it because I feel good after running.", ko: "달리고 나면 기분이 좋아서 좋아합니다.",
            w: [["I like it", "그것을 좋아합니다"], ["because", "~ 때문에"], ["I feel good", "기분이 좋습니다"], ["after running.", "달린 뒤에"]] },
          { id: "b3-q4-3", en: "These days, I run about ten kilometers at a time.", ko: "요즘은 한 번에 10킬로미터쯤 달립니다.",
            w: [["These days,", "요즘은"], ["I run", "달립니다"], ["about ten kilometers", "약 10킬로미터"], ["at a time.", "한 번에"]] }
        ]
      },
      {
        tag: "그렇다고 답하기 · Yes, I do.",
        q: { id: "b3-q5", en: "Do you exercise regularly?", ko: "규칙적으로 운동하시나요?",
          w: [["Do you exercise", "운동하나요"], ["regularly?", "규칙적으로"]],
          alt: [{ id: "b3-q5-alt1", en: "Do you work out?", ko: "운동을 하시나요?", w: [["Do you", "~하나요"], ["work out?", "운동하다"]] }] },
        a: [
          { id: "b3-q5-1", en: "Yes, I do.", ko: "네, 합니다.",
            w: [["Yes, I do.", "네, 합니다 (Do you ~?에 그렇다고 답할 때)"]] },
          { id: "b3-q5-2", en: "I'm busy these days, so I only run once or twice a week.", ko: "요즘 바빠서 일주일에 한두 번만 달립니다.",
            w: [["I'm busy", "바쁩니다"], ["these days,", "요즘"], ["so", "그래서"], ["I only run once or twice a week.", "일주일에 한두 번만 달립니다 (only = ~만)"]] },
          { id: "b3-q5-3", en: "It helps me relieve stress.", ko: "스트레스를 푸는 데 도움이 됩니다.",
            w: [["It helps me", "그것은 제가 ~하도록 돕습니다"], ["relieve stress.", "스트레스를 풀다 (relieve = 덜다)"]] }
        ]
      },
      {
        tag: "가장 좋아하는 것 · I like ~ the most",
        q: { id: "b3-q6", en: "What's your favorite season?", ko: "가장 좋아하는 계절이 뭔가요?",
          w: [["What's", "무엇인가요"], ["your favorite season?", "가장 좋아하는 계절"]],
          alt: [{ id: "b3-q6-alt1", en: "Which season do you like the most?", ko: "어느 계절을 가장 좋아하시나요?", w: [["Which season", "어느 계절"], ["do you like", "좋아하나요"], ["the most?", "가장"]] }] },
        a: [
          { id: "b3-q6-1", en: "I like fall the most.", ko: "가을을 가장 좋아합니다.",
            w: [["I like", "좋아합니다"], ["fall", "가을 (autumn도 같은 뜻)"], ["the most.", "가장"]] },
          { id: "b3-q6-2", en: "Because the weather is cool and the sky is clear.", ko: "날씨가 선선하고 하늘이 맑기 때문입니다.",
            w: [["Because", "왜냐하면"], ["the weather is cool", "날씨가 선선합니다"], ["and the sky is clear.", "그리고 하늘이 맑습니다"]] },
          { id: "b3-q6-3", en: "It's a good season for a trip.", ko: "여행하기 좋은 계절입니다.",
            w: [["It's", "그것은 ~입니다"], ["a good season", "좋은 계절"], ["for a trip.", "여행하기에"]] }
        ]
      },
      {
        tag: "하고 싶은 것 · I want to ~",
        q: { id: "b3-q7", en: "Where do you want to travel?", ko: "어디로 여행 가고 싶으신가요?",
          w: [["Where", "어디로"], ["do you want to travel?", "여행하고 싶나요"]],
          alt: [{ id: "b3-q7-alt1", en: "Is there a place you'd like to visit?", ko: "가 보고 싶은 곳이 있나요?", w: [["Is there", "~이 있나요"], ["a place", "곳"], ["you'd like to visit?", "가 보고 싶은 (would like to = ~하고 싶다)"]] }] },
        a: [
          { id: "b3-q7-1", en: "I want to go to Japan.", ko: "일본에 가고 싶습니다.",
            w: [["I want to go", "가고 싶습니다 (틀: I want to + 하고 싶은 일)"], ["to Japan.", "일본에"]] },
          { id: "b3-q7-2", en: "Because it's close and the food is good.", ko: "가깝고 음식이 맛있기 때문입니다.",
            w: [["Because", "왜냐하면"], ["it's close", "가깝고"], ["and the food is good.", "음식이 맛있습니다"]] },
          { id: "b3-q7-3", en: "I went there once, and I want to go again.", ko: "한 번 가 봤는데 또 가고 싶습니다.",
            w: [["I went there", "거기에 갔습니다 (go의 과거)"], ["once,", "한 번"], ["and I want to go again.", "그리고 또 가고 싶습니다"]] }
        ]
      },
      {
        tag: "지난 일 · Last weekend, I ~",
        q: { id: "b3-q8", en: "What did you do last weekend?", ko: "지난 주말에 무엇을 하셨나요?",
          w: [["What did you do", "무엇을 했나요 (did = 과거 질문)"], ["last weekend?", "지난 주말에"]],
          alt: [{ id: "b3-q8-alt1", en: "How was your weekend?", ko: "주말은 어떠셨나요?", w: [["How was", "어땠나요"], ["your weekend?", "당신의 주말은"]] }] },
        a: [
          { id: "b3-q8-1", en: "Last weekend, I had dinner with my family.", ko: "지난 주말에 가족과 저녁을 먹었습니다.",
            w: [["Last weekend,", "지난 주말에 (지난 일은 과거형으로)"], ["I had dinner", "저녁을 먹었습니다 (have의 과거)"], ["with my family.", "가족과 함께"]] },
          { id: "b3-q8-2", en: "We went to a Korean barbecue restaurant.", ko: "고깃집에 갔습니다.",
            w: [["We went to", "우리는 ~에 갔습니다"], ["a Korean barbecue restaurant.", "한국식 고깃집"]] },
          { id: "b3-q8-3", en: "It was nice, because we don't eat out often.", ko: "외식을 자주 하지 않아서 좋았습니다.",
            w: [["It was nice,", "좋았습니다"], ["because", "~ 때문에"], ["we don't eat out", "우리는 외식하지 않습니다 (eat out = 외식하다)"], ["often.", "자주"]] }
        ]
      }
    ],
    fresh: [
      { q: "What time do you usually get up?", a: ["I usually get up at six.", "Because I have to leave home early."] },
      { q: "What do you usually eat for breakfast?", a: ["I usually skip breakfast.", "Because I don't have time in the morning."] },
      { q: "Do you like cooking?", a: ["Not really.", "I usually eat out, because cooking takes a long time."] },
      { q: "What kind of movies do you like?", a: ["I like action movies.", "Because they are exciting and easy to follow."] },
      { q: "Do you like sports?", a: ["Yes, I like running.", "It's simple, and I can do it alone."] },
      { q: "What's your favorite place in your city?", a: ["I like the park near my house.", "Because it's quiet and good for walking."] },
      { q: "Do you have any pets?", a: ["No, I don't.", "I'm too busy to take care of a pet."] },
      { q: "How do you relieve stress?", a: ["I usually go running.", "After running, I feel much better."] },
      { q: "What do you usually do with your friends?", a: ["We usually have dinner together.", "We talk about work and family."] },
      { q: "Do you prefer summer or winter?", a: ["I prefer winter.", "Because I don't like hot weather."] },
      { q: "What did you do last night?", a: ["Last night, I studied English at home.", "After that, I went to bed early."] },
      { q: "What's your favorite holiday?", a: ["I like the New Year holiday the most.", "Because I can see my whole family."] },
      { q: "Do you drink coffee?", a: ["Yes, I drink coffee every morning.", "It helps me wake up."] },
      { q: "What do you usually do after work?", a: ["I usually go home and have dinner.", "Then I study for an hour."] },
      { q: "Where do you usually have lunch?", a: ["I usually have lunch at the company cafeteria.", "Because it's cheap and fast."] },
      { q: "Do you like shopping?", a: ["Not really.", "I usually buy things online, because it saves time."] },
      { q: "What's the weather like today?", a: ["It's cold today.", "Because it's winter in Korea now."] },
      { q: "Do you like reading?", a: ["Yes, but I don't read often.", "These days, I read the news on my phone."] },
      { q: "What do you want to do this weekend?", a: ["I want to rest at home.", "Because I was very busy this week."] },
      { q: "What was your favorite subject in school?", a: ["My favorite subject was math.", "Because I liked solving problems."] }
    ]
  }
];
