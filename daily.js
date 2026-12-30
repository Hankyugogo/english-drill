// 출근길 이어 듣기. 한 회가 음성 파일 하나다(audio/<id>.m4a). tools/make_daily.py가 만든다.
// 순서: 몸풀기(2묶음 표현) → 복습(1·3묶음 질문에 답하기) → 새 질문 → 짧은 요약.
// 몸풀기와 복습에 무엇이 들어가는지는 make_daily.py가 회차 번호로 돌려 가며 고른다.
// fresh: 카드에 없는 질문과 예시 답. sum: 짧은 지문과 두 문장 요약. start: 답을 시작하는 말(음성 안내에서 읽어 준다).
// 한 회를 끝까지 들으면 다음 날부터 다음 회가 나온다. 예시 답은 틀을 보여 주는 예시다.
window.DAILY = [
  {
    id: "d1", topic: "하루 생활",
    fresh: [
      { q: "What time do you usually leave home in the morning?", qk: "아침에 보통 몇 시에 집을 나서나요?",
        a: ["I leave home early in the morning.", "Because it takes about fifty minutes to get to work."], ak: "아침 일찍 집을 나섭니다. 출근하는 데 50분쯤 걸리기 때문입니다." },
      { q: "Do you like driving?", qk: "운전을 좋아하나요?",
        a: ["Yes, I do.", "I drive to work every day, and I listen to English on the way."], ak: "네, 좋아합니다. 날마다 차로 출근하고, 가는 길에 영어를 듣습니다." },
      { q: "Where do you usually run?", qk: "보통 어디에서 달리나요?",
        a: ["I usually run in the park near my house.", "It's quiet, and the air is fresh."], ak: "보통 집 근처 공원에서 달립니다. 조용하고 공기가 맑습니다." },
      { q: "How's the weather in Korea in winter?", qk: "한국의 겨울 날씨는 어떤가요?",
        a: ["It's very cold and dry.", "Sometimes it snows a lot."], ak: "아주 춥고 건조합니다. 가끔 눈이 많이 옵니다." },
      { q: "How often do you eat out?", qk: "외식은 얼마나 자주 하나요?",
        a: ["About once or twice a month.", "Because I'm busy, and eating at home is cheaper."], ak: "한 달에 한두 번쯤입니다. 바쁘기도 하고, 집에서 먹는 편이 더 싸기 때문입니다." },
      { q: "Do you like spicy food?", qk: "매운 음식을 좋아하나요?",
        a: ["Yes, I do.", "I like kimchi stew the most."], ak: "네, 좋아합니다. 김치찌개를 가장 좋아합니다." },
      { q: "How long have you worked in construction?", qk: "건설 분야에서 얼마나 일했나요?",
        a: ["I worked in construction for nine years.", "Now I work on the AI team."], ak: "건설 분야에서 9년 일했습니다. 지금은 AI 팀에서 일합니다." },
      { q: "What do you like about your job?", qk: "일에서 어떤 점이 좋은가요?",
        a: ["I like solving problems.", "When a project is finished, I feel proud."], ak: "문제를 푸는 일이 좋습니다. 프로젝트가 끝나면 뿌듯합니다." }
    ],
    sum: [
      { p: "Mina works at a bank. Every morning, she took the bus to work, and it took one hour. Last month, she started riding a bike. Now it takes only thirty minutes. She saves money, and she feels healthier. She says she will keep riding, even in winter.",
        pk: "미나는 은행에서 일합니다. 아침마다 버스로 출근했고 한 시간이 걸렸습니다. 지난달부터 자전거를 타기 시작했습니다. 이제 30분밖에 안 걸립니다. 돈도 아끼고 몸도 더 건강해졌습니다. 겨울에도 계속 타겠다고 합니다.",
        s: ["It's about Mina's way to work.", "She changed from the bus to a bike, and now it's faster."], sk: "미나의 출근 방법 이야기입니다. 버스에서 자전거로 바꿨고, 이제 더 빠릅니다." },
      { p: "A new coffee shop opened near the office last week. The coffee is cheap, and the staff are friendly. But there is one problem. It is always crowded at lunch time, so people have to wait for twenty minutes. The owner plans to hire two more workers next month.",
        pk: "지난주 사무실 근처에 새 커피숍이 문을 열었습니다. 커피가 싸고 직원도 친절합니다. 그런데 문제가 하나 있습니다. 점심때는 늘 붐벼서 20분을 기다려야 합니다. 주인은 다음 달에 직원 두 명을 더 뽑을 계획입니다.",
        s: ["It's about a new coffee shop near the office.", "It's good but too crowded, so the owner will hire more workers."], sk: "사무실 근처 새 커피숍 이야기입니다. 좋지만 너무 붐벼서 주인이 직원을 더 뽑으려 합니다." },
      { p: "Attention, please. The elevator in this building will be closed tomorrow for repairs. The work will start at nine in the morning and finish at five in the afternoon. During that time, please use the stairs. We are sorry for the trouble.",
        pk: "안내 말씀 드립니다. 이 건물 엘리베이터는 내일 수리 때문에 운행하지 않습니다. 작업은 오전 9시에 시작해 오후 5시에 끝납니다. 그동안 계단을 이용해 주십시오. 불편을 드려 죄송합니다.",
        s: ["It's about the elevator in the building.", "It will be closed tomorrow, so people should use the stairs."], sk: "건물 엘리베이터 안내입니다. 내일 운행하지 않으니 계단을 써야 합니다." }
    ]
  },
  {
    id: "d2", topic: "사람과 장소",
    fresh: [
      { q: "What's your neighborhood like?", qk: "사는 동네는 어떤 곳인가요?",
        a: ["It's quiet and convenient.", "There is a park, and there are many restaurants."], ak: "조용하고 편리합니다. 공원이 있고 식당도 많습니다." },
      { q: "Who do you usually have lunch with?", qk: "점심은 보통 누구와 먹나요?",
        a: ["I usually have lunch with my team members.", "We talk about work and the news."], ak: "보통 팀원들과 먹습니다. 일과 뉴스 이야기를 합니다." },
      { q: "Do you prefer mornings or evenings?", qk: "아침과 저녁 중 어느 쪽이 좋은가요?",
        a: ["I prefer mornings.", "Because it's quiet, and I can focus better."], ak: "아침이 더 좋습니다. 조용하고 집중이 더 잘되기 때문입니다." },
      { q: "How do you study English?", qk: "영어 공부는 어떻게 하나요?",
        a: ["I study with an app in my car.", "I listen and repeat every day."], ak: "차에서 앱으로 공부합니다. 날마다 듣고 따라 합니다." },
      { q: "What did you eat for lunch today?", qk: "오늘 점심에 무엇을 먹었나요?",
        a: ["I had rice and soup at the cafeteria.", "It was simple, but good."], ak: "구내식당에서 밥과 국을 먹었습니다. 간단했지만 맛있었습니다." },
      { q: "Do you have any plans for the New Year holiday?", qk: "새해 연휴에 계획이 있나요?",
        a: ["Yes, I do.", "I'm going to rest at home and spend time with my family."], ak: "네, 있습니다. 집에서 쉬면서 가족과 시간을 보낼 겁니다." },
      { q: "How many hours do you usually sleep?", qk: "보통 몇 시간 자나요?",
        a: ["I usually sleep about six hours.", "I want to sleep more, but I'm busy these days."], ak: "보통 여섯 시간쯤 잡니다. 더 자고 싶지만 요즘 바쁩니다." },
      { q: "What's the best thing about running?", qk: "달리기의 가장 좋은 점은 무엇인가요?",
        a: ["I feel good after running.", "It also helps me relieve stress."], ak: "달리고 나면 기분이 좋습니다. 스트레스를 푸는 데도 도움이 됩니다." }
    ],
    sum: [
      { p: "Tom is a new employee at a design company. On his first day, he was late because he took the wrong subway line. He was very nervous. But his manager smiled and said it happens to everyone. Now Tom leaves home twenty minutes early every day.",
        pk: "톰은 디자인 회사의 신입 사원입니다. 첫날 지하철 노선을 잘못 타서 지각했습니다. 무척 긴장했습니다. 그런데 관리자는 웃으며 누구에게나 있는 일이라고 했습니다. 이제 톰은 날마다 20분 일찍 집을 나섭니다.",
        s: ["It's about Tom's first day at work.", "He was late, but his manager was kind, and now he leaves home early."], sk: "톰의 출근 첫날 이야기입니다. 지각했지만 관리자가 너그러웠고, 이제는 집에서 일찍 나섭니다." },
      { p: "A small town in Korea had a problem. Many young people moved to big cities, so the town's school had only ten students. Last year, the town started giving free houses to young families. This year, thirty new students joined the school.",
        pk: "한국의 어느 작은 마을에 문제가 있었습니다. 젊은 사람이 대도시로 많이 떠나 마을 학교에 학생이 열 명뿐이었습니다. 지난해 마을은 젊은 가족에게 집을 무료로 주기 시작했습니다. 올해 새 학생 서른 명이 학교에 들어왔습니다.",
        s: ["It's about a small town with few students.", "The town gave free houses to young families, and more students came."], sk: "학생이 적은 작은 마을 이야기입니다. 젊은 가족에게 집을 무료로 주자 학생이 늘었습니다." },
      { p: "Good morning, everyone. This Friday, we will have a fire drill at two in the afternoon. When you hear the alarm, stop working and walk to the parking lot. Do not use the elevators. The drill will take about fifteen minutes. Thank you for your help.",
        pk: "여러분, 안녕하십니까. 이번 금요일 오후 2시에 소방 훈련을 합니다. 경보가 울리면 일을 멈추고 주차장으로 걸어가십시오. 엘리베이터는 쓰지 마십시오. 훈련은 15분쯤 걸립니다. 협조해 주셔서 감사합니다.",
        s: ["It's about a fire drill this Friday.", "When the alarm rings, people should walk to the parking lot."], sk: "이번 금요일 소방 훈련 안내입니다. 경보가 울리면 주차장으로 걸어가야 합니다." }
    ]
  },
  {
    id: "d3", topic: "회사 생활",
    fresh: [
      { q: "What time do you start work?", qk: "몇 시에 일을 시작하나요?",
        a: ["I start work at nine.", "I usually arrive a little early."], ak: "9시에 일을 시작합니다. 보통 조금 일찍 도착합니다." },
      { q: "Do you often have meetings?", qk: "회의를 자주 하나요?",
        a: ["Yes, I do.", "We have a team meeting every week."], ak: "네, 자주 합니다. 매주 팀 회의가 있습니다." },
      { q: "Do you often work overtime?", qk: "야근을 자주 하나요?",
        a: ["Sometimes.", "When a project is busy, I stay late."], ak: "가끔 합니다. 프로젝트가 바쁘면 늦게까지 남습니다." },
      { q: "What's the hardest part of your job?", qk: "일에서 가장 힘든 점은 무엇인가요?",
        a: ["The hardest part is the schedule.", "We always have many things to do in a short time."], ak: "가장 힘든 것은 일정입니다. 늘 짧은 시간에 할 일이 많습니다." },
      { q: "Do you prefer working alone or with a team?", qk: "혼자 일하는 것과 팀으로 일하는 것 중 어느 쪽이 좋은가요?",
        a: ["I prefer working with a team.", "Because we can solve problems faster together."], ak: "팀으로 일하는 편이 좋습니다. 함께하면 문제를 더 빨리 풀 수 있기 때문입니다." },
      { q: "What skills are important in your job?", qk: "일에서 어떤 능력이 필요한가요?",
        a: ["Communication is the most important.", "I have to talk with many people every day."], ak: "소통이 가장 필요합니다. 날마다 많은 사람과 이야기해야 합니다." },
      { q: "Why are you studying English?", qk: "영어를 왜 공부하나요?",
        a: ["I want to use English at work.", "So I practice every day on my way to work."], ak: "일에서 영어를 쓰고 싶습니다. 그래서 출근길에 날마다 연습합니다." },
      { q: "What do you want to do in five years?", qk: "5년 뒤에 무엇을 하고 싶나요?",
        a: ["I want to manage big construction projects.", "I want to work from the owner's side."], ak: "큰 건설 프로젝트를 관리하고 싶습니다. 발주자 쪽에서 일하고 싶습니다." }
    ],
    sum: [
      { p: "Sarah runs a small bakery. Last year, her sales went down because a big supermarket opened nearby. So she started selling bread online. She also made a new bread with local fruit. Now her sales are higher than before, and she is planning to open a second store.",
        pk: "세라는 작은 빵집을 운영합니다. 지난해 근처에 큰 슈퍼마켓이 생겨 매출이 줄었습니다. 그래서 빵을 온라인으로 팔기 시작했습니다. 지역 과일을 넣은 새 빵도 만들었습니다. 이제 매출이 전보다 높고, 두 번째 가게를 열 계획입니다.",
        s: ["It's about a bakery owner.", "Her sales went down, so she started selling online, and now her sales are higher."], sk: "빵집 주인 이야기입니다. 매출이 줄어 온라인 판매를 시작했고, 이제 매출이 더 높습니다." },
      { p: "A construction company finished a new bridge last week. The work was planned for three years, but it took four. The delay happened because of heavy rain and a late delivery of steel. The company said sorry to the city, and it paid for a free bus service during the delay.",
        pk: "한 건설 회사가 지난주 새 다리를 완공했습니다. 공사는 3년으로 계획했지만 4년이 걸렸습니다. 큰비와 철강 납품 지연 때문에 늦어졌습니다. 회사는 시에 사과했고, 늦어진 동안 무료 버스 운행 비용을 냈습니다.",
        s: ["It's about a new bridge.", "It was finished one year late because of rain and a late delivery."], sk: "새 다리 이야기입니다. 비와 납품 지연 때문에 1년 늦게 끝났습니다." },
      { p: "David wanted to lose weight, so he joined a gym in January. But he was busy at work, and he went only three times. In March, he changed his plan. He started walking to the office every day. In six months, he lost five kilograms.",
        pk: "데이비드는 살을 빼고 싶어서 1월에 헬스장에 등록했습니다. 하지만 일이 바빠 세 번밖에 못 갔습니다. 3월에 계획을 바꿨습니다. 날마다 사무실까지 걸어가기 시작했습니다. 여섯 달 만에 5킬로그램이 빠졌습니다.",
        s: ["It's about David's plan to lose weight.", "He couldn't go to the gym, so he walked to work and lost five kilograms."], sk: "살을 빼려는 데이비드의 계획 이야기입니다. 헬스장에 못 가서 걸어서 출근했고 5킬로그램을 뺐습니다." }
    ]
  },
  {
    id: "d4", topic: "생각 말하기", start: "I think",
    fresh: [
      { q: "Do you think exercise is important?", qk: "운동이 중요하다고 생각하나요?",
        a: ["Yes, I think so.", "It keeps us healthy, and it helps with stress."], ak: "네, 그렇게 생각합니다. 건강을 지켜 주고 스트레스에도 도움이 됩니다." },
      { q: "Do you think English is important for your job?", qk: "일에 영어가 중요하다고 생각하나요?",
        a: ["Yes, I think so.", "Many documents and meetings are in English these days."], ak: "네, 그렇게 생각합니다. 요즘은 문서와 회의가 영어인 일이 많습니다." },
      { q: "Which is better, living in a big city or in a small town?", qk: "대도시에 사는 것과 작은 도시에 사는 것 중 어느 쪽이 나은가요?",
        a: ["I think a big city is better.", "Because there are more jobs, and it's more convenient."], ak: "대도시가 더 낫다고 생각합니다. 일자리가 더 많고 더 편리하기 때문입니다." },
      { q: "What do you think about using AI at work?", qk: "일에 AI를 쓰는 것을 어떻게 생각하나요?",
        a: ["I think it's very useful.", "It saves time on simple work, but a person has to check the result."], ak: "아주 쓸모 있다고 생각합니다. 단순한 일의 시간을 줄여 주지만, 결과는 사람이 확인해야 합니다." },
      { q: "Do you think people in Korea work too much?", qk: "한국 사람들이 일을 너무 많이 한다고 생각하나요?",
        a: ["Yes, I think so.", "Many people work late, so they are always tired."], ak: "네, 그렇게 생각합니다. 늦게까지 일하는 사람이 많아서 늘 피곤해합니다." },
      { q: "Is it better to drive or to take the subway?", qk: "운전과 지하철 중 어느 쪽이 나은가요?",
        a: ["For me, driving is better.", "Because I can leave anytime, and I can study in the car."], ak: "저에게는 운전이 낫습니다. 아무 때나 출발할 수 있고 차에서 공부할 수 있기 때문입니다." },
      { q: "What makes a good team leader?", qk: "좋은 팀장은 어떤 사람인가요?",
        a: ["I think a good leader listens to the team.", "A good leader also makes decisions quickly."], ak: "좋은 팀장은 팀의 말을 듣는다고 생각합니다. 결정도 빨리 내립니다." },
      { q: "Do you think it's important to learn from mistakes?", qk: "실수에서 배우는 것이 중요하다고 생각하나요?",
        a: ["Yes, I think so.", "Everyone makes mistakes, but we should not make the same mistake twice."], ak: "네, 그렇게 생각합니다. 누구나 실수하지만 같은 실수를 두 번 해서는 안 됩니다." }
    ],
    sum: [
      { p: "A company in Korea tested a four-day work week for six months. The workers worked from Monday to Thursday, and their pay stayed the same. After the test, the workers were happier, and sales did not go down. So the company decided to keep the four-day week.",
        pk: "한국의 한 회사가 여섯 달 동안 주 4일 근무를 시험했습니다. 직원들은 월요일부터 목요일까지 일했고 급여는 그대로였습니다. 시험이 끝나고 보니 직원들은 더 만족했고 매출도 줄지 않았습니다. 그래서 회사는 주 4일 근무를 이어 가기로 했습니다.",
        s: ["It's about a four-day work week at a company.", "The workers were happier and sales were fine, so the company kept it."], sk: "한 회사의 주 4일 근무 이야기입니다. 직원들이 더 만족했고 매출도 괜찮아서 회사가 계속하기로 했습니다." },
      { p: "Anna ordered a laptop online. When the box arrived, the screen was broken. She called the store, and they said sorry. They sent her a new laptop the next day, and they also gave her a free mouse. Anna said she would shop there again.",
        pk: "애나는 온라인으로 노트북을 주문했습니다. 상자가 왔을 때 화면이 깨져 있었습니다. 가게에 전화하자 가게는 사과했습니다. 다음 날 새 노트북을 보내 주었고 마우스도 무료로 주었습니다. 애나는 그 가게에서 또 사겠다고 했습니다.",
        s: ["It's about Anna's broken laptop.", "The store sent a new one quickly, so she was happy."], sk: "애나의 깨진 노트북 이야기입니다. 가게가 새것을 빨리 보내 주어서 만족했습니다." },
      { p: "Many people in the city drive to work alone. This causes heavy traffic every morning. So the city made a new rule. Cars with three or more people can use a special fast lane. After one month, the morning traffic went down a lot.",
        pk: "그 도시에는 혼자 운전해서 출근하는 사람이 많습니다. 그래서 아침마다 길이 심하게 막힙니다. 시는 새 규칙을 만들었습니다. 세 명 이상 탄 차는 빠른 전용 차로를 쓸 수 있습니다. 한 달 뒤 아침 교통량이 크게 줄었습니다.",
        s: ["It's about traffic in a city.", "The city made a fast lane for cars with three or more people, and traffic went down."], sk: "도시의 교통 이야기입니다. 세 명 이상 탄 차가 쓰는 빠른 차로를 만들자 교통량이 줄었습니다." }
    ]
  },
  {
    id: "d5", topic: "만약에", start: "I would",
    fresh: [
      { q: "If you had a free day tomorrow, what would you do?", qk: "내일 하루 쉰다면 무엇을 하겠습니까?",
        a: ["I would go running in the morning.", "Then I would rest at home."], ak: "아침에 달리기를 하겠습니다. 그다음 집에서 쉬겠습니다." },
      { q: "If you could learn a new skill, what would you learn?", qk: "새 기술을 하나 배울 수 있다면 무엇을 배우겠습니까?",
        a: ["I would learn to cook.", "Because I usually eat out, and it's not healthy."], ak: "요리를 배우겠습니다. 보통 밖에서 먹는데 건강에 좋지 않기 때문입니다." },
      { q: "What would you do if you were late for an important meeting?", qk: "중요한 회의에 늦는다면 어떻게 하겠습니까?",
        a: ["I would call my boss first.", "Then I would say sorry and explain why."], ak: "먼저 상사에게 전화하겠습니다. 그다음 사과하고 이유를 설명하겠습니다." },
      { q: "If a coworker made a big mistake, what would you do?", qk: "동료가 큰 실수를 했다면 어떻게 하겠습니까?",
        a: ["I would help him fix it first.", "After that, we would talk about how to prevent it."], ak: "먼저 바로잡는 것을 돕겠습니다. 그 뒤에 막을 방법을 함께 이야기하겠습니다." },
      { q: "If you could change one thing about your job, what would it be?", qk: "일에서 한 가지를 바꿀 수 있다면 무엇을 바꾸겠습니까?",
        a: ["I would make meetings shorter.", "Then we would have more time to work."], ak: "회의를 더 짧게 하겠습니다. 그러면 일할 시간이 더 생깁니다." },
      { q: "What would you do if your car broke down on the way to work?", qk: "출근길에 차가 고장 난다면 어떻게 하겠습니까?",
        a: ["I would call my team and tell them.", "Then I would call the insurance company."], ak: "팀에 전화해서 알리겠습니다. 그다음 보험사에 전화하겠습니다." },
      { q: "Imagine your flight was canceled. What would you do?", qk: "비행기가 취소됐다고 해 봅시다. 어떻게 하겠습니까?",
        a: ["I would ask the airline for another flight.", "If there was no flight, I would find a hotel."], ak: "항공사에 다른 비행기를 요청하겠습니다. 비행기가 없으면 호텔을 찾겠습니다." },
      { q: "What would you say to a new team member on the first day?", qk: "새 팀원에게 첫날 무슨 말을 하겠습니까?",
        a: ["I would say, welcome to the team.", "Then I would show him around the office."], ak: "팀에 온 것을 환영한다고 말하겠습니다. 그다음 사무실을 안내하겠습니다." }
    ],
    sum: [
      { p: "James managed a team of five people. One day, two members had a big argument about a project. James talked to each person alone and listened carefully. Then he held a meeting, and the two members shared their ideas. In the end, they used both ideas, and the project was a success.",
        pk: "제임스는 다섯 명으로 된 팀을 이끌었습니다. 어느 날 팀원 둘이 프로젝트를 두고 크게 다퉜습니다. 제임스는 한 사람씩 따로 만나 주의 깊게 들었습니다. 그다음 회의를 열었고 두 사람은 생각을 나눴습니다. 결국 두 생각을 다 썼고 프로젝트는 성공했습니다.",
        s: ["It's about a manager and his team.", "Two members had an argument, but he listened to both, and the project went well."], sk: "관리자와 팀 이야기입니다. 팀원 둘이 다퉜지만 양쪽 말을 다 들었고 프로젝트는 잘됐습니다." },
      { p: "A hotel wanted to save water. It put a small sign in every room. The sign asked guests to use their towels more than once. Most guests agreed. In one year, the hotel saved a lot of water and money, and other hotels started doing the same thing.",
        pk: "한 호텔이 물을 아끼고 싶었습니다. 방마다 작은 안내판을 두었습니다. 안내판은 손님에게 수건을 한 번 넘게 써 달라고 부탁했습니다. 손님 대부분이 따랐습니다. 1년 동안 호텔은 물과 돈을 많이 아꼈고, 다른 호텔도 같은 일을 하기 시작했습니다.",
        s: ["It's about saving water at a hotel.", "The hotel asked guests to use towels again, and it saved water and money."], sk: "호텔의 물 아끼기 이야기입니다. 손님에게 수건을 다시 써 달라고 부탁해서 물과 돈을 아꼈습니다." },
      { p: "Emma is a nurse, and she works at night. It was hard for her to sleep during the day. So she bought dark curtains, and she turned off her phone before bed. Now she sleeps seven hours a day, and she makes fewer mistakes at work.",
        pk: "에마는 간호사이고 밤에 일합니다. 낮에 자기가 힘들었습니다. 그래서 어두운 커튼을 샀고, 자기 전에 전화기를 껐습니다. 이제 하루 일곱 시간을 자고, 일할 때 실수가 줄었습니다.",
        s: ["It's about Emma's sleep problem.", "She made her room dark and turned off her phone, and now she sleeps well."], sk: "에마의 수면 문제 이야기입니다. 방을 어둡게 하고 전화기를 껐더니 이제 잘 잡니다." }
    ]
  },
  {
    id: "d6", topic: "일과 동료", start: "I think",
    fresh: [
      { q: "What kind of person do you like to work with?", qk: "어떤 사람과 일하는 것이 좋은가요?",
        a: ["I think honest people are the best.", "Because I can trust what they say."], ak: "정직한 사람이 가장 좋다고 생각합니다. 그 사람 말을 믿을 수 있기 때문입니다." },
      { q: "Do you think short meetings are better than long ones?", qk: "짧은 회의가 긴 회의보다 낫다고 생각하나요?",
        a: ["I think short meetings are better.", "In long meetings, people get tired and stop listening."], ak: "짧은 회의가 낫다고 생각합니다. 회의가 길면 사람들이 지쳐서 듣지 않게 됩니다." },
      { q: "What do you think about working on weekends?", qk: "주말에 일하는 것을 어떻게 생각하나요?",
        a: ["I think it's okay when a project is urgent.", "But people need rest, so it shouldn't happen often."], ak: "프로젝트가 급할 때는 괜찮다고 생각합니다. 하지만 사람은 쉬어야 하니 자주 있어서는 안 됩니다." },
      { q: "Is it important to have lunch with your coworkers?", qk: "동료와 점심을 함께 먹는 것이 중요한가요?",
        a: ["I think it's important.", "We can talk freely, and we get closer."], ak: "중요하다고 생각합니다. 편하게 이야기할 수 있고 더 가까워집니다." },
      { q: "What should you do when you disagree with your boss?", qk: "상사와 생각이 다를 때는 어떻게 해야 하나요?",
        a: ["I think you should say your opinion politely.", "But if the boss decides, you should follow the decision."], ak: "의견을 공손하게 말해야 한다고 생각합니다. 하지만 상사가 결정하면 그 결정을 따라야 합니다." },
      { q: "Do you think young workers are different from older workers?", qk: "젊은 직원과 나이 든 직원이 다르다고 생각하나요?",
        a: ["I think they are a little different.", "Young workers learn new tools fast, and older workers have more experience."], ak: "조금 다르다고 생각합니다. 젊은 직원은 새 도구를 빨리 배우고, 나이 든 직원은 경험이 더 많습니다." },
      { q: "What do you think is the best way to learn a new job?", qk: "새 일을 배우는 가장 좋은 방법은 무엇이라고 생각하나요?",
        a: ["I think the best way is to ask many questions.", "You also learn fast when you watch good coworkers."], ak: "질문을 많이 하는 것이 가장 좋은 방법이라고 생각합니다. 잘하는 동료를 지켜볼 때도 빨리 배웁니다." },
      { q: "Why do you think teamwork is important?", qk: "팀워크가 왜 중요하다고 생각하나요?",
        a: ["I think one person can't do everything.", "When we work together, we finish faster and make fewer mistakes."], ak: "한 사람이 모든 일을 할 수는 없다고 생각합니다. 함께 일하면 더 빨리 끝내고 실수도 줄어듭니다." }
    ],
    sum: [
      { p: "Brian works in a busy office. His desk was right next to the copy machine, and people used it all day. It was so noisy that he could not focus on his work. He asked his manager for a different desk. At first, the manager said there was no space. But a week later, a coworker moved to another team, and Brian got a quiet desk by the window.",
        pk: "브라이언은 바쁜 사무실에서 일합니다. 자리가 복사기 바로 옆이었고, 사람들이 하루 종일 복사기를 썼습니다. 너무 시끄러워서 일에 집중할 수 없었습니다. 그는 관리자에게 다른 자리를 달라고 했습니다. 처음에 관리자는 자리가 없다고 했습니다. 하지만 일주일 뒤 동료 한 명이 다른 팀으로 옮겼고, 브라이언은 창가의 조용한 자리를 얻었습니다.",
        s: ["It's about a man with a noisy desk.", "He asked for a different desk, and he got a quiet one a week later."], sk: "자리가 시끄러웠던 남자 이야기입니다. 다른 자리를 달라고 했고, 일주일 뒤 조용한 자리를 얻었습니다." },
      { p: "Kevin was a delivery driver at a furniture company. He was a kind person, but he was often late, and customers complained many times. His boss warned him twice. Last month, he was late again, and an important customer canceled a big order. So the company let him go. Now Kevin works at a small store near his home, and he walks to work every day.",
        pk: "케빈은 가구 회사의 배송 기사였습니다. 친절한 사람이었지만 자주 늦었고, 손님들이 여러 번 불만을 말했습니다. 상사가 두 번 경고했습니다. 지난달 그는 또 늦었고, 중요한 손님이 큰 주문을 취소했습니다. 그래서 회사는 그를 내보냈습니다. 지금 케빈은 집 근처 작은 가게에서 일하고, 날마다 걸어서 출근합니다.",
        s: ["It's about a driver who lost his job.", "He was often late, and a customer canceled a big order because of it."], sk: "일자리를 잃은 기사 이야기입니다. 자주 늦었고, 그 때문에 손님이 큰 주문을 취소했습니다." },
      { p: "Hello, everyone. Starting next Monday, all meeting rooms in this building will need a reservation. Please book a room on the company website at least one day before your meeting. Each meeting can be up to two hours long. If your plan changes, please cancel your booking so that other teams can use the room. Thank you for your cooperation.",
        pk: "안녕하세요, 여러분. 다음 주 월요일부터 이 건물의 모든 회의실은 예약해야 쓸 수 있습니다. 회의 하루 전까지 회사 웹사이트에서 회의실을 예약해 주십시오. 회의는 한 번에 두 시간까지 할 수 있습니다. 계획이 바뀌면 다른 팀이 쓸 수 있게 예약을 취소해 주십시오. 협조해 주셔서 감사합니다.",
        s: ["It's about a new rule for meeting rooms.", "People have to book a room on the website one day before the meeting."], sk: "회의실의 새 규칙 안내입니다. 회의 하루 전에 웹사이트에서 회의실을 예약해야 합니다." },
      { p: "A software company had a problem. Its workers had so many meetings that they could not finish their own work. So the company made a new rule. On Wednesdays, nobody can hold a meeting. Workers use the day to focus on their projects. After three months, the teams finished their work faster, and most workers said they felt less stress.",
        pk: "한 소프트웨어 회사에 문제가 있었습니다. 직원들이 회의가 너무 많아서 자기 일을 끝내지 못했습니다. 그래서 회사는 새 규칙을 만들었습니다. 수요일에는 아무도 회의를 열 수 없습니다. 직원들은 그날 자기 프로젝트에 집중합니다. 석 달 뒤 팀들은 일을 더 빨리 끝냈고, 직원 대부분이 스트레스가 줄었다고 했습니다.",
        s: ["It's about a company with too many meetings.", "It stopped meetings on Wednesdays, and the teams worked faster."], sk: "회의가 너무 많던 회사 이야기입니다. 수요일 회의를 없앴더니 팀들이 일을 더 빨리 했습니다." }
    ]
  },
  {
    id: "d7", topic: "돈과 시간", start: "I think",
    fresh: [
      { q: "Why is it important to save money?", qk: "돈을 모으는 것이 왜 중요한가요?",
        a: ["I think we need money for the future.", "Because we don't know what will happen."], ak: "앞날을 위해 돈이 필요하다고 생각합니다. 무슨 일이 생길지 모르기 때문입니다." },
      { q: "What do you think about buying things online?", qk: "온라인으로 물건을 사는 것을 어떻게 생각하나요?",
        a: ["I think it's convenient.", "It saves time, but sometimes the product looks different."], ak: "편리하다고 생각합니다. 시간이 절약되지만 가끔 물건이 사진과 다릅니다." },
      { q: "Do you think expensive things are always better?", qk: "비싼 물건이 늘 더 좋다고 생각하나요?",
        a: ["I don't think so.", "Sometimes cheap things work just as well."], ak: "그렇게 생각하지 않습니다. 싼 물건도 똑같이 잘 쓰일 때가 있습니다." },
      { q: "What do you think is a good way to spend money?", qk: "돈을 잘 쓰는 방법은 무엇이라고 생각하나요?",
        a: ["I think spending money on experiences is good.", "For example, a trip gives me good memories."], ak: "경험에 돈을 쓰는 것이 좋다고 생각합니다. 예를 들어 여행은 좋은 기억을 남깁니다." },
      { q: "Do you think people spend too much time on their phones?", qk: "사람들이 전화기에 시간을 너무 많이 쓴다고 생각하나요?",
        a: ["I think so.", "Many people look at their phones even during meals."], ak: "그렇게 생각합니다. 밥을 먹으면서도 전화기를 보는 사람이 많습니다." },
      { q: "How do you think people can use their time better?", qk: "사람들이 시간을 더 잘 쓰려면 어떻게 해야 한다고 생각하나요?",
        a: ["I think people should make a plan every morning.", "Then they can do the important things first."], ak: "아침마다 계획을 세워야 한다고 생각합니다. 그러면 중요한 일을 먼저 할 수 있습니다." },
      { q: "Do you think it's hard to stay healthy when you're busy?", qk: "바쁠 때 건강을 지키기가 어렵다고 생각하나요?",
        a: ["I think it's hard.", "I'm busy these days, so I only run once or twice a week."], ak: "어렵다고 생각합니다. 요즘 바빠서 일주일에 한두 번만 달립니다." },
      { q: "What do you think about eating fast food?", qk: "패스트푸드를 먹는 것을 어떻게 생각하나요?",
        a: ["I think it's okay sometimes.", "It's fast and cheap, but it's not good for your health."], ak: "가끔은 괜찮다고 생각합니다. 빠르고 싸지만 건강에는 좋지 않습니다." }
    ],
    sum: [
      { p: "Rachel got a good salary, but she never had money at the end of the month. She did not know where it went. So she started writing down everything she bought. She found that she spent a lot on taxi rides and delivery food. She began taking the bus and cooking at home. After six months, she had saved enough money for a trip to Europe.",
        pk: "레이철은 월급이 괜찮았지만 월말이면 늘 돈이 없었습니다. 돈이 어디로 갔는지 몰랐습니다. 그래서 산 것을 모두 적기 시작했습니다. 택시와 배달 음식에 돈을 많이 쓴다는 것을 알았습니다. 그녀는 버스를 타고 집에서 요리하기 시작했습니다. 여섯 달 뒤에는 유럽 여행을 갈 만큼 돈을 모았습니다.",
        s: ["It's about Rachel's spending problem.", "She wrote down what she bought, spent less, and saved money for a trip."], sk: "레이철의 씀씀이 문제 이야기입니다. 산 것을 적고 지출을 줄여서 여행 갈 돈을 모았습니다." },
      { p: "Daniel worked twelve hours a day and often skipped lunch. One day, he felt sick at the office and had to go to the hospital. The doctor told him to rest and eat regular meals. After that, Daniel changed his schedule. He now leaves the office at six and takes a walk after dinner. He says he gets more work done than before.",
        pk: "대니얼은 하루 열두 시간을 일했고 점심을 자주 걸렀습니다. 어느 날 사무실에서 몸이 아파 병원에 가야 했습니다. 의사는 쉬고 끼니를 제때 먹으라고 했습니다. 그 뒤 대니얼은 일과를 바꿨습니다. 이제 여섯 시에 퇴근하고 저녁을 먹은 뒤 산책합니다. 전보다 일을 더 많이 해낸다고 합니다.",
        s: ["It's about a man who worked too much.", "He got sick, so he changed his schedule, and now he works better."], sk: "일을 너무 많이 한 남자 이야기입니다. 몸이 아파서 일과를 바꿨고, 이제 일이 더 잘됩니다." },
      { p: "Thank you for shopping with us today. Our winter sale starts this Saturday and ends next Sunday. All coats and boots will be thirty percent off. Members can also get a free gift when they spend over fifty dollars. The store will stay open later than usual during the sale. Please ask our staff if you need any help. We hope to see you there.",
        pk: "오늘 저희 매장을 찾아 주셔서 감사합니다. 겨울 할인 행사가 이번 토요일에 시작해 다음 주 일요일에 끝납니다. 모든 코트와 부츠를 30퍼센트 할인합니다. 회원은 50달러 넘게 사면 사은품도 받을 수 있습니다. 행사 기간에는 매장을 평소보다 늦게까지 엽니다. 도움이 필요하면 직원에게 말씀해 주십시오. 행사에서 뵙기를 바랍니다.",
        s: ["It's about a winter sale at a store.", "Coats and boots will be thirty percent off, and members can get a free gift."], sk: "매장의 겨울 할인 행사 안내입니다. 코트와 부츠를 30퍼센트 할인하고, 회원은 사은품을 받을 수 있습니다." },
      { p: "A supermarket was throwing away a lot of fresh food every night. The manager wanted to stop this waste. So the store started selling bread, fruit, and vegetables at half price after eight in the evening. Many customers began shopping late to save money. Now the store throws away much less food, and its evening sales have gone up.",
        pk: "한 슈퍼마켓이 밤마다 신선 식품을 많이 버리고 있었습니다. 점장은 이 낭비를 막고 싶었습니다. 그래서 매장은 저녁 여덟 시 뒤에 빵, 과일, 채소를 반값에 팔기 시작했습니다. 많은 손님이 돈을 아끼려고 늦게 장을 보기 시작했습니다. 이제 매장이 버리는 음식은 훨씬 줄었고, 저녁 매출은 늘었습니다.",
        s: ["It's about a supermarket that wasted food.", "It sold fresh food at half price in the evening, and the waste went down."], sk: "음식을 버리던 슈퍼마켓 이야기입니다. 저녁에 신선 식품을 반값에 팔았더니 버리는 양이 줄었습니다." }
    ]
  },
  {
    id: "d8", topic: "곤란한 상황", start: "I would",
    fresh: [
      { q: "What would you do if your hotel room was too noisy?", qk: "호텔 방이 너무 시끄럽다면 어떻게 하겠습니까?",
        a: ["I would call the front desk.", "Then I would ask for a different room."], ak: "프런트에 전화하겠습니다. 그다음 다른 방을 달라고 하겠습니다." },
      { q: "Imagine you lost your bag at the airport. What would you do?", qk: "공항에서 가방을 잃어버렸다고 해 봅시다. 어떻게 하겠습니까?",
        a: ["I would go to the airline desk first.", "Then I would explain what my bag looks like."], ak: "먼저 항공사 창구로 가겠습니다. 그다음 가방이 어떻게 생겼는지 설명하겠습니다." },
      { q: "What would you do if a store gave you the wrong change?", qk: "가게에서 거스름돈을 잘못 받았다면 어떻게 하겠습니까?",
        a: ["I would tell the clerk right away.", "Then I would show the receipt and ask for the right amount."], ak: "바로 점원에게 말하겠습니다. 그다음 영수증을 보여 주고 맞는 금액을 달라고 하겠습니다." },
      { q: "If you bought a shirt and it was too small, what would you do?", qk: "셔츠를 샀는데 너무 작다면 어떻게 하겠습니까?",
        a: ["I would take it back to the store.", "Then I would exchange it for a bigger size."], ak: "가게에 다시 가져가겠습니다. 그다음 더 큰 치수로 바꾸겠습니다." },
      { q: "What would you do if you forgot your wallet at a restaurant?", qk: "식당에 지갑을 안 가져왔다면 어떻게 하겠습니까?",
        a: ["I would explain the problem to the owner.", "Then I would pay with my phone."], ak: "주인에게 사정을 설명하겠습니다. 그다음 전화기로 결제하겠습니다." },
      { q: "Imagine your computer stopped working before a big presentation. What would you do?", qk: "중요한 발표 직전에 컴퓨터가 멈췄다고 해 봅시다. 어떻게 하겠습니까?",
        a: ["I would borrow a coworker's computer.", "If I couldn't, I would present without slides."], ak: "동료의 컴퓨터를 빌리겠습니다. 빌릴 수 없으면 슬라이드 없이 발표하겠습니다." },
      { q: "What would you do if you sent an email to the wrong person?", qk: "이메일을 엉뚱한 사람에게 보냈다면 어떻게 하겠습니까?",
        a: ["I would send another email right away.", "I would say sorry and ask the person to delete it."], ak: "바로 이메일을 한 통 더 보내겠습니다. 사과하고 그 메일을 지워 달라고 부탁하겠습니다." },
      { q: "If you got lost in a foreign city, what would you do?", qk: "외국 도시에서 길을 잃는다면 어떻게 하겠습니까?",
        a: ["I would check the map on my phone.", "If it didn't work, I would ask someone on the street."], ak: "전화기로 지도를 확인하겠습니다. 그래도 안 되면 길에서 누군가에게 묻겠습니다." }
    ],
    sum: [
      { p: "Helen arrived at a hotel late at night. When she opened the door, the room was very cold, because the heater was broken. She called the front desk and asked for another room. But the hotel was full. So the manager brought her two extra blankets and a small heater. The next morning, he gave her a free breakfast and said sorry again.",
        pk: "헬렌은 밤늦게 호텔에 도착했습니다. 문을 열어 보니 난방기가 고장 나서 방이 아주 추웠습니다. 그녀는 프런트에 전화해 다른 방을 달라고 했습니다. 하지만 호텔은 방이 다 찼습니다. 그래서 지배인이 담요 두 장과 작은 난로를 가져다주었습니다. 다음 날 아침 그는 아침 식사를 무료로 주고 다시 사과했습니다.",
        s: ["It's about a cold hotel room.", "The hotel was full, so the manager gave her blankets, a heater, and a free breakfast."], sk: "추운 호텔 방 이야기입니다. 방이 다 차서 지배인이 담요와 난로, 무료 아침 식사를 주었습니다." },
      { p: "Peter had dinner at a restaurant with his friends. When he checked the bill, he saw that the restaurant had charged him twice for the same dish. He showed the bill to the waiter. The waiter checked the order and found the mistake. He fixed the bill right away, and the owner gave the table a free dessert. Later, Peter left a good review online.",
        pk: "피터는 친구들과 식당에서 저녁을 먹었습니다. 계산서를 확인해 보니 같은 음식 값이 두 번 청구돼 있었습니다. 그는 종업원에게 계산서를 보여 주었습니다. 종업원은 주문을 확인하고 잘못을 찾았습니다. 바로 계산서를 고쳤고, 주인은 그 테이블에 후식을 무료로 주었습니다. 나중에 피터는 온라인에 좋은 후기를 남겼습니다.",
        s: ["It's about a mistake on a restaurant bill.", "The restaurant charged him twice, but the waiter fixed it and they got a free dessert."], sk: "식당 계산서의 잘못 이야기입니다. 값이 두 번 청구됐지만 종업원이 고쳤고 후식을 무료로 받았습니다." },
      { p: "Attention, passengers on the flight to Singapore. Because of heavy snow, your flight will be delayed by about two hours. The new boarding time will be shown on the screens near gate twelve. Please stay in the gate area and listen for the next announcement. Free drinks and snacks are available at the information desk. We are sorry for the delay, and we thank you for your patience.",
        pk: "싱가포르행 항공편 승객 여러분께 안내 말씀 드립니다. 폭설 때문에 항공편이 두 시간쯤 늦어집니다. 새 탑승 시각은 12번 탑승구 근처 화면에 표시됩니다. 탑승구 구역에 머물며 다음 안내를 들어 주십시오. 안내 데스크에서 음료와 간식을 무료로 드립니다. 늦어져 죄송하며, 기다려 주셔서 감사합니다.",
        s: ["It's about a flight delay.", "The flight will be two hours late because of snow, so passengers should wait near the gate."], sk: "항공편 지연 안내입니다. 눈 때문에 두 시간 늦어지니 승객은 탑승구 근처에서 기다려야 합니다." },
      { p: "An online shoe store had many unhappy customers. People often ordered the wrong size, and sending the shoes back was slow and expensive. So the store changed its policy. Now customers can return shoes for free within thirty days. The store lost some money at first. But more people started buying there, and sales grew by twenty percent the next year.",
        pk: "한 온라인 신발 가게에는 불만인 손님이 많았습니다. 사람들은 치수를 잘못 주문하는 일이 잦았고, 신발을 돌려보내는 일은 느리고 돈이 많이 들었습니다. 그래서 가게는 정책을 바꿨습니다. 이제 손님은 30일 안에 신발을 무료로 반품할 수 있습니다. 가게는 처음에 돈을 조금 잃었습니다. 하지만 더 많은 사람이 그곳에서 사기 시작했고, 이듬해 매출이 20퍼센트 늘었습니다.",
        s: ["It's about an online shoe store.", "It made returns free, and more people started buying there."], sk: "온라인 신발 가게 이야기입니다. 반품을 무료로 바꿨더니 더 많은 사람이 그곳에서 사기 시작했습니다." }
    ]
  },
  {
    id: "d9", topic: "비교해서 말하기", start: "I prefer",
    fresh: [
      { q: "Which do you prefer, watching movies at home or at the theater?", qk: "영화를 집에서 보는 것과 극장에서 보는 것 중 어느 쪽이 좋은가요?",
        a: ["I prefer watching movies at home.", "Because it's comfortable, and I can stop anytime."], ak: "집에서 보는 쪽이 좋습니다. 편하고 언제든 멈출 수 있기 때문입니다." },
      { q: "Which do you prefer, traveling alone or traveling with other people?", qk: "혼자 하는 여행과 다른 사람과 하는 여행 중 어느 쪽이 좋은가요?",
        a: ["I prefer traveling with other people.", "Because we can share the cost and help each other."], ak: "다른 사람과 하는 여행이 좋습니다. 비용을 나누고 서로 도울 수 있기 때문입니다." },
      { q: "Is it better to work for a big company or a small company?", qk: "큰 회사에서 일하는 것과 작은 회사에서 일하는 것 중 어느 쪽이 나은가요?",
        a: ["I prefer a big company.", "Because there are more chances to work on big projects."], ak: "큰 회사가 좋습니다. 큰 프로젝트를 할 기회가 더 많기 때문입니다." },
      { q: "Which do you prefer, calling or texting?", qk: "전화와 문자 중 어느 쪽이 좋은가요?",
        a: ["I prefer texting.", "Because the other person can answer when they have time."], ak: "문자가 좋습니다. 상대가 시간이 날 때 답할 수 있기 때문입니다." },
      { q: "Is it better to exercise in the morning or in the evening?", qk: "운동은 아침에 하는 것과 저녁에 하는 것 중 어느 쪽이 나은가요?",
        a: ["I prefer the evening.", "Because I have to leave home early in the morning."], ak: "저녁이 좋습니다. 아침에는 일찍 집을 나서야 하기 때문입니다." },
      { q: "Which do you prefer, paper books or e-books?", qk: "종이책과 전자책 중 어느 쪽이 좋은가요?",
        a: ["I prefer paper books.", "Because my eyes get tired when I read on a screen."], ak: "종이책이 좋습니다. 화면으로 읽으면 눈이 피곤해지기 때문입니다." },
      { q: "Is it better to study alone or to take a class?", qk: "혼자 공부하는 것과 수업을 듣는 것 중 어느 쪽이 나은가요?",
        a: ["I prefer studying alone.", "Because I can study anytime, like on my way to work."], ak: "혼자 공부하는 쪽이 좋습니다. 출근길처럼 아무 때나 공부할 수 있기 때문입니다." },
      { q: "Which do you prefer, the mountains or the beach?", qk: "산과 바다 중 어느 쪽이 좋은가요?",
        a: ["I prefer the mountains.", "Because I like walking, and the view from the top is great."], ak: "산이 좋습니다. 걷는 것을 좋아하고, 꼭대기에서 보는 경치가 멋지기 때문입니다." }
    ],
    sum: [
      { p: "Julie got two job offers at the same time. One was from a big company, but the office was two hours from her home. The other was from a small company near her house, but the pay was lower. She thought about it for a week. In the end, she chose the small company, because she wanted more time with her family.",
        pk: "줄리는 일자리 제안 두 개를 동시에 받았습니다. 하나는 큰 회사였지만 사무실이 집에서 두 시간 거리였습니다. 다른 하나는 집 근처 작은 회사였지만 급여가 더 낮았습니다. 그녀는 일주일 동안 고민했습니다. 결국 가족과 보내는 시간을 더 원했기 때문에 작은 회사를 골랐습니다.",
        s: ["It's about a woman who had two job offers.", "She chose the small company near her home, because she wanted more family time."], sk: "일자리 제안 두 개를 받은 여자 이야기입니다. 가족과 보낼 시간을 더 원해서 집 근처 작은 회사를 골랐습니다." },
      { p: "Nick needed a new printer for his home office. He found a cheap one and an expensive one, and he bought the cheap one. But it broke after only three months, and the store would not fix it for free. So he bought the expensive one after all. It has worked well for five years. Now Nick always reads the reviews before he buys anything.",
        pk: "닉은 집 사무실에 쓸 새 프린터가 필요했습니다. 싼 것과 비싼 것을 찾았고, 싼 것을 샀습니다. 하지만 석 달 만에 고장 났고, 가게는 무료로 고쳐 주지 않았습니다. 그래서 결국 비싼 것을 샀습니다. 그 프린터는 5년 동안 잘 돌아갔습니다. 이제 닉은 무엇을 사든 먼저 후기를 읽습니다.",
        s: ["It's about buying a printer.", "The cheap one broke quickly, so he bought the expensive one, and it works well."], sk: "프린터를 산 이야기입니다. 싼 것이 금방 고장 나서 비싼 것을 샀고, 그것은 잘 돌아갑니다." },
      { p: "Good afternoon, everyone. Next month, the company will offer free English classes. You can choose a morning class before work or an evening class after work. Both classes meet twice a week, and each class has only fifteen seats. If you want to join, please send an email to the training team by this Friday. We will send you the schedule next week.",
        pk: "안녕하세요, 여러분. 다음 달에 회사가 무료 영어 수업을 엽니다. 출근 전 아침 수업이나 퇴근 뒤 저녁 수업 가운데 고를 수 있습니다. 두 수업 모두 일주일에 두 번이고, 수업마다 자리는 열다섯 개뿐입니다. 들으려면 이번 금요일까지 교육팀에 이메일을 보내 주십시오. 일정은 다음 주에 보내 드리겠습니다.",
        s: ["It's about free English classes at a company.", "Workers can choose a morning or an evening class, and they should sign up by Friday."], sk: "회사의 무료 영어 수업 안내입니다. 아침이나 저녁 수업을 고를 수 있고, 금요일까지 신청해야 합니다." },
      { p: "A restaurant had more than fifty dishes on its menu. The kitchen was always busy, and customers waited a long time for their food. So the owner decided to keep only the ten most popular dishes. Some customers were unhappy at first. But the food came out faster and tasted better. Soon, the restaurant had more customers than before.",
        pk: "한 식당의 메뉴에는 음식이 쉰 가지 넘게 있었습니다. 주방은 늘 바빴고, 손님은 음식을 오래 기다렸습니다. 그래서 주인은 가장 인기 있는 열 가지만 남기기로 했습니다. 처음에는 못마땅해하는 손님도 있었습니다. 하지만 음식이 더 빨리 나왔고 맛도 더 좋아졌습니다. 곧 식당에는 전보다 손님이 더 많아졌습니다.",
        s: ["It's about a restaurant with a big menu.", "The owner cut the menu, and the food got faster and better."], sk: "메뉴가 많던 식당 이야기입니다. 주인이 메뉴를 줄였더니 음식이 더 빨리 나오고 맛도 좋아졌습니다." }
    ]
  },
  {
    id: "d10", topic: "섞어서",
    fresh: [
      { q: "What do you usually do before you go to bed?", qk: "자기 전에 보통 무엇을 하나요?",
        a: ["I usually check my plan for the next day.", "Then I go to bed before midnight."], ak: "보통 다음 날 계획을 확인합니다. 그다음 자정 전에 잠자리에 듭니다." },
      { q: "What's your favorite day of the week?", qk: "일주일 가운데 어느 요일을 가장 좋아하나요?",
        a: ["I like Friday the most.", "Because the weekend starts, and I can relax."], ak: "금요일을 가장 좋아합니다. 주말이 시작되고 쉴 수 있기 때문입니다." },
      { q: "Why do people need hobbies?", qk: "사람에게 취미가 왜 필요한가요?",
        a: ["I think a hobby helps people forget about work.", "For me, running clears my head."], ak: "취미는 일을 잊게 해 준다고 생각합니다. 저는 달리면 머리가 맑아집니다." },
      { q: "What do you think about working with people from other countries?", qk: "다른 나라 사람들과 일하는 것을 어떻게 생각하나요?",
        a: ["I think it's a good chance to learn.", "But we need good English to understand each other."], ak: "배울 좋은 기회라고 생각합니다. 하지만 서로 이해하려면 영어를 잘해야 합니다." },
      { q: "Is safety more important than speed at work?", qk: "일할 때 안전이 속도보다 중요한가요?",
        a: ["I think safety always comes first.", "In construction, one accident can stop the whole project."], ak: "안전이 늘 먼저라고 생각합니다. 건설에서는 사고 한 번이 프로젝트 전체를 멈출 수 있습니다." },
      { q: "What would you do if you had one more hour every day?", qk: "날마다 한 시간이 더 생긴다면 무엇을 하겠습니까?",
        a: ["I would use it to exercise.", "These days, I don't have enough time to run."], ak: "운동하는 데 쓰겠습니다. 요즘은 달릴 시간이 모자랍니다." },
      { q: "If a customer was angry, what would you do?", qk: "손님이 화가 났다면 어떻게 하겠습니까?",
        a: ["I would listen to the customer first.", "Then I would say sorry and find a solution."], ak: "먼저 손님의 말을 듣겠습니다. 그다음 사과하고 해결책을 찾겠습니다." },
      { q: "Imagine you had to give a speech in English tomorrow. What would you do?", qk: "내일 영어로 연설해야 한다고 해 봅시다. 어떻게 하겠습니까?",
        a: ["I would write a short script tonight.", "Then I would practice it out loud many times."], ak: "오늘 밤에 짧은 원고를 쓰겠습니다. 그다음 소리 내어 여러 번 연습하겠습니다." }
    ],
    sum: [
      { p: "Grace moved to a new apartment last spring. Her upstairs neighbors made a lot of noise late at night, and she could not sleep. She did not want to fight, so she wrote a polite note and left it on their door. The next day, the neighbors came to say sorry. They put a thick carpet on the floor, and the noise stopped.",
        pk: "그레이스는 지난봄 새 아파트로 이사했습니다. 윗집 이웃이 밤늦게 큰 소리를 내서 잠을 잘 수 없었습니다. 싸우고 싶지 않았던 그녀는 공손한 쪽지를 써서 그 집 문에 붙여 두었습니다. 다음 날 이웃이 찾아와 사과했습니다. 그들은 바닥에 두꺼운 카펫을 깔았고, 소음은 멈췄습니다.",
        s: ["It's about noisy neighbors.", "She left a polite note, and the neighbors said sorry and fixed the problem."], sk: "시끄러운 이웃 이야기입니다. 공손한 쪽지를 남겼더니 이웃이 사과하고 문제를 해결했습니다." },
      { p: "Victor was a sales manager at a car company. He wanted to look good, so he reported higher sales numbers than the real ones. For a while, nobody noticed. But at the end of the year, the company checked the records and found the problem. Victor lost his job. Since then, the company has checked its sales numbers every month.",
        pk: "빅터는 자동차 회사의 영업 관리자였습니다. 잘 보이고 싶어서 판매 실적을 실제보다 높게 보고했습니다. 한동안 아무도 눈치채지 못했습니다. 하지만 연말에 회사가 기록을 확인하다가 문제를 찾았습니다. 빅터는 일자리를 잃었습니다. 그 뒤로 회사는 판매 실적을 달마다 확인합니다.",
        s: ["It's about a manager who lost his job.", "He reported false sales numbers, and the company found out."], sk: "일자리를 잃은 관리자 이야기입니다. 판매 실적을 거짓으로 보고했고, 회사가 그것을 알아냈습니다." },
      { p: "May I have your attention, please. The parking lot behind this building will be closed this weekend, because workers will paint new lines. Please move your car by Friday at six in the evening. During this time, you can park at the shopping mall across the street for free. The parking lot will open again on Monday morning. Thank you.",
        pk: "안내 말씀 드립니다. 이 건물 뒤 주차장은 새로 선을 칠하는 작업 때문에 이번 주말에 닫습니다. 금요일 저녁 여섯 시까지 차를 옮겨 주십시오. 이 기간에는 길 건너 쇼핑몰에 무료로 주차할 수 있습니다. 주차장은 월요일 아침에 다시 엽니다. 감사합니다.",
        s: ["It's about the parking lot behind the building.", "It will be closed this weekend, so people should park at the mall."], sk: "건물 뒤 주차장 안내입니다. 이번 주말에 닫으니 쇼핑몰에 주차해야 합니다." },
      { p: "A city library was almost empty on weekdays. Most people were at work during its opening hours. So the library changed its schedule. It now opens at noon and closes at ten at night. It also added a quiet study room and a small cafe. Since the change, the library has many more visitors, and many office workers come after dinner.",
        pk: "한 시립 도서관은 평일에 거의 비어 있었습니다. 문을 여는 시간에 사람들 대부분이 일하고 있었기 때문입니다. 그래서 도서관은 운영 시간을 바꿨습니다. 이제 정오에 열고 밤 열 시에 닫습니다. 조용한 열람실과 작은 카페도 새로 만들었습니다. 바꾼 뒤로 방문자가 훨씬 많아졌고, 저녁을 먹고 오는 직장인이 많습니다.",
        s: ["It's about a library with few visitors.", "It changed its hours to stay open at night, and more people came."], sk: "방문자가 적던 도서관 이야기입니다. 밤에도 열도록 시간을 바꿨더니 사람이 더 많이 왔습니다." }
    ]
  }
];
