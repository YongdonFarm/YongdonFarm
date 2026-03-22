import { type AccountHistoryRecord } from '@/components/common/AccountHistoryPageBase';

export type GranaryCategory = 'deposit' | 'saving' | 'loan';

export interface GranaryProduct {
  id: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
  amountLabel: string;
  rateLabel: string;
  termsLabel: string;
  history: AccountHistoryRecord[];
}

export const granaryCategoryLabels: Record<GranaryCategory, string> = {
  deposit: '예금',
  saving: '적금',
  loan: '대출',
};

const createHistory = (
  seed: string,
  entries: Array<{ title: string; amount: number; balance: number; date: string }>
): AccountHistoryRecord[] =>
  entries.map((entry, index) => ({
    id: `${seed}-${index + 1}`,
    title: entry.title,
    amount: entry.amount,
    balance: entry.balance,
    date: new Date(entry.date),
  }));

export const granaryProducts: GranaryProduct[] = [
  {
    id: 'deposit-1',
    category: 'deposit',
    name: '예금 상품 이름 A',
    accountNumber: '981-123456-12-123',
    amountLabel: '잔액: 100,000원',
    rateLabel: '연 3%',
    termsLabel: '약관보기',
    history: createHistory('deposit-1', [
      { title: '역삼대로점(메가MGC)', amount: -3600, balance: 1000000, date: '2026-02-27' },
      { title: '역삼대로점(메가MGC)', amount: 3600, balance: 1003600, date: '2026-02-20' },
      { title: '역삼대로점(메가MGC)', amount: -3600, balance: 1000000, date: '2026-02-16' },
      { title: '역삼대로점(메가MGC)', amount: 3600, balance: 1003600, date: '2026-02-10' },
      { title: '역삼대로점(메가MGC)', amount: -3600, balance: 1000000, date: '2026-02-02' },
    ]),
  },
  {
    id: 'deposit-2',
    category: 'deposit',
    name: '단단한 예금',
    accountNumber: '981-123456-12-456',
    amountLabel: '잔액: 280,000원',
    rateLabel: '연 2.8%',
    termsLabel: '약관보기',
    history: createHistory('deposit-2', [
      { title: '자동이체 입금', amount: 50000, balance: 280000, date: '2026-03-10' },
      { title: '문구점', amount: -7800, balance: 230000, date: '2026-03-04' },
      { title: '용돈 충전', amount: 30000, balance: 237800, date: '2026-02-24' },
    ]),
  },
  {
    id: 'deposit-3',
    category: 'deposit',
    name: '반짝 예금',
    accountNumber: '981-123456-12-789',
    amountLabel: '잔액: 430,000원',
    rateLabel: '연 3.1%',
    termsLabel: '약관보기',
    history: createHistory('deposit-3', [
      { title: '학원비 출금', amount: -85000, balance: 430000, date: '2026-03-08' },
      { title: '정기 입금', amount: 100000, balance: 515000, date: '2026-03-01' },
    ]),
  },
  {
    id: 'deposit-4',
    category: 'deposit',
    name: '튼튼 예금',
    accountNumber: '981-123456-12-321',
    amountLabel: '잔액: 90,000원',
    rateLabel: '연 2.6%',
    termsLabel: '약관보기',
    history: createHistory('deposit-4', [
      { title: '간식 구매', amount: -5400, balance: 90000, date: '2026-03-11' },
      { title: '용돈 입금', amount: 20000, balance: 95400, date: '2026-03-02' },
    ]),
  },
  {
    id: 'deposit-5',
    category: 'deposit',
    name: '꿈나무 예금',
    accountNumber: '981-123456-12-654',
    amountLabel: '잔액: 560,000원',
    rateLabel: '연 3.2%',
    termsLabel: '약관보기',
    history: createHistory('deposit-5', [
      { title: '보너스 입금', amount: 120000, balance: 560000, date: '2026-03-06' },
      { title: '체험학습', amount: -45000, balance: 440000, date: '2026-02-26' },
    ]),
  },
  {
    id: 'deposit-6',
    category: 'deposit',
    name: '차곡 예금',
    accountNumber: '981-123456-12-987',
    amountLabel: '잔액: 210,000원',
    rateLabel: '연 2.9%',
    termsLabel: '약관보기',
    history: createHistory('deposit-6', [
      { title: '저축 챌린지', amount: 25000, balance: 210000, date: '2026-03-03' },
      { title: '책 구매', amount: -16000, balance: 185000, date: '2026-02-21' },
    ]),
  },
  {
    id: 'saving-1',
    category: 'saving',
    name: '씨앗 적금',
    accountNumber: '221-123456-12-123',
    amountLabel: '잔액: 70,000원',
    rateLabel: '연 4.2%',
    termsLabel: '약관보기',
    history: createHistory('saving-1', [
      { title: '정기 납입', amount: 10000, balance: 70000, date: '2026-03-15' },
      { title: '정기 납입', amount: 10000, balance: 60000, date: '2026-02-15' },
    ]),
  },
  {
    id: 'saving-2',
    category: 'saving',
    name: '모험 적금',
    accountNumber: '221-123456-12-456',
    amountLabel: '잔액: 125,000원',
    rateLabel: '연 4.0%',
    termsLabel: '약관보기',
    history: createHistory('saving-2', [
      { title: '정기 납입', amount: 25000, balance: 125000, date: '2026-03-01' },
      { title: '정기 납입', amount: 25000, balance: 100000, date: '2026-02-01' },
    ]),
  },
  {
    id: 'saving-3',
    category: 'saving',
    name: '토닥 적금',
    accountNumber: '221-123456-12-789',
    amountLabel: '잔액: 46,000원',
    rateLabel: '연 3.8%',
    termsLabel: '약관보기',
    history: createHistory('saving-3', [
      { title: '정기 납입', amount: 23000, balance: 46000, date: '2026-03-10' },
      { title: '정기 납입', amount: 23000, balance: 23000, date: '2026-02-10' },
    ]),
  },
  {
    id: 'saving-4',
    category: 'saving',
    name: '우주 적금',
    accountNumber: '221-123456-12-321',
    amountLabel: '잔액: 310,000원',
    rateLabel: '연 4.5%',
    termsLabel: '약관보기',
    history: createHistory('saving-4', [
      { title: '정기 납입', amount: 50000, balance: 310000, date: '2026-03-05' },
      { title: '정기 납입', amount: 50000, balance: 260000, date: '2026-02-05' },
    ]),
  },
  {
    id: 'saving-5',
    category: 'saving',
    name: '튼튼 적금',
    accountNumber: '221-123456-12-654',
    amountLabel: '잔액: 88,000원',
    rateLabel: '연 3.9%',
    termsLabel: '약관보기',
    history: createHistory('saving-5', [
      { title: '정기 납입', amount: 22000, balance: 88000, date: '2026-03-12' },
      { title: '정기 납입', amount: 22000, balance: 66000, date: '2026-02-12' },
    ]),
  },
  {
    id: 'loan-1',
    category: 'loan',
    name: '도전 대출',
    accountNumber: '551-123456-12-123',
    amountLabel: '잔액: 300,000원',
    rateLabel: '연 5.5%',
    termsLabel: '약관보기',
    history: createHistory('loan-1', [
      { title: '대출 실행', amount: 300000, balance: 300000, date: '2026-03-14' },
      { title: '원리금 상환', amount: -20000, balance: 280000, date: '2026-03-20' },
    ]),
  },
  {
    id: 'loan-2',
    category: 'loan',
    name: '스텝업 대출',
    accountNumber: '551-123456-12-456',
    amountLabel: '잔액: 180,000원',
    rateLabel: '연 5.1%',
    termsLabel: '약관보기',
    history: createHistory('loan-2', [
      { title: '대출 실행', amount: 180000, balance: 180000, date: '2026-03-01' },
      { title: '원리금 상환', amount: -15000, balance: 165000, date: '2026-03-18' },
    ]),
  },
  {
    id: 'loan-3',
    category: 'loan',
    name: '부스터 대출',
    accountNumber: '551-123456-12-789',
    amountLabel: '잔액: 420,000원',
    rateLabel: '연 6.0%',
    termsLabel: '약관보기',
    history: createHistory('loan-3', [
      { title: '대출 실행', amount: 420000, balance: 420000, date: '2026-02-25' },
      { title: '원리금 상환', amount: -40000, balance: 380000, date: '2026-03-16' },
    ]),
  },
  {
    id: 'loan-4',
    category: 'loan',
    name: '새싹 대출',
    accountNumber: '551-123456-12-321',
    amountLabel: '잔액: 150,000원',
    rateLabel: '연 4.9%',
    termsLabel: '약관보기',
    history: createHistory('loan-4', [
      { title: '대출 실행', amount: 150000, balance: 150000, date: '2026-02-12' },
      { title: '원리금 상환', amount: -12000, balance: 138000, date: '2026-03-12' },
    ]),
  },
  {
    id: 'loan-5',
    category: 'loan',
    name: '자람 대출',
    accountNumber: '551-123456-12-654',
    amountLabel: '잔액: 95,000원',
    rateLabel: '연 5.3%',
    termsLabel: '약관보기',
    history: createHistory('loan-5', [
      { title: '대출 실행', amount: 95000, balance: 95000, date: '2026-02-03' },
      { title: '원리금 상환', amount: -8000, balance: 87000, date: '2026-03-09' },
    ]),
  },
];

export const getGranaryProductById = (id: string) =>
  granaryProducts.find((product) => product.id === id);
