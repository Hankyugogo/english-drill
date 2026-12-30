// 오늘 읽기. 하루 한 회: 문법 5문항(g), 짧은 지문(a, 130~150단어), 긴 지문(b, 220~235단어). 모두 직접 쓴 글이다(공개 저장소라 남의 글을 넣지 않는다).
// c는 정답 번호, words는 지문에서 한 덩어리로 눌리는 말과 그 자리의 뜻(사전보다 먼저 쓴다), w는 어휘 문항을 틀렸을 때 단어장에 넣을 말이다.
// 나머지 단어 뜻은 dict.js에 있다. 고친 뒤 `node tools/check_reading.mjs`로 빠진 단어와 정답 번호를 확인한다.
window.RDAILY = [
  {
    id: "r1", topic: "계약",
    g: [
      { q: "____ the heavy rain, the concert started on time.", o: ["Although", "Despite", "Because", "While"], c: 1, k: "접속사와 전치사", why: "빈칸 뒤가 the heavy rain, 명사뿐입니다. 명사 앞에는 Despite가 옵니다. Although는 뒤에 주어와 동사가 있어야 합니다.", ko: "비가 많이 왔는데도 공연은 제시간에 시작했습니다." },
      { q: "The meeting was canceled ____ the manager was sick.", o: ["because", "because of", "despite", "during"], c: 0, k: "접속사와 전치사", why: "뒤에 the manager was, 주어와 동사가 왔으니 because입니다. because of 뒤에는 명사만 옵니다(because of the manager's illness).", ko: "관리자가 아파서 회의가 취소되었습니다." },
      { q: "The new software is ____ easier to use than the old one.", o: ["very", "more", "much", "too"], c: 2, k: "비교", why: "easier처럼 이미 비교급인 말은 much, far, even으로 강조합니다. very는 비교급 앞에 못 오고, easier에 more를 또 붙이지 않습니다.", ko: "새 소프트웨어는 예전 것보다 훨씬 쓰기 쉽습니다." },
      { q: "The documents ____ to the client yesterday afternoon.", o: ["sent", "were sent", "send", "are sending"], c: 1, k: "능동과 수동", why: "서류는 보내는 쪽이 아니라 보내지는 쪽이라 be + sent입니다. yesterday가 있으니 과거형 were를 씁니다.", ko: "서류는 어제 오후 고객에게 발송되었습니다." },
      { q: "Ms. Grant is responsible for ____ new employees.", o: ["train", "trained", "trains", "training"], c: 3, k: "동사 모양", why: "for 같은 전치사 뒤에 동사를 쓰려면 -ing를 붙입니다. be responsible for ~ing = ~을 맡고 있다.", ko: "그랜트 씨는 신입 직원 교육을 맡고 있습니다." }
    ],
    a: {
      name: "이메일",
      p: ["To: Mark Evans\nFrom: Susan Reed\nSubject: Changes to the service contract", "Dear Mr. Evans,",
        "Thank you for sending the draft of our new cleaning contract. We have reviewed it and would like to request two changes before we sign.",
        "First, the draft says that either side may cancel the contract with ten days' notice. We would need more time to find another company, so please change this to thirty days. Second, the price on page three does not include window cleaning. When we met in April, you told us that this service would be included at no extra cost.",
        "If you agree to these changes, please send us a revised copy by May 12. Our current contract ends on May 31, and we would like the new one to start the following day.",
        "Best regards,\nSusan Reed"],
      ko: "새 청소 계약서 초안을 보내 주셔서 감사합니다. 검토했고, 서명하기 전에 두 가지를 바꿔 주시기를 부탁드립니다. 첫째, 초안에는 어느 쪽이든 열흘 전에 알리면 계약을 해지할 수 있다고 되어 있습니다. 저희가 다른 업체를 찾으려면 시간이 더 필요하니 30일로 바꿔 주십시오. 둘째, 3쪽의 금액에는 창문 청소가 빠져 있습니다. 4월에 만났을 때 이 서비스를 추가 비용 없이 넣어 주신다고 하셨습니다. 동의하시면 5월 12일까지 고친 계약서를 보내 주십시오. 지금 계약이 5월 31일에 끝나므로 새 계약은 그다음 날 시작하고 싶습니다.",
      words: [["would like to", "~하고 싶다(정중한 말)"], ["either side", "양쪽 중 어느 쪽이든"], ["days' notice", "~일 전 통보. ten days' notice = 열흘 전에 알림"], ["at no extra cost", "추가 비용 없이"], ["the following day", "그다음 날"], ["Best regards", "편지를 맺는 인사말"]],
      q: [
        { q: "Why did Ms. Reed write the e-mail?", o: ["To cancel a contract", "To ask for changes to a contract", "To complain about a late payment", "To introduce a new service"], c: 1, k: "요지", why: "would like to request two changes before we sign. 해지가 아니라 서명 전 수정 요청입니다." },
        { q: "What does Ms. Reed say about window cleaning?", o: ["It is no longer needed.", "It was done badly in April.", "It costs too much.", "It was promised without an added charge."], c: 3, k: "세부", why: "you told us that this service would be included at no extra cost. at no extra cost를 without an added charge로 바꿔 말했습니다." },
        { q: "When would Ms. Reed like the new contract to begin?", o: ["May 12", "May 31", "June 1", "June 30"], c: 2, k: "추론", why: "지금 계약이 5월 31일에 끝나고 새 계약은 the following day(그다음 날) 시작하기를 원하므로 6월 1일입니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["Who Pays When Costs Rise?",
        "When a company hires a builder, the two sides must decide who will pay if costs rise. The answer depends on the type of contract.",
        "In a fixed-price contract, the builder agrees to finish the job for a set amount. If steel becomes more expensive, the builder usually has to cover the difference. Clients like this type because they know the final cost early. However, builders often add extra money to their price to protect themselves against this risk.",
        "In a cost-plus contract, the client pays the actual cost of the work plus a fee for the builder. This is useful when the design is not finished and nobody can estimate the cost accurately. The client may save money if the work goes well, but there is less pressure on the builder to control spending. For this reason, many clients set a maximum price.",
        "Neither type is better in every case. When the drawings are complete and the job is simple, a fixed price makes sense. When the work has to begin before the plans are ready, cost-plus may be the only practical choice. Either way, the two sides should agree in writing on how changes will be handled. Most arguments begin not with the original work, but with work that was added later."],
      ko: "회사가 시공사를 쓸 때는 비용이 오르면 누가 낼지 정해야 합니다. 답은 계약 방식에 달려 있습니다. 정액 계약에서는 시공사가 정해진 금액으로 일을 끝내기로 합니다. 철강값이 오르면 보통 시공사가 차액을 떠안습니다. 발주자는 최종 비용을 일찍 알 수 있어 이 방식을 좋아합니다. 다만 시공사는 이 위험에 대비해 가격에 여유분을 얹는 일이 많습니다. 실비정산 계약에서는 발주자가 실제 공사비에 시공사 보수를 더해 냅니다. 설계가 끝나지 않아 아무도 비용을 정확히 어림할 수 없을 때 쓸모가 있습니다. 일이 잘되면 발주자가 돈을 아낄 수 있지만, 시공사가 지출을 줄여야 할 압박은 덜합니다. 그래서 많은 발주자가 최고 금액을 정해 둡니다. 모든 경우에 더 나은 방식은 없습니다. 도면이 완성되고 일이 단순하면 정액이 맞습니다. 계획이 준비되기 전에 일을 시작해야 한다면 실비정산이 유일하게 현실적인 선택일 수 있습니다. 어느 쪽이든 변경을 어떻게 처리할지 문서로 합의해야 합니다. 다툼은 대부분 원래 공사가 아니라 나중에 추가된 공사에서 시작됩니다.",
      words: [["fixed-price contract", "정액 계약(총액 계약). 정해진 금액으로 끝까지 해 주는 방식"], ["fixed price", "정해진 가격, 정액"], ["cost-plus contract", "실비정산 계약. 실제 든 비용에 보수를 더해 주는 방식"], ["cost-plus", "실비정산 방식"], ["set amount", "정해진 금액"], ["cover the difference", "차액을 떠안다, 부담하다"], ["For this reason", "이런 이유로"], ["maximum price", "최고 금액, 상한가"], ["makes sense", "맞다, 이치에 맞다"], ["has to", "~해야 한다"], ["Either way", "어느 쪽이든"], ["in writing", "글로, 문서로"], ["depends on", "~에 달려 있다"]],
      q: [
        { q: "What is the article mainly about?", o: ["How to choose a good builder", "Why steel has become expensive", "How two types of contracts deal with rising costs", "Why drawings should be finished quickly"], c: 2, k: "요지", why: "첫 문단에서 비용이 오르면 누가 내느냐가 계약 방식에 달려 있다고 했고, 이어서 두 방식을 견줍니다." },
        { q: "Why do clients like fixed-price contracts?", o: ["They know the final cost early.", "They always pay the lowest price.", "They can change the design freely.", "They do not need drawings."], c: 0, k: "세부", why: "Clients like this type because they know the final cost early. 늘 가장 싸다는 말은 없고, 오히려 시공사가 여유분을 얹는다고 했습니다." },
        { q: "When is a cost-plus contract useful?", o: ["When the job is very simple", "When the design is not complete", "When the builder is new", "When the price of steel falls"], c: 1, k: "세부", why: "useful when the design is not finished. not finished를 not complete로 바꿔 말했습니다." },
        { q: "Why do many clients set a maximum price?", o: ["To make the builder finish early", "To pay the builder a higher fee", "To avoid signing a contract", "To limit spending the builder has little reason to control"], c: 3, k: "추론", why: "바로 앞 문장이 이유입니다. 실비정산에서는 시공사가 지출을 줄여야 할 압박이 덜하므로 상한을 둡니다." }
      ]
    }
  },
  {
    id: "r2", topic: "원가",
    g: [
      { q: "The store will be closed ____ the holiday.", o: ["while", "when", "during", "because"], c: 2, k: "접속사와 전치사", why: "뒤에 명사(the holiday)만 있으니 during입니다. while과 when, because 뒤에는 주어와 동사가 옵니다.", ko: "그 가게는 연휴 동안 문을 닫습니다." },
      { q: "Everyone in the two departments ____ invited to the lunch.", o: ["are", "is", "were", "have"], c: 1, k: "주어와 동사", why: "주어는 departments가 아니라 Everyone입니다. everyone, each, every는 한 명으로 치므로 is를 씁니다.", ko: "두 부서의 모든 사람이 점심에 초대받았습니다." },
      { q: "The technician ____ repaired the elevator will return on Friday.", o: ["who", "which", "whose", "whom"], c: 0, k: "관계사", why: "앞이 사람(technician)이고 빈칸 뒤에 바로 동사 repaired가 오니 주어 노릇을 하는 who입니다.", ko: "엘리베이터를 고친 기술자가 금요일에 다시 옵니다." },
      { q: "Sales have increased ____ since the new store opened.", o: ["steady", "steadier", "steadiness", "steadily"], c: 3, k: "품사", why: "동사 increased를 꾸미는 자리라 -ly가 붙은 steadily입니다. 문장이 이미 다 갖춰져 있으면 남는 자리는 대개 부사입니다.", ko: "새 매장이 문을 연 뒤로 매출이 꾸준히 늘었습니다." },
      { q: "We look forward to ____ with you again.", o: ["work", "worked", "working", "works"], c: 2, k: "동사 모양", why: "look forward to의 to는 전치사라 뒤에 -ing가 옵니다. 메일 끝에 늘 쓰는 표현입니다.", ko: "다시 함께 일하기를 기대합니다." }
    ],
    a: {
      name: "사내 메모",
      p: ["To: All department managers\nFrom: Helen Moore, Purchasing\nSubject: Paper and printing costs",
        "Our spending on office supplies rose by 18 percent last year, even though the number of employees stayed the same. Most of the increase came from color printing, which costs about five times as much as black-and-white printing.",
        "Starting on March 1, all office printers will print in black and white unless the user chooses color. In addition, orders for supplies over $200 will need approval from a department manager. Smaller orders can be placed as usual.",
        "These steps are expected to save about $9,000 a year. If your team prints color materials for clients, please contact me by February 20. We will set up a separate printer for those teams so that their work is not affected."],
      ko: "직원 수는 그대로인데 지난해 사무용품 지출이 18% 늘었습니다. 늘어난 금액은 대부분 컬러 인쇄에서 나왔고, 컬러는 흑백보다 다섯 배쯤 비쌉니다. 3월 1일부터 모든 사무실 프린터는 사용자가 컬러를 고르지 않는 한 흑백으로 인쇄합니다. 또 200달러가 넘는 사무용품 주문은 부서장 승인을 받아야 합니다. 그보다 작은 주문은 평소대로 하면 됩니다. 이 조치로 한 해 9천 달러쯤 아낄 것으로 보입니다. 고객에게 줄 컬러 자료를 인쇄하는 팀은 2월 20일까지 저에게 연락 주십시오. 업무에 지장이 없도록 그 팀들에 따로 프린터를 놓겠습니다.",
      words: [["office supplies", "사무용품"], ["even though", "~인데도, ~했지만(뒤에 주어와 동사)"], ["five times as much as", "~의 다섯 배"], ["black-and-white", "흑백의"], ["In addition", "또한, 게다가"], ["be placed", "place an order = 주문하다. orders can be placed = 주문할 수 있다"], ["as usual", "평소대로"], ["set up", "설치하다, 마련하다"], ["so that", "~하도록(뒤에 주어와 동사)"]],
      q: [
        { q: "What caused most of the increase in spending?", o: ["Color printing", "New employees", "A new printer", "Higher paper prices"], c: 0, k: "세부", why: "Most of the increase came from color printing. 직원 수는 그대로였다고 했으니 New employees는 아닙니다." },
        { q: "Which order will need a manager's approval?", o: ["A $150 order for pens", "A $180 order for paper", "Every order for office supplies", "A $250 order for folders"], c: 3, k: "추론", why: "orders for supplies over $200. 200달러를 넘는 것은 250달러짜리뿐입니다." },
        { q: "Why should some teams contact Ms. Moore?", o: ["To cancel an order", "To report a broken printer", "To get a separate printer for client materials", "To ask for more staff"], c: 2, k: "세부", why: "고객용 컬러 자료를 인쇄하는 팀에는 따로 프린터를 놓아 준다고 했습니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["The Costs You Do Not See",
        "Suppose a small factory sells a chair for $100. The wood costs $40, and the worker who builds it earns $30 per chair. It seems that the factory makes $30 on each chair. In fact, it may be losing money.",
        "Wood and labor are direct costs. They can be connected to a single product, so they are easy to count. The factory also pays rent, insurance, electricity, and the salary of an accountant. These are indirect costs. No single chair causes them, but every chair must help pay for them. If they come to $20,000 a month and the factory makes 500 chairs, each chair carries another $40. The real cost is $110, not $70.",
        "This explains why sales volume matters. If the factory makes 1,000 chairs a month in the same building, the indirect cost per chair falls to $20, and each chair finally earns a profit of $10. It also explains why a large discount can be dangerous. A manager who looks only at direct costs may accept a price that seems profitable but does not cover the full cost.",
        "Before setting a price, ask two questions. What does this product cost to make? And what does it cost to keep the doors open? A price that answers only the first question will not keep a business alive for long."],
      ko: "작은 공장이 의자를 100달러에 판다고 합시다. 나무가 40달러, 의자를 만드는 사람의 품삯이 개당 30달러입니다. 의자 하나에 30달러를 버는 것처럼 보이지만 실제로는 손해일 수 있습니다. 나무와 품삯은 직접비입니다. 제품 하나와 바로 이어지므로 세기 쉽습니다. 공장은 임차료, 보험료, 전기료, 회계 담당자 급여도 냅니다. 이것이 간접비입니다. 의자 하나 때문에 생기는 돈은 아니지만 모든 의자가 나눠 져야 합니다. 간접비가 한 달 2만 달러이고 의자를 500개 만들면 하나에 40달러씩 더 붙습니다. 실제 원가는 70달러가 아니라 110달러입니다. 그래서 판매량이 중요합니다. 같은 건물에서 한 달에 1,000개를 만들면 개당 간접비는 20달러로 내려가고, 비로소 의자 하나에 10달러가 남습니다. 할인을 크게 하면 위험한 까닭도 여기 있습니다. 직접비만 보는 관리자는 남는 것 같지만 전체 원가에 못 미치는 가격을 받아들일 수 있습니다. 가격을 정하기 전에 두 가지를 물으십시오. 이 제품을 만드는 데 얼마가 드는가? 그리고 가게 문을 계속 열어 두는 데 얼마가 드는가? 첫 질문에만 답하는 가격으로는 사업이 오래가지 못합니다.",
      words: [["direct costs", "직접비. 제품 하나에 바로 붙일 수 있는 비용"], ["indirect costs", "간접비. 임차료, 보험료처럼 제품 하나에 바로 붙일 수 없는 비용"], ["indirect cost", "간접비"], ["In fact", "실제로는"], ["losing money", "손해를 보다"], ["come to", "(합계가) ~가 되다"], ["sales volume", "판매량"], ["falls to", "~로 떨어지다"], ["keep the doors open", "문을 닫지 않고 사업을 이어 가다"], ["for long", "오래"]],
      q: [
        { q: "Which of the following is an indirect cost?", o: ["The wood for a chair", "The pay for building one chair", "The factory's insurance", "The price of a chair"], c: 2, k: "세부", why: "rent, insurance, electricity, 회계 담당자 급여가 간접비입니다. 나무와 품삯은 직접비입니다." },
        { q: "What is the real cost of one chair when the factory makes 500 a month?", o: ["$40", "$70", "$100", "$110"], c: 3, k: "세부", why: "직접비 70달러에 간접비 40달러(20,000 ÷ 500)를 더해 110달러입니다. 100달러는 파는 값입니다." },
        { q: "What happens when the factory makes more chairs in the same building?", o: ["The indirect cost per chair goes down.", "The price of wood goes up.", "The rent goes down.", "The worker earns less per chair."], c: 0, k: "추론", why: "간접비 총액은 그대로이고 나눌 의자가 늘어 개당 부담이 40달러에서 20달러로 줄어듭니다. 임차료 자체가 줄지는 않습니다." },
        { q: "The phrase \"keep the doors open\" is closest in meaning to", o: ["welcome more visitors", "stay in business", "work longer hours", "repair a building"], c: 1, k: "어휘", w: "keep the doors open", why: "문을 열어 둔다는 말을 사업을 이어 간다는 뜻으로 썼습니다. 임차료처럼 문만 열어도 드는 돈 이야기입니다." }
      ]
    }
  },
  {
    id: "r3", topic: "입찰",
    g: [
      { q: "____ the price was high, many customers bought the product.", o: ["Despite", "Although", "Because of", "During"], c: 1, k: "접속사와 전치사", why: "뒤에 the price was, 주어와 동사가 왔으니 Although입니다. Despite를 쓰려면 Despite the high price처럼 명사만 와야 합니다.", ko: "가격이 비쌌지만 많은 고객이 그 제품을 샀습니다." },
      { q: "If the shipment ____ late, please call us right away.", o: ["will arrive", "arriving", "to arrive", "arrives"], c: 3, k: "시제", why: "if와 when 뒤에서는 앞으로의 일도 현재형으로 씁니다. will은 뒤쪽 문장에만 씁니다.", ko: "물건이 늦게 도착하면 바로 전화 주십시오." },
      { q: "The report must be finished ____ Friday.", o: ["by", "until", "since", "during"], c: 0, k: "전치사", why: "by는 그때까지 끝내라는 마감, until은 그때까지 계속한다는 뜻입니다. finish는 한 번에 끝나는 일이라 by입니다.", ko: "보고서는 금요일까지 끝내야 합니다." },
      { q: "The company, ____ in 1998, now has twelve offices.", o: ["founding", "founds", "founded", "was founded"], c: 2, k: "분사", why: "문장의 동사 has가 이미 있으니 빈칸은 회사를 꾸미는 말입니다. 회사는 세워진 쪽이라 founded입니다.", ko: "1998년에 세워진 그 회사는 지금 사무소가 열두 곳입니다." },
      { q: "Of the three plans, the second one is the ____ expensive.", o: ["less", "least", "more", "much"], c: 1, k: "비교", why: "셋 이상 가운데 하나를 고르고 앞에 the가 있으니 최상급입니다. the least expensive = 가장 덜 비싼.", ko: "세 계획 가운데 두 번째가 가장 저렴합니다." }
    ],
    a: {
      name: "입찰 공고",
      p: ["INVITATION TO BID",
        "The city of Fairview is looking for a contractor to repair the roof of its public library. Companies that wish to submit a bid must attend a site visit on Thursday, September 9, at 10 A.M. Bids from companies that do not attend will not be accepted.",
        "Each bid must include a total price, a work schedule, and a list of at least three similar projects completed in the last five years. Bids must be delivered to City Hall in a sealed envelope no later than 4 P.M. on September 24. Bids sent by e-mail will not be considered.",
        "The library will remain open during the repairs, so noisy work must be done before 9 A.M. Questions may be sent to the purchasing office until September 15. Answers will be posted on the city's Web site so that all companies receive the same information."],
      ko: "페어뷰시는 공공 도서관 지붕을 고칠 시공사를 찾습니다. 입찰하려는 업체는 9월 9일 목요일 오전 10시 현장 설명회에 반드시 참석해야 합니다. 참석하지 않은 업체의 입찰은 받지 않습니다. 입찰서에는 총액, 공정표, 최근 5년 안에 끝낸 비슷한 공사 목록 3건 이상을 넣어야 합니다. 입찰서는 봉투에 봉해 9월 24일 오후 4시까지 시청에 내야 합니다. 이메일로 보낸 입찰은 검토하지 않습니다. 도서관은 공사 중에도 문을 열므로 시끄러운 작업은 오전 9시 전에 해야 합니다. 질문은 9월 15일까지 구매 담당 부서로 보낼 수 있습니다. 모든 업체가 같은 정보를 받도록 답변은 시 웹사이트에 올립니다.",
      words: [["INVITATION TO BID", "입찰 공고"], ["submit a bid", "입찰하다, 입찰서를 내다"], ["site visit", "현장 설명회, 현장 방문"], ["at least", "적어도"], ["sealed envelope", "봉한 봉투"], ["no later than", "늦어도 ~까지"], ["so that", "~하도록(뒤에 주어와 동사)"], ["purchasing office", "구매 담당 부서"], ["looking for", "~을 찾는"]],
      q: [
        { q: "What must companies do in order to bid?", o: ["Send an e-mail to the city", "Visit the site on September 9", "Complete a project in Fairview", "Pay a small fee"], c: 1, k: "세부", why: "must attend a site visit. 참석하지 않은 업체의 입찰은 받지 않는다고 했습니다." },
        { q: "What is NOT required in a bid?", o: ["A total price", "A work schedule", "A list of similar projects", "A list of workers"], c: 3, k: "세부", why: "총액, 공정표, 비슷한 공사 목록 세 가지입니다. 작업자 명단은 나오지 않습니다." },
        { q: "Why will answers be posted on the Web site?", o: ["To give every company the same information", "To save paper", "To invite more companies", "To announce the winner"], c: 0, k: "세부", why: "so that all companies receive the same information. 한 업체만 더 알게 되지 않게 하려는 것입니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["When the Lowest Bid Costs the Most",
        "Imagine that three companies bid on the same job. Two offer to do it for about $1 million, and the third offers $750,000. Choosing the third seems easy. An experienced buyer, however, will stop and ask why.",
        "There may be a good reason. The company may own its equipment, or it may have workers nearby who are between jobs. But there may also be a mistake. Perhaps the company forgot to include part of the work. In other cases, a company bids low on purpose, hoping to make up the loss by charging high prices for every change after the contract is signed.",
        "All of this can hurt the buyer. A contractor who is losing money may use cheaper materials, send fewer workers, or even leave before the work is finished. Finding a new contractor in the middle of a job is slow and expensive.",
        "For this reason, many buyers do not look at price alone. They compare each bid with their own estimate and ask the bidder to explain any large gap. They also give points for experience, safety records, and financial health. The goal is not to avoid low bids. It is to find out whether a low price comes from real efficiency or from a problem that has not appeared yet."],
      ko: "세 업체가 같은 공사에 입찰했다고 합시다. 두 곳은 100만 달러쯤에 하겠다고 하고, 세 번째는 75만 달러를 부릅니다. 세 번째를 고르면 될 것 같습니다. 하지만 노련한 발주자는 멈추고 이유를 묻습니다. 타당한 이유가 있을 수 있습니다. 장비를 직접 갖고 있거나, 마침 일이 비어 있는 인력이 근처에 있을 수 있습니다. 실수일 수도 있습니다. 공사 일부를 빠뜨렸을지 모릅니다. 또 어떤 업체는 일부러 낮게 써내고, 계약한 뒤 변경이 있을 때마다 비싸게 청구해 손실을 메우려 합니다. 이런 일은 모두 발주자에게 해가 됩니다. 손해를 보는 시공사는 싼 자재를 쓰거나, 사람을 덜 보내거나, 일이 끝나기 전에 떠날 수도 있습니다. 공사 도중에 새 시공사를 찾는 일은 더디고 비쌉니다. 그래서 많은 발주자가 가격만 보지 않습니다. 각 입찰가를 자체 견적과 견주고, 차이가 크면 설명을 요구합니다. 경험, 안전 기록, 재무 상태에도 점수를 줍니다. 목적은 낮은 입찰을 피하는 것이 아닙니다. 낮은 가격이 진짜 효율에서 나왔는지, 아직 드러나지 않은 문제에서 나왔는지 알아내는 것입니다.",
      words: [["bid on", "~에 입찰하다"], ["between jobs", "일이 비어 있는, 다음 일을 기다리는"], ["on purpose", "일부러"], ["make up the loss", "손실을 메우다"], ["losing money", "손해를 보는"], ["in the middle of", "~ 도중에"], ["For this reason", "이런 이유로"], ["large gap", "큰 차이"], ["safety records", "안전 기록"], ["financial health", "재무 상태"], ["find out", "알아내다"]],
      q: [
        { q: "What is the main point of the article?", o: ["Buyers should never accept a low bid.", "All bids should be about the same.", "Contractors should own their equipment.", "Buyers should find out why a bid is low."], c: 3, k: "요지", why: "마지막 두 문장이 요지입니다. 낮은 입찰을 피하라는 말이 아니라 왜 낮은지 알아내라는 말입니다." },
        { q: "What is mentioned as a good reason for a low bid?", o: ["The company uses cheaper materials.", "The company has its own equipment.", "The company forgot part of the work.", "The company is losing money."], c: 1, k: "세부", why: "There may be a good reason. The company may own its equipment. 나머지는 나쁜 이유이거나 나쁜 결과입니다." },
        { q: "Why might a company bid low on purpose?", o: ["It plans to charge a lot for later changes.", "It wants to finish the job early.", "It has too many workers.", "It does not understand the drawings."], c: 0, k: "세부", why: "hoping to make up the loss by charging high prices for every change. 계약한 뒤 변경 공사비로 메우려는 것입니다." },
        { q: "The word \"gap\" in the last paragraph is closest in meaning to", o: ["delay", "mistake", "difference", "opening"], c: 2, k: "어휘", w: "large gap", why: "입찰가와 자체 견적 사이의 벌어진 정도, 곧 차이입니다. gap에는 틈(opening)이라는 뜻도 있지만 여기서는 금액 차이입니다." }
      ]
    }
  },
  {
    id: "r4", topic: "재무제표",
    g: [
      { q: "Please read the instructions ____ before you use the machine.", o: ["careful", "carefully", "care", "caring"], c: 1, k: "품사", why: "동사 read를 꾸미는 자리라 부사 carefully입니다. careful은 명사를 꾸밉니다(careful reading).", ko: "기계를 쓰기 전에 설명서를 꼼꼼히 읽어 주십시오." },
      { q: "The library stays open ____ 9 P.M. on weekdays.", o: ["by", "since", "until", "for"], c: 2, k: "전치사", why: "9시까지 계속 열려 있으니 until입니다. by는 그때까지 끝내야 하는 마감에 씁니다. 앞 회의 by Friday와 견주어 보세요.", ko: "도서관은 평일에 오후 9시까지 문을 엽니다." },
      { q: "Mr. Cole has worked here ____ he graduated from college.", o: ["since", "during", "for", "until"], c: 0, k: "시제", why: "has worked(지금까지 해 왔다)와 짝이 되는 말은 since(~한 뒤로)입니다. for 뒤에는 기간이 옵니다(for ten years).", ko: "콜 씨는 대학을 졸업한 뒤로 이곳에서 일해 왔습니다." },
      { q: "The manager asked us ____ the lights before leaving.", o: ["turn off", "turning off", "turned off", "to turn off"], c: 3, k: "동사 모양", why: "ask 사람 to 동사 = ~에게 ~해 달라고 하다. tell, want, expect도 같은 모양입니다.", ko: "관리자가 나가기 전에 불을 꺼 달라고 했습니다." },
      { q: "Neither the manager nor the assistants ____ available this morning.", o: ["was", "were", "is", "has"], c: 1, k: "주어와 동사", why: "neither A nor B는 동사와 가까운 B에 맞춥니다. the assistants가 여럿이니 were입니다.", ko: "오늘 아침에는 관리자도 보조 직원들도 시간이 되지 않았습니다." }
    ],
    a: {
      name: "사내 이메일",
      p: ["To: All employees\nFrom: Office of the President\nSubject: Third-quarter results",
        "The third-quarter results will be announced on Wednesday, October 20. All employees are invited to a short meeting in the main hall at 3 P.M., where our finance director, James Porter, will explain the numbers. Employees in other cities can join online.",
        "Sales grew by 12 percent compared with the same period last year, mainly because of strong demand for our repair services. However, profit fell slightly, since we opened two new offices and hired forty people. Mr. Porter will discuss when these investments are expected to pay off.",
        "There will be twenty minutes for questions at the end. If you would prefer to ask a question in advance, please send it to the finance team by Monday. Please do not share any of these figures outside the company before the official announcement."],
      ko: "3분기 실적을 10월 20일 수요일에 발표합니다. 모든 직원을 오후 3시 대강당의 짧은 모임에 초대합니다. 재무 이사 제임스 포터 씨가 숫자를 설명합니다. 다른 도시의 직원은 온라인으로 참여할 수 있습니다. 매출은 지난해 같은 기간보다 12% 늘었고, 주로 수리 서비스 수요가 컸기 때문입니다. 다만 사무소 두 곳을 새로 열고 40명을 뽑아 이익은 조금 줄었습니다. 이 투자가 언제쯤 성과를 낼지 포터 씨가 이야기합니다. 끝에 질문 시간이 20분 있습니다. 미리 질문하고 싶으면 월요일까지 재무팀에 보내 주십시오. 공식 발표 전에는 이 숫자를 회사 밖에 알리지 말아 주십시오.",
      words: [["Third-quarter", "3분기의"], ["third-quarter results", "3분기 실적"], ["finance director", "재무 이사"], ["compared with", "~와 견주어"], ["because of", "~ 때문에(뒤에 명사)"], ["pay off", "성과를 내다, 들인 돈의 값을 하다"], ["would prefer to", "~하는 편이 좋다"], ["in advance", "미리"], ["official announcement", "공식 발표"]],
      q: [
        { q: "Why did profit fall?", o: ["The company spent money to grow.", "Demand for repairs was weak.", "Sales were lower than last year.", "The company closed two offices."], c: 0, k: "세부", why: "since we opened two new offices and hired forty people. 사무소와 사람을 늘린 것을 spent money to grow로 바꿔 말했습니다." },
        { q: "What are employees asked NOT to do?", o: ["Join the meeting online", "Ask questions before the meeting", "Share the numbers outside the company early", "Leave before the end"], c: 2, k: "세부", why: "Please do not share any of these figures outside the company before the official announcement. 여기서 figures는 숫자입니다." },
        { q: "The phrase \"pay off\" is closest in meaning to", o: ["be paid by the bank", "cost more money", "come to an end", "bring good results"], c: 3, k: "어휘", w: "pay off", why: "투자가 pay off한다는 말은 들인 돈만큼 성과가 난다는 뜻입니다. 빚을 다 갚는다는 뜻으로도 씁니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["Three Reports, Three Questions",
        "Financial reports can look difficult, but the three main ones answer simple questions.",
        "The income statement asks, \"Did we earn money?\" It begins with sales, takes away costs, and ends with profit or loss. It covers a period of time, such as a quarter or a year.",
        "The balance sheet asks, \"What do we have, and what do we owe?\" It is like a photograph taken on a single day. One side shows assets, such as cash, buildings, and money that customers have not paid yet. The other side shows debts and the owners' share. The two sides are always equal.",
        "The cash flow statement asks, \"Where did the money go?\" A company can report a profit and still have little cash, because a sale is usually recorded before the customer pays. This report shows the money that really came in and went out.",
        "No report is enough alone. A company with growing sales may look healthy on the income statement. But if the balance sheet shows that the money owed by customers is growing even faster, there may be a problem. The customers may be slow to pay, or the sales may not be as solid as they seem. Careful readers put the three reports side by side and look for numbers that do not fit together."],
      ko: "재무 보고서는 어려워 보이지만 주요한 셋은 간단한 질문에 답합니다. 손익계산서는 '돈을 벌었는가'를 묻습니다. 매출에서 시작해 비용을 빼고 이익이나 손실로 끝납니다. 분기나 한 해 같은 기간을 다룹니다. 재무상태표는 '무엇을 갖고 있고 무엇을 빚졌는가'를 묻습니다. 하루를 찍은 사진과 같습니다. 한쪽에는 현금, 건물, 고객에게 아직 받지 못한 돈 같은 자산이 있습니다. 다른 쪽에는 빚과 주주의 몫이 있습니다. 양쪽은 늘 같습니다. 현금흐름표는 '돈이 어디로 갔는가'를 묻습니다. 매출은 보통 고객이 돈을 내기 전에 적히므로, 이익을 내고도 현금이 거의 없을 수 있습니다. 이 보고서는 실제로 들어오고 나간 돈을 보여 줍니다. 하나만으로 충분한 보고서는 없습니다. 매출이 느는 회사는 손익계산서에서 건강해 보일 수 있습니다. 그런데 재무상태표에서 고객에게 받을 돈이 더 빨리 늘고 있다면 문제가 있을 수 있습니다. 고객이 돈을 늦게 내거나, 매출이 보기만큼 탄탄하지 않을 수 있습니다. 꼼꼼한 사람은 세 보고서를 나란히 놓고 서로 맞지 않는 숫자를 찾습니다.",
      words: [["income statement", "손익계산서. 일정 기간의 매출, 비용, 이익"], ["balance sheet", "재무상태표. 어느 하루의 자산, 부채, 자본"], ["cash flow statement", "현금흐름표. 실제로 들어오고 나간 돈"], ["takes away", "빼다"], ["such as", "~ 같은"], ["profit or loss", "이익이나 손실, 손익"], ["owners' share", "주주(주인)의 몫, 자본"], ["owed by", "~가 갚아야 할. money owed by customers = 고객에게 받을 돈(매출채권)"], ["side by side", "나란히"], ["look for", "~을 찾다"], ["fit together", "서로 들어맞다"]],
      q: [
        { q: "Which report is like a photograph of a single day?", o: ["The income statement", "The balance sheet", "The cash flow statement", "The sales report"], c: 1, k: "세부", why: "balance sheet(재무상태표)를 하루를 찍은 사진에 빗댔습니다. 손익계산서는 기간을 다룹니다." },
        { q: "Why can a profitable company have little cash?", o: ["Sales are recorded before customers pay.", "Its debts are always equal to its assets.", "Its reports are too difficult.", "It pays its owners too much."], c: 0, k: "세부", why: "a sale is usually recorded before the customer pays. 적는 때와 돈이 들어오는 때가 다릅니다." },
        { q: "According to the article, what may be a sign of a problem?", o: ["Sales and profit grow together.", "The two sides of the balance sheet are equal.", "Money owed by customers grows faster than sales.", "A company owns many buildings."], c: 2, k: "세부", why: "매출보다 받을 돈이 더 빨리 늘면 고객이 늦게 내거나 매출이 탄탄하지 않을 수 있습니다. 양쪽이 같은 것은 늘 그렇습니다." },
        { q: "What does the writer suggest?", o: ["Trusting the income statement most", "Asking customers to pay in cash", "Reading reports only once a year", "Comparing the three reports"], c: 3, k: "요지", why: "put the three reports side by side. 나란히 놓고 맞지 않는 숫자를 찾으라는 말입니다." }
      ]
    }
  },
  {
    id: "r5", topic: "금리와 개발",
    g: [
      { q: "____ of the roadwork, the bus arrived twenty minutes late.", o: ["Because", "Although", "While", "Since"], c: 0, k: "접속사와 전치사", why: "빈칸 뒤의 of까지 함께 봅니다. Because of + 명사 = ~ 때문에. 나머지는 뒤에 of가 붙지 않습니다.", ko: "도로 공사 때문에 버스가 20분 늦게 왔습니다." },
      { q: "The customers ____ orders were delayed received a discount.", o: ["who", "that", "whose", "which"], c: 2, k: "관계사", why: "고객의 주문이라는 뜻이고, 빈칸 뒤가 바로 명사 orders입니다. '~의' 자리에는 whose를 씁니다.", ko: "주문이 늦어진 고객은 할인을 받았습니다." },
      { q: "The building, which has 200 offices, ____ last year.", o: ["renovated", "was renovated", "has renovated", "renovating"], c: 1, k: "능동과 수동", why: "쉼표 사이를 빼면 The building ____ last year입니다. 건물은 고쳐지는 쪽이고 작년 일이니 was renovated입니다.", ko: "사무실이 200개인 그 건물은 작년에 새로 고쳤습니다." },
      { q: "This printer is not as ____ as the one in the main office.", o: ["fast", "faster", "fastest", "more fast"], c: 0, k: "비교", why: "as와 as 사이에는 -er를 붙이지 않은 원래 모양이 옵니다. not as fast as = ~만큼 빠르지 않다.", ko: "이 프린터는 본사 것만큼 빠르지 않습니다." },
      { q: "The staff worked late ____ the project could be finished on time.", o: ["due to", "in order to", "despite", "so that"], c: 3, k: "접속사와 전치사", why: "뒤에 the project could be, 주어와 동사가 왔으니 so that(~하도록)입니다. in order to 뒤에는 동사가 바로 오고, due to와 despite 뒤에는 명사가 옵니다.", ko: "직원들은 프로젝트를 제때 끝내려고 늦게까지 일했습니다." }
    ],
    a: {
      name: "은행 편지",
      p: ["Dear Ms. Carter,",
        "Thank you for applying for a business loan with Hillside Bank. We are pleased to inform you that your application for $80,000 has been approved.",
        "The loan will have a fixed interest rate of 5 percent and must be repaid within four years. The first payment will be due on August 1, and you may pay by automatic transfer from your business account. If you repay the full amount early, there is no additional charge.",
        "Before we can send the money, we need two documents: a copy of your shop's lease and proof of insurance. Please bring them to our Main Street branch by June 30. If we do not receive them by that date, the approval will expire and you will have to apply again.",
        "Sincerely,\nDaniel Ortiz\nLoan Officer"],
      ko: "힐사이드 은행에 사업 대출을 신청해 주셔서 감사합니다. 신청하신 8만 달러가 승인되었음을 알려 드립니다. 금리는 5% 고정이고 4년 안에 갚으셔야 합니다. 첫 납부일은 8월 1일이며 사업용 계좌에서 자동이체로 내실 수 있습니다. 전액을 일찍 갚으셔도 추가 비용은 없습니다. 돈을 보내 드리기 전에 가게 임대차계약서 사본과 보험 가입 증명 두 가지가 필요합니다. 6월 30일까지 메인 스트리트 지점으로 가져와 주십시오. 그날까지 받지 못하면 승인이 만료되어 다시 신청하셔야 합니다.",
      words: [["applying for", "~을 신청하는"], ["pleased to inform you", "알려 드리게 되어 기쁩니다(좋은 소식을 전하는 말)"], ["fixed interest rate", "고정 금리"], ["automatic transfer", "자동이체"], ["additional charge", "추가 비용"], ["proof of insurance", "보험 가입 증명"], ["have to", "~해야 한다"], ["Loan Officer", "대출 담당자"]],
      q: [
        { q: "Why did Mr. Ortiz write the letter?", o: ["To say that a loan was approved", "To ask for a late payment", "To offer a new bank account", "To explain why a loan was refused"], c: 0, k: "요지", why: "your application for $80,000 has been approved. We are pleased to inform you로 시작하면 좋은 소식입니다." },
        { q: "What is indicated about the loan?", o: ["Its interest rate may rise.", "It can be repaid early without a fee.", "It must be repaid within five years.", "It has already been sent."], c: 1, k: "세부", why: "If you repay the full amount early, there is no additional charge. 금리는 고정이고 기간은 4년입니다." },
        { q: "What must Ms. Carter do by June 30?", o: ["Make the first payment", "Open a business account", "Bring two documents to the bank", "Apply again"], c: 2, k: "세부", why: "임대차계약서 사본과 보험 증명을 지점으로 가져와야 합니다. 첫 납부는 8월 1일입니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["What Interest Rates Do to a New Building",
        "Most large buildings are built with borrowed money, so a change in interest rates can decide whether a project goes ahead.",
        "Consider a developer who borrows $20 million for two years. At 4 percent, the interest is about $800,000 a year. At 7 percent, it is about $1.4 million. The building, the land, and the workers are the same, but the developer now needs an extra $1.2 million over the two years. If the expected profit was small, the project may no longer make sense.",
        "Higher rates also affect buyers. When loans become expensive, fewer people can afford a new home or office, so units sell more slowly. The developer then has to keep the loan longer and pay even more interest. This is why a delay can be as harmful as a higher price.",
        "Developers have several ways to reduce the danger. They can use more of their own money, fix the interest rate in advance, or sell some units before construction begins. Each choice has a price. Using more of their own money, for example, leaves less for other projects.",
        "Lenders watch the same numbers from the other side. Before approving a loan, a careful bank asks not only what the building will be worth, but also what will happen if it sells six months late."],
      ko: "큰 건물은 대부분 빌린 돈으로 짓기 때문에 금리가 바뀌면 사업을 진행할지 말지가 갈릴 수 있습니다. 2천만 달러를 2년 동안 빌리는 시행사를 생각해 봅시다. 4%라면 이자는 한 해 80만 달러쯤입니다. 7%라면 140만 달러쯤입니다. 건물도 땅도 일하는 사람도 같은데 시행사는 2년 동안 120만 달러가 더 필요합니다. 기대한 이익이 작았다면 그 사업은 더는 수지가 맞지 않을 수 있습니다. 금리가 오르면 사는 사람도 영향을 받습니다. 대출이 비싸지면 새 집이나 사무실을 살 수 있는 사람이 줄어 분양이 더뎌집니다. 그러면 시행사는 대출을 더 오래 안고 이자를 더 내야 합니다. 늦어지는 것이 값이 오르는 것만큼 해로울 수 있는 까닭입니다. 시행사가 위험을 줄이는 방법은 몇 가지 있습니다. 자기 돈을 더 넣거나, 금리를 미리 고정하거나, 공사를 시작하기 전에 일부 호실을 팔 수 있습니다. 어느 쪽이든 대가가 있습니다. 예를 들어 자기 돈을 더 넣으면 다른 사업에 쓸 돈이 줄어듭니다. 돈을 빌려주는 쪽도 같은 숫자를 반대편에서 봅니다. 신중한 은행은 대출을 승인하기 전에 건물이 얼마짜리가 될지뿐 아니라 여섯 달 늦게 팔리면 어떻게 되는지도 묻습니다.",
      words: [["interest rates", "금리"], ["interest rate", "금리, 이자율"], ["goes ahead", "진행되다"], ["no longer", "더는 ~하지 않다"], ["make sense", "수지가 맞다, 이치에 맞다"], ["can afford", "(돈이 되어) 살 수 있다"], ["has to", "~해야 한다"], ["in advance", "미리"], ["for example", "예를 들어"], ["as harmful as", "~만큼 해로운"], ["not only", "~뿐 아니라(not only A but also B)"], ["but also", "~도(not only A but also B)"], ["be worth", "~의 값어치가 있다"]],
      q: [
        { q: "What is the article mainly about?", o: ["How to design a large building", "How to buy a new home", "How interest rates affect building projects", "How banks hire careful workers"], c: 2, k: "요지", why: "제목과 첫 문장이 요지입니다. 금리가 바뀌면 사업을 진행할지가 갈린다는 이야기입니다." },
        { q: "In the example, how much more interest is paid over two years at the higher rate?", o: ["$600,000", "$1.2 million", "$1.4 million", "$2.8 million"], c: 1, k: "세부", why: "한 해 차이가 60만 달러(140만 - 80만)이고 2년이면 120만 달러입니다. over the two years를 놓치지 마세요." },
        { q: "Why are slow sales a problem for the developer?", o: ["The building must be repaired.", "Workers ask for higher pay.", "The land becomes cheaper.", "The loan lasts longer and costs more interest."], c: 3, k: "추론", why: "분양이 더디면 has to keep the loan longer and pay even more interest. 대출을 오래 안을수록 이자가 늘어납니다." },
        { q: "What is a disadvantage of using more of a developer's own money?", o: ["There is less money for other projects.", "The interest rate goes up.", "The bank will not approve the loan.", "Units must be sold later."], c: 0, k: "세부", why: "leaves less for other projects. 앞 문장 Each choice has a price의 예입니다." }
      ]
    }
  },
  {
    id: "r6", topic: "공정과 지연",
    g: [
      { q: "The crew kept working ____ it was getting dark.", o: ["despite", "in spite of", "due to", "even though"], c: 3, k: "접속사와 전치사", why: "빈칸 뒤에 it was getting, 주어와 동사가 왔습니다. 문장을 잇는 말은 even though뿐입니다. despite, in spite of, due to 뒤에는 명사만 옵니다(despite the darkness).", ko: "날이 어두워지고 있었는데도 작업조는 일을 계속했습니다." },
      { q: "By the time the inspector arrived, the workers ____ the floor.", o: ["already clean", "had already cleaned", "have already cleaned", "are already cleaning"], c: 1, k: "시제", why: "검사관이 도착한 것(arrived)보다 먼저 끝난 일이라 had + 과거분사를 씁니다. By the time 뒤에 과거 문장이 오면, 그보다 앞선 일은 had cleaned 꼴로 말합니다.", ko: "검사관이 도착했을 때는 작업자들이 이미 바닥을 청소한 뒤였습니다." },
      { q: "The schedule was changed because of an ____ delay in the delivery.", o: ["unexpected", "expect", "unexpectedly", "expectation"], c: 0, k: "품사", why: "an과 명사 delay 사이라 명사를 꾸미는 형용사 unexpected가 옵니다. unexpectedly는 동사나 문장 전체를 꾸밉니다.", ko: "납품이 뜻밖에 늦어져 일정이 바뀌었습니다." },
      { q: "The manager suggested ____ the meeting until next week.", o: ["to postpone", "postpone", "postponing", "postponed"], c: 2, k: "동사 모양", why: "suggest 뒤에 동사가 오면 -ing를 씁니다(suggest postponing). recommend, consider, avoid도 같습니다. suggest to postpone이라고 하지 않습니다.", ko: "관리자는 회의를 다음 주로 미루자고 했습니다." },
      { q: "The number of complaints ____ fallen since last year.", o: ["have", "has", "are", "were"], c: 1, k: "주어와 동사", why: "주어는 complaints가 아니라 The number(수)입니다. 하나로 치므로 has입니다. A number of complaints(여러 건의 민원)라면 have를 씁니다.", ko: "민원 건수는 지난해부터 줄었습니다." }
    ],
    a: {
      name: "이메일",
      p: ["To: Helen Moore\nFrom: Daniel Cho, Hillside Construction\nSubject: Delay in the steel delivery", "Dear Ms. Moore,",
        "I am writing to inform you of a delay at the Fairview office site. The steel for the second floor was supposed to arrive on March 3, but the supplier now says it will be delivered on March 17. Without the steel, we cannot pour the concrete for that floor.",
        "To make up for lost time, we plan to move the electrical work on the first floor forward and add a second crew on Saturdays for one month. If the steel arrives on the new date, the building will still be finished by August 30, as stated in the contract. The extra labor will not change the contract price.",
        "I will send you an updated schedule by Friday. Please call me if you would like to discuss it.",
        "Sincerely,\nDaniel Cho"],
      ko: "페어뷰 사무소 현장의 지연을 알려 드립니다. 2층에 쓸 철골은 3월 3일에 오기로 되어 있었는데, 납품업체가 이제 3월 17일에 납품하겠다고 합니다. 철골이 없으면 그 층의 콘크리트를 칠 수 없습니다. 잃은 시간을 만회하려고 1층 전기 공사를 앞당기고, 한 달 동안 토요일에 작업조를 하나 더 넣을 계획입니다. 철골이 새 날짜에 오면 건물은 계약서에 적힌 대로 8월 30일까지 끝납니다. 추가 인건비 때문에 계약 금액이 바뀌지는 않습니다. 금요일까지 고친 일정표를 보내겠습니다. 상의하고 싶으시면 전화 주십시오.",
      words: [["I am writing to", "~하려고 글을 씁니다(편지 첫머리)"], ["inform you of", "~을 알려 드리다"], ["was supposed to", "~하기로 되어 있었다"], ["pour the concrete", "콘크리트를 치다(타설하다)"], ["make up for lost time", "잃은 시간을 만회하다. make up for = 모자란 것을 메우다"], ["as stated in", "~에 적힌 대로"], ["updated schedule", "고친 일정표"], ["would like to", "~하고 싶다(정중한 말)"]],
      q: [
        { q: "Why did Mr. Cho write the e-mail?", o: ["To report a late delivery and a new plan", "To ask for more money", "To cancel the contract", "To introduce a new supplier"], c: 0, k: "요지", why: "첫 문단에서 납품 지연을 알리고(inform you of a delay), 둘째 문단에서 만회 계획을 적었습니다. 돈을 더 달라는 말은 없고 계약 금액은 그대로라고 했습니다." },
        { q: "The phrase \"make up for lost time\" is closest in meaning to", o: ["explain why the work stopped", "pay workers for the hours they missed", "prepare a new contract", "recover the days that were lost"], c: 3, k: "어휘", w: "make up for lost time", why: "make up for는 모자란 것을 메운다는 말입니다. 잃은 시간을 메운다, 곧 늦어진 날짜를 되찾는다는 뜻입니다. make up에는 \"지어내다\"라는 뜻도 있지만 for lost time이 붙은 여기서는 맞지 않습니다. 뒤에 나오는 계획(전기 공사 앞당기기, 토요일 작업)이 실마리입니다." },
        { q: "What is suggested about the cost of the extra Saturday work?", o: ["The client will pay half of it.", "The builder will cover it.", "It will be added to the contract price.", "It has not been estimated yet."], c: 1, k: "추론", why: "The extra labor will not change the contract price. 토요일 작업에 돈이 더 들지만 발주자가 낼 금액은 그대로이니, 그 비용은 시공사가 떠안는다는 뜻입니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["The Tasks That Cannot Wait",
        "A building project is made up of hundreds of tasks. Some can be done at any time, but others must follow a fixed order. Walls cannot be painted before they are built, and a roof cannot be added before the walls are up.",
        "Planners look for the longest chain of tasks that depend on each other. This chain is called the critical path, and its length decides the earliest date on which the project can end. If a task on this path is three days late, the whole project is three days late.",
        "Tasks that are not on the critical path have some extra time, which planners call float. Suppose the garden can be finished at any time in the last two months. A delay of one week there does no harm. However, float is not free time. Once it is used up, that task joins the critical path, and the next delay will push back the final date.",
        "This is why good managers do not treat every delay in the same way. They first ask whether the late task is on the critical path. If it is, they may add workers or change the order of the work. If it is not, they check how much float remains. Spending money to speed up a task that has plenty of float is a common and expensive mistake."],
      ko: "건축 공사는 수백 가지 작업으로 이루어집니다. 아무 때나 해도 되는 작업도 있지만, 정해진 순서를 따라야 하는 작업도 있습니다. 벽을 세우기 전에 칠할 수 없고, 벽이 서기 전에 지붕을 올릴 수 없습니다. 공정을 짜는 사람은 서로 물려 있는 작업의 가장 긴 사슬을 찾습니다. 이 사슬을 주공정이라 하고, 그 길이가 공사를 끝낼 수 있는 가장 이른 날짜를 정합니다. 이 경로의 작업 하나가 사흘 늦으면 공사 전체가 사흘 늦습니다. 주공정에 있지 않은 작업에는 여유 시간이 있고, 이를 플로트라고 부릅니다. 조경은 마지막 두 달 안에 언제 끝내도 된다고 합시다. 거기서 한 주 늦어도 해가 없습니다. 하지만 플로트는 공짜 시간이 아닙니다. 다 써 버리면 그 작업도 주공정에 들어가고, 다음 지연은 준공일을 뒤로 밉니다. 그래서 좋은 관리자는 모든 지연을 똑같이 다루지 않습니다. 먼저 늦어진 작업이 주공정에 있는지 묻습니다. 그렇다면 사람을 더 넣거나 작업 순서를 바꿉니다. 아니라면 플로트가 얼마나 남았는지 확인합니다. 플로트가 넉넉한 작업을 앞당기려고 돈을 쓰는 것은 흔하고 비싼 실수입니다.",
      words: [["is made up of", "~로 이루어지다"], ["at any time", "아무 때나"], ["depend on each other", "서로 물려 있다, 서로에게 달려 있다"], ["critical path", "주공정(크리티컬 패스). 늦어지면 공사 전체가 늦어지는 작업의 줄"], ["float", "여유 시간(플로트). 늦어져도 끝나는 날짜에 영향이 없는 기간"], ["does no harm", "해가 없다"], ["used up", "다 써 버린"], ["push back", "뒤로 미루다"], ["final date", "끝나는 날짜, 준공일"], ["This is why", "그래서, 이것이 ~하는 까닭이다"], ["in the same way", "똑같이, 같은 방식으로"], ["speed up", "속도를 올리다, 앞당기다"], ["plenty of", "넉넉한, 많은"]],
      q: [
        { q: "What is the article mainly about?", o: ["How to hire good planners", "Why some delays matter more than others", "How to paint walls quickly", "Why gardens are finished last"], c: 1, k: "요지", why: "늦어진 작업이 주공정에 있느냐에 따라 공사 전체가 늦어지기도 하고 아무 해가 없기도 하다는 글입니다. 마지막 문단의 do not treat every delay in the same way가 요지입니다." },
        { q: "What decides the earliest date on which a project can end?", o: ["The number of workers", "The size of the budget", "The length of the critical path", "The amount of float"], c: 2, k: "세부", why: "its length decides the earliest date on which the project can end. its는 the critical path를 가리킵니다." },
        { q: "What happens when a task has used up all of its float?", o: ["Any further delay to it will delay the project.", "It is removed from the schedule.", "It becomes cheaper to finish.", "It no longer needs workers."], c: 0, k: "추론", why: "Once it is used up, that task joins the critical path, and the next delay will push back the final date. 여유를 다 쓰면 그다음 지연은 끝나는 날짜를 미룹니다." },
        { q: "According to the article, what is a common mistake?", o: ["Asking whether a task is on the critical path", "Changing the order of the work", "Checking how much float remains", "Paying to speed up a task that is not urgent"], c: 3, k: "세부", why: "Spending money to speed up a task that has plenty of float is a common and expensive mistake. 여유가 넉넉한, 곧 급하지 않은 작업에 돈을 쓰는 것이 실수입니다. 나머지 셋은 좋은 관리자가 하는 일입니다." }
      ]
    }
  },
  {
    id: "r7", topic: "현장 안전",
    g: [
      { q: "Workers must wear helmets ____ they are on the site.", o: ["during", "among", "while", "by"], c: 2, k: "접속사와 전치사", why: "뒤에 they are, 주어와 동사가 왔으니 while입니다. during 뒤에는 명사만 옵니다(during the work). 2회의 during the holiday와 견주어 보세요.", ko: "작업자는 현장에 있는 동안 안전모를 써야 합니다." },
      { q: "All visitors ____ to sign in at the front gate.", o: ["are required", "require", "requiring", "have required"], c: 0, k: "능동과 수동", why: "방문객은 요구하는 쪽이 아니라 요구받는 쪽이라 be + required입니다. be required to ~ = ~해야 한다.", ko: "모든 방문객은 정문에서 이름을 적어야 합니다." },
      { q: "This is the area ____ the accident happened last month.", o: ["which", "who", "what", "where"], c: 3, k: "관계사", why: "앞이 곳(area)이고 빈칸 뒤 문장(the accident happened)에 빠진 말이 없으니 where입니다. which를 쓰려면 in which가 되어야 합니다.", ko: "이곳이 지난달 사고가 난 구역입니다." },
      { q: "The workers were told to protect ____ from falling objects.", o: ["they", "themselves", "their", "them"], c: 1, k: "대명사", why: "지키는 사람과 지켜지는 사람이 같으면 -self를 씁니다. the workers가 자기 몸을 지키는 것이라 themselves입니다. them을 쓰면 다른 사람들을 가리키게 됩니다.", ko: "작업자들은 떨어지는 물건으로부터 몸을 지키라는 말을 들었습니다." },
      { q: "There was not ____ information about the new safety rules.", o: ["many", "few", "a few", "much"], c: 3, k: "수량", why: "information은 셀 수 없는 말이라 much를 씁니다. many, few, a few는 셀 수 있는 말(rules, reports) 앞에 옵니다.", ko: "새 안전 규칙에 관한 정보가 많지 않았습니다." }
    ],
    a: {
      name: "안전 공지",
      p: ["Safety Notice: Roof Work on the East Side",
        "Roof work on the east side of Hillside Tower will begin on Monday, June 7, and continue for about three weeks. During this period, materials will be lifted by crane every morning between 7 A.M. and 11 A.M.",
        "While the crane is working, nobody may walk through the marked area next to the east gate. Please use the north gate instead. Workers on the roof must wear a safety harness at all times and connect it to the safety line before they step onto the roof.",
        "Last year, most of the accidents on our sites happened when people were in a hurry and cut corners. No deadline is worth an injury. If you see a danger, stop the work and tell your team leader right away. Nobody will be punished for stopping work for safety reasons."],
      ko: "힐사이드 타워 동쪽 지붕 공사가 6월 7일 월요일에 시작되어 3주쯤 이어집니다. 이 기간에는 매일 아침 7시부터 11시 사이에 크레인으로 자재를 올립니다. 크레인이 움직이는 동안에는 동문 옆 표시 구역을 아무도 지나갈 수 없습니다. 북문을 이용해 주십시오. 지붕 위 작업자는 늘 안전대를 매고, 지붕에 올라서기 전에 안전줄에 걸어야 합니다. 지난해 우리 현장의 사고는 대부분 사람들이 서두르다 절차를 건너뛸 때 일어났습니다. 다치면서까지 지킬 마감은 없습니다. 위험을 보면 작업을 멈추고 바로 팀장에게 알리십시오. 안전 때문에 작업을 멈췄다고 불이익을 받는 사람은 없습니다.",
      words: [["next to", "~ 옆에"], ["safety harness", "안전대(추락을 막는 몸 벨트)"], ["at all times", "늘, 항상"], ["safety line", "안전줄(구명줄)"], ["step onto", "~에 올라서다"], ["in a hurry", "서둘러, 급하게"], ["cut corners", "절차를 건너뛰다, 대충 하다. 시간이나 돈을 아끼려고 해야 할 일을 빼먹는다는 뜻"], ["is worth", "~할 값어치가 있다"], ["right away", "바로, 즉시"]],
      q: [
        { q: "What should people do while the crane is working?", o: ["Use the east gate", "Stay on the roof", "Enter through the north gate", "Wait in the office"], c: 2, k: "세부", why: "nobody may walk through the marked area next to the east gate. Please use the north gate instead. 동문 옆은 막히니 북문으로 다니라는 말입니다." },
        { q: "The phrase \"cut corners\" is closest in meaning to", o: ["skipped steps to save time", "made materials shorter", "walked around the building", "reduced the number of workers"], c: 0, k: "어휘", w: "cut corners", why: "cut corners는 모퉁이를 가로질러 가듯 해야 할 절차를 빼먹는다는 말입니다. 앞의 in a hurry(서둘러)가 실마리입니다. 무엇을 자른다는 뜻이 아닙니다." },
        { q: "What is stated about people who stop work because of a danger?", o: ["They must finish the task first.", "They will lose pay for the day.", "They must write a report.", "They will not be punished."], c: 3, k: "세부", why: "Nobody will be punished for stopping work for safety reasons. 안전 때문에 멈춘 사람은 불이익이 없다고 했습니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["The Accident That Almost Happened",
        "A worker drops a hammer from the third floor. It lands one meter from a coworker, and nobody is hurt. Many companies would forget the event by lunch. Careful companies write it down, because it is a near miss: an accident that almost happened.",
        "In most cases, a serious accident is not the first sign of trouble. Before one person is badly hurt, there are usually many small injuries and even more near misses with the same cause. In this example, the cause may be a missing tool belt, a missing safety net, or a schedule that pushes people to hurry.",
        "Near misses are useful because they are free lessons. The company can fix the cause before anyone pays for it with an injury. The difficulty is that workers often do not report them. Some are afraid of being blamed. Others think that nothing happened, so there is nothing to report.",
        "Companies that want these reports make reporting easy and safe. A report takes one minute on a phone, and the worker's name is not required. Managers thank the people who report and share what was changed as a result. When workers see that a report leads to a new net and not to punishment, the number of reports goes up, and the number of injuries usually goes down."],
      ko: "작업자가 3층에서 망치를 떨어뜨립니다. 망치는 동료에게서 1미터 떨어진 곳에 떨어지고 아무도 다치지 않습니다. 많은 회사는 점심때쯤이면 이 일을 잊습니다. 꼼꼼한 회사는 적어 둡니다. 이것이 아차사고, 곧 일어날 뻔한 사고이기 때문입니다. 대개 큰 사고는 문제의 첫 조짐이 아닙니다. 한 사람이 크게 다치기 전에 같은 원인으로 작은 부상이 여러 번 있고, 아차사고는 그보다 더 많습니다. 이 예에서 원인은 공구 벨트가 없어서일 수도, 안전망이 없어서일 수도, 사람을 서두르게 하는 일정일 수도 있습니다. 아차사고는 공짜 수업이라 쓸모가 있습니다. 누가 다쳐서 값을 치르기 전에 원인을 고칠 수 있습니다. 어려운 점은 작업자가 잘 알리지 않는다는 것입니다. 책임을 물을까 봐 두려워하는 사람도 있고, 아무 일도 없었으니 알릴 것도 없다고 여기는 사람도 있습니다. 이런 보고를 받고 싶은 회사는 보고를 쉽고 안전하게 만듭니다. 전화기로 1분이면 되고 이름을 적지 않아도 됩니다. 관리자는 알린 사람에게 고맙다고 하고, 그 결과 무엇을 바꿨는지 알립니다. 보고가 처벌이 아니라 새 안전망으로 이어지는 것을 보면 보고는 늘고 부상은 대개 줄어듭니다.",
      words: [["write it down", "적어 두다"], ["near misses", "아차사고(여러 건)"], ["near miss", "아차사고. 사고가 날 뻔했지만 다친 사람은 없는 일"], ["In most cases", "대개"], ["sign of trouble", "문제의 조짐"], ["tool belt", "공구 벨트"], ["safety net", "안전망(추락 방지망)"], ["pays for it", "그 값을 치르다"], ["are afraid of", "~을 두려워하다"], ["as a result", "그 결과"], ["leads to", "~로 이어지다"], ["goes up", "늘다, 오르다"], ["goes down", "줄다, 내리다"]],
      q: [
        { q: "What is a \"near miss\"?", o: ["A small injury", "An accident that almost happened", "A tool that is missing", "A late report"], c: 1, k: "세부", why: "첫 문단 끝에서 a near miss: an accident that almost happened라고 풀어 주었습니다. 아무도 다치지 않았으니 small injury는 아닙니다." },
        { q: "According to the article, why are near misses useful?", o: ["They show which workers are careless.", "They reduce the cost of tools.", "They make schedules shorter.", "They let a company fix a cause before someone is hurt."], c: 3, k: "세부", why: "they are free lessons. The company can fix the cause before anyone pays for it with an injury. 누가 다치기 전에 원인을 고칠 수 있다는 말입니다." },
        { q: "Why do some workers not report near misses?", o: ["They fear being blamed.", "They are paid for each report.", "Reports take too long to read.", "Managers already know about them."], c: 0, k: "세부", why: "Some are afraid of being blamed. are afraid of를 fear로 바꿔 말했습니다." },
        { q: "What will most likely happen when reporting is made easy and safe?", o: ["Workers will be punished more often.", "Fewer reports will be written.", "More reports and fewer injuries will follow.", "Every report will need a name."], c: 2, k: "추론", why: "마지막 문장에서 보고 건수는 늘고(goes up) 부상 건수는 대개 준다고(goes down) 했습니다." }
      ]
    }
  },
  {
    id: "r8", topic: "하자와 보증",
    g: [
      { q: "____ two repairs, the door still does not close properly.", o: ["Although", "Despite", "Even though", "However"], c: 1, k: "접속사와 전치사", why: "빈칸 뒤가 two repairs, 명사뿐이라 Despite입니다. Although와 Even though 뒤에는 주어와 동사가 와야 합니다(Although it was repaired twice).", ko: "두 번이나 고쳤는데도 문이 여전히 제대로 닫히지 않습니다." },
      { q: "The warranty ____ next month, so please call us before then.", o: ["expired", "has expired", "expiring", "expires"], c: 3, k: "시제", why: "next month, 앞으로의 일입니다. 정해진 일정은 현재형으로도 말합니다(The train leaves at six). expired와 has expired는 이미 끝났다는 뜻이라 next month와 맞지 않습니다.", ko: "보증이 다음 달에 끝나니 그 전에 전화 주십시오." },
      { q: "Customers ____ in the new service plan should call this number.", o: ["interest", "interesting", "interested", "interests"], c: 2, k: "분사", why: "문장의 동사는 should call입니다. 빈칸은 customers를 꾸미는 말이고, 사람이 관심을 느끼는 쪽이면 interested입니다. interesting은 관심을 끄는 물건이나 일에 씁니다.", ko: "새 서비스 상품에 관심 있는 고객은 이 번호로 전화하십시오." },
      { q: "Of all the defects reported this year, this one is the ____.", o: ["most serious", "serious", "more serious", "seriously"], c: 0, k: "비교", why: "Of all ~(~ 가운데)이 있고 앞에 the가 있으니 최상급입니다. the most serious = 가장 심각한. more serious는 둘을 견줄 때 씁니다.", ko: "올해 접수된 하자 가운데 이것이 가장 심각합니다." },
      { q: "The technician will arrive ____ 2 P.M. and 4 P.M.", o: ["among", "from", "between", "during"], c: 2, k: "전치사", why: "between A and B = A와 B 사이에. from을 쓰면 뒤가 to가 됩니다(from 2 P.M. to 4 P.M.). among은 셋 이상 사이에 씁니다.", ko: "기술자는 오후 2시에서 4시 사이에 도착합니다." }
    ],
    a: {
      name: "고객 편지",
      p: ["Dear Ms. Carter,",
        "Thank you for your letter of April 5 about the water leak under your kitchen window. Our records show that you moved in two years ago, so your apartment is still covered by our three-year warranty on windows and outside walls.",
        "A technician will visit you on Tuesday, April 13, between 2 P.M. and 4 P.M. to find the cause. If the leak comes from a defect in our work or materials, we will repair it at no charge. Please note that the warranty does not cover normal wear and tear, such as marks on the floor, or damage caused by changes that the owner has made.",
        "If Tuesday is not convenient, please call our service center by Friday to choose another date.",
        "Sincerely,\nMark Evans\nCustomer Service, Hillside Homes"],
      ko: "주방 창문 아래 누수를 알려 주신 4월 5일 편지 잘 받았습니다. 기록을 보니 2년 전에 입주하셔서, 창문과 외벽에 적용되는 3년 보증 기간 안에 있습니다. 기술자가 4월 13일 화요일 오후 2시에서 4시 사이에 방문해 원인을 찾겠습니다. 누수가 저희 시공이나 자재의 하자에서 비롯됐다면 무상으로 고쳐 드립니다. 다만 바닥의 자국 같은 통상적인 마모, 그리고 소유자가 고친 부분 때문에 생긴 손상은 보증 대상이 아닙니다. 화요일이 어려우시면 금요일까지 서비스 센터에 전화해 다른 날짜를 정해 주십시오.",
      words: [["moved in", "입주하다, 이사 오다"], ["is still covered by", "아직 ~의 적용을 받다"], ["three-year warranty", "3년 보증"], ["at no charge", "무상으로, 돈을 받지 않고"], ["Please note that", "~을 알아 두십시오"], ["wear and tear", "(오래 써서 생기는) 통상적인 마모. 하자나 사고가 아니라 쓰다 보면 생기는 닳음"], ["such as", "~ 같은"], ["caused by", "~ 때문에 생긴"], ["service center", "서비스 센터"], ["Customer Service", "고객 서비스(부서)"]],
      q: [
        { q: "What is indicated about the apartment?", o: ["It was sold last month.", "It is still under warranty.", "It is more than three years old.", "It has new windows."], c: 1, k: "세부", why: "your apartment is still covered by our three-year warranty. 입주한 지 2년이라 3년 보증 기간 안입니다. be covered by a warranty를 be under warranty로 바꿔 말했습니다." },
        { q: "The phrase \"wear and tear\" is closest in meaning to", o: ["clothes worn by workers", "a mistake made by the builder", "damage from ordinary use over time", "a crack caused by an accident"], c: 2, k: "어휘", w: "wear and tear", why: "wear는 닳다, tear는 찢어지다입니다. 둘을 묶어 \"쓰다 보면 저절로 생기는 닳음\"을 뜻합니다. 앞의 normal(통상적인)과 뒤의 예(바닥의 자국)가 실마리입니다. 시공사 잘못이 아니라서 보증에서 빠집니다." },
        { q: "What should Ms. Carter do if she cannot be home on Tuesday?", o: ["Call the service center by Friday", "Write another letter", "Wait for the technician to call", "Visit the office in person"], c: 0, k: "세부", why: "If Tuesday is not convenient, please call our service center by Friday. not convenient(형편이 안 되는)를 cannot be home으로 바꿔 물었습니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["After the Keys Are Handed Over",
        "A builder's job does not end on the day the client receives the keys. Most construction contracts include a warranty period, often one or two years, during which the builder must come back and fix defects at its own cost.",
        "To make sure this happens, the client usually keeps part of the payment. For example, the client may hold back 5 percent of the contract price until the warranty period ends. The builder gets this money only after the defects have been repaired. In some contracts, the builder provides a bank guarantee instead, so that it can be paid in full earlier.",
        "Not every problem is a defect. A defect is work that does not match the drawings or the agreed quality, such as a roof that leaks or a door that does not close. Damage caused by the owner's own use is different. If the owner blocks a drain and water enters the basement, the builder is not responsible.",
        "Disagreements are common because the cause is not always clear. A crack in a wall may come from poor work or from heavy equipment that the owner installed later. For this reason, both sides should inspect the building together before the keys change hands and write down its condition, with photographs. A clear record on the first day prevents many arguments in the second year."],
      ko: "시공사의 일은 발주자가 열쇠를 받는 날 끝나지 않습니다. 건설 계약에는 대개 하자보증 기간이 있고, 흔히 1~2년입니다. 이 기간에 시공사는 다시 와서 자기 비용으로 하자를 고쳐야 합니다. 이것을 확실히 하려고 발주자는 보통 대금의 일부를 남겨 둡니다. 예를 들어 보증 기간이 끝날 때까지 계약 금액의 5%를 주지 않고 둘 수 있습니다. 시공사는 하자를 고친 뒤에야 이 돈을 받습니다. 어떤 계약에서는 시공사가 대금을 일찍 다 받으려고 은행 보증서를 대신 냅니다. 모든 문제가 하자는 아닙니다. 하자는 도면이나 약속한 품질과 맞지 않는 시공입니다. 비가 새는 지붕이나 닫히지 않는 문이 그 예입니다. 소유자가 쓰다가 생긴 손상은 다릅니다. 소유자가 배수구를 막아 지하실에 물이 들어왔다면 시공사 책임이 아닙니다. 원인이 늘 분명하지는 않아서 다툼이 잦습니다. 벽의 균열은 부실한 시공에서 올 수도 있고, 소유자가 나중에 들인 무거운 장비에서 올 수도 있습니다. 그래서 열쇠가 넘어가기 전에 양쪽이 함께 건물을 점검하고 상태를 사진과 함께 적어 두어야 합니다. 첫날의 분명한 기록이 2년째의 많은 다툼을 막습니다.",
      words: [["Handed Over", "넘겨주다(hand over)"], ["warranty period", "하자보증 기간"], ["at its own cost", "자기 비용으로"], ["make sure", "확실히 하다"], ["For example", "예를 들어"], ["hold back", "주지 않고 남겨 두다(유보하다)"], ["bank guarantee", "은행 보증서"], ["in full", "전액, 남김없이"], ["such as", "~ 같은"], ["caused by", "~ 때문에 생긴"], ["come from", "~에서 비롯되다"], ["For this reason", "이런 이유로"], ["change hands", "주인이 바뀌다, 넘어가다"], ["write down", "적어 두다"]],
      q: [
        { q: "What is the article mainly about?", o: ["How builders choose a bank", "Why roofs often leak", "How to take good photographs", "How defects are handled after a building is finished"], c: 3, k: "요지", why: "첫 문장이 요지입니다. 열쇠를 넘긴 뒤에도 시공사의 일이 끝나지 않는다고 했고, 이어서 보증 기간, 남겨 두는 돈, 하자의 뜻, 다툼을 막는 법을 다룹니다." },
        { q: "Why does a client keep part of the payment?", o: ["To make sure the builder repairs defects", "To pay for the keys", "To buy insurance", "To lower the contract price"], c: 0, k: "세부", why: "To make sure this happens, the client usually keeps part of the payment. this는 앞 문장의 \"다시 와서 하자를 고치는 일\"입니다." },
        { q: "Which problem is NOT the builder's responsibility?", o: ["A roof that leaks", "A door that does not close", "Water damage from a drain the owner blocked", "Work that does not match the drawings"], c: 2, k: "세부", why: "If the owner blocks a drain and water enters the basement, the builder is not responsible. 나머지 셋은 도면이나 약속한 품질과 맞지 않는 시공, 곧 하자입니다." },
        { q: "What does the writer recommend?", o: ["Keeping the full payment for two years", "Recording the building's condition before it is handed over", "Installing heavy equipment early", "Hiring a second builder"], c: 1, k: "세부", why: "both sides should inspect the building together before the keys change hands and write down its condition. 넘겨받기 전에 건물 상태를 함께 기록하라는 말입니다." }
      ]
    }
  },
  {
    id: "r9", topic: "환율과 자재값",
    g: [
      { q: "The price will not change ____ the exchange rate moves by more than five percent.", o: ["without", "unless", "besides", "despite"], c: 1, k: "접속사와 전치사", why: "뒤에 the exchange rate moves, 주어와 동사가 왔으니 접속사 unless(~하지 않는 한)입니다. without, besides, despite 뒤에는 명사만 옵니다(without a change in the rate).", ko: "환율이 5퍼센트 넘게 움직이지 않는 한 가격은 바뀌지 않습니다." },
      { q: "Copper prices ____ by 20 percent since January.", o: ["rise", "rose", "are rising", "have risen"], c: 3, k: "시제", why: "since January(1월부터 지금까지)가 있으니 have + 과거분사입니다. rose는 last year처럼 끝난 때와 씁니다.", ko: "구리 가격은 1월부터 20퍼센트 올랐습니다." },
      { q: "The company made a ____ decision to buy materials early.", o: ["wise", "wisely", "wisdom", "wisest"], c: 0, k: "품사", why: "a와 명사 decision 사이라 형용사 wise입니다. wisest는 최상급이라 앞에 the가 와야 합니다.", ko: "그 회사는 자재를 일찍 사는 현명한 결정을 내렸습니다." },
      { q: "The supplier agreed ____ the price for six months.", o: ["keeping", "keep", "to keep", "kept"], c: 2, k: "동사 모양", why: "agree 뒤에는 to + 동사가 옵니다. decide, plan, promise, offer도 같습니다. 6회의 suggest + -ing와 견주어 보세요.", ko: "납품업체는 여섯 달 동안 가격을 유지하기로 했습니다." },
      { q: "Material costs account ____ about half of the total budget.", o: ["to", "with", "of", "for"], c: 3, k: "전치사", why: "account for = (비율을) 차지하다. 한 덩어리로 익힙니다. account for 30 percent of sales처럼 씁니다.", ko: "자재비가 전체 예산의 절반쯤을 차지합니다." }
    ],
    a: {
      name: "가격 인상 안내",
      p: ["To: Laura Bennett, Purchasing Manager\nFrom: James Porter, Porter Steel Supply\nSubject: Price change from July 1", "Dear Ms. Bennett,",
        "I am writing to let you know that the prices of our imported steel products will rise by 6 percent on July 1. Our costs have gone up for two reasons. The exchange rate has moved against us since January, and shipping companies have raised their fees.",
        "Orders that we receive by June 20 will be filled at the current prices, as long as delivery is taken before the end of August. If you would like to lock in a price for a longer period, we can offer a six-month contract at 4 percent above the current prices.",
        "We have delayed this increase for as long as we could. Please contact me if you would like to discuss your orders.",
        "Sincerely,\nJames Porter"],
      ko: "7월 1일부터 저희 수입 철강 제품 가격이 6% 오른다는 것을 알려 드립니다. 원가가 오른 이유는 두 가지입니다. 1월부터 환율이 저희에게 불리하게 움직였고, 해운사가 운임을 올렸습니다. 6월 20일까지 받은 주문은 8월 말 전에 물건을 받아 가시는 조건으로 지금 가격에 납품합니다. 더 긴 기간 동안 가격을 묶어 두고 싶으시면 지금 가격보다 4% 높은 값으로 6개월 계약을 해 드릴 수 있습니다. 이번 인상은 미룰 수 있는 데까지 미뤘습니다. 주문을 상의하고 싶으시면 연락 주십시오.",
      words: [["I am writing to", "~하려고 글을 씁니다(편지 첫머리)"], ["let you know", "알려 드리다"], ["gone up", "오르다(go up)"], ["exchange rate", "환율"], ["moved against us", "우리에게 불리하게 움직였다"], ["be filled", "fill an order = 주문대로 납품하다"], ["as long as", "~하는 한, ~라는 조건으로. for as long as we could = 할 수 있는 데까지 오래"], ["delivery is taken", "take delivery = 물건을 받다(인수하다)"], ["lock in a price", "가격을 묶어 두다. 앞으로 바뀌지 않게 미리 정해 둔다는 뜻"], ["six-month contract", "6개월 계약"], ["would like to", "~하고 싶다(정중한 말)"]],
      q: [
        { q: "What is one reason for the price increase?", o: ["A new tax", "Higher shipping fees", "A shortage of workers", "A fire at a factory"], c: 1, k: "세부", why: "shipping companies have raised their fees. 이유 둘은 환율과 해운 운임입니다." },
        { q: "How can a customer buy at the current prices?", o: ["By signing a six-month contract", "By paying in advance", "By ordering more than last year", "By ordering by June 20 and taking delivery before the end of August"], c: 3, k: "세부", why: "Orders that we receive by June 20 will be filled at the current prices, as long as delivery is taken before the end of August. 조건이 둘입니다. 6개월 계약은 지금 가격보다 4% 비쌉니다." },
        { q: "The phrase \"lock in a price\" is closest in meaning to", o: ["fix a price so that it will not change", "keep a price secret", "pay a price in cash", "compare a price with others"], c: 0, k: "어휘", w: "lock in a price", why: "lock은 자물쇠로 잠그다입니다. 가격을 잠가 둔다, 곧 앞으로 오르더라도 바뀌지 않게 지금 정해 둔다는 뜻입니다. for a longer period(더 긴 기간 동안)가 실마리입니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["When the Currency Falls, Who Pays?",
        "Many building materials cross a border before they reach a site. Copper, wood, and elevator parts are often priced in dollars. When the local currency falls against the dollar, the same materials cost more, even if their dollar price has not changed.",
        "Take a builder whose imported materials cost $1 million. If the dollar becomes 10 percent more expensive between the bid and the order, the builder needs 10 percent more local money for the same materials. If the planned profit on the job was smaller than that extra amount, the profit is gone.",
        "Builders protect themselves in three main ways. First, they can buy early and store the materials, although storage costs money and space. Second, they can agree with a bank on a fixed exchange rate for a future date. The bank charges a fee, but the builder knows the cost in advance. Third, they can add a clause to the contract that lets the price move when the exchange rate changes by more than a set amount.",
        "Each method moves the risk to someone else, who will want to be paid for carrying it. A client who refuses any price clause may simply receive higher bids, because every bidder adds a margin for the unknown. The real question is not how to remove the risk, but who can carry it at the lowest cost."],
      ko: "많은 건축 자재는 현장에 닿기 전에 국경을 넘습니다. 구리, 목재, 엘리베이터 부품은 흔히 달러로 값이 매겨집니다. 자국 통화가 달러에 견주어 떨어지면, 달러 가격이 그대로여도 같은 자재가 더 비싸집니다. 수입 자재비가 100만 달러인 시공사를 봅시다. 입찰과 주문 사이에 달러가 10% 비싸지면, 같은 자재를 사는 데 자국 돈이 10% 더 듭니다. 그 공사에서 계획한 이익이 이 추가 금액보다 작았다면 이익은 사라집니다. 시공사가 스스로를 지키는 방법은 크게 세 가지입니다. 첫째, 일찍 사서 쌓아 둘 수 있습니다. 다만 보관에는 돈과 자리가 듭니다. 둘째, 앞날의 환율을 은행과 미리 정해 둘 수 있습니다. 은행은 수수료를 받지만 시공사는 비용을 미리 알게 됩니다. 셋째, 환율이 정해진 폭보다 크게 바뀌면 가격을 조정할 수 있다는 조항을 계약에 넣을 수 있습니다. 어느 방법이든 위험을 다른 누군가에게 넘기는 것이고, 그쪽은 위험을 지는 값을 받으려 합니다. 가격 조정 조항을 모두 거절하는 발주자는 더 높은 입찰가를 받게 될 수 있습니다. 입찰자마다 모르는 일에 대비해 여유분을 얹기 때문입니다. 따져야 할 것은 위험을 어떻게 없애느냐가 아니라, 누가 가장 싼 값에 위험을 질 수 있느냐입니다.",
      words: [["priced in dollars", "달러로 값이 매겨진"], ["local currency", "자국 통화, 그 나라 돈"], ["falls against", "~에 견주어 (값이) 떨어지다"], ["even if", "~이더라도"], ["local money", "자국 돈"], ["is gone", "사라지다"], ["exchange rate", "환율"], ["in advance", "미리"], ["set amount", "정해진 금액(폭)"], ["someone else", "다른 누군가"], ["price clause", "가격 조정 조항"], ["margin for the unknown", "모르는 일에 대비한 여유분"]],
      q: [
        { q: "What is the article mainly about?", o: ["How to import copper", "Why banks charge fees", "How builders deal with exchange-rate risk", "Why bids are always too high"], c: 2, k: "요지", why: "환율 때문에 자재값이 오르는 까닭을 설명하고, 시공사가 그 위험에 대비하는 세 가지 방법과 누가 위험을 질지를 다룹니다." },
        { q: "Why can imported materials cost more when their dollar price is the same?", o: ["The local currency has fallen.", "The supplier has changed.", "The quality has improved.", "The tax rate has changed."], c: 0, k: "세부", why: "When the local currency falls against the dollar, the same materials cost more, even if their dollar price has not changed. 같은 달러를 사는 데 자국 돈이 더 들기 때문입니다." },
        { q: "What is a disadvantage of buying materials early?", o: ["The bank charges a fee.", "Storage costs money and space.", "The client may refuse.", "The materials may be priced in dollars."], c: 1, k: "세부", why: "they can buy early and store the materials, although storage costs money and space. 수수료를 받는 것은 은행과 환율을 정해 두는 둘째 방법입니다." },
        { q: "What may happen if a client refuses any price clause?", o: ["The exchange rate will stop moving.", "The bank will pay the difference.", "Builders will store less material.", "Bidders may raise their prices to cover the risk."], c: 3, k: "추론", why: "A client who refuses any price clause may simply receive higher bids, because every bidder adds a margin for the unknown. 입찰자가 위험 몫을 값에 얹는다는 말입니다." }
      ]
    }
  },
  {
    id: "r10", topic: "협상과 회의",
    g: [
      { q: "____ of lowering the price, the supplier offered free delivery.", o: ["Rather", "Although", "Instead", "Despite"], c: 2, k: "접속사와 전치사", why: "빈칸 뒤에 of가 있습니다. instead of + 명사(-ing) = ~하는 대신. Although 뒤에는 주어와 동사가 오고, Despite 뒤에는 of 없이 바로 명사가 옵니다. Rather는 rather than으로 씁니다.", ko: "납품업체는 가격을 내리는 대신 무료 배송을 제안했습니다." },
      { q: "The two companies ____ an agreement last Friday.", o: ["reach", "reached", "have reached", "will reach"], c: 1, k: "시제", why: "last Friday처럼 끝난 때가 있으면 과거형입니다. have reached는 since, already처럼 지금까지 이어지는 말과 쓰고, last Friday와는 함께 쓰지 않습니다. 9회의 since January와 견주어 보세요.", ko: "두 회사는 지난 금요일에 합의에 이르렀습니다." },
      { q: "Both sides want to avoid ____ time in long meetings.", o: ["wasting", "waste", "to waste", "wasted"], c: 0, k: "동사 모양", why: "avoid 뒤에는 -ing가 옵니다. suggest, consider, finish도 같습니다.", ko: "양쪽 모두 긴 회의로 시간을 낭비하지 않으려 합니다." },
      { q: "We had the contract ____ by a lawyer before signing.", o: ["check", "checking", "to check", "checked"], c: 3, k: "분사", why: "have + 물건 + 과거분사 = (남에게 맡겨) ~되게 하다. 계약서는 검토되는 쪽이라 checked입니다. I had my car repaired와 같은 모양입니다.", ko: "서명하기 전에 변호사에게 계약서를 검토받았습니다." },
      { q: "The talks ended ____, and both sides were satisfied.", o: ["success", "successful", "successfully", "succeed"], c: 2, k: "품사", why: "동사 ended를 꾸미는 자리라 부사 successfully입니다. The talks ended로 문장이 이미 갖춰졌으니 남는 자리는 부사입니다.", ko: "협상은 잘 끝났고 양쪽 모두 만족했습니다." }
    ],
    a: {
      name: "회의 요약",
      p: ["To: Project team\nFrom: Susan Reed\nSubject: Summary of the meeting with Grant Supply",
        "Here is a summary of our meeting with Grant Supply on Tuesday.",
        "We asked for a 10 percent discount on the window order. Mr. Grant refused, and for a while it seemed that we might have to walk away. In the end, we met halfway. Grant Supply will reduce the price by 5 percent, and we will pay within 30 days, not 60.",
        "Two points are still open. First, Grant Supply wants to deliver all the windows in one shipment, but we asked for three because we have little storage space. Second, we have not agreed on who pays if a window breaks on the way to the site.",
        "Mr. Grant will send a written offer by Monday. Please read it carefully before our next meeting on Thursday at 10 A.M."],
      ko: "화요일에 그랜트 서플라이와 한 회의를 요약합니다. 우리는 창호 주문에 10% 할인을 요청했습니다. 그랜트 씨가 거절해서 한동안은 협상을 접어야 할 것처럼 보였습니다. 결국 서로 한 발씩 물러섰습니다. 그랜트 서플라이는 가격을 5% 내리고, 우리는 60일이 아닌 30일 안에 대금을 주기로 했습니다. 두 가지는 아직 정해지지 않았습니다. 첫째, 그랜트 서플라이는 창호를 한 번에 다 납품하고 싶어 하지만, 우리는 보관할 자리가 적어 세 번에 나눠 달라고 했습니다. 둘째, 현장으로 오는 길에 창호가 깨지면 누가 부담할지 합의하지 못했습니다. 그랜트 씨가 월요일까지 서면 제안을 보냅니다. 목요일 오전 10시 다음 회의 전에 꼼꼼히 읽어 주십시오.",
      words: [["Here is", "여기 ~이 있습니다, ~을 보냅니다"], ["asked for", "~을 요청하다"], ["for a while", "한동안"], ["walk away", "(협상을) 그만두고 떠나다"], ["In the end", "결국"], ["met halfway", "서로 조금씩 양보해 중간에서 합의하다(meet halfway)"], ["are still open", "아직 정해지지 않았다"], ["storage space", "보관할 자리"], ["agreed on", "~에 합의하다"], ["on the way to", "~로 가는 길에"], ["written offer", "서면 제안"]],
      q: [
        { q: "What did Grant Supply agree to do?", o: ["Lower the price by 10 percent", "Lower the price by 5 percent", "Deliver in three shipments", "Pay for broken windows"], c: 1, k: "세부", why: "Grant Supply will reduce the price by 5 percent. 10%는 우리가 처음 요청한 폭이고, 나눠 납품하는 것과 파손 부담은 아직 정해지지 않았습니다." },
        { q: "The phrase \"met halfway\" is closest in meaning to", o: ["stopped the meeting in the middle", "traveled the same distance", "each gave up part of what it wanted", "agreed to meet again"], c: 2, k: "어휘", w: "met halfway", why: "meet halfway는 길 한가운데서 만나듯 양쪽이 조금씩 양보한다는 말입니다. 바로 뒤 문장에서 한쪽은 값을 5% 내리고 다른 쪽은 돈을 빨리 주기로 한 것이 그 내용입니다." },
        { q: "What has NOT been decided yet?", o: ["The size of the discount", "When payment is due", "The time of the next meeting", "Who pays for damage during delivery"], c: 3, k: "세부", why: "Two points are still open. 납품 횟수와, 오는 길에 깨지면 누가 내는지가 남았습니다. 할인 폭(5%), 지급 기한(30일), 다음 회의(목요일 10시)는 정해졌습니다." }
      ]
    },
    b: {
      name: "비즈니스 글",
      p: ["Before You Sit Down at the Table",
        "Many people think that a negotiation is won at the table by the person who talks best. In fact, most of the work is done before the meeting begins.",
        "The first step is to know what you will do if there is no deal. Suppose you are buying a truck, and another seller has offered the same model for $50,000. That offer is your best alternative. You should not pay more than that, and you can leave calmly if the price stays higher. A buyer with no alternative has to accept almost anything.",
        "The second step is to guess the other side's alternative. A seller who has three other buyers will not move much. A seller whose truck has sat unsold for six months may be more flexible than the first price suggests.",
        "The third step is to look for things that are cheap for one side and valuable to the other. Early payment may matter a great deal to a small seller, while a longer warranty may matter more to the buyer. When each side gives what costs it little, both can come out ahead.",
        "Finally, write down your limit before the meeting, and do not change it without a real reason. People who decide their limit during the talks usually decide under pressure, and they often regret it."],
      ko: "협상은 말을 가장 잘하는 사람이 협상 자리에서 이긴다고 생각하는 사람이 많습니다. 사실 일의 대부분은 회의가 시작되기 전에 끝납니다. 첫 단계는 거래가 깨지면 무엇을 할지 아는 것입니다. 트럭을 사려는데 다른 판매자가 같은 모델을 5만 달러에 주겠다고 했다고 합시다. 그 제안이 가장 좋은 대안입니다. 그보다 더 주어서는 안 되고, 값이 그 위에 머물면 차분히 자리를 떠도 됩니다. 대안이 없는 구매자는 거의 무엇이든 받아들여야 합니다. 둘째 단계는 상대의 대안을 짐작하는 것입니다. 다른 구매자가 셋이나 있는 판매자는 별로 움직이지 않습니다. 트럭이 여섯 달째 안 팔린 판매자는 처음 부른 값이 보여 주는 것보다 유연할 수 있습니다. 셋째 단계는 한쪽에는 싸고 다른 쪽에는 값진 것을 찾는 것입니다. 작은 판매자에게는 빠른 지급이 아주 중요할 수 있고, 구매자에게는 긴 보증이 더 중요할 수 있습니다. 서로 자기에게 부담이 적은 것을 내주면 양쪽 모두 이득을 봅니다. 끝으로, 회의 전에 한계선을 적어 두고 진짜 이유 없이 바꾸지 마십시오. 협상 도중에 한계를 정하는 사람은 대개 압박 속에서 정하고, 흔히 후회합니다.",
      words: [["Sit Down", "앉다"], ["at the table", "협상 자리에서"], ["In fact", "사실은"], ["no deal", "거래(합의)가 없음"], ["best alternative", "가장 좋은 대안. 이 거래가 안 될 때 택할 다른 길"], ["has to", "~해야 한다"], ["sat unsold", "팔리지 않은 채 있었다"], ["look for", "~을 찾다"], ["a great deal", "아주 많이"], ["come out ahead", "이득을 보다"], ["write down", "적어 두다"], ["under pressure", "압박을 받는 상태에서"]],
      q: [
        { q: "What is the main point of the article?", o: ["Good talkers always win.", "Trucks are hard to sell.", "Preparation matters more than talking.", "Sellers should never lower prices."], c: 2, k: "요지", why: "첫 문단의 most of the work is done before the meeting begins가 요지이고, 뒤에 나오는 단계가 모두 회의 전에 할 준비입니다." },
        { q: "In the truck example, what is the buyer's best alternative?", o: ["Another seller's offer of $50,000", "Paying more than $50,000", "Waiting six months", "Buying a different model"], c: 0, k: "세부", why: "another seller has offered the same model for $50,000. That offer is your best alternative. 이 거래가 안 되면 택할 다른 길이 대안입니다." },
        { q: "Why might a seller be more flexible than the first price suggests?", o: ["The seller has three other buyers.", "The seller offers a long warranty.", "The seller wants early delivery.", "The seller has had trouble finding a buyer."], c: 3, k: "추론", why: "whose truck has sat unsold for six months. 여섯 달째 안 팔렸다는 것은 살 사람을 못 찾았다는 뜻이고, 그런 판매자는 값을 내릴 여지가 큽니다." },
        { q: "Why should you write down your limit before the meeting?", o: ["To show it to the other side", "To avoid deciding under pressure", "To make the meeting shorter", "To change it more easily"], c: 1, k: "세부", why: "People who decide their limit during the talks usually decide under pressure. 자리에서 정하면 압박 속에서 정하게 되니 미리 적어 두라는 말입니다." }
      ]
    }
  }
];
