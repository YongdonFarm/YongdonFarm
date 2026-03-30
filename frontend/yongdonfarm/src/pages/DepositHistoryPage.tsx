import { useCallback, useState } from 'react';
import AccountHistoryPageBase, {
  type AccountHistoryFilters,
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase.tsx';
import {
  searchParentChildMoney,
  type ParentMoneySearchSort,
} from '@/api/parent.ts';

interface DepositHistoryPageProps {
  childId: number;
  childName?: string;
  onBack?: () => void;
}

const formatDateToApi = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const parseTransactionDate = (value: string) => {
  if (value.length !== 8) {
    return new Date(value);
  }

  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(4, 6));
  const day = Number(value.slice(6, 8));

  return new Date(year, month - 1, day);
};

const mapSortOrder = (value: AccountHistoryFilters['sortOrder']): ParentMoneySearchSort =>
  value === 'oldest' ? 'OLDEST' : 'LATEST';

const DepositHistoryPage = ({
  childId,
  childName,
  onBack,
}: DepositHistoryPageProps) => {
  const [records, setRecords] = useState<AccountHistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFiltersChange = useCallback(
    async (filters: AccountHistoryFilters) => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await searchParentChildMoney(childId, {
          dateFrom: formatDateToApi(filters.startDate),
          dateTo: formatDateToApi(filters.endDate),
          sort: mapSortOrder(filters.sortOrder),
        });

        setRecords(
          response.data.paymentList.map((payment, index) => ({
            id: `${payment.transactionDate}-${payment.transactionSummary}-${index}`,
            title: payment.transactionSummary,
            amount: payment.transactionBalance,
            balance: payment.transactionAfterBalance,
            date: parseTransactionDate(payment.transactionDate),
          }))
        );
      } catch {
        setErrorMessage('입출금 내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
        setRecords([]);
      } finally {
        setIsLoading(false);
      }
    },
    [childId]
  );

  return (
    <AccountHistoryPageBase
      title={`${childName || '우리 자녀'} 입출금 내역`}
      records={records}
      onBack={onBack}
      isLoading={isLoading}
      errorMessage={errorMessage}
      onFiltersChange={handleFiltersChange}
      showTransactionTypeFilter={false}
      emptyMessage="조회된 입출금 내역이 없어요."
    />
  );
};

export default DepositHistoryPage;
