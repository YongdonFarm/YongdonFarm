export interface ProductOffer {
  id: string;
  name: string;
  description: string;
  amountText: string;
  periodText: string;
  rateText: string;
  available?: boolean;
}

export const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

export const calculateMonthlyInterest = (amount: number, annualLoanRate: number) =>
  Math.round((amount * annualLoanRate) / 12);
