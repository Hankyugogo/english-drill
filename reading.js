// 읽기 점검. 문장과 지문은 모두 새로 쓴 것이다(공개 저장소라 남의 글을 올리지 않는다).
// pages: 한 화면씩. p가 있으면 지문, 없으면 빈칸 문장. q의 o는 보기, c는 정답 번호(0부터), why는 풀이, k는 재는 것.
window.READING = {
  id: "rc1", title: "읽기 점검 1회",
  pages: [
    { q: [{ q: "The construction of the new warehouse was completed two weeks ____ schedule.", o: ["ahead of", "in front", "before to", "advance"], c: 0, k: "어휘", why: "ahead of schedule = 예정보다 일찍. 반대는 behind schedule(예정보다 늦게)입니다." }] },
    { q: [{ q: "All employees must submit ____ travel expenses by the end of the month.", o: ["they", "their", "them", "themselves"], c: 1, k: "문법", why: "travel expenses라는 명사 앞이라 소유를 나타내는 their가 옵니다." }] },
    { q: [{ q: "The manager asked for a ____ explanation of the cost increase.", o: ["detail", "details", "detailed", "detailing"], c: 2, k: "문법", why: "명사 explanation을 꾸미는 자리입니다. a detailed explanation = 자세한 설명." }] },
    { q: [{ q: "____ the supplier raised its prices, the company decided not to change its order.", o: ["Despite", "However", "Because of", "Although"], c: 3, k: "문법", why: "뒤에 주어와 동사가 오고 앞뒤 내용이 반대라 Although(~했지만)입니다. Despite와 Because of 뒤에는 명사만 옵니다.", ko: "납품업체가 가격을 올렸지만 회사는 주문을 바꾸지 않기로 했습니다." }] },
    { q: [{ q: "The contract will be renewed ____ both parties agree to the new terms.", o: ["due to", "as long as", "in spite of", "regardless"], c: 1, k: "문법", why: "as long as = ~하기만 하면. 뒤에 주어와 동사가 올 수 있는 것은 이것뿐입니다. terms는 계약 조건입니다." }] },
    { q: [{ q: "The company plans to ____ its head office to a larger building next year.", o: ["relocate", "replace", "recruit", "refund"], c: 0, k: "어휘", why: "relocate A to B = A를 B로 옮기다. replace는 교체하다, recruit는 채용하다, refund는 환불하다입니다." }] },
    { q: [{ q: "Please review the attached invoice and let us know if you find any ____.", o: ["warranties", "occupations", "discrepancies", "applicants"], c: 2, k: "어휘", why: "discrepancy = 서로 맞지 않는 점. 청구서(invoice) 금액이 다를 때 자주 씁니다." }] },
    { q: [{ q: "Due to high demand, the delivery of your order has been ____.", o: ["delay", "delaying", "to delay", "delayed"], c: 3, k: "문법", why: "배송은 늦춰지는 쪽이라 수동 has been delayed입니다." }] },
    { q: [{ q: "The new manager is ____ for approving all purchase orders.", o: ["capable", "responsible", "aware", "familiar"], c: 1, k: "어휘", why: "be responsible for = ~을 책임지다. 나머지는 capable of, aware of, familiar with로 씁니다. purchase order는 발주서입니다." }] },
    { q: [{ q: "The report, ____ was prepared by an outside consultant, recommends hiring more staff.", o: ["who", "what", "it", "which"], c: 3, k: "문법", why: "앞의 사물 the report를 쉼표 뒤에서 설명하므로 which입니다." }] },
    {
      name: "이메일",
      p: ["To: Daniel Cho\nFrom: Laura Bennett\nSubject: Your furniture order",
        "Dear Mr. Cho,",
        "Thank you for your order of twenty desks and twenty chairs. The desks are ready and will arrive at your office on Tuesday, March 9. Unfortunately, the chairs you selected are out of stock, and we do not expect more until the end of the month.",
        "You have two options. You can wait for the original chairs, or you can choose a similar model, which we can deliver together with the desks. If you choose the similar model, we will give you a 10 percent discount on the chairs. Please let us know your decision by Friday.",
        "Sincerely,\nLaura Bennett"],
      ko: "책상 20개와 의자 20개를 주문해 주셔서 감사합니다. 책상은 준비되어 3월 9일 화요일에 사무실에 도착합니다. 안타깝게도 고르신 의자는 품절이고, 월말까지는 들어오지 않을 것 같습니다. 두 가지 방법이 있습니다. 원래 고르신 의자를 기다리시거나, 책상과 함께 배송할 수 있는 비슷한 모델을 고르시면 됩니다. 비슷한 모델을 고르시면 의자값을 10% 깎아 드립니다. 금요일까지 결정을 알려 주십시오.",
      words: [["out of stock", "품절된"], ["expect", "예상하다, 들어올 것으로 보다"], ["original", "원래의"], ["similar", "비슷한"], ["decision", "결정"]],
      q: [
        { q: "Why was the e-mail written?", o: ["To cancel an order", "To report a problem with an order", "To ask for payment", "To introduce a new product"], c: 1, k: "요지", why: "의자가 품절이라 제때 보낼 수 없다는 문제를 알리는 글입니다." },
        { q: "What will happen if Mr. Cho chooses the similar model?", o: ["The desks will arrive late.", "He will pay the full price.", "The chairs will arrive on March 9.", "He will receive free desks."], c: 2, k: "추론", why: "비슷한 모델은 책상과 함께 배송되고, 책상은 3월 9일에 옵니다. 두 문장을 이어야 풀립니다." },
        { q: "What should Mr. Cho do by Friday?", o: ["Make a choice", "Return the desks", "Visit the store", "Pay a delivery fee"], c: 0, k: "세부", why: "Please let us know your decision by Friday." }
      ]
    },
    {
      name: "건물 공지",
      p: ["NOTICE TO TENANTS",
        "Repair work on the underground parking garage will begin on Monday, June 7, and is expected to take three weeks. The work will be done in two stages. During the first ten days, Level B2 will be closed. After that, Level B2 will reopen, and Level B1 will be closed until the work is finished.",
        "Tenants with a monthly parking pass may use the outdoor lot across the street at no extra charge. Visitors, however, will have to pay the regular hourly rate there.",
        "Drilling will be limited to the hours between 9 A.M. and 4 P.M., but some noise is unavoidable. Tenants who are planning important meetings during this period should contact the management office, which can provide a quiet room on the tenth floor."],
      ko: "지하 주차장 보수 공사가 6월 7일 월요일에 시작되며 3주쯤 걸릴 예정입니다. 공사는 두 단계로 합니다. 처음 열흘 동안은 지하 2층을 닫습니다. 그 뒤 지하 2층을 다시 열고, 공사가 끝날 때까지 지하 1층을 닫습니다. 월 주차권이 있는 입주사는 길 건너 야외 주차장을 추가 요금 없이 쓸 수 있습니다. 다만 방문객은 그곳에서 정규 시간당 요금을 내야 합니다. 드릴 작업은 오전 9시부터 오후 4시까지로 제한하지만 어느 정도의 소음은 피할 수 없습니다. 이 기간에 중요한 회의를 계획한 입주사는 관리실에 연락하십시오. 10층에 조용한 방을 내 드릴 수 있습니다.",
      words: [["tenant", "세입자, 입주사"], ["stage", "단계"], ["at no extra charge", "추가 요금 없이"], ["hourly rate", "시간당 요금"], ["unavoidable", "피할 수 없는"], ["management office", "관리실"]],
      q: [
        { q: "Where can tenants park inside the building on June 10?", o: ["On Level B1 only", "On Level B2 only", "On both levels", "On neither level"], c: 0, k: "추론", why: "처음 열흘(6월 7~16일)은 B2가 닫혀 있으므로 B1만 쓸 수 있습니다." },
        { q: "What is indicated about visitors?", o: ["They may not use the outdoor lot.", "They need a monthly pass.", "They can park for free after 4 P.M.", "They must pay to use the outdoor lot."], c: 3, k: "세부", why: "Visitors, however, will have to pay the regular hourly rate there. there는 야외 주차장입니다." },
        { q: "Why should some tenants contact the management office?", o: ["To complain about the noise", "To arrange a quiet room", "To extend a parking pass", "To change the repair schedule"], c: 1, k: "세부", why: "중요한 회의가 있으면 관리실이 10층의 조용한 방을 내 준다고 했습니다." }
      ]
    },
    {
      name: "비즈니스 글",
      p: ["Profit Is Not Cash",
        "Many small companies close even though they are making a profit. The reason is often cash flow, the movement of money into and out of a business. Suppose a builder finishes a job in March and sends an invoice for $50,000. On paper, the company has earned a profit. However, if the client does not pay until June, the builder must still pay workers and suppliers in April and May. Without enough cash, even a busy company can fail.",
        "There are three simple ways to reduce this risk. First, ask for part of the payment before the work begins. Second, send an invoice as soon as each stage is completed, rather than waiting until the end. Third, keep enough cash to cover at least three months of expenses. Some owners also borrow money to fill the gap, but this should be a last resort, since interest payments reduce future profits."],
      ko: "이익을 내고 있는데도 문을 닫는 작은 회사가 많습니다. 흔한 이유는 현금 흐름, 곧 사업에 돈이 들어오고 나가는 움직임입니다. 어느 건설업자가 3월에 공사를 끝내고 5만 달러를 청구했다고 합시다. 장부에서는 이익을 냈습니다. 그러나 발주자가 6월에야 돈을 준다면, 건설업자는 4월과 5월에도 인부와 납품업체에 돈을 줘야 합니다. 현금이 모자라면 일이 많은 회사도 무너질 수 있습니다. 이 위험을 줄이는 간단한 방법이 세 가지 있습니다. 첫째, 일을 시작하기 전에 대금 일부를 받습니다. 둘째, 끝까지 기다리지 말고 단계가 끝날 때마다 바로 청구합니다. 셋째, 적어도 석 달치 비용을 치를 현금을 갖고 있습니다. 돈을 빌려 빈 기간을 메우는 사람도 있지만, 이자가 앞으로의 이익을 줄이므로 마지막 수단이어야 합니다.",
      words: [["profit", "이익"], ["cash flow", "현금 흐름. 이익이 나도 현금이 안 들어오면 지급을 못 한다"], ["invoice", "청구서"], ["on paper", "장부상으로는, 서류상으로는"], ["supplier", "납품업체"], ["rather than", "~하지 말고, ~보다는"], ["cover", "(비용을) 치르다, 감당하다"], ["interest", "이자"], ["last resort", "다른 방법이 없을 때 쓰는 마지막 수단"]],
      q: [
        { q: "What is the main point of the article?", o: ["Small companies should never borrow money.", "A profitable company can still run out of cash.", "Builders should finish their work faster.", "Clients should be charged higher prices."], c: 1, k: "요지", why: "첫 문장과 제목이 요지입니다. 이익(profit)과 현금(cash)은 다릅니다." },
        { q: "What is the builder's problem in the example?", o: ["The job was finished late.", "The invoice was wrong.", "Money must be paid out before it comes in.", "The client refused to pay."], c: 2, k: "추론", why: "발주자는 6월에 내는데 4월과 5월에 인부와 납품업체에 줘야 합니다. 거절이 아니라 시차 문제입니다." },
        { q: "What does the article recommend?", o: ["Billing after each stage of the work", "Paying suppliers late", "Sending one invoice at the end", "Hiring fewer workers"], c: 0, k: "세부", why: "send an invoice as soon as each stage is completed. 건설의 기성 청구와 같은 방식입니다." },
        { q: "The phrase \"last resort\" is closest in meaning to", o: ["the best plan", "the final step of a job", "a place to rest", "something to do only when nothing else works"], c: 3, k: "어휘", w: "last resort", why: "last resort = 다른 방법이 없을 때 쓰는 마지막 수단." }
      ]
    }
  ]
};
