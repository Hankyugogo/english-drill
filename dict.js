// 읽기 지문과 듣기 대본의 낱말 뜻. '낱말 뜻' 한 줄에 하나, 낱말은 기본형으로 적는다. 지문 속 모양(companies, hired)은 lemma()가 기본형으로 돌린다.
// 자리에 따라 뜻이 달라지는 말은 여기가 아니라 지문의 words에 적는다(그쪽이 먼저다).
(() => {
const T = `
about ~에 대해, 약(숫자 앞)
accept 받아들이다
accord 일치하다. according to = ~에 따르면
account 계좌, 계정
accountant 회계 담당자, 회계사
accurate 정확한
accurately 정확하게
across ~ 건너편에, 가로질러
actual 실제의
add 더하다, 덧붙이다
addition 추가, 더하기
additional 추가의
advance 앞섬, 진전. in advance = 미리
affect 영향을 주다
afford 살(감당할) 돈이 있다
after ~ 뒤에
afternoon 오후
again 다시
against ~에 대비해, ~에 맞서
agree 동의하다, 합의하다
ahead 앞으로, 앞서
air 공기
airline 항공사
airport 공항
alive 살아 있는
all 모든, 모두
alone 홀로, ~만으로
already 이미, 벌써
also ~도, 또한
although ~했지만(뒤에 주어와 동사)
always 늘
amount 금액, 양
and 그리고, ~와
announce 발표하다
announcement 발표
another 또 하나의, 다른
answer 답, 답하다
any 어떤 ~이든, 조금이라도
anything 아무것, 무엇이든
appear 나타나다, 드러나다
application 신청, 신청서
apply 신청하다
approval 승인
approve 승인하다
april 4월
aren't ~이 아니다(are not)
argument 다툼, 논쟁
around ~쯤, 둘레에
arrive 도착하다
article 글, 기사
as ~로서, ~만큼, ~할 때
ask 묻다, 부탁하다
asset 자산
assistant 보조 직원
at ~에
attach 붙이다, 첨부하다
attend 참석하다
august 8월
automatic 자동의
available 쓸 수 있는, 시간이 되는
avoid 피하다
away 멀리, 떨어져
back 뒤의, 뒤로, 되돌려
balance 균형, 잔액
bank 은행
basement 지하층
be ~이다, ~에 있다
beautiful 아름다운
because ~ 때문에(뒤에 주어와 동사)
become ~가 되다
before ~ 전에
begin 시작하다
believe 믿다, ~인 것 같다
best 가장 좋은
better 더 좋은
between ~ 사이에
bid 입찰, 입찰하다
bidder 입찰자
big 큰
black 검은
blow (바람을) 불다
book 책, 예약하다
borrow 빌리다
both 둘 다
branch 지점
bring 가져오다
broken 고장 난, 깨진
bucket 양동이
budget 예산
build 짓다, 만들다
builder 시공사, 건설업자
building 건물
bus 버스
business 사업, 회사
busy 바쁜
but 하지만
buy 사다
buyer 사는 쪽, 발주자
by ~까지, ~가(한), ~로
call 전화하다, 부르다
can ~할 수 있다
can't ~할 수 없다(cannot)
cancel 취소하다, 해지하다
car 자동차
careful 신중한, 꼼꼼한
carry 나르다, 떠안다
case 경우
cash 현금
cause 일으키다, 원인
chair 의자
change 바꾸다, 변경
charge 청구하다, 요금
cheap 싼
check 확인하다, 수표
choice 선택
choose 고르다
city 도시, 시
clean 청소하다, 깨끗한
clear 분명한, 명확한
client 고객, 발주자
close 닫다, 문을 닫다, 가까운
coffee 커피
college 대학
color 색, 컬러
come 오다
company 회사
compare 견주다, 비교하다
complete 끝내다, 완성된
concert 공연, 음악회
concrete 콘크리트
connect 연결하다, 관련짓다
consider 생각해 보다, 검토하다
construction 공사, 건설
consultant 컨설턴트, 자문
contact 연락하다
contract 계약, 계약서
contractor 시공사, 도급업체
control 통제하다, 관리하다
copy 사본, 한 부
corner 모퉁이
cost 비용, (비용이) 들다
could ~할 수 있었다, ~할 수도 있다
count 세다
cover (비용을) 감당하다, 다루다
crane 크레인
current 지금의
customer 고객
danger 위험
dangerous 위험한
date 날짜
day 날, 하루
dear (편지 첫머리) ~께
debt 빚, 부채
decide 정하다
decision 결정
delay 늦어짐, 늦추다
deliver 배달하다, 전달하다
delivery 배달
demand 수요, 요구
department 부서
depend 달려 있다, 의지하다
design 설계, 디자인
desk 책상
developer 시행사, 개발업자
didn't ~하지 않았다(did not)
difference 차이, 차액
difficult 어려운
dinner 저녁 식사
direct 직접의
director 이사, 책임자
disadvantage 단점
discount 할인
discuss 이야기하다, 논의하다
dislike 싫어하다
do 하다
document 서류
dollar 달러
don't ~하지 않다(do not)
door 문
draft 초안
drawer 서랍
drawing 도면, 그림
drill 구멍을 뚫다, 드릴 작업
driver 운전하는 사람
due 내야 하는, 마감인. due to = ~ 때문에
during ~ 동안(뒤에 명사)
e-mail 이메일
each 각각의
early 일찍, 이른
earn 벌다
easy 쉬운
eat 먹다
efficiency 효율
eighth 여덟 번째
eighty 여든
either 둘 중 하나, 어느 쪽이든
electricity 전기, 전기료
elevator 엘리베이터
employee 직원
end 끝, 끝나다
engineer 기사, 기술자
enough 충분한, 충분히
envelope 봉투
equal 같은
equipment 장비
estimate 어림하다, 견적
even ~조차, 더욱(비교급 앞)
every 모든
everyone 모든 사람
exactly 맞아요, 정확히
example 예
expect 기대하다, 예상하다
expense 비용, 지출
expensive 비싼
experience 경험
experienced 노련한, 경험 많은
expire 만료되다
explain 설명하다
explanation 설명
extra 추가의
fact 사실
factory 공장
fail 실패하다, 무너지다
fall 떨어지다, 줄다
far 훨씬(비교급 앞), 먼
fast 빠른, 빨리
february 2월
fee 수수료, 보수
few 거의 없는. a few = 몇몇의
fifteen 열다섯
fifth 다섯 번째
fifty 쉰
figure 숫자, 수치
file 서류철, 파일
fill 채우다
final 최종의, 마지막의
finally 마침내
finance 재무, 금융
financial 재무의, 금융의
find 찾다
fine 괜찮은, 좋은
finish 끝내다
first 첫째의, 먼저
fit 맞다
five 다섯
fix 고정하다, 고치다
fixed 고정된, 정해진
flight 비행기 편
floor 바닥, 층
flow 흐름
folder 폴더
follow 따르다
following 다음의
for ~을 위해, ~ 동안
forget 잊다, 빠뜨리다
forty 마흔
forward 앞으로
four 넷
free 비어 있는, 무료의
friday 금요일
from ~에서, ~부터
front 앞의, 앞
full 전부의, 가득 찬
furniture 가구
future 앞으로의, 미래
gap 틈, 차이
garage 차고, 주차장
gate 문, 출입구
get 얻다, 받다
give 주다
glove 장갑
go 가다
goal 목표
good 좋은
graduate 졸업하다
great 훌륭한
grow 늘다, 자라다
half 절반
hall 강당, 큰 방
handle 처리하다, 다루다
happen 일어나다
harmful 해로운
hasn't ~하지 않았다(has not)
have 가지고 있다, ~했다(동사 앞)
haven't ~하지 않았다(have not)
he 그(남자)
head 머리. head office = 본사
health 건강, 상태
healthy 건강한, 탄탄한
hear 듣다
heavy 무거운, (비가) 심한
hello 안녕하세요, 여보세요
help 돕다
here 여기
hi 안녕하세요
high 높은
hire 고용하다, 쓰다
holiday 휴일, 연휴
home 집
hope 바라다
hotel 호텔
hour 시간
hourly 시간당
how 어떻게, 얼마나
however 하지만
hurt 해를 끼치다, 다치게 하다
i'll 나는 ~할 것이다(I will)
i'm 나는 ~이다(I am)
idea 생각
if ~하면
imagine 상상하다, ~라고 해 보다
important 중요한
in ~ 안에, ~에
include 포함하다
income 소득, 수입
increase 늘다, 증가
indicate 나타내다, 보여 주다
indirect 간접의
inform 알리다
information 정보
inside ~ 안에
inspection 점검, 검사
instead 대신. instead of = ~ 대신에
instruction 설명서, 지시
insurance 보험
interest 이자, 관심
interview 면접
into ~ 안으로
investment 투자
invitation 초대, 초대장
invite 초대하다
invoice 청구서
isn't ~이 아니다(is not)
it 그것
it'll 그것은 ~할 것이다(it will)
job 일, 공사
join 참여하다, 함께하다
june 6월
just 방금, 딱
keep 계속 갖고 있다, 유지하다
key 열쇠, 중요한
kind 친절한
know 알다
labor 노동, 인건비
land 땅
large 큰
last 지난, 마지막의, 지속되다
late 늦은, 늦게
later 나중에
lead 이끌다
leader 이끄는 사람, 팀장
leak 새다, 새는 곳
lease 임대차계약, 임대차계약서
least 가장 적은. at least = 적어도
leave 떠나다, 남기다
lender 돈을 빌려주는 쪽
less 더 적은
let ~하게 하다
letter 편지
level 층, 수준
library 도서관
light 불, 조명
like 좋아하다, ~ 같은
limit 제한하다, 한도
line 선, 줄
list 목록
listener 듣는 사람
little 거의 없는, 적은
loan 대출
long 긴, 오래
look 보다, ~해 보이다
lose 잃다, 손해 보다
loss 손실
lot 부지, 구획. a lot = 많이
low 낮은
lunch 점심
machine 기계
main 주된
mainly 주로
make 만들다, (돈을) 벌다
man 남자
management 관리, 경영
manager 관리자, 부서장
many 많은
march 3월
mark 표시하다
material 자재, 자료
matter 중요하다, 문제
maximum 최대의, 최고의
may ~할 수도 있다, 5월(May)
maybe 아마, 어쩌면
me 나를, 나에게
mean 뜻하다
meaning 뜻
meet 만나다
meeting 회의, 모임
mention 말하다, 언급하다
middle 중간
might ~할지도 모른다
million 100만
mind 꺼리다, 마음
minute 분
miss 놓치다
mistake 실수
model 모델, 기종
monday 월요일
money 돈
month 달, 월
monthly 매달의, 월
more 더 많은, 더
morning 아침, 오전
most 대부분의, 가장
move 옮기다, 움직이다
movement 움직임
much 많은, 훨씬(비교급 앞)
must ~해야 한다
my 나의
near ~ 근처에
nearby 가까이에
need 필요하다
neither 둘 다 아닌
new 새로운
next 다음의
nice 좋은
night 밤
nine 아홉
no 하나도 없는, 아닌
nobody 아무도 ~ 않다
noise 소음
noisy 시끄러운
nor ~도 아니다
north 북쪽의
not ~ 않다
notice 통보, 공지
now 지금
number 수, 숫자
o'clock ~시 정각
october 10월
of ~의
off 꺼진, 떨어져
offer 제안하다, 제시하다
office 사무실, 사무소
officer 담당자, 임원
official 공식의
often 자주, 흔히
okay 괜찮은
old 오래된
on ~ 위에, ~에
once 한 번
one 하나, 하나의 것
online 온라인으로
only 오직, 유일한
open 열다, 열린
option 선택지
or 또는
order 주문, 주문하다. in order to = ~하려고
original 원래의
other 다른
out 밖으로
outdoor 야외의
outside ~ 밖에
over ~을 넘는, ~에 걸쳐
owe 빚지다, 갚을 돈이 있다
own 소유하다, 자기의
owner 주인, 소유주
page 쪽, 페이지
pair 한 쌍, 한 켤레
paper 종이
paragraph 문단
park 주차하다, 공원
part 부분, 일부
party 당사자, 모임
pass 통행권, 지나가다
pay 돈을 내다, 급여
payment 지급, 납부
people 사람들
per ~마다, ~당
percent 퍼센트
perhaps 아마, 어쩌면
period 기간
permit 허가증
photograph 사진
phrase 구, 표현
pick 고르다, 집다. pick up = 데리러 가다
place 놓다, 장소
plan 계획, 계획하다
please 부탁합니다, 기쁘게 하다
plus ~을 더해
point 점, 점수, 요점
post 올리다, 게시하다
practical 현실적인, 실제로 쓸 만한
prefer 더 좋아하다
prepare 준비하다
presentation 발표
president 사장, 대통령
pressure 압박, 압력
price 가격
print 인쇄하다
printer 프린터
probably 아마
problem 문제
product 제품
profit 이익
profitable 이익이 나는
project 사업, 프로젝트
proof 증명, 증거
protect 보호하다
provide 제공하다
public 공공의
purchase 사다, 구매
purchasing 구매, 구매 부서
purpose 목적. on purpose = 일부러
put 두다, 놓다
quality 품질
quarter 분기, 4분의 1
question 질문
quiet 조용한
rain 비
raise 올리다
rate 비율, 요금
rather 오히려. rather than = ~보다는
read 읽다
reader 읽는 사람
ready 준비된
real 진짜의, 실제의
really 정말로, 실제로
reason 이유
receive 받다
recommend 권하다
record 기록, 기록하다
reduce 줄이다
regard 여기다. regards = 안부(편지 맺음말)
regular 보통의, 정규의
remain 남다, 계속 ~이다
renew 갱신하다, 연장하다
rent 임차료, 빌리다
reopen 다시 열다
repair 고치다, 수리
repay 갚다
report 보고서, 알리다
request 요청하다
require 요구하다, 필요로 하다
reserve 예약하다
resort (기댈) 수단
responsible 책임지는, 맡은
result 결과, 실적
return 돌아오다
review 검토하다
revised 고친, 수정한
right 바로, 맞는
rise 오르다
risk 위험
risky 위험한
roadwork 도로 공사
roof 지붕
room 방
row 줄
safe 안전한
safety 안전
salary 급여
sale 판매, 매출
same 같은
saturday 토요일
save 아끼다, 저장하다
say 말하다
schedule 일정, 공정표
screen 화면
seal 봉하다
seat 자리, 좌석
second 둘째의, 두 번째
security 보안, 경비
see 보다
seem ~해 보이다
select 고르다
sell 팔다
send 보내다
sense 의미, 감각
separate 따로 된, 별도의
september 9월
service 서비스
set 정하다, 정해진
seven 일곱
several 몇몇의
share 나누다, 공유하다, 몫
she 그(여자)
sheet 종이 한 장, 표
shipment 배송물, 선적
shop 가게
short 짧은
should ~해야 한다, ~하는 편이 좋다
show 보여 주다
sick 아픈
side 쪽, 편
sign 서명하다, 신호
similar 비슷한
simple 간단한
since ~한 뒤로, ~이므로
sincerely (편지를 맺는 말) 진심을 담아
single 하나의
sit 앉다
site 현장, 장소
six 여섯
slightly 조금
slow 느린
slowly 느리게
small 작은
so 그래서, 아주
software 소프트웨어
solid 탄탄한, 단단한
some 몇몇의, 일부의
son 아들
soon 곧. as soon as = ~하자마자
south 남쪽의
speaker 말하는 사람
spending 지출
staff 직원들
stage 단계
stairs 계단
start 시작하다
statement 보고서, 진술
station 역
stay 머무르다, 계속 ~이다
steel 철강
step 조치, 단계
still 아직, 그래도
stock 재고, 주식
stop 멈추다
store 가게, 매장
street 거리, 길
strong 강한
subject 제목, 주제
submit 내다, 제출하다
subway 지하철
such 그런
suggest 제안하다, 암시하다
supplier 납품업체
supply 물품, 공급하다
suppose ~라고 해 보다, 생각하다
sure 그럼요, 확실한
take 가져가다, (시간이) 걸리다
talk 이야기하다
tax 세금
taxi 택시
tea 차
team 팀
technician 기술자
tell 말하다
ten 열
tenant 세입자, 입주사
tenth 열 번째
term 조건, 용어, 기간
terrible 아주 나쁜, 끔찍한
than ~보다
thank 고마워하다
that 그것, ~라는 것
then 그러면, 그때
there 거기, ~이 있다(there is)
they 그들, 그것들
think 생각하다
third 셋째의
thirty 서른
this 이것, 이
though ~했지만
three 셋
thursday 목요일
tile 타일
time 시간, 때, ~배
to ~에게, ~로, ~하는 것
today 오늘
together 함께
tomorrow 내일
tonight 오늘 밤
too 너무, ~도
top 맨 위의, 꼭대기
total 전체의, 합계
traffic 교통, 교통량
train 기차
training 교육, 훈련
transfer 이체, 옮기다
travel 출장, 여행
truck 트럭
true 맞는, 사실인
try 해 보다, 알아보다
tuesday 화요일
turn 돌다
twelve 열둘
twenty 스물
twice 두 번
two 둘
type 종류, 방식
unavoidable 피할 수 없는
underground 지하의
unfortunately 안타깝게도
unit (건물의) 한 호실, 단위
unless ~하지 않는 한
unload 짐을 내리다
until ~까지(계속)
up 위로
use 쓰다, 사용하다
useful 쓸모 있는
user 사용자
usual 평소의
usually 보통
very 아주
view 전망, 경치
visit 방문, 방문하다
visitor 방문객
voice 목소리
volume 양, 규모
wait 기다리다
walk 걷기, 걷다
want 원하다
warehouse 창고
warm 따뜻한
watch 지켜보다
water 물
way 방법, 길
we 우리
we'll 우리는 ~할 것이다(we will)
we've 우리는 ~했다(we have)
web 웹(인터넷)
wednesday 수요일
week 주
weekday 평일
weekend 주말
well 잘
what 무엇, ~한 것
when ~할 때, 언제
where 어디, 그곳에서
whether ~인지 아닌지
which 어느, 그것은(앞말을 받아)
white 흰
who 누구, ~한 사람
whole 전체의
why 왜, ~한 까닭
will ~할 것이다
wind 바람
window 창문
wish 바라다, 원하다
with ~와 함께, ~을 가진
within ~ 안에(기간)
without ~ 없이
woman 여자
wood 나무, 목재
word 낱말, 말
work 일, 공사, 일하다
worker 일하는 사람, 작업자
worth ~의 값어치가 있는
would ~할 것이다, ~하고 싶다
write 쓰다
writer 글쓴이
wrong 잘못된, 틀린
year 해, 년
yes 네, 맞다
yesterday 어제
yet 아직
you 당신, 여러분
you'll 당신은 ~할 것이다(you will)
`;
// 규칙으로 못 돌리는 모양
const IRR = `am is are was were been being>be|has had having>have|did does done doing>do|went gone goes>go|came>come|became>become|began begun>begin|bought>buy|built>build|brought>bring|chose chosen>choose|cost>cost|drew>draw|fell fallen>fall|found>find|forgot forgotten>forget|gave given>give|grew grown>grow|kept>keep|knew known>know|left>leave|lost losing>lose|made>make|meant>mean|met>meet|paid>pay|repaid>repay|rose risen>rise|said>say|saw seen>see|sold>sell|sent>send|showed shown>show|took taken>take|told>tell|wrote written>write|borrowed>borrow|fewer fewest>few|lowest lower>low|cheaper>cheap|closest>close|easier>easy|higher>high|larger>large|smaller>small|longer>long|faster>fast|canceled cancelled>cancel|its>it|his him>he|their them themselves they're>they|us our ours>we|your yours yourself>you|these>this|those>that|ones>one|used>use|using>use|city's cities>city|parties>party|supplies>supply|carries>carry|copies>copy|applying applies applied>apply|meetings>meeting|buildings>building|drawings>drawing|regards>regard|drilling>drill|cleaning>clean|management>management|sat>sit|ate eaten>eat|heard>hear|bigger>big|slower>slow|leaking>leak|booked>book|checking>check|she's her>she|earlier>early`;
const DICT = Object.create(null), FORM = Object.create(null);
T.trim().split("\n").forEach(l => { const i = l.indexOf(" "); DICT[l.slice(0, i)] = l.slice(i + 1) });
IRR.split("|").forEach(x => { const [a, b] = x.split(">"); a.split(" ").forEach(f => { if (f !== b) FORM[f] = b }) });
// 지문 속 모양 → 기본형. 못 찾으면 null(그 낱말은 눌리지 않는다: a, the, 사람·지명, 숫자).
const lemma = w => {
  const k = w.toLowerCase().replace(/’/g, "'");
  if (DICT[k]) return k;
  if (FORM[k]) return DICT[FORM[k]] ? FORM[k] : null;
  const c = [];
  if (/'s?$/.test(k)) c.push(k.replace(/'s?$/, ""));
  if (/ies$/.test(k)) c.push(k.slice(0, -3) + "y");
  if (/es$/.test(k)) c.push(k.slice(0, -2));
  if (/s$/.test(k)) c.push(k.slice(0, -1));
  if (/ied$/.test(k)) c.push(k.slice(0, -3) + "y");
  if (/ed$/.test(k)) c.push(k.slice(0, -2), k.slice(0, -1), k.slice(0, -3));
  if (/ing$/.test(k)) c.push(k.slice(0, -3), k.slice(0, -3) + "e", k.slice(0, -4));
  if (/s'$/.test(k)) c.push(k.slice(0, -2));
  return c.find(x => DICT[x]) || null;
};
window.WORDS = { DICT, lemma };
})();
