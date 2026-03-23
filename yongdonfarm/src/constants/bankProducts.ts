export interface ProductOffer {
  id: string;
  name: string;
  description: string;
  amountText: string;
  periodText: string;
  rateText: string;
}

export const initialVisibleCount = 4;
export const annualLoanRate = 0.03;

export const depositOffers: ProductOffer[] = [
  '기본 쌀가마니 예금',
  '단기 속성 볏단 예금',
  '황금 대지주 가마니 예금',
  '비상용 쌀독 예금',
  '벼이삭 차곡 예금',
  '풍년 준비 예금',
  '논두렁 착착 예금',
  '씨앗 품기 예금',
  '햇살 모으기 예금',
  '알찬 들판 예금',
  '곡식 창고 예금',
  '만복 가득 예금',
  '든든 수확 예금',
  '노을빛 예금',
  '싱싱 새싹 예금',
  '푸른 논길 예금',
].map((name, index) => ({
  id: `deposit-offer-${index + 1}`,
  name,
  description: '개인의 필요시기, 목적자금에 맞춰 가입해봐요!',
  amountText: '가입금액 (최소) 10,000원 ~ (최대) 200,000원',
  periodText: index % 2 === 0 ? '가입기간 6개월' : '가입기간 1년',
  rateText: '(12개월) 4.35%',
}));

export const savingOffers: ProductOffer[] = Array.from({ length: 16 }, (_, index) => ({
  id: `saving-offer-${index + 1}`,
  name: index % 2 === 0 ? '정기 풍년제 적금' : '차곡차곡 풍년제 적금',
  description: index % 2 === 0 ? '매달 모으면 이자가 쑥쑥!' : '매주 조금씩 모아도 든든해요!',
  amountText: '가입금액 (최소) 10,000원 ~ (최대) 200,000원',
  periodText: index % 3 === 0 ? '가입 기간: 7일' : '가입 기간: 30일',
  rateText: index % 3 === 0 ? '연이자 3%' : '연이자 3.5%',
}));

export const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

export const calculateMonthlyInterest = (amount: number) =>
  Math.round((amount * annualLoanRate) / 12);
