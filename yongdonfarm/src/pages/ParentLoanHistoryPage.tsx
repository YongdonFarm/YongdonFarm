import { useMemo } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import AccountHistoryPageBase, {
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import type {
  ParentLoanHistoryData,
  ParentUserLoanItem,
} from '@/api/parent';

interface ParentLoanHistoryPageProps {
  childId: number;
  onBack?: () => void;
}

interface ParentLoanHistoryLocationState {
  loan?: ParentUserLoanItem;
}

const MOCK_LOAN_HISTORY_DATA: ParentLoanHistoryData = {
  loanName: '미리내 씨앗 대출',
  joinedAt: '2026.03.03 T 00:00:00',
  loanRate: 5,
  principalAmount: 50000,
  remainingAmount: 40000,
  userLoanList: [
    {
      transactionSummary: '대출금 상환',
      transactionBalance: -3600,
      transactionDate: '2026.02.27 T 00:00:00',
      transactionAfterBalance: 100000,
      transactionType: '출금',
    },
    {
      transactionSummary: '대출금 상환',
      transactionBalance: 3600,
      transactionDate: '2026.02.20 T 00:00:00',
      transactionAfterBalance: 103600,
      transactionType: '입금',
    },
    {
      transactionSummary: '대출금 상환',
      transactionBalance: -3600,
      transactionDate: '2026.02.14 T 00:00:00',
      transactionAfterBalance: 100000,
      transactionType: '출금',
    },
    {
      transactionSummary: '대출금 상환',
      transactionBalance: -3600,
      transactionDate: '2026.02.07 T 00:00:00',
      transactionAfterBalance: 100000,
      transactionType: '출금',
    },
  ],
};

const formatCurrency = (value: number) => `${Math.abs(value).toLocaleString('ko-KR')}원`;

const formatDate = (value: string) => {
  const normalizedValue = value.includes(' ') ? value.replace(' ', '') : value;
  const [datePart] = normalizedValue.split('T');

  if (!datePart) {
    return '-';
  }

  const normalizedDate = datePart.replaceAll('-', '.');
  return normalizedDate;
};

const parseHistoryDate = (value: string) => {
  const normalizedDateTime = value.replace(' T ', 'T').replaceAll('.', '-');
  const parsedDate = new Date(normalizedDateTime);
  return Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
};

const ParentLoanSummaryCard = ({ loan }: { loan: ParentLoanHistoryData }) => (
  <BaseCard className="rounded-[30px] border-[rgba(63,44,28,0.18)] bg-white/90 px-6 py-5 shadow-none">
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-black text-[var(--yd-text-soft)]">우리 자녀 대출 계좌</p>
        <h2 className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
          {loan.loanName}
        </h2>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1.5 text-[0.95rem] font-bold text-[var(--yd-text)]">
          <p>시작일자 - {formatDate(loan.joinedAt)}</p>
        </div>

        <div className="text-right text-[0.95rem] font-bold text-[var(--yd-text)]">
          <p>이자 금리 - {loan.loanRate}%</p>
          <p>
            남은 상환금 - {formatCurrency(loan.remainingAmount)} / {formatCurrency(loan.principalAmount)}
          </p>
        </div>
      </div>
    </div>
  </BaseCard>
);

const ParentLoanHistoryPage = ({ childId, onBack }: ParentLoanHistoryPageProps) => {
  const { userLoanId } = useParams();
  const location = useLocation();
  const locationState = (location.state ?? {}) as ParentLoanHistoryLocationState;
  void childId;

  const loanHistoryData = useMemo<ParentLoanHistoryData>(() => {
    if (!locationState.loan) {
      return MOCK_LOAN_HISTORY_DATA;
    }

    return {
      ...MOCK_LOAN_HISTORY_DATA,
      loanName: locationState.loan.loanName,
      joinedAt: locationState.loan.joinedAt,
      loanRate: locationState.loan.loanRate,
      principalAmount: locationState.loan.principalAmount,
      remainingAmount: locationState.loan.remainingAmount,
    };
  }, [locationState.loan]);

  const records = useMemo<AccountHistoryRecord[]>(
    () =>
      loanHistoryData.userLoanList.map((transaction, index) => ({
        id: `${userLoanId ?? 'mock'}-${index}`,
        title: transaction.transactionSummary,
        amount: transaction.transactionBalance,
        balance: transaction.transactionAfterBalance,
        date: parseHistoryDate(transaction.transactionDate),
      })),
    [loanHistoryData.userLoanList, userLoanId]
  );

  return (
    <AccountHistoryPageBase
      title="대출상환내역조회"
      records={records}
      onBack={onBack}
      headerContent={<ParentLoanSummaryCard loan={loanHistoryData} />}
    />
  );
};

export default ParentLoanHistoryPage;
