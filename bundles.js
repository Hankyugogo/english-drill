// 묶음 데이터. 문장을 더할 때는 여기만 고치고 tools/make_audio.py를 실행한다.
// alt: 같은 질문을 다르게 묻는 말(말하기 점검에서 섞어 나온다).
// long의 once: 반복 재생하지 않는 음성(처음 듣는 질문). 모의시험은 파일 끝의 MOCKS에 둔다.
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
      { file: "audio/b1-mock.m4a", title: "모의 면접", note: "질문 뒤 30초 동안 혼자 답하기. 두 바퀴" }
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
      { file: "audio/b2-mock.m4a", title: "모의 면접", note: "면접관 말 뒤 12초 동안 답하기. 두 바퀴" }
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
      { file: "audio/b3-fresh.m4a", title: "처음 듣는 질문", note: "외운 답이 없는 질문 20개. 20초 답한 뒤 예시 답 듣기", once: true }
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

// ---------- 4~7묶음 ----------
// 문장을 덩어리로 적는다. L(id, 우리말, [덩어리, 뜻], ...)이 en을 덩어리에서 만든다. P는 여러 문장으로 된 지문(p: 1).
// kind "sum": 듣고 요약(질문 자리에 지문, a는 세 문장 요약). kind "pic": 그림·도표(카드에 pic, 그림 파일은 pics/<pic>.svg).
// 카드의 f: 이어지는 질문과 답. freshSec·freshKo·drillKo는 tools/make_long.py 참고.
(() => {
const L = (id, ko, ...w) => ({ id, en: w.map(x => x[0]).join(" "), ko, w });
const P = (id, ko, ...w) => Object.assign(L(id, ko, ...w), { p: 1 });
const alt = (q, a) => Object.assign(q, { alt: [a] });

window.BUNDLES.push(
  {
    id: "b4",
    title: "4묶음 · 듣고 요약",
    started: "2027-01-10",
    test: "2027-01-16",
    kind: "sum",
    unit: "이야기",
    said: "세 문장으로 요약했으면 \"말했다\"",
    note: "이야기를 먼저 듣고 세 문장으로 요약합니다. 누구 이야기인지, 무슨 문제였는지, 어떻게 끝났는지 순서로 말하세요. 글은 요약해 본 뒤에 펴 보세요.",
    long: [
      { file: "audio/b4-sum1.m4a", title: "요약 드릴 1", note: "이야기 1~5. 듣고 요약, 예시 요약, 한 번 더, 이어지는 질문" },
      { file: "audio/b4-sum2.m4a", title: "요약 드릴 2", note: "이야기 6~10. 같은 순서" },
      { file: "audio/b4-mine.m4a", title: "내가 할 말", note: "이야기와 요약 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b4-mock.m4a", title: "모의 요약", note: "이야기를 한 번만 듣고 40초 요약, 이어지는 질문에 25초" }
    ],
    items: [
      {
        tag: "추운 자리",
        q: P("b4-q1", "세라는 친구들과 식당에 갔습니다. 자리가 에어컨 바로 아래여서 몹시 추웠습니다. 종업원에게 온도를 올려 달라고 부탁했습니다. 하지만 종업원은 다른 손님들이 더워해서 안 된다고 했습니다. 그래서 세라는 다른 자리를 요청했습니다. 종업원이 창가 자리로 옮겨 주었고 모두 식사를 즐겼습니다.",
          ["Sarah went to a restaurant", "세라는 식당에 갔습니다"], ["with her friends.", "친구들과"],
          ["Their table was right under", "자리가 바로 아래였습니다 (right = 바로)"], ["the air conditioner,", "에어컨"], ["and she felt very cold.", "그래서 몹시 추웠습니다"],
          ["She asked the waiter", "종업원에게 부탁했습니다"], ["to turn up the temperature.", "온도를 올려 달라고 (turn up = 올리다)"],
          ["But the waiter said he couldn't,", "하지만 종업원은 안 된다고 했습니다"], ["because other customers felt hot.", "다른 손님들이 더워했기 때문에"],
          ["So Sarah asked for", "그래서 세라는 요청했습니다 (ask for = 요청하다)"], ["a different table.", "다른 자리를"],
          ["The waiter moved them", "종업원은 그들을 옮겨 주었습니다"], ["to a table by the window,", "창가 자리로 (by = 옆)"], ["and everyone enjoyed the meal.", "모두 식사를 즐겼습니다"]),
        a: [
          L("b4-q1-1", "식당에서 추위를 느낀 여성 이야기입니다.", ["It's about", "~에 관한 이야기입니다 (요약의 첫마디)"], ["a woman", "한 여성"], ["who felt cold", "추위를 느낀 (who = ~한 사람)"], ["at a restaurant.", "식당에서"]),
          L("b4-q1-2", "문제는 종업원이 온도를 바꿀 수 없었다는 것입니다.", ["The problem was that", "문제는 ~였습니다 (요약의 둘째 마디)"], ["the waiter couldn't change", "종업원이 바꿀 수 없었다"], ["the temperature.", "온도를"]),
          L("b4-q1-3", "결국 그녀는 다른 자리로 옮겼습니다.", ["In the end,", "결국 (요약의 셋째 마디)"], ["she moved", "그녀는 옮겼습니다"], ["to a different table.", "다른 자리로"])
        ],
        f: {
          q: L("b4-q1-f", "당신이 그 종업원이라면 어떻게 하겠습니까?", ["If you were the waiter,", "당신이 그 종업원이라면 (가정: If you were ~)"], ["what would you do?", "어떻게 하겠습니까"]),
          a: [
            L("b4-q1-f1", "먼저 다른 자리로 옮겨 드리겠습니다.", ["I would move her", "그녀를 옮겨 주겠습니다 (I would = ~하겠습니다)"], ["to another table", "다른 자리로"], ["first.", "먼저"]),
            L("b4-q1-f2", "따뜻한 차도 가져다드리겠습니다.", ["I would also bring her", "또 가져다주겠습니다"], ["some hot tea.", "따뜻한 차를"])
          ]
        }
      },
      {
        tag: "놓친 승진",
        q: P("b4-q2", "마크는 은행에서 10년 일했습니다. 숫자에 밝았고 실수한 적이 없습니다. 올해 그는 승진을 기대했습니다. 하지만 은행은 더 젊은 동료 수전을 골랐습니다. 마크는 속이 상해 상사에게 이유를 물었습니다. 상사는 수전이 다른 팀을 자주 돕고 회의에서 생각을 나눈다고 말했습니다. 마크는 보통 혼자 일했습니다. 그 뒤로 그는 더 자주 의견을 말하고 동료를 돕기 시작했습니다.",
          ["Mark worked at a bank", "마크는 은행에서 일했습니다"], ["for ten years.", "10년 동안"],
          ["He was good with numbers,", "숫자에 밝았습니다 (be good with = ~을 잘 다루다)"], ["and he never made mistakes.", "실수한 적이 없습니다"],
          ["This year,", "올해"], ["he expected a promotion.", "승진을 기대했습니다 (promotion = 승진)"],
          ["But the bank chose Susan,", "하지만 은행은 수전을 골랐습니다"], ["a younger coworker.", "더 젊은 동료"],
          ["Mark was upset,", "마크는 속이 상했습니다"], ["so he asked his boss why.", "그래서 상사에게 이유를 물었습니다"],
          ["His boss said", "상사는 말했습니다"], ["Susan often helped other teams", "수전이 다른 팀을 자주 도왔다"], ["and shared her ideas in meetings.", "회의에서 생각을 나눴다 (share = 나누다)"],
          ["Mark usually worked alone.", "마크는 보통 혼자 일했습니다"],
          ["After that,", "그 뒤로"], ["he started to speak up more", "더 자주 의견을 말하기 시작했습니다 (speak up = 의견을 말하다)"], ["and help his coworkers.", "동료를 돕기"]),
        a: [
          L("b4-q2-1", "승진하지 못한 남자 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a man", "한 남자"], ["who didn't get a promotion.", "승진하지 못한"]),
          L("b4-q2-2", "문제는 그가 보통 혼자 일했다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["he usually worked alone.", "그가 보통 혼자 일했다"]),
          L("b4-q2-3", "결국 그는 동료를 더 돕기 시작했습니다.", ["In the end,", "결국"], ["he started to help", "돕기 시작했습니다"], ["his coworkers more.", "동료를 더"])
        ],
        f: {
          q: L("b4-q2-f", "은행이 왜 수전을 골랐다고 생각합니까?", ["Why do you think", "왜 ~라고 생각합니까"], ["the bank chose Susan?", "은행이 수전을 골랐다"]),
          a: [
            L("b4-q2-f1", "다른 사람들과 잘 일했기 때문이라고 생각합니다.", ["I think it's because", "~ 때문이라고 생각합니다"], ["she worked well", "그녀가 잘 일했다"], ["with other people.", "다른 사람들과"]),
            L("b4-q2-f2", "관리자는 많은 사람과 함께 일해야 합니다.", ["A manager has to work", "관리자는 일해야 합니다 (have to = ~해야 한다)"], ["with many people.", "많은 사람과"])
          ]
        }
      },
      {
        tag: "잘못 온 외투",
        q: P("b4-q3", "제니는 인터넷으로 겨울 외투를 주문했습니다. 상자가 도착했는데 안에는 여름 재킷이 들어 있었습니다. 여행에 입을 외투가 필요했기 때문에 속이 상했습니다. 가게에 전화했지만 아무도 받지 않았습니다. 그래서 재킷 사진을 붙여 이메일을 보냈습니다. 이틀 뒤 가게는 사과하고 맞는 외투를 보냈습니다. 다음 주문에 쓸 쿠폰도 주었습니다.",
          ["Jenny ordered a winter coat", "제니는 겨울 외투를 주문했습니다"], ["online.", "인터넷으로"],
          ["When the box arrived,", "상자가 도착했을 때"], ["she found a summer jacket inside.", "안에서 여름 재킷을 발견했습니다"],
          ["She was upset,", "속이 상했습니다"], ["because she needed the coat", "그 외투가 필요했기 때문에"], ["for a trip.", "여행에"],
          ["She called the store,", "가게에 전화했습니다"], ["but nobody answered.", "하지만 아무도 받지 않았습니다"],
          ["So she sent an email", "그래서 이메일을 보냈습니다"], ["with a photo of the jacket.", "재킷 사진과 함께"],
          ["Two days later,", "이틀 뒤"], ["the store apologized", "가게는 사과했습니다 (apologize = 사과하다)"], ["and sent the right coat.", "맞는 외투를 보냈습니다"],
          ["They also gave her a coupon", "쿠폰도 주었습니다"], ["for her next order.", "다음 주문에 쓸"]),
        a: [
          L("b4-q3-1", "잘못된 물건을 받은 여성 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a woman", "한 여성"], ["who got the wrong item.", "잘못된 물건을 받은 (item = 물건)"]),
          L("b4-q3-2", "문제는 아무도 전화를 받지 않았다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["nobody answered", "아무도 받지 않았다"], ["her call.", "그녀의 전화를"]),
          L("b4-q3-3", "결국 가게는 맞는 외투와 쿠폰을 보냈습니다.", ["In the end,", "결국"], ["the store sent", "가게는 보냈습니다"], ["the right coat", "맞는 외투"], ["and a coupon.", "그리고 쿠폰을"])
        ],
        f: {
          q: L("b4-q3-f", "그 가게에서 다시 사겠습니까? 이유는요?", ["Would you shop", "물건을 사겠습니까"], ["at that store again?", "그 가게에서 다시"], ["Why?", "왜요"]),
          a: [
            L("b4-q3-f1", "네, 사겠습니다.", ["Yes, I would.", "네, 그러겠습니다 (Would you ~?에 그렇다고 답할 때)"]),
            L("b4-q3-f2", "가게가 사과하고 문제를 해결했기 때문입니다.", ["Because the store said sorry", "가게가 사과했기 때문에"], ["and fixed the problem.", "문제를 해결했기 (fix = 고치다)"])
          ]
        }
      },
      {
        tag: "구내식당 공지",
        q: P("b4-q4", "안녕하세요, 여러분. 구내식당은 다음 주 월요일부터 2주 동안 문을 닫습니다. 주방에 새 설비가 필요하기 때문입니다. 그동안에는 회사 앱에서 도시락을 주문할 수 있습니다. 오전 10시 전에 주문해 주세요. 도시락은 정오에 로비에 도착합니다. 값은 구내식당 식사와 같습니다.",
          ["Good morning, everyone.", "안녕하세요, 여러분"],
          ["The company cafeteria", "구내식당은 (cafeteria = 구내식당)"], ["will be closed for two weeks,", "2주 동안 문을 닫습니다"], ["starting next Monday,", "다음 주 월요일부터"],
          ["because the kitchen needs", "주방에 필요하기 때문에"], ["new equipment.", "새 설비가 (equipment = 장비, 설비)"],
          ["During that time,", "그동안에는"], ["you can order a lunch box", "도시락을 주문할 수 있습니다"], ["on the company app.", "회사 앱에서"],
          ["Please order", "주문해 주세요"], ["before ten in the morning.", "오전 10시 전에"],
          ["The lunch boxes will arrive", "도시락은 도착합니다"], ["in the lobby at noon.", "정오에 로비에 (noon = 낮 12시)"],
          ["The price is the same", "값은 같습니다"], ["as a cafeteria meal.", "구내식당 식사와"]),
        a: [
          L("b4-q4-1", "구내식당 안내입니다.", ["It's about", "~에 관한 이야기입니다"], ["the company cafeteria.", "구내식당"]),
          L("b4-q4-2", "요점은 2주 동안 문을 닫는다는 것입니다.", ["The main point is that", "요점은 ~입니다 (안내·공지를 요약할 때)"], ["it will be closed", "문을 닫는다"], ["for two weeks.", "2주 동안"]),
          L("b4-q4-3", "그래서 10시 전에 앱에서 도시락을 주문해야 합니다.", ["So,", "그래서 (해야 할 일을 말할 때)"], ["people should order a lunch box", "도시락을 주문해야 합니다"], ["on the app", "앱에서"], ["before ten.", "10시 전에"])
        ],
        f: {
          q: L("b4-q4-f", "이 계획을 어떻게 생각합니까?", ["What do you think", "어떻게 생각합니까"], ["about this plan?", "이 계획을"]),
          a: [
            L("b4-q4-f1", "좋은 계획이라고 생각합니다.", ["I think", "~라고 생각합니다"], ["it's a good plan.", "좋은 계획이다"]),
            L("b4-q4-f2", "같은 값으로 점심을 먹을 수 있습니다.", ["People can still have lunch", "여전히 점심을 먹을 수 있습니다 (still = 여전히)"], ["at the same price.", "같은 값에"])
          ]
        }
      },
      {
        tag: "새 팀장",
        q: P("b4-q5", "린다는 3월에 팀장이 되었습니다. 빨리 성과를 내고 싶어서 첫 주에 규칙을 많이 바꿨습니다. 팀은 혼란스러워했고, 두 사람은 다른 팀으로 옮겨 달라고 했습니다. 상사는 속도를 늦추라고 했습니다. 그래서 린다는 팀원을 한 사람씩 만나 의견을 물었습니다. 그 뒤로는 한 번에 한 가지만 바꿨고, 팀은 그녀를 믿기 시작했습니다.",
          ["Linda became a team manager", "린다는 팀장이 되었습니다"], ["in March.", "3월에"],
          ["She wanted quick results,", "빨리 성과를 내고 싶었습니다 (result = 결과)"], ["so she changed many rules", "그래서 규칙을 많이 바꿨습니다"], ["in her first week.", "첫 주에"],
          ["The team was confused,", "팀은 혼란스러워했습니다 (confused = 혼란스러운)"], ["and two members asked", "두 사람이 요청했습니다"], ["to move to another team.", "다른 팀으로 옮겨 달라고"],
          ["Her boss told her", "상사는 그녀에게 말했습니다"], ["to slow down.", "속도를 늦추라고"],
          ["So Linda met each member", "그래서 린다는 팀원을 한 사람씩 만났습니다"], ["and asked for ideas.", "의견을 물었습니다"],
          ["After that,", "그 뒤로"], ["she changed only one thing", "한 가지만 바꿨습니다"], ["at a time,", "한 번에"],
          ["and the team began", "팀은 시작했습니다"], ["to trust her.", "그녀를 믿기 (trust = 믿다)"]),
        a: [
          L("b4-q5-1", "새 팀장 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a new manager.", "새 팀장"]),
          L("b4-q5-2", "문제는 너무 많은 것을 너무 빨리 바꿨다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["she changed too many things", "너무 많은 것을 바꿨다"], ["too fast.", "너무 빨리"]),
          L("b4-q5-3", "결국 팀의 말을 들었고, 팀은 그녀를 믿게 되었습니다.", ["In the end,", "결국"], ["she listened to her team,", "팀의 말을 들었습니다"], ["and they trusted her.", "그들은 그녀를 믿었습니다"])
        ],
        f: {
          q: L("b4-q5-f", "새 팀장이 된다면 먼저 무엇을 하겠습니까?", ["If you were a new manager,", "새 팀장이라면"], ["what would you do first?", "먼저 무엇을 하겠습니까"]),
          a: [
            L("b4-q5-f1", "먼저 팀의 말을 듣겠습니다.", ["I would listen", "듣겠습니다"], ["to the team first.", "먼저 팀의 말을"]),
            L("b4-q5-f2", "첫 달에는 아무것도 바꾸지 않겠습니다.", ["I wouldn't change anything", "아무것도 바꾸지 않겠습니다 (wouldn't = would not)"], ["in the first month.", "첫 달에는"])
          ]
        }
      },
      {
        tag: "오후 사고",
        q: P("b4-q6", "한 건설 회사에 작은 사고가 너무 많았습니다. 사고는 대부분 작업자가 지친 오후에 났습니다. 그래서 회사는 새 규칙을 만들었습니다. 모든 작업자가 3시에 15분을 쉬어야 했습니다. 일부 관리자는 시간을 잃을까 걱정했습니다. 하지만 여섯 달 뒤 사고 건수는 절반으로 줄었고, 공사는 여전히 예정대로 끝났습니다.",
          ["A construction company", "한 건설 회사에"], ["had too many small accidents.", "작은 사고가 너무 많았습니다"],
          ["Most of them happened", "대부분은 일어났습니다"], ["in the afternoon,", "오후에"], ["when the workers were tired.", "작업자가 지쳤을 때"],
          ["So the company made", "그래서 회사는 만들었습니다"], ["a new rule.", "새 규칙을"],
          ["Every worker had to take", "모든 작업자가 가져야 했습니다 (had to = ~해야 했다)"], ["a fifteen-minute break", "15분 휴식을"], ["at three o'clock.", "3시에"],
          ["Some managers worried", "일부 관리자는 걱정했습니다"], ["about losing time.", "시간을 잃는 것을"],
          ["But after six months,", "하지만 여섯 달 뒤"], ["the number of accidents", "사고 건수는"], ["went down by half,", "절반으로 줄었습니다 (by half = 절반만큼)"],
          ["and every project still finished", "모든 공사가 여전히 끝났습니다"], ["on schedule.", "예정대로"]),
        a: [
          L("b4-q6-1", "사고가 많던 건설 회사 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a construction company", "한 건설 회사"], ["with many accidents.", "사고가 많은"]),
          L("b4-q6-2", "문제는 작업자가 오후에 지쳤다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["the workers were tired", "작업자가 지쳤다"], ["in the afternoon.", "오후에"]),
          L("b4-q6-3", "결국 회사가 휴식을 넣었고 사고가 줄었습니다.", ["In the end,", "결국"], ["the company added a break,", "회사가 휴식을 넣었습니다"], ["and accidents went down.", "사고가 줄었습니다 (go down = 줄다)"])
        ],
        f: {
          q: L("b4-q6-f", "일할 때 짧은 휴식이 중요하다고 생각합니까?", ["Do you think", "~라고 생각합니까"], ["short breaks are important", "짧은 휴식이 중요하다"], ["at work?", "일할 때"]),
          a: [
            L("b4-q6-f1", "네, 그렇게 생각합니다.", ["Yes, I think so.", "네, 그렇게 생각합니다"]),
            L("b4-q6-f2", "사람은 지치면 실수를 더 많이 합니다.", ["When people are tired,", "사람은 지치면"], ["they make more mistakes.", "실수를 더 많이 합니다"])
          ]
        }
      },
      {
        tag: "잃어버린 가방",
        q: P("b4-q7", "로버트는 업무 회의 때문에 하노이로 갔습니다. 도착해 보니 여행 가방이 없었습니다. 정장과 서류가 그 안에 있었습니다. 공항에 신고했고, 항공사는 찾아 주겠다고 약속했습니다. 그날 저녁 로버트는 새 셔츠를 사고 호텔에서 서류를 다시 뽑았습니다. 회의는 잘 끝났고, 가방은 이틀 뒤에 도착했습니다.",
          ["Robert flew to Hanoi", "로버트는 하노이로 갔습니다 (fly의 과거)"], ["for a business meeting.", "업무 회의 때문에"],
          ["When he arrived,", "도착했을 때"], ["his suitcase was missing.", "여행 가방이 없었습니다 (missing = 없어진)"],
          ["His suit and his documents", "정장과 서류가"], ["were in it.", "그 안에 있었습니다"],
          ["He reported it at the airport,", "공항에 신고했습니다 (report = 신고하다)"], ["and the airline promised", "항공사는 약속했습니다"], ["to find it.", "찾아 주겠다고"],
          ["That evening,", "그날 저녁"], ["Robert bought a new shirt", "로버트는 새 셔츠를 샀습니다"], ["and printed his documents again", "서류를 다시 뽑았습니다"], ["at the hotel.", "호텔에서"],
          ["The meeting went well,", "회의는 잘 끝났습니다 (go well = 잘되다)"], ["and his suitcase arrived", "가방은 도착했습니다"], ["two days later.", "이틀 뒤에"]),
        a: [
          L("b4-q7-1", "출장 간 남자 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a man", "한 남자"], ["on a business trip.", "출장 중인 (business trip = 출장)"]),
          L("b4-q7-2", "문제는 항공사가 가방을 잃어버렸다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["the airline lost", "항공사가 잃어버렸다"], ["his suitcase.", "그의 여행 가방을"]),
          L("b4-q7-3", "결국 새 셔츠를 샀고 회의는 잘 끝났습니다.", ["In the end,", "결국"], ["he bought a new shirt,", "새 셔츠를 샀습니다"], ["and the meeting went well.", "회의는 잘 끝났습니다"])
        ],
        f: {
          q: L("b4-q7-f", "출장을 좋아합니까? 이유는요?", ["Do you like business trips?", "출장을 좋아합니까"], ["Why, or why not?", "왜 좋은지, 왜 싫은지"]),
          a: [
            L("b4-q7-f1", "네, 좋아합니다.", ["Yes, I do.", "네, 좋아합니다"]),
            L("b4-q7-f2", "새로운 사람을 만나고 새로운 곳을 볼 수 있습니다.", ["I can meet new people", "새로운 사람을 만날 수 있습니다"], ["and see a new place.", "새로운 곳을 볼 수 있습니다"])
          ]
        }
      },
      {
        tag: "작은 국숫집",
        q: P("b4-q8", "이 씨 부인은 작은 국숫집을 합니다. 지난해 바로 옆에 큰 식당이 문을 열어 손님을 많이 잃었습니다. 값을 내릴 수는 없었습니다. 대신 근처 사무실에 점심을 배달하기 시작했습니다. 직장인들은 줄을 서지 않아도 되어 좋아했습니다. 이제 그녀는 전보다 점심을 더 많이 팔고, 직원도 두 명 새로 뽑았습니다.",
          ["Mrs. Lee owns", "이 씨 부인은 가지고 있습니다 (own = 소유하다)"], ["a small noodle restaurant.", "작은 국숫집을"],
          ["Last year,", "지난해"], ["a big restaurant opened next door,", "큰 식당이 바로 옆에 문을 열었습니다 (next door = 옆집)"], ["and she lost many customers.", "손님을 많이 잃었습니다"],
          ["She couldn't lower", "내릴 수 없었습니다 (lower = 낮추다)"], ["her prices.", "값을"],
          ["Instead,", "대신"], ["she started a lunch delivery service", "점심 배달을 시작했습니다"], ["for the offices nearby.", "근처 사무실에 (nearby = 근처의)"],
          ["Office workers liked it,", "직장인들은 좋아했습니다"], ["because they didn't have to wait", "기다리지 않아도 되었기 때문에"], ["in line.", "줄을 서서"],
          ["Now she sells more lunches", "이제 점심을 더 많이 팝니다"], ["than before,", "전보다"], ["and she has hired", "그리고 뽑았습니다 (hire = 고용하다)"], ["two new workers.", "새 직원 두 명을"]),
        a: [
          L("b4-q8-1", "작은 식당 주인 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["the owner", "주인"], ["of a small restaurant.", "작은 식당의"]),
          L("b4-q8-2", "문제는 큰 식당에 손님을 빼앗겼다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["she lost customers", "손님을 잃었다"], ["to a big restaurant.", "큰 식당에"]),
          L("b4-q8-3", "결국 배달을 시작했고 매출이 올랐습니다.", ["In the end,", "결국"], ["she started a delivery service,", "배달을 시작했습니다"], ["and her sales went up.", "매출이 올랐습니다 (go up = 오르다)"])
        ],
        f: {
          q: L("b4-q8-f", "그 생각이 왜 통했다고 봅니까?", ["Why do you think", "왜 ~라고 생각합니까"], ["her idea worked?", "그녀의 생각이 통했다 (work = 효과가 있다)"]),
          a: [
            L("b4-q8-f1", "직장인들이 바쁘기 때문에 통했다고 생각합니다.", ["I think it worked", "통했다고 생각합니다"], ["because office workers are busy.", "직장인들이 바쁘기 때문에"]),
            L("b4-q8-f2", "기다리지 않고 점심을 먹고 싶어 합니다.", ["They want to have lunch", "점심을 먹고 싶어 합니다"], ["without waiting.", "기다리지 않고 (without = ~ 없이)"])
          ]
        }
      },
      {
        tag: "단수 안내",
        q: P("b4-q9", "주민 여러분께 알립니다. 내일 오전 10시부터 오후 2시까지 이 건물의 물이 끊깁니다. 작업자가 지하의 낡은 배관을 교체합니다. 10시 전에 물을 넉넉히 받아 두십시오. 작업이 끝난 뒤 몇 분 동안 물이 갈색으로 보일 수 있습니다. 맑아질 때까지 틀어 두시면 됩니다. 불편을 드려 죄송합니다.",
          ["Attention, residents.", "주민 여러분께 알립니다 (resident = 주민)"],
          ["The water in this building", "이 건물의 물이"], ["will be shut off tomorrow,", "내일 끊깁니다 (shut off = 끊다)"], ["from ten in the morning", "오전 10시부터"], ["until two in the afternoon.", "오후 2시까지"],
          ["Workers will replace", "작업자가 교체합니다 (replace = 교체하다)"], ["an old pipe", "낡은 배관을"], ["in the basement.", "지하에 있는 (basement = 지하실)"],
          ["Please store enough water", "물을 넉넉히 받아 두십시오 (store = 저장하다)"], ["before ten.", "10시 전에"],
          ["After the work,", "작업이 끝난 뒤"], ["the water may look brown", "물이 갈색으로 보일 수 있습니다"], ["for a few minutes.", "몇 분 동안"],
          ["Just let it run", "그냥 틀어 두십시오 (let it run = 흐르게 두다)"], ["until it is clear.", "맑아질 때까지"],
          ["We are sorry", "죄송합니다"], ["for the trouble.", "불편을 드려"]),
        a: [
          L("b4-q9-1", "건물의 물 안내입니다.", ["It's about", "~에 관한 이야기입니다"], ["the water", "물"], ["in the building.", "건물의"]),
          L("b4-q9-2", "요점은 내일 네 시간 동안 물이 끊긴다는 것입니다.", ["The main point is that", "요점은 ~입니다"], ["it will be shut off", "끊긴다"], ["for four hours tomorrow.", "내일 네 시간 동안"]),
          L("b4-q9-3", "그래서 10시 전에 물을 받아 둬야 합니다.", ["So,", "그래서"], ["people should store water", "물을 받아 둬야 합니다"], ["before ten.", "10시 전에"])
        ],
        f: {
          q: L("b4-q9-f", "당신이라면 어떻게 준비하겠습니까?", ["What would you do", "무엇을 하겠습니까"], ["to prepare?", "준비하려고"]),
          a: [
            L("b4-q9-f1", "아침에 병 몇 개에 물을 채워 두겠습니다.", ["I would fill some bottles", "병 몇 개를 채우겠습니다"], ["in the morning.", "아침에"]),
            L("b4-q9-f2", "10시 전에 샤워도 하겠습니다.", ["I would also take a shower", "샤워도 하겠습니다"], ["before ten.", "10시 전에"])
          ]
        }
      },
      {
        tag: "잘못 보낸 가격",
        q: P("b4-q10", "에이미는 무역 회사의 신입 사원이었습니다. 어느 날 고객에게 잘못된 가격을 보냈습니다. 값이 너무 낮았습니다. 겁이 났지만 곧바로 상사에게 말했습니다. 상사는 고객에게 전화해 실수를 설명했습니다. 고객은 이해하고 맞는 가격을 받아들였습니다. 나중에 상사는 정직하게 말해 줘서 고맙다고 했습니다.",
          ["Amy was a new employee", "에이미는 신입 사원이었습니다"], ["at a trading company.", "무역 회사의"],
          ["One day,", "어느 날"], ["she sent the wrong price", "잘못된 가격을 보냈습니다"], ["to a customer.", "고객에게"],
          ["The price was much too low.", "값이 너무 낮았습니다 (much too = 지나치게)"],
          ["She was afraid,", "겁이 났습니다"], ["but she told her manager", "하지만 상사에게 말했습니다"], ["right away.", "곧바로"],
          ["The manager called the customer", "상사는 고객에게 전화했습니다"], ["and explained the mistake.", "실수를 설명했습니다"],
          ["The customer understood", "고객은 이해했습니다"], ["and accepted the right price.", "맞는 가격을 받아들였습니다 (accept = 받아들이다)"],
          ["Later,", "나중에"], ["the manager thanked Amy", "상사는 에이미에게 고마워했습니다"], ["for being honest.", "정직하게 말해 줘서"]),
        a: [
          L("b4-q10-1", "실수를 한 신입 사원 이야기입니다.", ["It's about", "~에 관한 이야기입니다"], ["a new employee", "신입 사원"], ["who made a mistake.", "실수를 한"]),
          L("b4-q10-2", "문제는 고객에게 잘못된 가격을 보냈다는 것입니다.", ["The problem was that", "문제는 ~였습니다"], ["she sent the wrong price", "잘못된 가격을 보냈다"], ["to a customer.", "고객에게"]),
          L("b4-q10-3", "결국 상사에게 말했고, 문제는 해결되었습니다.", ["In the end,", "결국"], ["she told her manager,", "상사에게 말했습니다"], ["and the problem was solved.", "문제는 해결되었습니다 (solve = 해결하다)"])
        ],
        f: {
          q: L("b4-q10-f", "당신이 에이미라면 상사에게 말하겠습니까?", ["If you were Amy,", "당신이 에이미라면"], ["would you tell your manager?", "상사에게 말하겠습니까"]),
          a: [
            L("b4-q10-f1", "네, 말하겠습니다.", ["Yes, I would.", "네, 그러겠습니다"]),
            L("b4-q10-f2", "실수를 숨기면 문제가 더 커질 것입니다.", ["If I hid the mistake,", "실수를 숨긴다면 (hide의 과거, 가정)"], ["the problem would get bigger.", "문제가 더 커질 것입니다"])
          ]
        }
      }
    ]
  },
  {
    id: "b5",
    title: "5묶음 · 의견",
    started: "2027-01-17",
    test: "2027-01-23",
    mockSec: 25,
    freshSec: 25,
    freshKo: "처음 듣는 의견 질문입니다. 외운 답은 없습니다. 신호음이 나면, 생각, 이유, 예 순서로 말하세요. 낮은 신호음 뒤에 예시 답이 나옵니다. 못 알아들었으면 영어로 되물으세요.",
    note: "의견 질문은 생각, 이유, 예 순서로 세 문장을 말합니다. 답은 틀을 익히는 예시이니 내 생각과 다르면 내 말로 바꿔 말하세요.",
    long: [
      { file: "audio/b5-drill.m4a", title: "의견 드릴", note: "질문 8개, 문장 24개. 생각, 이유, 예 순서로 세 문장" },
      { file: "audio/b5-mine.m4a", title: "내가 할 말", note: "질문 8개와 답 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b5-mock.m4a", title: "모의 면접", note: "질문 뒤 25초 동안 혼자 답하기. 두 바퀴" },
      { file: "audio/b5-fresh.m4a", title: "처음 듣는 질문", note: "외운 답이 없는 의견 질문 20개. 25초 답한 뒤 예시 답 듣기", once: true }
    ],
    rescue: L("b5-r", "어려운 질문이네요. 잠깐 생각해 보겠습니다.", ["That's a difficult question.", "어려운 질문이네요"], ["Let me think", "생각해 보겠습니다"], ["for a second.", "잠깐"]),
    items: [
      {
        tag: "생각 말하기 · I think ~. The reason is that ~.",
        q: alt(L("b5-q1", "전기차를 어떻게 생각하시나요?", ["What do you think", "어떻게 생각하나요"], ["about electric cars?", "전기차를"]),
          L("b5-q1-alt1", "전기차가 좋은 선택이라고 보시나요?", ["Do you think", "~라고 생각하나요"], ["electric cars are a good choice?", "전기차가 좋은 선택이다 (choice = 선택)"])),
        a: [
          L("b5-q1-1", "환경에 좋다고 생각합니다.", ["I think", "~라고 생각합니다 (의견의 첫마디)"], ["they are good", "그것들은 좋습니다"], ["for the environment.", "환경에 (environment = 환경)"]),
          L("b5-q1-2", "공기를 더럽히지 않기 때문입니다.", ["The reason is that", "이유는 ~입니다 (이유를 붙이는 말)"], ["they don't make the air dirty.", "공기를 더럽히지 않는다"]),
          L("b5-q1-3", "하지만 아직 비싸고 충전에 시간이 걸립니다.", ["But they are still expensive,", "하지만 아직 비쌉니다"], ["and charging takes time.", "충전에 시간이 걸립니다 (charge = 충전하다)"])
        ]
      },
      {
        tag: "사람을 평가할 때 · I think they ~",
        q: alt(L("b5-q2", "자기 이야기만 하는 사람을 어떻게 생각하시나요?", ["What do you think", "어떻게 생각하나요"], ["about people", "사람들을"], ["who only talk about themselves?", "자기 이야기만 하는 (themselves = 자기 자신)"]),
          L("b5-q2-alt1", "남의 말을 듣지 않는 사람을 어떻게 느끼시나요?", ["How do you feel", "어떻게 느끼나요"], ["about people", "사람들을"], ["who don't listen to others?", "남의 말을 듣지 않는"])),
        a: [
          L("b5-q2-1", "함께 일하기 어려운 사람이라고 생각합니다.", ["I think", "~라고 생각합니다"], ["they are hard", "그들은 어렵습니다"], ["to work with.", "함께 일하기"]),
          L("b5-q2-2", "대화는 두 사람이 하는 것이기 때문입니다.", ["Because", "왜냐하면"], ["a conversation needs", "대화에는 필요합니다 (conversation = 대화)"], ["two people.", "두 사람이"]),
          L("b5-q2-3", "그래서 저는 먼저 듣고 나서 말하려고 합니다.", ["So I try to listen first,", "그래서 저는 먼저 들으려고 합니다 (try to = ~하려고 하다)"], ["and then speak.", "그런 다음 말합니다"])
        ]
      },
      {
        tag: "둘 중 고르기 · I prefer ~. But ~.",
        q: alt(L("b5-q3", "월급이 많은 일과 즐거운 일 가운데 어느 쪽이 좋으신가요?", ["Which do you prefer,", "어느 쪽이 더 좋은가요 (prefer = 더 좋아하다)"], ["a job with high pay", "월급이 많은 일"], ["or a job you enjoy?", "아니면 즐거운 일"]),
          L("b5-q3-alt1", "돈과 재미 가운데 어느 쪽이 더 중요한가요?", ["Which is more important to you,", "당신에게 어느 쪽이 더 중요한가요"], ["money or fun at work?", "일에서 돈인가요, 재미인가요"])),
        a: [
          L("b5-q3-1", "즐거운 일이 더 좋습니다.", ["I prefer", "~이 더 좋습니다"], ["a job I enjoy.", "제가 즐기는 일"]),
          L("b5-q3-2", "하루의 대부분을 회사에서 보내기 때문입니다.", ["Because I spend", "제가 보내기 때문에"], ["most of my day", "하루의 대부분을"], ["at work.", "회사에서"]),
          L("b5-q3-3", "하지만 월급은 생활할 만큼은 되어야 합니다.", ["But the pay should be enough", "하지만 월급은 충분해야 합니다"], ["to live on.", "생활하기에 (live on = ~으로 살다)"])
        ]
      },
      {
        tag: "동의하는지 답하기 · I agree. / I don't really agree.",
        q: alt(L("b5-q4", "경험이 학력보다 중요하다는 사람들이 있습니다. 동의하시나요?", ["Some people say", "어떤 사람들은 말합니다"], ["experience is more important", "경험이 더 중요하다"], ["than education.", "학력보다 (education = 교육)"], ["Do you agree?", "동의하나요"]),
          L("b5-q4-alt1", "경험이 학력보다 중요하다고 생각하시나요?", ["Do you think", "~라고 생각하나요"], ["experience matters more", "경험이 더 중요하다 (matter = 중요하다)"], ["than education?", "학력보다"])),
        a: [
          L("b5-q4-1", "네, 동의합니다.", ["Yes, I agree.", "네, 동의합니다 (반대면 I don't really agree.)"]),
          L("b5-q4-2", "저는 기술 대부분을 일하면서 배웠기 때문입니다.", ["Because I learned", "제가 배웠기 때문에"], ["most of my skills", "제 기술 대부분을"], ["on the job.", "일하면서"]),
          L("b5-q4-3", "하지만 교육은 좋은 출발점이 됩니다.", ["But education gives you", "하지만 교육은 줍니다"], ["a good start.", "좋은 출발을"])
        ]
      },
      {
        tag: "장점 말하기 · One advantage is that ~",
        q: alt(L("b5-q5", "회사 가까이 사는 것의 장점은 무엇인가요?", ["What are the advantages", "장점은 무엇인가요 (advantage = 장점)"], ["of living near your office?", "회사 가까이 사는 것의"]),
          L("b5-q5-alt1", "직장 가까이 사는 것이 왜 좋은가요?", ["Why is it good", "왜 좋은가요"], ["to live close to work?", "직장 가까이 사는 것이"])),
        a: [
          L("b5-q5-1", "한 가지 장점은 시간을 아낄 수 있다는 것입니다.", ["One advantage is that", "한 가지 장점은 ~입니다"], ["I can save time.", "시간을 아낄 수 있다"]),
          L("b5-q5-2", "또 하나는 아침에 더 잘 수 있다는 것입니다.", ["Another advantage is that", "또 하나의 장점은 ~입니다"], ["I can sleep more", "더 잘 수 있다"], ["in the morning.", "아침에"]),
          L("b5-q5-3", "하지만 회사 근처 집은 대개 비쌉니다.", ["But houses near the office", "하지만 회사 근처 집은"], ["are usually expensive.", "대개 비쌉니다"])
        ]
      },
      {
        tag: "중요한지 답하기 · It's important because ~",
        q: alt(L("b5-q6", "해마다 휴가를 가는 것이 중요한가요?", ["Is it important", "중요한가요"], ["to take a vacation", "휴가를 가는 것이"], ["every year?", "해마다"]),
          L("b5-q6-alt1", "사람에게 긴 휴가가 필요하다고 보시나요?", ["Do you think", "~라고 생각하나요"], ["people need a long vacation?", "사람에게 긴 휴가가 필요하다"])),
        a: [
          L("b5-q6-1", "네, 중요하다고 생각합니다.", ["Yes,", "네"], ["I think it's important.", "중요하다고 생각합니다"]),
          L("b5-q6-2", "사람에게는 쉬고 생각할 시간이 필요하기 때문입니다.", ["Because people need time", "사람에게는 시간이 필요하기 때문에"], ["to rest and think.", "쉬고 생각할"]),
          L("b5-q6-3", "휴가를 다녀오면 일에 더 잘 집중할 수 있습니다.", ["After a vacation,", "휴가 뒤에는"], ["I can focus better", "더 잘 집중할 수 있습니다 (focus = 집중하다)"], ["at work.", "일에"])
        ]
      },
      {
        tag: "가장 좋은 방법 · The best way is to ~",
        q: alt(L("b5-q7", "새 언어를 배우는 가장 좋은 방법은 무엇인가요?", ["What is the best way", "가장 좋은 방법은 무엇인가요"], ["to learn a new language?", "새 언어를 배우는"]),
          L("b5-q7-alt1", "어떻게 하면 언어를 빨리 배울 수 있나요?", ["How can people learn", "어떻게 배울 수 있나요"], ["a language quickly?", "언어를 빨리"])),
        a: [
          L("b5-q7-1", "가장 좋은 방법은 날마다 쓰는 것이라고 생각합니다.", ["I think the best way is", "가장 좋은 방법은 ~라고 생각합니다"], ["to use it every day.", "날마다 쓰는 것"]),
          L("b5-q7-2", "사람은 금방 잊어버리기 때문입니다.", ["Because", "왜냐하면"], ["we forget things quickly.", "우리는 금방 잊어버립니다"]),
          L("b5-q7-3", "예를 들어 저는 아침마다 차에서 영어를 연습합니다.", ["For example,", "예를 들어 (예를 붙이는 말)"], ["I practice English", "영어를 연습합니다"], ["in my car", "차에서"], ["every morning.", "아침마다"])
        ]
      },
      {
        tag: "경우에 따라 다를 때 · It depends on ~",
        q: alt(L("b5-q8", "젊은 사람이 직장을 자주 옮기는 것이 좋다고 보시나요?", ["Do you think", "~라고 생각하나요"], ["young people should change jobs", "젊은 사람이 직장을 옮겨야 한다"], ["often?", "자주"]),
          L("b5-q8-alt1", "직장을 여러 번 옮기는 것은 좋은가요?", ["Is it good", "좋은가요"], ["to change jobs many times?", "직장을 여러 번 옮기는 것이"])),
        a: [
          L("b5-q8-1", "이유에 따라 다르다고 생각합니다.", ["I think", "~라고 생각합니다"], ["it depends on the reason.", "이유에 따라 다르다 (depend on = ~에 달려 있다)"]),
          L("b5-q8-2", "새로운 것을 배우고 싶다면 좋은 생각입니다.", ["If you want to learn something new,", "새로운 것을 배우고 싶다면"], ["it's a good idea.", "좋은 생각입니다"]),
          L("b5-q8-3", "하지만 너무 자주 옮기면 사람들이 믿지 않을 수 있습니다.", ["But if you change too often,", "하지만 너무 자주 옮기면"], ["people may not trust you.", "사람들이 믿지 않을 수 있습니다 (may not = ~하지 않을 수도 있다)"])
        ]
      }
    ],
    fresh: [
      { q: "What do you think about online classes?", a: ["I think they are convenient.", "But it's hard to focus without a teacher in the room."] },
      { q: "Do you think it's good to eat breakfast every day?", a: ["Yes, I think so.", "Because breakfast gives you energy for the morning."] },
      { q: "Which do you prefer, reading the news on paper or on your phone?", a: ["I prefer my phone.", "Because it's fast, and I can read it anywhere."] },
      { q: "What do you think about people who smoke on the street?", a: ["I don't like it.", "Because other people have to breathe the smoke."] },
      { q: "Is it better to rent a house or to buy one?", a: ["I think it depends on your plan.", "If you want to stay for a long time, buying is better."] },
      { q: "Do you think children should learn English early?", a: ["Yes, I think so.", "Because children learn languages faster than adults."] },
      { q: "What are the advantages of getting up early?", a: ["One advantage is that the morning is quiet.", "Another advantage is that I can avoid traffic."] },
      { q: "What do you think about eating alone?", a: ["I think it's fine.", "Sometimes I want to eat quickly and rest."] },
      { q: "Do you think people should learn to cook?", a: ["Yes, I think so.", "Cooking at home is cheaper and healthier than eating out."] },
      { q: "Is it better to have one close friend or many friends?", a: ["I think one close friend is better.", "Because a close friend helps you when you have a problem."] },
      { q: "Which is more important at work, speed or quality?", a: ["I think quality is more important.", "If the quality is bad, we have to do the work again."] },
      { q: "What do you think about public transportation in Korea?", a: ["I think it's very good.", "It's cheap, clean, and usually on time."] },
      { q: "Do you think people should retire at sixty?", a: ["I don't think so.", "Many people are healthy at sixty, and they want to keep working."] },
      { q: "Is it good to be friends with your coworkers?", a: ["Yes, I think it's good.", "Because work is easier when you trust each other."] },
      { q: "What do you think about wearing a uniform at work?", a: ["I think it's a good idea in some jobs.", "For example, on a construction site, everyone must wear safety gear."] },
      { q: "Do you think a high salary makes people happy?", a: ["Not always.", "Money helps, but free time and health are important too."] },
      { q: "What is the best way to stay healthy?", a: ["I think the best way is to exercise regularly.", "Sleeping well is also important."] },
      { q: "Do you think it's okay to say no to your boss?", a: ["I think it's okay if you have a good reason.", "But you should explain it politely."] },
      { q: "Do you think robots will take our jobs?", a: ["I think some jobs will change.", "But people will still be needed to make decisions."] },
      { q: "Do you think technology makes our lives better?", a: ["Yes, in most cases.", "For example, I can talk to my family anytime with my phone."] }
    ]
  },
  {
    id: "b6",
    title: "6묶음 · 가정",
    started: "2027-01-24",
    test: "2027-01-30",
    mockSec: 25,
    freshSec: 25,
    freshKo: "처음 듣는 가정 질문입니다. 외운 답은 없습니다. 신호음이 나면 I would로 시작해, 먼저 할 일과 그다음 할 일을 말하세요. 낮은 신호음 뒤에 예시 답이 나옵니다. 못 알아들었으면 영어로 되물으세요.",
    note: "\"~라면 어떻게 하겠습니까\"에는 would로 답합니다. 먼저 할 일, 그다음 할 일, 안 되면 할 일 순서로 말하세요. 답은 예시이니 내 생각으로 바꿔 말해도 됩니다.",
    long: [
      { file: "audio/b6-drill.m4a", title: "가정 드릴", note: "질문 8개, 문장 24개. 먼저 할 일, 그다음, 안 되면" },
      { file: "audio/b6-mine.m4a", title: "내가 할 말", note: "질문 8개와 답 전체. 천천히 한 번, 보통 속도로 한 번" },
      { file: "audio/b6-mock.m4a", title: "모의 면접", note: "질문 뒤 25초 동안 혼자 답하기. 두 바퀴" },
      { file: "audio/b6-fresh.m4a", title: "처음 듣는 질문", note: "외운 답이 없는 가정 질문 20개. 25초 답한 뒤 예시 답 듣기", once: true }
    ],
    rescue: L("b6-r", "그런 생각은 해 본 적이 없지만, 답해 보겠습니다.", ["I've never thought about it before,", "전에 생각해 본 적이 없습니다"], ["but I'll try to answer.", "하지만 답해 보겠습니다"]),
    items: [
      {
        tag: "먼저 할 일 · I would ~ first. Then I would ~.",
        q: alt(L("b6-q1", "호텔 방에서 벌레를 발견했다고 해 봅시다. 어떻게 하시겠습니까?", ["Imagine", "~라고 해 봅시다 (가정 질문의 첫마디)"], ["you found a bug", "벌레를 발견했다 (bug = 벌레)"], ["in your hotel room.", "호텔 방에서"], ["What would you do?", "어떻게 하겠습니까"]),
          L("b6-q1-alt1", "호텔 방이 더럽다면 어떻게 하시겠습니까?", ["What would you do", "어떻게 하겠습니까"], ["if your hotel room was dirty?", "호텔 방이 더럽다면"])),
        a: [
          L("b6-q1-1", "먼저 프런트에 전화하겠습니다.", ["I would call the front desk", "프런트에 전화하겠습니다 (I would = ~하겠습니다)"], ["first.", "먼저"]),
          L("b6-q1-2", "그다음 다른 방을 달라고 하겠습니다.", ["Then I would ask", "그다음 요청하겠습니다"], ["for another room.", "다른 방을"]),
          L("b6-q1-3", "다른 방이 없으면 할인을 요청하겠습니다.", ["If there were no other rooms,", "다른 방이 없다면 (가정이라 were)"], ["I would ask for a discount.", "할인을 요청하겠습니다"])
        ]
      },
      {
        tag: "그 사람이라면 · If I were him, I would ~",
        q: alt(L("b6-q2", "친구가 회사를 그만두고 사업을 시작하려 합니다. 당신이 그 친구라면 어떻게 하시겠습니까?", ["Your friend wants to quit his job", "친구가 회사를 그만두고 싶어 합니다 (quit = 그만두다)"], ["and start a business.", "사업을 시작하고"], ["If you were him,", "당신이 그 사람이라면"], ["what would you do?", "어떻게 하겠습니까"]),
          L("b6-q2-alt1", "친구가 회사를 떠나 식당을 열려고 합니다. 그 사람 처지라면 어떻게 하시겠습니까?", ["A friend wants to leave his company", "친구가 회사를 떠나고 싶어 합니다"], ["and open a restaurant.", "식당을 열고"], ["What would you do", "어떻게 하겠습니까"], ["in his place?", "그 사람 처지라면"])),
        a: [
          L("b6-q2-1", "제가 그 친구라면 곧바로 그만두지는 않겠습니다.", ["If I were him,", "제가 그 사람이라면 (틀: If I were ~)"], ["I wouldn't quit", "그만두지 않겠습니다"], ["right away.", "곧바로"]),
          L("b6-q2-2", "먼저 돈을 모으고 계획을 세우겠습니다.", ["I would save money", "돈을 모으겠습니다"], ["and make a plan first.", "먼저 계획을 세우겠습니다"]),
          L("b6-q2-3", "그다음 작게 시작하겠습니다.", ["Then I would start small.", "그다음 작게 시작하겠습니다"])
        ]
      },
      {
        tag: "큰돈이 생긴다면 · If I won ~, I would ~",
        q: alt(L("b6-q3", "큰돈을 받게 된다면 무엇을 하시겠습니까?", ["If you won a lot of money,", "큰돈을 받게 된다면 (win의 과거, 가정)"], ["what would you do?", "무엇을 하겠습니까"]),
          L("b6-q3-alt1", "복권에 당첨된다면 무엇을 하시겠습니까?", ["What would you do", "무엇을 하겠습니까"], ["if you won the lottery?", "복권에 당첨된다면 (lottery = 복권)"])),
        a: [
          L("b6-q3-1", "먼저 집을 사겠습니다.", ["I would buy a house", "집을 사겠습니다"], ["first.", "먼저"]),
          L("b6-q3-2", "그다음 한 달 동안 여행하겠습니다.", ["Then I would travel", "그다음 여행하겠습니다"], ["for a month.", "한 달 동안"]),
          L("b6-q3-3", "하지만 일하는 것을 좋아해서 회사를 그만두지는 않겠습니다.", ["But I wouldn't quit my job,", "하지만 회사를 그만두지는 않겠습니다"], ["because I like working.", "일하는 것을 좋아하기 때문에"])
        ]
      },
      {
        tag: "일이 너무 많을 때",
        q: alt(L("b6-q4", "상사가 일을 너무 많이 준다면 어떻게 하시겠습니까?", ["What would you do", "어떻게 하겠습니까"], ["if your boss gave you", "상사가 준다면"], ["too much work?", "너무 많은 일을"]),
          L("b6-q4-alt1", "제때 끝내기에는 일이 너무 많다고 해 봅시다. 어떻게 하시겠습니까?", ["Imagine", "~라고 해 봅시다"], ["you had too much work", "일이 너무 많다"], ["to finish on time.", "제때 끝내기에는 (on time = 제때)"], ["What would you do?", "어떻게 하겠습니까"])),
        a: [
          L("b6-q4-1", "가장 중요한 일부터 시작하겠습니다.", ["I would start", "시작하겠습니다"], ["with the most important work.", "가장 중요한 일부터"]),
          L("b6-q4-2", "그다음 상사에게 일정을 말하겠습니다.", ["Then I would tell my boss", "그다음 상사에게 말하겠습니다"], ["about the schedule.", "일정을"]),
          L("b6-q4-3", "도움이 필요하면 팀에 부탁하겠습니다.", ["If I needed help,", "도움이 필요하다면"], ["I would ask my team.", "팀에 부탁하겠습니다"])
        ]
      },
      {
        tag: "실수를 알았을 때",
        q: alt(L("b6-q5", "보고서를 보낸 뒤 실수를 발견했다고 해 봅시다. 어떻게 하시겠습니까?", ["Imagine", "~라고 해 봅시다"], ["you sent a report", "보고서를 보냈다"], ["and then found a mistake in it.", "그런 뒤 그 안에서 실수를 발견했다"], ["What would you do?", "어떻게 하겠습니까"]),
          L("b6-q5-alt1", "보고서를 보낸 뒤 틀린 곳을 찾았다면 어떻게 하시겠습니까?", ["What would you do", "어떻게 하겠습니까"], ["if you found an error in your report", "보고서에서 틀린 곳을 찾았다면 (error = 오류)"], ["after sending it?", "보낸 뒤에"])),
        a: [
          L("b6-q5-1", "곧바로 상사에게 말하겠습니다.", ["I would tell my boss", "상사에게 말하겠습니다"], ["right away.", "곧바로"]),
          L("b6-q5-2", "그다음 고쳐서 다시 보내겠습니다.", ["Then I would fix it", "그다음 그것을 고치겠습니다"], ["and send it again.", "다시 보내겠습니다"]),
          L("b6-q5-3", "다음부터는 두 번 확인하겠습니다.", ["Next time,", "다음에는"], ["I would check my work twice.", "제 일을 두 번 확인하겠습니다 (twice = 두 번)"])
        ]
      },
      {
        tag: "여행 중 문제",
        q: alt(L("b6-q6", "다른 나라에서 여권을 잃어버린다면 어떻게 하시겠습니까?", ["What would you do", "어떻게 하겠습니까"], ["if you lost your passport", "여권을 잃어버린다면 (passport = 여권)"], ["in another country?", "다른 나라에서"]),
          L("b6-q6-alt1", "해외여행 중에 지갑을 잃어버렸다고 해 봅시다. 어떻게 하시겠습니까?", ["Imagine", "~라고 해 봅시다"], ["you lost your wallet", "지갑을 잃어버렸다"], ["while traveling abroad.", "해외여행 중에 (abroad = 해외에서)"], ["What would you do?", "어떻게 하겠습니까"])),
        a: [
          L("b6-q6-1", "먼저 경찰서에 가겠습니다.", ["I would go to the police station", "경찰서에 가겠습니다"], ["first.", "먼저"]),
          L("b6-q6-2", "그다음 한국 대사관에 전화하겠습니다.", ["Then I would call", "그다음 전화하겠습니다"], ["the Korean embassy.", "한국 대사관에 (embassy = 대사관)"]),
          L("b6-q6-3", "가족이 걱정하지 않게 가족에게도 알리겠습니다.", ["I would also tell my family,", "가족에게도 알리겠습니다"], ["so they wouldn't worry.", "그들이 걱정하지 않게"])
        ]
      },
      {
        tag: "다시 고른다면 · If I could ~, I would ~",
        q: alt(L("b6-q7", "직업을 다시 고를 수 있다면 무엇을 고르시겠습니까?", ["If you could choose your job again,", "직업을 다시 고를 수 있다면 (could = 할 수 있다면)"], ["what would you choose?", "무엇을 고르겠습니까"]),
          L("b6-q7-alt1", "일을 처음부터 다시 시작할 수 있다면 어떤 일을 고르시겠습니까?", ["If you could start your career again,", "일을 다시 시작할 수 있다면 (career = 경력)"], ["what job would you choose?", "어떤 일을 고르겠습니까"])),
        a: [
          L("b6-q7-1", "다시 건설을 고르겠습니다.", ["I would choose construction", "건설을 고르겠습니다"], ["again.", "다시"]),
          L("b6-q7-2", "건물이 올라가는 모습을 보는 것이 좋기 때문입니다.", ["Because I like seeing", "보는 것을 좋아하기 때문에"], ["a building go up.", "건물이 올라가는 것을"]),
          L("b6-q7-3", "하지만 영어는 더 일찍 공부하겠습니다.", ["But I would study English", "하지만 영어를 공부하겠습니다"], ["earlier.", "더 일찍"])
        ]
      },
      {
        tag: "주문한 물건이 안 올 때",
        q: alt(L("b6-q8", "인터넷으로 주문한 물건이 끝내 오지 않았다고 해 봅시다. 어떻게 하시겠습니까?", ["Imagine", "~라고 해 봅시다"], ["you ordered something online,", "인터넷으로 무언가를 주문했다"], ["but it never arrived.", "하지만 끝내 오지 않았다"], ["What would you do?", "어떻게 하겠습니까"]),
          L("b6-q8-alt1", "주문한 물건이 오지 않는다면 어떻게 하시겠습니까?", ["What would you do", "어떻게 하겠습니까"], ["if your order didn't come?", "주문한 물건이 오지 않는다면"])),
        a: [
          L("b6-q8-1", "먼저 배송 상태를 확인하겠습니다.", ["I would check the delivery status", "배송 상태를 확인하겠습니다 (status = 상태)"], ["first.", "먼저"]),
          L("b6-q8-2", "그다음 판매자에게 연락하겠습니다.", ["Then I would contact", "그다음 연락하겠습니다 (contact = 연락하다)"], ["the seller.", "판매자에게"]),
          L("b6-q8-3", "답이 없으면 환불을 요청하겠습니다.", ["If they didn't answer,", "그들이 답하지 않는다면"], ["I would ask for a refund.", "환불을 요청하겠습니다 (refund = 환불)"])
        ]
      }
    ],
    fresh: [
      { q: "If you could have any job for one day, what would it be?", a: ["I would be a pilot.", "Because I want to see the world from the sky."] },
      { q: "What would you do if you saw someone drop a wallet on the street?", a: ["I would pick it up and call the person.", "If the person was gone, I would take it to the police."] },
      { q: "If you could meet a famous person, who would you meet?", a: ["I would meet a famous architect.", "I would ask about his best building."] },
      { q: "What would you do if you saw smoke in your building?", a: ["I would call the fire station right away.", "Then I would leave the building by the stairs."] },
      { q: "What would you do if your phone broke today?", a: ["I would go to a service center right away.", "Because I need my phone for work."] },
      { q: "If you were the mayor of your city, what would you do first?", a: ["I would build more parks.", "Because people need places to rest and exercise."] },
      { q: "Imagine you were stuck in an elevator. What would you do?", a: ["I would press the emergency button first.", "Then I would wait calmly for help."] },
      { q: "What would you do if you spilled coffee on a coworker's laptop?", a: ["I would say sorry right away.", "Then I would pay for the repair."] },
      { q: "If you could build any building, what would you build?", a: ["I would build a small library in my town.", "Because people need a quiet place to read."] },
      { q: "What would you do if you missed the last train home?", a: ["I would take a taxi.", "If it was too expensive, I would call a friend."] },
      { q: "Imagine your team disagreed with your idea. What would you do?", a: ["I would listen to their reasons first.", "Then I would explain my idea again with more data."] },
      { q: "If you could take a month off, what would you do?", a: ["I would travel around Korea by car.", "I would also run every morning."] },
      { q: "What would you do if you locked your keys in your car?", a: ["I would call my insurance company.", "They usually send someone to open the door."] },
      { q: "If your friend asked to borrow a lot of money, what would you do?", a: ["I would ask why he needed it.", "If it was too much, I would say no politely."] },
      { q: "Imagine the power went out at your office. What would you do?", a: ["I would call the building office first.", "Then I would work on my laptop until the battery died."] },
      { q: "What would you do if you were sick on the day of an important presentation?", a: ["I would tell my boss early in the morning.", "Then I would ask a team member to present for me."] },
      { q: "If you could change one thing about your city, what would it be?", a: ["I would reduce the traffic.", "Because it takes too long to drive to work."] },
      { q: "Imagine your boss asked you to work abroad for a year. What would you do?", a: ["I would say yes.", "It would be a good chance to learn and to use English."] },
      { q: "What would you do if you saw a safety problem at work?", a: ["I would stop the work first.", "Then I would report it to the manager."] },
      { q: "If you could give advice to your younger self, what would you say?", a: ["I would say, start studying English now.", "I would also say, don't be afraid of mistakes."] }
    ]
  },
  {
    id: "b7",
    title: "7묶음 · 그림·도표",
    started: "2027-01-31",
    test: "2027-02-06",
    kind: "pic",
    unit: "그림",
    said: "세 문장 이상 설명했으면 \"말했다\"",
    askKo: "이제 그림을 떠올리며, 아는 문장을 끝까지 이어서 말하세요.",
    drillKo: "그림과 도표를 설명하는 문장 드릴입니다. 영어가 나오면 바로 소리 내어 따라 하세요. 한국어 뒤에 신호음이 나면 혼자 영어로 말하세요. 그림은 차를 세운 뒤 화면에서 확인하세요.",
    note: "그림은 무엇인지, 어디에 무엇이 있는지, 내 짐작 순서로 말합니다. 도표는 무엇을 보여 주는지, 가장 큰 것과 작은 것, 전체 흐름 순서입니다. 그림을 보고 먼저 말해 본 뒤 문장을 확인하세요.",
    long: [
      { file: "audio/b7-drill.m4a", title: "그림 문장 드릴", note: "그림 8개, 문장 32개. 따라 하기, 혼자 말하기, 이어 말하기" },
      { file: "audio/b7-mine.m4a", title: "내가 할 말", note: "그림 8개의 설명과 이어지는 질문. 천천히 한 번, 보통 속도로 한 번" }
    ],
    items: [
      {
        tag: "회의실", pic: "b7-1",
        q: alt(L("b7-q1", "이 그림을 설명해 주세요.", ["Please describe", "설명해 주세요 (describe = 설명하다)"], ["this picture.", "이 그림을"]),
          L("b7-q1-alt1", "이 그림에서 무엇이 보이나요?", ["What can you see", "무엇이 보이나요"], ["in this picture?", "이 그림에서"])),
        a: [
          L("b7-q1-1", "회의하는 모습을 담은 그림입니다.", ["This is a picture of", "이것은 ~의 그림입니다 (그림 설명의 첫마디)"], ["a meeting.", "회의"]),
          L("b7-q1-2", "왼쪽에서 한 여성이 서서 도표를 가리키고 있습니다.", ["On the left,", "왼쪽에서 (오른쪽은 On the right)"], ["a woman is standing", "한 여성이 서 있습니다"], ["and pointing at a chart.", "도표를 가리키고 있습니다 (point at = 가리키다)"]),
          L("b7-q1-3", "세 사람이 탁자에 앉아 그녀의 말을 듣고 있습니다.", ["Three people are sitting", "세 사람이 앉아 있습니다"], ["at the table", "탁자에"], ["and listening to her.", "그녀의 말을 듣고 있습니다"]),
          L("b7-q1-4", "매출 이야기를 하는 것 같습니다.", ["I think", "~인 것 같습니다 (짐작을 말할 때)"], ["she is talking about sales.", "그녀가 매출 이야기를 하고 있다 (sales = 매출)"])
        ],
        f: {
          q: L("b7-q1-f", "회사에서 발표를 자주 하시나요?", ["Do you often give presentations", "발표를 자주 하나요 (give a presentation = 발표하다)"], ["at work?", "회사에서"]),
          a: [
            L("b7-q1-f1", "자주는 아니지만 가끔 합니다.", ["Not often,", "자주는 아닙니다"], ["but sometimes.", "하지만 가끔 합니다"]),
            L("b7-q1-f2", "보통 팀에 프로젝트 계획을 발표합니다.", ["I usually present my project plan", "보통 프로젝트 계획을 발표합니다 (present = 발표하다)"], ["to my team.", "팀에"])
          ]
        }
      },
      {
        tag: "공사 현장", pic: "b7-2",
        q: alt(L("b7-q2", "이 그림을 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this picture.", "이 그림을"]),
          L("b7-q2-alt1", "이 그림에서 무슨 일이 일어나고 있나요?", ["What is happening", "무슨 일이 일어나고 있나요"], ["in this picture?", "이 그림에서"])),
        a: [
          L("b7-q2-1", "공사 현장 그림입니다.", ["This is a picture of", "이것은 ~의 그림입니다"], ["a construction site.", "공사 현장"]),
          L("b7-q2-2", "뒤쪽에 높은 건물과 크레인이 있습니다.", ["In the background,", "뒤쪽에 (앞쪽은 In the front)"], ["there is a tall building", "높은 건물이 있습니다 (there is = ~이 있다)"], ["and a crane.", "그리고 크레인이"]),
          L("b7-q2-3", "그 앞에서 작업자 두 명이 도면을 보고 있습니다.", ["In front of it,", "그 앞에서"], ["two workers are looking", "작업자 두 명이 보고 있습니다"], ["at a drawing.", "도면을 (drawing = 도면)"]),
          L("b7-q2-4", "둘 다 안전모를 쓰고 있습니다.", ["They are both wearing", "둘 다 쓰고 있습니다 (wear = 입다, 쓰다)"], ["helmets.", "안전모를"])
        ],
        f: {
          q: L("b7-q2-f", "공사 현장에서 가장 중요한 것은 무엇인가요?", ["What is the most important thing", "가장 중요한 것은 무엇인가요"], ["on a construction site?", "공사 현장에서"]),
          a: [
            L("b7-q2-f1", "안전이 가장 중요하다고 생각합니다.", ["I think", "~라고 생각합니다"], ["safety is the most important thing.", "안전이 가장 중요한 것이다"]),
            L("b7-q2-f2", "사고 하나가 공사 전체를 멈출 수 있습니다.", ["One accident can stop", "사고 하나가 멈출 수 있습니다"], ["the whole project.", "공사 전체를 (whole = 전체의)"])
          ]
        }
      },
      {
        tag: "커피숍", pic: "b7-3",
        q: alt(L("b7-q3", "이 그림을 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this picture.", "이 그림을"]),
          L("b7-q3-alt1", "이 그림에 대해 말해 주세요.", ["Tell me", "말해 주세요"], ["about this picture.", "이 그림에 대해"])),
        a: [
          L("b7-q3-1", "커피숍 그림입니다.", ["This is a picture of", "이것은 ~의 그림입니다"], ["a coffee shop.", "커피숍"]),
          L("b7-q3-2", "왼쪽에서 세 사람이 줄을 서서 기다리고 있습니다.", ["On the left,", "왼쪽에서"], ["three people are waiting", "세 사람이 기다리고 있습니다"], ["in line.", "줄을 서서"]),
          L("b7-q3-3", "계산대 뒤에서 한 남자가 커피를 만들고 있습니다.", ["Behind the counter,", "계산대 뒤에서 (behind = ~ 뒤에)"], ["a man is making coffee.", "한 남자가 커피를 만들고 있습니다"]),
          L("b7-q3-4", "오른쪽에서는 한 여성이 창가에서 노트북으로 일하고 있습니다.", ["On the right,", "오른쪽에서"], ["a woman is working on her laptop", "한 여성이 노트북으로 일하고 있습니다"], ["by the window.", "창가에서"])
        ],
        f: {
          q: L("b7-q3-f", "커피숍에서 일하는 것을 좋아하시나요?", ["Do you like working", "일하는 것을 좋아하나요"], ["in a coffee shop?", "커피숍에서"]),
          a: [
            L("b7-q3-f1", "별로 좋아하지 않습니다.", ["Not really.", "별로 그렇지 않습니다"]),
            L("b7-q3-f2", "너무 시끄러워서 조용한 곳이 더 좋습니다.", ["It's too noisy,", "너무 시끄럽습니다"], ["so I prefer a quiet place.", "그래서 조용한 곳이 더 좋습니다"])
          ]
        }
      },
      {
        tag: "비 오는 버스 정류장", pic: "b7-4",
        q: alt(L("b7-q4", "이 그림을 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this picture.", "이 그림을"]),
          L("b7-q4-alt1", "이 그림에서 무엇이 보이나요?", ["What can you see", "무엇이 보이나요"], ["in this picture?", "이 그림에서"])),
        a: [
          L("b7-q4-1", "비 오는 날의 버스 정류장 그림입니다.", ["This is a picture of", "이것은 ~의 그림입니다"], ["a bus stop", "버스 정류장"], ["on a rainy day.", "비 오는 날의"]),
          L("b7-q4-2", "세 사람이 버스를 기다리고 있습니다.", ["Three people are waiting", "세 사람이 기다리고 있습니다"], ["for the bus.", "버스를 (wait for = ~을 기다리다)"]),
          L("b7-q4-3", "그 가운데 두 사람은 우산을 들고 있습니다.", ["Two of them", "그들 가운데 두 사람은"], ["are holding umbrellas.", "우산을 들고 있습니다 (hold = 들다)"]),
          L("b7-q4-4", "왼쪽에서 버스가 오고 있습니다.", ["On the left,", "왼쪽에서"], ["a bus is coming.", "버스가 오고 있습니다"])
        ],
        f: {
          q: L("b7-q4-f", "비 오는 날에는 보통 무엇을 하시나요?", ["What do you usually do", "보통 무엇을 하나요"], ["on rainy days?", "비 오는 날에"]),
          a: [
            L("b7-q4-f1", "비 오는 날에는 보통 집에 있습니다.", ["On rainy days,", "비 오는 날에는"], ["I usually stay home.", "보통 집에 있습니다"]),
            L("b7-q4-f2", "달리러 갈 수 없어서 영화를 봅니다.", ["I can't go running,", "달리러 갈 수 없습니다"], ["so I watch a movie.", "그래서 영화를 봅니다"])
          ]
        }
      },
      {
        tag: "월별 판매 막대그래프", pic: "b7-5",
        q: alt(L("b7-q5", "이 도표를 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this chart.", "이 도표를"]),
          L("b7-q5-alt1", "이 도표는 무엇을 보여 주나요?", ["What does this chart show?", "이 도표는 무엇을 보여 주나요"])),
        a: [
          L("b7-q5-1", "월별 판매를 나타낸 막대그래프입니다.", ["This is a bar chart about", "이것은 ~을 나타낸 막대그래프입니다 (도표 설명의 첫마디)"], ["monthly sales.", "월별 판매 (monthly = 달마다의)"]),
          L("b7-q5-2", "1월부터 6월까지의 판매를 보여 줍니다.", ["It shows the sales", "판매를 보여 줍니다"], ["from January to June.", "1월부터 6월까지"]),
          L("b7-q5-3", "판매는 1월에 가장 낮았고 6월에 가장 높았습니다.", ["Sales were the lowest in January", "판매는 1월에 가장 낮았습니다"], ["and the highest in June.", "6월에 가장 높았습니다"]),
          L("b7-q5-4", "전체로 보면 판매가 늘었습니다.", ["Overall,", "전체로 보면 (흐름을 한마디로 말할 때)"], ["sales went up.", "판매가 늘었습니다"])
        ],
        f: {
          q: L("b7-q5-f", "판매가 왜 늘었다고 생각하시나요?", ["Why do you think", "왜 ~라고 생각하나요"], ["sales went up?", "판매가 늘었다"]),
          a: [
            L("b7-q5-f1", "회사가 새 제품을 내놓았을 수도 있습니다.", ["Maybe", "아마 (짐작을 말할 때)"], ["the company had a new product.", "회사에 새 제품이 있었다"]),
            L("b7-q5-f2", "아니면 값이 내렸을 수도 있습니다.", ["Or maybe", "아니면 아마"], ["the price went down.", "값이 내렸다"])
          ]
        }
      },
      {
        tag: "매장·온라인 매출 선그래프", pic: "b7-6",
        q: alt(L("b7-q6", "이 그래프를 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this graph.", "이 그래프를"]),
          L("b7-q6-alt1", "이 그래프는 무엇을 보여 주나요?", ["What does this graph show?", "이 그래프는 무엇을 보여 주나요"])),
        a: [
          L("b7-q6-1", "매장 매출과 온라인 매출을 나타낸 선그래프입니다.", ["This is a line graph about", "이것은 ~을 나타낸 선그래프입니다"], ["store sales and online sales.", "매장 매출과 온라인 매출"]),
          L("b7-q6-2", "매장 매출은 2020년부터 2025년까지 줄었습니다.", ["Store sales went down", "매장 매출은 줄었습니다"], ["from 2020 to 2025.", "2020년부터 2025년까지"]),
          L("b7-q6-3", "하지만 온라인 매출은 해마다 늘었습니다.", ["But online sales went up", "하지만 온라인 매출은 늘었습니다"], ["every year.", "해마다"]),
          L("b7-q6-4", "2023년에 온라인 매출이 매장 매출보다 높아졌습니다.", ["In 2023,", "2023년에"], ["online sales became higher", "온라인 매출이 더 높아졌습니다"], ["than store sales.", "매장 매출보다"])
        ],
        f: {
          q: L("b7-q6-f", "물건은 보통 인터넷에서 사시나요, 매장에서 사시나요?", ["Do you usually shop online", "보통 인터넷에서 사나요"], ["or at a store?", "아니면 매장에서"]),
          a: [
            L("b7-q6-f1", "보통 인터넷에서 삽니다.", ["I usually shop online.", "보통 인터넷에서 삽니다"]),
            L("b7-q6-f2", "더 빠르고 값을 견줄 수 있습니다.", ["It's faster,", "더 빠릅니다"], ["and I can compare prices.", "값을 견줄 수 있습니다 (compare = 비교하다)"])
          ]
        }
      },
      {
        tag: "출근 방법 원그래프", pic: "b7-7",
        q: alt(L("b7-q7", "이 도표를 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this chart.", "이 도표를"]),
          L("b7-q7-alt1", "이 도표에 대해 말해 주세요.", ["Tell me", "말해 주세요"], ["about this chart.", "이 도표에 대해"])),
        a: [
          L("b7-q7-1", "직원들이 어떻게 출근하는지를 나타낸 원그래프입니다.", ["This is a pie chart about", "이것은 ~을 나타낸 원그래프입니다"], ["how employees get to work.", "직원들이 어떻게 출근하는지"]),
          L("b7-q7-2", "가장 큰 부분은 자동차로, 45퍼센트입니다.", ["The biggest part is cars,", "가장 큰 부분은 자동차입니다"], ["at 45 percent.", "45퍼센트로 (at = 수치를 말할 때)"]),
          L("b7-q7-3", "지하철이 둘째로, 30퍼센트입니다.", ["The subway is second,", "지하철이 둘째입니다"], ["at 30 percent.", "30퍼센트로"]),
          L("b7-q7-4", "걸어서 출근하는 사람은 10퍼센트뿐입니다.", ["Only 10 percent", "10퍼센트만"], ["walk to work.", "걸어서 출근합니다"])
        ],
        f: {
          q: L("b7-q7-f", "왜 이렇게 많은 사람이 차로 출근한다고 생각하시나요?", ["Why do you think", "왜 ~라고 생각하나요"], ["so many people drive to work?", "이렇게 많은 사람이 차로 출근한다"]),
          a: [
            L("b7-q7-f1", "운전이 더 편하다고 생각합니다.", ["I think", "~라고 생각합니다"], ["driving is more comfortable.", "운전이 더 편하다 (comfortable = 편한)"]),
            L("b7-q7-f2", "게다가 지하철에서 먼 사무실도 있습니다.", ["Also,", "게다가"], ["some offices are far", "어떤 사무실은 멉니다"], ["from the subway.", "지하철에서"])
          ]
        }
      },
      {
        tag: "호텔 세 곳 비교표", pic: "b7-8",
        q: alt(L("b7-q8", "이 표를 설명해 주세요.", ["Please describe", "설명해 주세요"], ["this table.", "이 표를 (table = 표)"]),
          L("b7-q8-alt1", "이 표는 무엇을 보여 주나요?", ["What does this table show?", "이 표는 무엇을 보여 주나요"])),
        a: [
          L("b7-q8-1", "호텔 세 곳을 견준 표입니다.", ["This is a table about", "이것은 ~을 나타낸 표입니다"], ["three hotels.", "호텔 세 곳"]),
          L("b7-q8-2", "C 호텔이 하룻밤 60달러로 가장 쌉니다.", ["Hotel C is the cheapest,", "C 호텔이 가장 쌉니다"], ["at 60 dollars a night.", "하룻밤 60달러로"]),
          L("b7-q8-3", "B 호텔은 가장 비싸지만 공항에서 가장 가깝습니다.", ["Hotel B is the most expensive,", "B 호텔은 가장 비쌉니다"], ["but it is the closest", "하지만 가장 가깝습니다"], ["to the airport.", "공항에서"]),
          L("b7-q8-4", "저라면 값과 평점이 모두 괜찮은 A 호텔을 고르겠습니다.", ["I would choose Hotel A,", "저라면 A 호텔을 고르겠습니다"], ["because the price and the rating", "값과 평점이 (rating = 평점)"], ["are both good.", "둘 다 좋기 때문에"])
        ],
        f: {
          q: L("b7-q8-f", "호텔을 고를 때 무엇이 가장 중요한가요?", ["What is most important to you", "당신에게 무엇이 가장 중요한가요"], ["when you choose a hotel?", "호텔을 고를 때"]),
          a: [
            L("b7-q8-f1", "저에게는 위치가 가장 중요합니다.", ["The location is the most important", "위치가 가장 중요합니다 (location = 위치)"], ["to me.", "저에게"]),
            L("b7-q8-f2", "길에서 시간을 버리고 싶지 않습니다.", ["I don't want to waste time", "시간을 버리고 싶지 않습니다 (waste = 낭비하다)"], ["on the road.", "길에서"])
          ]
        }
      }
    ]
  }
);
})();

