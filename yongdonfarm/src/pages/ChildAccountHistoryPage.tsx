import { useCallback, useMemo, useState } from 'react';
import AccountHistoryPageBase, {
  type AccountHistoryFilters,
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';
import {
  searchDemandDepositTransactions,
  type AccountHistorySort,
  type AccountHistoryTransactionType,
} from '@/api/accountHistory';

interface ChildAccountHistoryPageProps {
  childName: string;
  onBack?: () => void;
  onTransferClick?: () => void;
}

const formatDateToApi = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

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
  accountNumber,
  onTransferClick,
}: {
  accountNumber: string;
  onTransferClick?: () => void;
}) => {
  return (
    <BaseCard className="space-y-8 rounded-[34px] px-6 py-6">
      <div className="space-y-3">
        <p className="text-base font-extrabold text-[var(--yd-text)]">입출금 통장</p>
        <h2 className="text-[1.65rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
          내 통장 거래내역
        </h2>
        <p className="text-[1.45rem] font-extrabold tracking-[-0.03em] text-[var(--yd-text-soft)]">
          {accountNumber || '-'}
        </p>
      </div>

      <div className="flex justify-end">
        <PrimaryButton
          fullWidth={false}
          className="min-w-[180px] px-8 py-4 text-base"
          onClick={onTransferClick}
        >
          송금하기
        </PrimaryButton>
      </div>
    </BaseCard>
  );
};

const ChildAccountHistoryPage = ({
  childName,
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
    () => <ChildAccountSummaryCard accountNumber={accountNumber} onTransferClick={onTransferClick} />,
    [accountNumber, onTransferClick]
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
