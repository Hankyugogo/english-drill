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
  }
];