// 모의시험. from 날짜부터 음성 목록 끝에 나온다(끝까지 들으면 목록에서 빠진다). 질문은 tools/spa.json, 그림은 pics/<id>.svg.
// 평가에 쓰는 질문이라 연습 자료(묶음, 이어 듣기, 읽기·듣기)에 쓴 질문과 겹치지 않게 한다.
window.MOCKS = [
  { id: "spa1", title: "진단 모의시험", note: "처음 듣는 질문 9개. 녹음하면서 한 번만", from: "2026-12-22" },
  { id: "spa2", title: "모의시험 2회", note: "처음 듣는 질문 11개. 마지막은 그림 설명. 녹음하면서 한 번만", from: "2027-01-09" },
  { id: "spa3", title: "모의시험 3회", note: "처음 듣는 질문 11개. 마지막은 도표 설명. 녹음하면서 한 번만", from: "2027-01-23" },
  { id: "spa4", title: "모의시험 4회", note: "처음 듣는 질문 11개. 마지막은 그림 설명. 녹음하면서 한 번만", from: "2027-02-06" },
  { id: "spa5", title: "실전 모의 1", note: "인사부터 다섯 과제까지 질문 16개. 녹음하면서 한 번만", from: "2027-02-07" },
  { id: "spa6", title: "실전 모의 2", note: "인사부터 다섯 과제까지 질문 16개. 녹음하면서 한 번만", from: "2027-02-08" },
  { id: "spa7", title: "실전 모의 3", note: "인사부터 다섯 과제까지 질문 16개. 녹음하면서 한 번만", from: "2027-02-09" }
];
