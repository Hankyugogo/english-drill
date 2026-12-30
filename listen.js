// 오늘 듣기. 한 회: 짧은 질문 6개(s, 보기까지 소리로만), 긴 듣기 하나(t, 대화나 안내, 문항 3개). 모두 직접 쓴 글이다.
// s: q 질문, o 응답 셋, c 정답, k 유형, why 풀이, ko [질문, 응답 셋]. t: lines [목소리, 문장], words 한 덩어리로 눌리는 말.
// 목소리는 tools/tts.py의 VOICE 열쇠(A·W 여자, Q·N 남자). v는 짧은 질문의 [묻는 사람, 답하는 사람].
// 고친 뒤 `node tools/check_reading.mjs`로 점검하고 `tools/make_listen.py`로 음성을 만든다.
window.LISTEN = [
  {
    id: "l1", topic: "사무실", v: ["Q", "W"],
    s: [
      { q: "When does the new project manager start?", o: ["On the third floor.", "Not until next Monday.", "Yes, she does."], c: 1, k: "때를 묻는 말", why: "When은 때를 묻습니다. not until next Monday는 \"다음 주 월요일이나 되어야\"라는 뜻입니다. When, Where, Who로 묻는 말에는 Yes나 No로 답하지 않습니다.", ko: ["새 프로젝트 관리자는 언제 시작하나요?", "3층에요.", "다음 주 월요일부터요.", "네, 그래요."] },
      { q: "Where did you put the signed contract?", o: ["It's in the top drawer.", "At two o'clock.", "I contacted them yesterday."], c: 0, k: "곳을 묻는 말", why: "Where는 곳을 묻습니다. contacted는 contract와 소리만 비슷한 함정입니다.", ko: ["서명한 계약서를 어디에 두었나요?", "맨 위 서랍에 있어요.", "두 시에요.", "어제 그쪽에 연락했어요."] },
      { q: "Who's going to lead the site visit tomorrow?", o: ["It was a long visit.", "About fifteen minutes.", "Daniel said he would."], c: 2, k: "사람을 묻는 말", why: "Who는 사람을 묻습니다. he would 뒤에는 lead it이 빠져 있습니다. 첫 응답은 visit를 되풀이한 함정입니다.", ko: ["내일 현장 방문은 누가 이끄나요?", "긴 방문이었어요.", "15분쯤요.", "대니얼이 하겠다고 했어요."] },
      { q: "Have you finished the cost report yet?", o: ["It costs about fifty dollars.", "I'm still waiting for some numbers.", "At the finish line."], c: 1, k: "돌려 말하는 답", why: "Yes나 No 없이 \"숫자를 아직 기다린다\"로 답했습니다. 아직 못 끝냈다는 말입니다. 나머지는 cost와 finish를 되풀이한 함정입니다.", ko: ["원가 보고서는 끝냈나요?", "50달러쯤 해요.", "아직 숫자 몇 개를 기다리고 있어요.", "결승선에서요."] },
      { q: "Why don't we move the meeting to Thursday?", o: ["Because the room was too small.", "They moved to another city.", "Thursday works for me."], c: 2, k: "제안", why: "Why don't we ~?는 이유를 묻는 말이 아니라 \"~하면 어때요?\"라는 제안입니다. 그래서 Because로 답하지 않습니다. ~ works for me = 나는 ~가 괜찮다.", ko: ["회의를 목요일로 옮기면 어때요?", "방이 너무 작아서요.", "그 사람들은 다른 도시로 이사했어요.", "저는 목요일 괜찮아요."] },
      { q: "The elevator has been repaired, hasn't it?", o: ["No, they're coming this afternoon.", "On the tenth floor.", "A pair of gloves."], c: 0, k: "확인하는 말", why: "끝의 hasn't it?은 \"그렇죠?\" 하고 확인하는 말입니다. 고쳤으면 Yes, 아니면 No로 답합니다. pair는 repaired와 소리가 비슷한 함정입니다.", ko: ["엘리베이터는 고쳤죠?", "아니요, 오늘 오후에 온대요.", "10층에요.", "장갑 한 켤레요."] }
    ],
    t: {
      name: "대화 · 늦어진 자재",
      lines: [["N", "Hi, Susan. The steel delivery for Friday has been delayed. The supplier just called me."], ["A", "That's a problem. The crane is booked for Friday morning. How long is the delay?"], ["N", "Only three days. The steel will arrive on Monday, but the crane isn't free until Wednesday."], ["A", "Then we'll lose two more days. Can we rent a crane from another company?"], ["N", "Maybe. It'll cost more, though. I'd say about ten percent more."], ["A", "That's still cheaper than stopping the whole site. Please get a price today, and I'll talk to the client."]],
      ko: "남: 수전, 금요일에 올 철강이 늦어졌어요. 납품업체가 방금 전화했어요. / 여: 큰일이네요. 크레인을 금요일 아침으로 잡아 두었는데요. 얼마나 늦어지나요? / 남: 사흘이요. 철강은 월요일에 오는데, 크레인은 수요일이 되어야 비어요. / 여: 그러면 이틀을 더 잃네요. 다른 회사에서 크레인을 빌릴 수 있을까요? / 남: 아마도요. 그런데 돈이 더 들어요. 10퍼센트쯤 더요. / 여: 그래도 현장 전체를 세우는 것보다는 싸요. 오늘 가격을 받아 주세요. 저는 발주자와 이야기할게요.",
      words: [["isn't free until", "~가 되어야 비다"], ["I'd say", "(어림해서) ~쯤 될 것이다"], ["booked for", "~로 예약된"], ["get a price", "가격(견적)을 받다"]],
      q: [
        { q: "What is the problem?", o: ["A crane is broken.", "A delivery will be late.", "A client canceled a meeting.", "A price was wrong."], c: 1, k: "요지", why: "첫마디 The steel delivery for Friday has been delayed.에 나옵니다. be delayed를 be late로 바꿔 말했습니다." },
        { q: "When will the steel arrive?", o: ["On Monday", "On Wednesday", "On Thursday", "On Friday"], c: 0, k: "세부", why: "The steel will arrive on Monday. 금요일은 원래 날짜, 수요일은 크레인이 비는 날입니다." },
        { q: "What does the woman ask the man to do?", o: ["Call the client", "Stop the work", "Find out a price", "Change the supplier"], c: 2, k: "부탁", why: "Please get a price today. 발주자와는 여자가 직접 이야기한다고 했습니다." }
      ]
    }
  },
  {
    id: "l2", topic: "출장", v: ["A", "N"],
    s: [
      { q: "How long will the training take?", o: ["In the main hall.", "About three hours.", "By train, I think."], c: 1, k: "길이를 묻는 말", why: "How long은 걸리는 시간을 묻습니다. train은 training과 소리가 비슷한 함정입니다.", ko: ["교육은 얼마나 걸리나요?", "대강당에서요.", "세 시간쯤요.", "기차로 갈 것 같아요."] },
      { q: "Would you like coffee or tea?", o: ["Either is fine, thanks.", "Yes, I liked it.", "The copy machine is broken."], c: 0, k: "고르는 말", why: "A or B?에는 하나를 고르거나 \"어느 쪽이든 좋다\"로 답합니다. Either is fine이 그 말입니다. copy는 coffee와 소리가 비슷한 함정입니다.", ko: ["커피 드릴까요, 차 드릴까요?", "아무거나 좋아요, 고마워요.", "네, 좋았어요.", "복사기가 고장 났어요."] },
      { q: "Which hotel did you stay at last time?", o: ["For two nights.", "The stairs are over there.", "The one near the station."], c: 2, k: "어느 것인지 묻는 말", why: "Which hotel은 어느 호텔인지 묻습니다. the one은 앞에 나온 hotel을 받는 말입니다. For two nights는 How long에 맞는 답입니다.", ko: ["지난번에는 어느 호텔에 묵었나요?", "이틀 밤요.", "계단은 저쪽이에요.", "역 근처에 있는 곳요."] },
      { q: "Could you send me the new schedule?", o: ["He was late again.", "I sat in the back row.", "Sure, right after lunch."], c: 2, k: "부탁", why: "Could you ~?는 부탁입니다. Sure는 해 주겠다는 답입니다. sat은 send와 소리가 비슷한 함정입니다.", ko: ["새 일정을 보내 주시겠어요?", "그 사람은 또 늦었어요.", "저는 뒷줄에 앉았어요.", "그럼요, 점심 먹고 바로요."] },
      { q: "Do you know who booked the flights?", o: ["I think it was Helen.", "It's a good book.", "Two hours late."], c: 0, k: "속에 든 질문", why: "Do you know로 시작하지만 진짜 묻는 것은 뒤의 who booked입니다. 사람을 답한 첫 응답이 맞습니다. 여기서 book은 \"예약하다\"입니다.", ko: ["비행기표를 누가 예약했는지 아세요?", "헬렌인 것 같아요.", "좋은 책이에요.", "두 시간 늦게요."] },
      { q: "I can't find the key to the meeting room.", o: ["The meeting went well.", "Ask at the front desk.", "That's a key point."], c: 1, k: "질문이 아닌 말", why: "묻는 말은 아니지만 열쇠를 찾게 도와 달라는 뜻입니다. 어디에 물어볼지 알려 준 응답이 맞습니다. key point의 key는 \"중요한\"입니다.", ko: ["회의실 열쇠를 못 찾겠어요.", "회의는 잘됐어요.", "안내 데스크에 물어보세요.", "그게 중요한 점이에요."] }
    ],
    t: {
      name: "음성 메시지 · 바뀐 비행기",
      lines: [["W", "Hello, this is Laura from Hillside Travel."], ["W", "I'm calling about your flight to Singapore next Tuesday."], ["W", "The airline has changed the departure time from nine in the morning to one in the afternoon."], ["W", "You will still arrive on the same day, but you may miss your dinner meeting."], ["W", "If you need to arrive earlier, there is one seat left on the seven o'clock flight."], ["W", "It costs eighty dollars more."], ["W", "Please call me back by five today, because I can't hold the seat until tomorrow."], ["W", "Thank you."]],
      ko: "안녕하세요, 힐사이드 여행사의 로라입니다. 다음 주 화요일 싱가포르행 비행기 일로 전화드렸습니다. 항공사가 출발 시각을 오전 9시에서 오후 1시로 바꿨습니다. 그래도 같은 날 도착하지만, 저녁 회의에는 못 가실 수도 있습니다. 더 일찍 도착하셔야 하면 7시 비행기에 자리가 하나 남아 있습니다. 80달러 더 비쌉니다. 내일까지는 자리를 잡아 둘 수 없으니 오늘 5시까지 다시 전화해 주십시오. 고맙습니다.",
      words: [["I'm calling about", "~ 일로 전화하다"], ["departure time", "출발 시각"], ["one seat left", "남은 자리 하나"], ["call me back", "나에게 다시 전화하다"], ["hold the seat", "자리를 잡아 두다"]],
      q: [
        { q: "Why is the speaker calling?", o: ["To cancel a hotel room", "To ask for a payment", "To invite the listener to dinner", "To report a change in a flight"], c: 3, k: "요지", why: "The airline has changed the departure time. 비행기 시각이 바뀌었다는 연락입니다." },
        { q: "What is true about the seven o'clock flight?", o: ["It is full.", "It is more expensive.", "It arrives the next day.", "It was canceled."], c: 1, k: "세부", why: "It costs eighty dollars more. cost more를 more expensive로 바꿔 말했습니다. 자리는 하나 남아 있습니다." },
        { q: "What should the listener do by five today?", o: ["Return a call", "Send an e-mail", "Go to the airport", "Pay the airline"], c: 0, k: "부탁", why: "Please call me back by five today. call back을 return a call로 바꿔 말했습니다." }
      ]
    }
  },
  {
    id: "l3", topic: "현장", v: ["N", "A"],
    s: [
      { q: "Why was the concrete work stopped?", o: ["Because of the heavy rain.", "At the bus stop.", "Yes, it works well."], c: 0, k: "까닭을 묻는 말", why: "Why는 까닭을 묻습니다. 나머지 둘은 stop과 work를 되풀이한 함정입니다.", ko: ["콘크리트 작업은 왜 멈췄나요?", "비가 많이 와서요.", "버스 정류장에서요.", "네, 잘 돼요."] },
      { q: "How many workers do we need on Saturday?", o: ["It's a short walk.", "Every weekend.", "At least twelve."], c: 2, k: "수를 묻는 말", why: "How many는 수를 묻습니다. walk는 worker와 소리가 비슷한 함정이고, Every weekend는 How often에 맞는 답입니다.", ko: ["토요일에 작업자가 몇 명 필요한가요?", "걸어서 가까워요.", "주말마다요.", "적어도 열두 명요."] },
      { q: "Isn't the safety inspection today?", o: ["Keep it in a safe place.", "No, it was moved to Friday.", "She's a careful driver."], c: 1, k: "아니냐고 묻는 말", why: "Isn't ~?는 \"~ 아닌가요?\"입니다. 영어는 묻는 모양과 상관없이 오늘이 맞으면 Yes, 아니면 No입니다. 우리말로는 \"네, 금요일로 옮겨졌어요\"라서 헷갈리기 쉽습니다.", ko: ["안전 점검이 오늘 아닌가요?", "안전한 곳에 두세요.", "네, 금요일로 옮겨졌어요.", "그 사람은 조심스럽게 운전해요."] },
      { q: "Who should I talk to about the parking permit?", o: ["The park is beautiful.", "Try the security office.", "For three months."], c: 1, k: "사람을 묻는 말", why: "누구에게 말하면 되는지 물었습니다. 사람 대신 부서를 알려 줘도 답이 됩니다. park는 parking을 되풀이한 함정입니다.", ko: ["주차 허가증은 누구에게 말하면 되나요?", "공원이 아름다워요.", "경비실에 물어보세요.", "석 달 동안요."] },
      { q: "Should we order more tiles now or wait until next month?", o: ["Let's do it now.", "Last month, I believe.", "The files are on my desk."], c: 0, k: "고르는 말", why: "지금과 다음 달 가운데 지금을 골랐습니다. files는 tiles와 소리가 비슷한 함정입니다.", ko: ["타일을 지금 더 주문할까요, 다음 달까지 기다릴까요?", "지금 해요.", "지난달이었을 거예요.", "서류철은 제 책상에 있어요."] },
      { q: "How did the client like the new design?", o: ["By e-mail.", "I signed it yesterday.", "She asked for a few changes."], c: 2, k: "의견을 묻는 말", why: "How did ~ like는 마음에 들어 했는지 묻는 말입니다. \"몇 군데를 바꿔 달라고 했다\"가 돌려 말한 답입니다. signed는 design과 소리가 비슷합니다.", ko: ["발주자는 새 설계를 어떻게 보던가요?", "이메일로요.", "어제 서명했어요.", "몇 군데를 바꿔 달라고 하셨어요."] }
    ],
    t: {
      name: "안내 · 아침 조회",
      lines: [["Q", "Good morning, everyone. Before we start, I have two announcements."], ["Q", "First, the north gate will be closed today because a truck is unloading steel there."], ["Q", "Please use the south gate until four o'clock."], ["Q", "Second, strong winds are expected this afternoon."], ["Q", "If the wind gets too strong, the crane will stop, and work on the roof will stop too."], ["Q", "In that case, the roof team will move inside and help with the windows on the fifth floor."], ["Q", "Your team leader will tell you when to move."], ["Q", "Please keep your helmet on, even inside the building. Have a safe day."]],
      ko: "여러분, 좋은 아침입니다. 시작하기 전에 두 가지를 알려 드립니다. 첫째, 트럭이 북문에서 철강을 내리고 있어 북문은 오늘 닫습니다. 4시까지 남문을 이용해 주십시오. 둘째, 오늘 오후에 강한 바람이 예상됩니다. 바람이 너무 세지면 크레인을 세우고 지붕 작업도 멈춥니다. 그때는 지붕 팀이 안으로 들어와 5층 창문 작업을 돕습니다. 언제 옮길지는 팀장이 알려 줍니다. 건물 안에서도 안전모를 계속 쓰십시오. 안전한 하루 보내십시오.",
      words: [["in that case", "그 경우에는"], ["help with", "~ 일을 돕다"], ["keep your helmet on", "안전모를 계속 쓰고 있다"], ["when to move", "언제 옮길지"]],
      q: [
        { q: "Why is the north gate closed?", o: ["It is being repaired.", "The wind is too strong.", "A truck is being unloaded there.", "A window is broken."], c: 2, k: "까닭", why: "because a truck is unloading steel there. 바람은 오후 작업을 멈출 수 있는 까닭입니다." },
        { q: "What might happen in the afternoon?", o: ["The crane may stop.", "The south gate may close early.", "More steel may arrive.", "The team leader may leave."], c: 0, k: "세부", why: "If the wind gets too strong, the crane will stop. 아직 정해진 일이 아니라 might로 물었습니다." },
        { q: "Where will the roof team go if their work stops?", o: ["To the south gate", "To the office", "To the parking lot", "To the fifth floor"], c: 3, k: "세부", why: "안으로 들어와 help with the windows on the fifth floor, 5층 창문 작업을 돕는다고 했습니다." }
      ]
    }
  },
  {
    id: "l4", topic: "돈과 계약", v: ["W", "Q"],
    s: [
      { q: "When is the payment due?", o: ["By the end of the month.", "To the bank.", "About two million won."], c: 0, k: "때를 묻는 말", why: "due는 \"마감인\"입니다. 언제까지 내야 하는지 물었으니 때를 말한 응답이 맞습니다. 금액은 How much에 맞는 답입니다.", ko: ["납부 마감은 언제인가요?", "이달 말까지요.", "은행으로요.", "200만 원쯤요."] },
      { q: "Do we have enough money left in the budget?", o: ["Turn left at the corner.", "Just enough for one more month.", "It's a small bucket."], c: 1, k: "예, 아니요로 묻는 말", why: "Yes 없이 \"딱 한 달 치\"라고 답했습니다. 질문의 left는 \"남은\"이고, 함정의 left는 \"왼쪽\"입니다. bucket은 budget과 소리가 비슷합니다.", ko: ["예산에 돈이 충분히 남아 있나요?", "모퉁이에서 왼쪽으로 도세요.", "한 달 더 쓸 만큼은요.", "작은 양동이예요."] },
      { q: "Who approved this invoice?", o: ["My voice is too low.", "Last Tuesday.", "The finance team did."], c: 2, k: "사람을 묻는 말", why: "did는 approved it을 대신합니다. voice는 invoice와 소리가 비슷한 함정입니다.", ko: ["이 청구서는 누가 승인했나요?", "제 목소리가 너무 작아요.", "지난 화요일에요.", "재무팀이 했어요."] },
      { q: "Would you mind checking these figures for me?", o: ["Not at all. Leave them here.", "I paid by check.", "It's a bigger room."], c: 0, k: "부탁", why: "Would you mind ~?는 \"꺼리시나요?\"로 묻는 부탁입니다. Not at all(전혀 안 꺼린다)이 해 주겠다는 답입니다.", ko: ["이 숫자들을 확인해 주시겠어요?", "그럼요. 여기 두세요.", "수표로 냈어요.", "더 큰 방이에요."] },
      { q: "The other company offered a lower price, didn't they?", o: ["Slower than before.", "He took the job.", "Yes, but they need more time."], c: 2, k: "확인하는 말", why: "값이 낮다는 것은 맞다고 하고, 시간이 더 걸린다는 단점을 덧붙였습니다. slower는 lower와 소리가 비슷한 함정입니다.", ko: ["다른 회사가 더 낮은 가격을 냈죠?", "전보다 느리게요.", "그 사람이 그 일을 맡았어요.", "네, 그런데 시간이 더 필요하대요."] },
      { q: "Where can I find last year's financial statements?", o: ["It was a good year.", "They're in the shared folder.", "For the tax office."], c: 1, k: "곳을 묻는 말", why: "financial statements는 재무제표입니다. 어디서 찾는지 물었으니 공유 폴더에 있다는 응답이 맞습니다.", ko: ["작년 재무제표는 어디에서 찾나요?", "좋은 해였어요.", "공유 폴더에 있어요.", "세무서에 낼 거예요."] }
    ],
    t: {
      name: "대화 · 먼저 주는 돈",
      lines: [["W", "James, did you look at the offer from the window company?"], ["N", "I did. The price is good, about five percent lower than the others. But I don't like the payment terms."], ["W", "What's wrong with them?"], ["N", "They want half of the money before they start. We usually pay thirty percent."], ["W", "That's risky. If they stop working, we could lose the money."], ["N", "Exactly. I think we should offer thirty percent first and the rest after the work is done."], ["W", "And if they say no?"], ["N", "Then we should go with the second company. It costs a little more, but we've worked with them before."], ["W", "All right. Call them this afternoon and let me know."]],
      ko: "여: 제임스, 창호 회사가 낸 제안 봤어요? / 남: 봤어요. 가격은 좋아요. 다른 곳보다 5퍼센트쯤 낮아요. 그런데 지급 조건이 마음에 안 들어요. / 여: 뭐가 문제인가요? / 남: 시작하기 전에 돈의 절반을 달래요. 저희는 보통 30퍼센트를 주거든요. / 여: 위험하네요. 그쪽이 일을 멈추면 돈을 잃을 수도 있어요. / 남: 맞아요. 먼저 30퍼센트를 주고 나머지는 일이 끝난 뒤에 주겠다고 하는 게 좋겠어요. / 여: 싫다고 하면요? / 남: 그러면 두 번째 회사로 가야죠. 조금 더 비싸지만 전에 같이 일해 봤어요. / 여: 좋아요. 오늘 오후에 전화해 보고 알려 주세요.",
      words: [["payment terms", "지급 조건"], ["the rest", "나머지"], ["go with", "~로 정하다, ~를 고르다"], ["let me know", "나에게 알려 주다"], ["what's wrong with", "~의 무엇이 문제인가"]],
      q: [
        { q: "What does the man dislike about the offer?", o: ["The price", "The payment terms", "The schedule", "The quality of the windows"], c: 1, k: "요지", why: "I don't like the payment terms. 가격은 좋다고 했습니다." },
        { q: "How much does the company want before it starts?", o: ["Five percent", "Thirty percent", "Fifty percent", "All of the money"], c: 2, k: "바꿔 말하기", why: "half of the money, 절반이니 50퍼센트입니다. 30퍼센트는 이쪽이 보통 주는 비율입니다." },
        { q: "What will they probably do if the company says no?", o: ["Choose another company", "Pay the full price", "Delay the project", "Ask for a discount"], c: 0, k: "다음에 할 일", why: "Then we should go with the second company. go with는 \"~로 정하다\"입니다." }
      ]
    }
  },
  {
    id: "l5", topic: "사람과 약속", v: ["Q", "A"],
    s: [
      { q: "What did you think of the presentation?", o: ["It was clear and short.", "The president is here.", "No, on Friday."], c: 0, k: "의견을 묻는 말", why: "What did you think of ~?는 어땠는지 묻는 말입니다. president는 presentation과 소리가 비슷한 함정입니다.", ko: ["발표는 어땠나요?", "명확하고 짧았어요.", "사장님이 여기 계세요.", "아니요, 금요일에요."] },
      { q: "Aren't you coming to the team dinner tonight?", o: ["The dinner was great.", "I have to pick up my son.", "There are two teams."], c: 1, k: "돌려 말하는 답", why: "No 없이 못 가는 까닭만 말했습니다. 첫 응답은 이미 끝난 저녁을 말하고 있어 오늘 밤 이야기와 맞지 않습니다.", ko: ["오늘 저녁 회식에 안 오세요?", "저녁은 훌륭했어요.", "아들을 데리러 가야 해요.", "두 팀이 있어요."] },
      { q: "How often do you visit the head office?", o: ["By car.", "The lights are off.", "Once or twice a month."], c: 2, k: "횟수를 묻는 말", why: "How often은 얼마나 자주인지 묻습니다. off는 office, often과 소리가 비슷한 함정입니다.", ko: ["본사에는 얼마나 자주 가세요?", "차로요.", "불이 꺼져 있어요.", "한 달에 한두 번요."] },
      { q: "Let's take the subway instead of a taxi.", o: ["I already paid the tax.", "Good idea. Traffic is terrible.", "It took an hour."], c: 1, k: "제안", why: "Let's ~는 제안입니다. Good idea로 받아들이고 까닭을 덧붙였습니다. tax는 taxi와 소리가 비슷한 함정입니다.", ko: ["택시 말고 지하철을 타죠.", "세금은 벌써 냈어요.", "좋아요. 길이 너무 막혀요.", "한 시간 걸렸어요."] },
      { q: "Has the interview date been decided?", o: ["The view is nice.", "She was very kind.", "I haven't heard anything yet."], c: 2, k: "돌려 말하는 답", why: "\"아직 들은 것이 없다\"는 모른다는 뜻의 답입니다. view는 interview와 소리가 비슷한 함정입니다.", ko: ["면접 날짜가 정해졌나요?", "전망이 좋아요.", "그분은 아주 친절했어요.", "아직 들은 게 없어요."] },
      { q: "What happens if the delivery is late again?", o: ["We'll find another supplier.", "I already ate.", "It happened last week."], c: 0, k: "만약을 묻는 말", why: "또 늦으면 어떻게 되는지 물었으니 앞으로 할 일을 말한 응답이 맞습니다. 마지막 응답은 지난 일입니다. ate는 late와 소리가 비슷합니다.", ko: ["배송이 또 늦으면 어떻게 되나요?", "다른 납품업체를 찾을 거예요.", "저는 벌써 먹었어요.", "지난주에 있었던 일이에요."] }
    ],
    t: {
      name: "대화 · 더운 회의실",
      lines: [["A", "Hello, this is Laura on the eighth floor. The air conditioner in our large meeting room isn't working."], ["Q", "I'm sorry about that. Is it making any noise?"], ["A", "No, it turns on, but the air is warm. We have visitors at two o'clock."], ["Q", "I see. Our engineer is fixing a water leak in the basement right now. He can come up around three."], ["A", "That's too late. Is there another room we can use?"], ["Q", "The room on the fifth floor is free all afternoon. It's a little smaller, but it has a screen."], ["A", "There will be ten of us. Is that okay?"], ["Q", "It has twelve seats, so you'll be fine. I'll book it for you."]],
      ko: "여: 안녕하세요, 8층의 로라예요. 저희 큰 회의실 에어컨이 안 돼요. / 남: 죄송합니다. 소리가 나나요? / 여: 아니요, 켜지기는 하는데 바람이 따뜻해요. 두 시에 손님이 오세요. / 남: 그렇군요. 저희 기사가 지금 지하에서 물 새는 곳을 고치고 있어요. 세 시쯤 올라갈 수 있어요. / 여: 너무 늦어요. 저희가 쓸 다른 방이 있나요? / 남: 5층 방이 오후 내내 비어 있어요. 조금 작지만 화면이 있어요. / 여: 저희가 열 명인데 괜찮을까요? / 남: 자리가 열두 개라 괜찮으실 거예요. 제가 예약해 드릴게요.",
      words: [["air conditioner", "에어컨"], ["turns on", "켜지다"], ["water leak", "물 새는 곳"], ["right now", "지금 바로"], ["all afternoon", "오후 내내"], ["I'm sorry about that", "그 일은 죄송합니다"]],
      q: [
        { q: "What is wrong with the air conditioner?", o: ["It makes noise.", "It does not turn on.", "It is leaking water.", "It blows warm air."], c: 3, k: "세부", why: "it turns on, but the air is warm. 켜지기는 하는데 찬 바람이 안 나옵니다. 물이 새는 곳은 지하입니다." },
        { q: "Why can't the engineer come right away?", o: ["He is having lunch.", "He is working in the basement.", "He is waiting for visitors.", "He is on the fifth floor."], c: 1, k: "까닭", why: "Our engineer is fixing a water leak in the basement right now." },
        { q: "What will the man probably do next?", o: ["Reserve a room", "Fix the air conditioner", "Move some chairs", "Call the visitors"], c: 0, k: "다음에 할 일", why: "I'll book it for you. book을 reserve로 바꿔 말했습니다. 대화 끝의 I'll ~이 다음에 할 일입니다." }
      ]
    }
  }
];
