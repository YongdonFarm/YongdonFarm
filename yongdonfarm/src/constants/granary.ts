import { type AccountHistoryRecord } from '@/components/common/AccountHistoryPageBase';

export type GranaryCategory = 'deposit' | 'saving' | 'loan';
export type GranaryLoanStatus = 'ACTIVE' | 'PENDING';

export interface GranaryProduct {
  id: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
  amountLabel: string;
  rateLabel: string;
  termsLabel: string;
  history: AccountHistoryRecord[];
  gift?: string;
  loanStatus?: GranaryLoanStatus;
  loanStartedAt?: string;
  loanRequestedAt?: string;
  remainingAmountLabel?: string;
  requestedAmountLabel?: string;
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
    name: '차곡차곡 예금',
    accountNumber: '981-123456-12-123',
    amountLabel: '잔액: 100,000원',
    rateLabel: '연 3.0%',
    termsLabel: '약관 확인',
    gift: '치킨 쿠폰',
    history: createHistory('deposit-1', [
      { title: '예금 최초 가입', amount: 100000, balance: 100000, date: '2026-03-02' },
      { title: '예금 이자 지급', amount: 1200, balance: 101200, date: '2026-03-20' },
    ]),
  },
  {
    id: 'deposit-2',
    category: 'deposit',
    name: '씨앗모음 예금',
    accountNumber: '981-123456-12-456',
    amountLabel: '잔액: 280,000원',
    rateLabel: '연 2.8%',
    termsLabel: '약관 확인',
    history: createHistory('deposit-2', [
      { title: '예금 최초 가입', amount: 280000, balance: 280000, date: '2026-02-18' },
      { title: '예금 이자 지급', amount: 1800, balance: 281800, date: '2026-03-18' },
    ]),
  },
  {
    id: 'saving-1',
    category: 'saving',
    name: '반짝 적금',
    accountNumber: '221-123456-12-123',
    amountLabel: '잔액: 70,000원',
    rateLabel: '연 4.2%',
    termsLabel: '약관 확인',
    history: createHistory('saving-1', [
      { title: '적금 자동 납입', amount: 10000, balance: 60000, date: '2026-02-15' },
      { title: '적금 자동 납입', amount: 10000, balance: 70000, date: '2026-03-15' },
    ]),
  },
  {
    id: 'saving-2',
    category: 'saving',
    name: '꾸준 적금',
    accountNumber: '221-123456-12-456',
    amountLabel: '잔액: 125,000원',
    rateLabel: '연 4.0%',
    termsLabel: '약관 확인',
    history: createHistory('saving-2', [
      { title: '적금 자동 납입', amount: 25000, balance: 100000, date: '2026-02-01' },
      { title: '적금 자동 납입', amount: 25000, balance: 125000, date: '2026-03-01' },
    ]),
  },
  {
    id: 'loan-1',
    category: 'loan',
    name: '자녀가 정한 대출 목적 A',
    accountNumber: '551-123456-12-123',
    amountLabel: '잔액: 6,000원',
    rateLabel: '연 5.5%',
    termsLabel: '약관 확인',
    loanStatus: 'ACTIVE',
    loanStartedAt: '2025.02.09',
    remainingAmountLabel: '6,000원',
    history: createHistory('loan-1', [
      { title: '대출금 지급', amount: 30000, balance: 30000, date: '2025-02-09' },
      { title: '대출금 상환', amount: -24000, balance: 6000, date: '2026-03-18' },
    ]),
  },
  {
    id: 'loan-2',
    category: 'loan',
    name: '자녀가 정한 대출 목적 B',
    accountNumber: '551-123456-12-456',
    amountLabel: '잔액: 6,000원',
    rateLabel: '연 5.1%',
    termsLabel: '약관 확인',
    loanStatus: 'ACTIVE',
    loanStartedAt: '2025.02.09',
    remainingAmountLabel: '6,000원',
    history: createHistory('loan-2', [
      { title: '대출금 지급', amount: 30000, balance: 30000, date: '2025-02-09' },
      { title: '대출금 상환', amount: -24000, balance: 6000, date: '2026-03-18' },
    ]),
  },
  {
    id: 'loan-3',
    category: 'loan',
    name: '자녀가 정한 대출 목적 C',
    accountNumber: '551-123456-12-789',
    amountLabel: '잔액: 6,000원',
    rateLabel: '연 6.0%',
    termsLabel: '약관 확인',
    loanStatus: 'ACTIVE',
    loanStartedAt: '2025.02.09',
    remainingAmountLabel: '6,000원',
    history: createHistory('loan-3', [
      { title: '대출금 지급', amount: 30000, balance: 30000, date: '2025-02-09' },
      { title: '대출금 상환', amount: -24000, balance: 6000, date: '2026-03-18' },
    ]),
  },
  {
    id: 'loan-4',
    category: 'loan',
    name: '자녀가 정한 대출 목적 A',
    accountNumber: '551-123456-12-321',
    amountLabel: '원금: 30,000원',
    rateLabel: '연 4.9%',
    termsLabel: '약관 확인',
    loanStatus: 'PENDING',
    loanRequestedAt: '2025.03.09',
    requestedAmountLabel: '30,000원',
    history: createHistory('loan-4', [
      { title: '대출 신청', amount: 0, balance: 0, date: '2025-03-09' },
    ]),
  },
];

export const getGranaryProductById = (id: string) =>
  granaryProducts.find((product) => product.id === id);
