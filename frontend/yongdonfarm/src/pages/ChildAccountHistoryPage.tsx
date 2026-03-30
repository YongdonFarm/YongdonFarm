import { useCallback, useMemo, useState } from 'react';
import AccountHistoryPageBase, {
  type AccountHistoryFilters,
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import {
  searchDemandDepositTransactions,
  type AccountHistorySort,
  type AccountHistoryTransactionType,
} from '@/api/accountHistory.ts';

interface ChildAccountHistoryPageProps {
  childName: string;
  balance?: number | null;
  onBack?: () => void;
  onTransferClick?: () => void;
}

const formatDateToApi = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const mapTransactionType = (value: AccountHistoryFilters['transactionType']): AccountHistoryTransactionType => {
  if (value === 'deposit') {
    return 'DEPOSIT';
  }

  if (value === 'withdraw') {
    return 'WITHDRAW';
  }

  return 'ALL';
};

const mapSortOrder = (value: AccountHistoryFilters['sortOrder']): AccountHistorySort =>
  value === 'oldest' ? 'OLDEST' : 'LATEST';

const ChildAccountSummaryCard = ({
  balance,
  accountNumber,
  onTransferClick,
}: {
  balance?: number | null;
  accountNumber: string;
  onTransferClick?: () => void;
}) => {
  return (
    <BaseCard className="space-y-5 rounded-[30px] px-5 py-5">
      <div className="space-y-2">
        <p className="text-base font-extrabold text-[var(--yd-text)]">내 통장 거래내역</p>
        <p className="text-[1rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text-soft)]">
          {accountNumber || '-'}
        </p>
        <h2 className="text-right text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
          {balance === null || balance === undefined ? '-' : formatCurrency(balance)}
        </h2>
      </div>

      <div className="flex justify-end">
        <PrimaryButton
          fullWidth={false}
          className="min-w-[168px] px-7 py-3.5 text-[0.95rem]"
          onClick={onTransferClick}
        >
          이체하기
        </PrimaryButton>
      </div>
    </BaseCard>
  );
};

const ChildAccountHistoryPage = ({
  childName,
  balance,
  onBack,
  onTransferClick,
}: ChildAccountHistoryPageProps) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [records, setRecords] = useState<AccountHistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFiltersChange = useCallback(async (filters: AccountHistoryFilters) => {
    try {
      setIsLoading(true);
      setErrorMessage('');

      const response = await searchDemandDepositTransactions({
        dateFrom: formatDateToApi(filters.startDate),
        dateTo: formatDateToApi(filters.endDate),
        type: mapTransactionType(filters.transactionType),
        sort: mapSortOrder(filters.sortOrder),
      });

      setAccountNumber(response.data.accountNumber);
      setRecords(
        response.data.transactions.map((transaction) => ({
          id: String(transaction.transactionId),
          title: transaction.description ?? '',
          amount: transaction.amount,
          balance: transaction.balance,
          date: new Date(transaction.tradeAt),
        }))
      );
    } catch {
      setErrorMessage('거래내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      setRecords([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const headerContent = useMemo(
    () => (
      <ChildAccountSummaryCard
        balance={balance}
        accountNumber={accountNumber}
        onTransferClick={onTransferClick}
      />
    ),
    [accountNumber, balance, onTransferClick]
  );

  return (
    <AccountHistoryPageBase
      title={`${childName} 통장 거래 내역`}
      headerContent={headerContent}
      records={records}
      onBack={onBack}
      isLoading={isLoading}
      errorMessage={errorMessage}
      onFiltersChange={handleFiltersChange}
      emptyMessage="조회된 거래내역이 없어요."
    />
  );
};

export default ChildAccountHistoryPage;
