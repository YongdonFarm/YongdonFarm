import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import {
  searchParentChildLoanHistory,
  type ParentLoanHistoryData,
  type ParentUserLoanItem,
} from '@/api/parent.ts';
import AccountHistoryPageBase, {
  type AccountHistoryFilters,
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';

interface ParentLoanHistoryPageProps {
  childId: number;
  onBack?: () => void;
}

interface ParentLoanHistoryLocationState {
  loan?: ParentUserLoanItem;
}

interface ParentLoanSummary {
  loanId?: number;
  name: string;
  joinedAt?: string;
  loanRate?: number;
  remainingAmount: number;
  totalAmount: number;
}

const formatCurrency = (value: number) => `${Math.abs(value).toLocaleString('ko-KR')}원`;

const formatDate = (value?: string) => {
  if (!value) {
    return '-';
  }

  const normalizedValue = value.includes(' ') ? value.replace(' ', 'T') : value;
  const [datePart] = normalizedValue.split('T');

  if (!datePart) {
    return '-';
  }

  return datePart.replaceAll('-', '.');
};

const parseHistoryDate = (value: string) => {
  const parsedDate = new Date(value);
  return Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
};

const formatPayloadDate = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const ParentLoanSummaryCard = ({ loan }: { loan: ParentLoanSummary }) => (
  <BaseCard className="rounded-[26px] border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-4 shadow-none">
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-black text-[var(--yd-text-soft)]">대출 상품</p>
        <h2 className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
          {loan.name}
        </h2>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1.5 text-[0.95rem] font-bold text-[var(--yd-text)]">
          <p>대출일자 - {formatDate(loan.joinedAt)}</p>
          {typeof loan.loanRate === 'number' ? <p>대출 금리 - {loan.loanRate}%</p> : null}
        </div>

        <div className="text-right text-[0.95rem] font-bold text-[var(--yd-text)]">
          <p>남은 대출금액 - {formatCurrency(loan.remainingAmount)}</p>
          <p>총 대출금액 - {formatCurrency(loan.totalAmount)}</p>
        </div>
      </div>
    </div>
  </BaseCard>
);

const ParentLoanHistoryPage = ({ childId, onBack }: ParentLoanHistoryPageProps) => {
  const { userLoanId } = useParams();
  const location = useLocation();
  const locationState = (location.state ?? {}) as ParentLoanHistoryLocationState;

  const parsedUserLoanId = Number(userLoanId);
  const [loanHistoryData, setLoanHistoryData] = useState<ParentLoanHistoryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const fallbackLoanSummary = useMemo<ParentLoanSummary | null>(() => {
    if (!locationState.loan) {
      return null;
    }

    return {
      loanId: locationState.loan.userLoanId,
      name: locationState.loan.loanName,
      joinedAt: locationState.loan.joinedAt,
      loanRate: locationState.loan.loanRate,
      remainingAmount: locationState.loan.remainingAmount,
      totalAmount: locationState.loan.principalAmount,
    };
  }, [locationState.loan]);

  const summaryLoan = useMemo<ParentLoanSummary | null>(() => {
    if (loanHistoryData?.loan) {
      return {
        loanId: loanHistoryData.loan.loanId,
        name: loanHistoryData.loan.name,
        remainingAmount: loanHistoryData.loan.remainingAmount,
        totalAmount: loanHistoryData.loan.totalAmount,
        joinedAt: fallbackLoanSummary?.joinedAt,
        loanRate: fallbackLoanSummary?.loanRate,
      };
    }

    return fallbackLoanSummary;
  }, [fallbackLoanSummary, loanHistoryData]);

  const records = useMemo<AccountHistoryRecord[]>(
    () =>
      (loanHistoryData?.transactions ?? []).map((transaction) => ({
        id: String(transaction.transactionId),
        title: transaction.amount > 0 ? '대출 상환' : '대출 실행',
        amount: transaction.amount,
        balance: transaction.balance,
        date: parseHistoryDate(transaction.tradeAt),
      })),
    [loanHistoryData]
  );

  const handleFiltersChange = useCallback(
    async (filters: AccountHistoryFilters) => {
      if (!Number.isFinite(parsedUserLoanId)) {
        setErrorMessage('대출 정보를 찾을 수 없어요.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await searchParentChildLoanHistory(childId, parsedUserLoanId, {
          dateFrom: formatPayloadDate(filters.startDate),
          dateTo: formatPayloadDate(filters.endDate),
          type:
            filters.transactionType === 'all'
              ? 'ALL'
              : filters.transactionType === 'deposit'
                ? 'DEPOSIT'
                : 'WITHDRAW',
          sort: filters.sortOrder === 'latest' ? 'LATEST' : 'OLDEST',
        });

        setLoanHistoryData(response.data);
      } catch {
        setErrorMessage('대출 거래내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsLoading(false);
      }
    },
    [childId, parsedUserLoanId]
  );

  useEffect(() => {
    if (!Number.isFinite(parsedUserLoanId)) {
      setErrorMessage('대출 정보를 찾을 수 없어요.');
      setIsLoading(false);
    }
  }, [parsedUserLoanId]);

  return (
    <AccountHistoryPageBase
      title="대출 거래내역"
      records={records}
      onBack={onBack}
      headerContent={summaryLoan ? <ParentLoanSummaryCard loan={summaryLoan} /> : null}
      isLoading={isLoading}
      errorMessage={errorMessage}
      emptyMessage="조회 기간에 해당하는 대출 거래내역이 없어요."
      onFiltersChange={handleFiltersChange}
      showTransactionTypeFilter
    />
  );
};

export default ParentLoanHistoryPage;
