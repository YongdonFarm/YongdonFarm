import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import type { AccountHistoryFilters, AccountHistoryRecord } from '@/components/common/AccountHistoryPageBase';
import ActionButton from '@/components/common/ActionButton';
import AccountHistoryPageBase from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';
import ProductTerminationModal from '@/components/common/ProductTerminationModal';
import {
  searchDepositTransactions,
  searchLoanTransactions,
  searchSavingTransactions,
  type AccountHistorySearchData,
  type AccountHistorySearchRequest,
  type LoanHistoryData,
} from '@/api/accountHistory';
import { terminateDepositAccount, terminateSavingAccount } from '@/api/bankProducts';
import type { GranaryCategory } from '@/constants/granary';

interface SavingTransferPayload {
  productId: string;
  productName: string;
  accountNumber: string;
}

interface LoanRepaymentPayload {
  productId: string;
  userLoanId?: string;
  productName: string;
}

interface ChildGranaryProductHistoryPageProps {
  onBack?: () => void;
  onTerminateConfirm?: () => void;
  onTermsClick?: (productId: string) => void;
  onSavingTransferClick?: (payload: SavingTransferPayload) => void;
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

interface GranaryProductLocationState {
  category?: GranaryCategory;
  rawProductId?: string;
  productName?: string;
  accountNumber?: string;
}

interface ProductSummaryCardProps {
  productId: string;
  rawProductId: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
  loanSummary?: {
    remainingAmount: number;
    totalAmount: number;
  } | null;
  onTermsClick?: (productId: string) => void;
  onSavingTransferClick?: (payload: SavingTransferPayload) => void;
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

const formatRequestDate = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const mapTransactionType = (value: AccountHistoryFilters['transactionType']) => {
  if (value === 'deposit') return 'DEPOSIT';
  if (value === 'withdraw') return 'WITHDRAW';
  return 'ALL';
};

const mapSortOrder = (value: AccountHistoryFilters['sortOrder']) =>
  value === 'oldest' ? 'OLDEST' : 'LATEST';

const mapTransactionsToRecords = (data: AccountHistorySearchData): AccountHistoryRecord[] =>
  data.transactions.map((transaction) => ({
    id: String(transaction.transactionId),
    title: transaction.description ?? '',
    amount: transaction.amount,
    balance: transaction.balance,
    date: new Date(transaction.tradeAt),
  }));

const mapLoanTransactionsToRecords = (data: LoanHistoryData): AccountHistoryRecord[] =>
  data.transactions.map((transaction) => ({
    id: String(transaction.transactionId),
    title: transaction.amount >= 0 ? '대출' : '대출 상환',
    amount: transaction.amount,
    balance: transaction.balance,
    date: new Date(transaction.tradeAt),
  }));

const getDefaultFilters = (): AccountHistorySearchRequest => {
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setMonth(startDate.getMonth() - 1);

  return {
    dateFrom: formatRequestDate(startDate),
    dateTo: formatRequestDate(endDate),
    type: 'ALL',
    sort: 'LATEST',
  };
};

const parseProductRoute = (productId: string) => {
  const [category, rawProductId] = productId.split('-');

  if (
    (category === 'deposit' || category === 'saving' || category === 'loan') &&
    rawProductId
  ) {
    return {
      category,
      rawProductId,
    } as { category: GranaryCategory; rawProductId: string };
  }

  return null;
};

const ProductSummaryCard = ({
  productId,
  rawProductId,
  category,
  name,
  accountNumber,
  loanSummary,
  onTermsClick,
  onSavingTransferClick,
  onLoanRepaymentClick,
}: ProductSummaryCardProps) => {
  const actionButtons = useMemo(() => {
    if (category === 'deposit') {
      return [
        <PrimaryButton
          key="terms"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
          onClick={() => onTermsClick?.(productId)}
        >
          약관 보기
        </PrimaryButton>,
      ];
    }

    if (category === 'saving') {
      return [
        <ActionButton
          key="terms"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-4 py-2.5 text-[0.85rem] shadow-none"
          onClick={() => onTermsClick?.(productId)}
        >
          약관 보기
        </ActionButton>,
        <PrimaryButton
          key="saving-action"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
          onClick={() =>
            onSavingTransferClick?.({
              productId,
              productName: name,
              accountNumber,
            })
          }
        >
          이체하기
        </PrimaryButton>,
      ];
    }

    return [
      <PrimaryButton
        key="repay"
        type="button"
        fullWidth={false}
        className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
        onClick={() =>
          onLoanRepaymentClick?.({
            productId,
            userLoanId: rawProductId,
            productName: name,
          })
        }
      >
        상환하기
      </PrimaryButton>,
    ];
  }, [accountNumber, category, name, onLoanRepaymentClick, onSavingTransferClick, onTermsClick, productId, rawProductId]);

  return (
    <BaseCard className="rounded-[30px] border-[rgba(63,44,28,0.18)] bg-white/90 px-6 py-5 shadow-none">
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {name}
          </h2>
          {category === 'loan' && loanSummary ? (
            <p className="text-[0.95rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
              남은 금액 {loanSummary.remainingAmount.toLocaleString('ko-KR')}원 / 전체 {loanSummary.totalAmount.toLocaleString('ko-KR')}원
            </p>
          ) : accountNumber ? (
            <p className="text-[0.95rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
              {accountNumber}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap justify-end gap-2">{actionButtons}</div>
      </div>
    </BaseCard>
  );
};

const ChildGranaryProductHistoryPage = ({
  onBack,
  onTerminateConfirm,
  onTermsClick,
  onSavingTransferClick,
  onLoanRepaymentClick,
}: ChildGranaryProductHistoryPageProps) => {
  const { productId } = useParams();
  const location = useLocation();
  const locationState = (location.state ?? {}) as GranaryProductLocationState;
  const parsedProduct = productId ? parseProductRoute(productId) : null;
  const category = locationState.category ?? parsedProduct?.category;
  const rawProductId = locationState.rawProductId ?? parsedProduct?.rawProductId;
  const numericProductId = rawProductId ? Number(rawProductId) : NaN;

  const [isTerminationModalOpen, setIsTerminationModalOpen] = useState(false);
  const [records, setRecords] = useState<AccountHistoryRecord[]>([]);
  const [accountNumber, setAccountNumber] = useState(locationState.accountNumber ?? '');
  const [loanSummary, setLoanSummary] = useState<{
    remainingAmount: number;
    totalAmount: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isTerminateSubmitting, setIsTerminateSubmitting] = useState(false);
  const [terminateErrorMessage, setTerminateErrorMessage] = useState('');

  const productName = locationState.productName ?? '상품';

  const loadDepositHistory = useCallback(async () => {
    if (category !== 'deposit' || !Number.isFinite(numericProductId)) {
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await searchDepositTransactions(numericProductId);
      setAccountNumber(response.data.accountNumber);
      setLoanSummary(null);
      setRecords(mapTransactionsToRecords(response.data));
    } catch {
      setErrorMessage('예금 거래내역을 불러오지 못했어요.');
    } finally {
      setIsLoading(false);
    }
  }, [category, numericProductId]);

  const loadSavingHistory = useCallback(
    async (filters: AccountHistoryFilters) => {
      if (category !== 'saving' || !Number.isFinite(numericProductId)) {
        return;
      }

      const payload: AccountHistorySearchRequest = {
        dateFrom: formatRequestDate(filters.startDate),
        dateTo: formatRequestDate(filters.endDate),
        type: mapTransactionType(filters.transactionType),
        sort: mapSortOrder(filters.sortOrder),
      };

      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await searchSavingTransactions(numericProductId, payload);
        setAccountNumber(response.data.accountNumber);
        setLoanSummary(null);
        setRecords(mapTransactionsToRecords(response.data));
      } catch {
        setErrorMessage('적금 거래내역을 불러오지 못했어요.');
      } finally {
        setIsLoading(false);
      }
    },
    [category, numericProductId]
  );

  const loadLoanHistory = useCallback(async () => {
    if (category !== 'loan' || !Number.isFinite(numericProductId)) {
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await searchLoanTransactions(numericProductId, getDefaultFilters());
      setAccountNumber('');
      setLoanSummary({
        remainingAmount: response.data.loan.remainingAmount,
        totalAmount: response.data.loan.totalAmount,
      });
      setRecords(mapLoanTransactionsToRecords(response.data));
    } catch {
      setErrorMessage('대출 거래내역을 불러오지 못했어요.');
    } finally {
      setIsLoading(false);
    }
  }, [category, numericProductId]);

  const handleTerminateConfirm = useCallback(async () => {
    if (!Number.isFinite(numericProductId) || !category) {
      return;
    }

    setIsTerminateSubmitting(true);
    setTerminateErrorMessage('');

    try {
      if (category === 'deposit') {
        await terminateDepositAccount(numericProductId);
      } else if (category === 'saving') {
        await terminateSavingAccount(numericProductId);
      }

      setIsTerminationModalOpen(false);
      onTerminateConfirm?.();
    } catch {
      setTerminateErrorMessage('해지하지 못했어요. 잠시 후 다시 확인해 주세요.');
    } finally {
      setIsTerminateSubmitting(false);
    }
  }, [category, numericProductId, onTerminateConfirm]);

  useEffect(() => {
    if (category === 'deposit') {
      void loadDepositHistory();
      return;
    }

    if (category === 'loan') {
      void loadLoanHistory();
    }
  }, [category, loadDepositHistory, loadLoanHistory]);

  if (!productId || !category || !rawProductId || !Number.isFinite(numericProductId)) {
    return <Navigate to="/child/store" replace />;
  }

  return (
    <>
      <AccountHistoryPageBase
        title="거래내역"
        records={records}
        onBack={onBack}
        isLoading={isLoading}
        errorMessage={errorMessage}
        showFilters={category === 'saving'}
        onFiltersChange={category === 'saving' ? loadSavingHistory : undefined}
        headerContent={
          <ProductSummaryCard
            productId={productId}
            rawProductId={rawProductId}
            category={category}
            name={productName}
            accountNumber={accountNumber}
            loanSummary={loanSummary}
            onTermsClick={onTermsClick}
            onSavingTransferClick={onSavingTransferClick}
            onLoanRepaymentClick={onLoanRepaymentClick}
          />
        }
        footerContent={
          category === 'loan' ? null : (
            <div className="pb-6">
              <button
                type="button"
                onClick={() => {
                  setTerminateErrorMessage('');
                  setIsTerminationModalOpen(true);
                }}
                className="w-full rounded-[12px] border border-[var(--yd-border)] bg-[rgba(255,252,244,0.96)] px-5 py-3.5 text-[1rem] font-black text-[var(--yd-text)]"
              >
                해지하기
              </button>
            </div>
          )
        }
      />

      {category === 'loan' ? null : (
        <ProductTerminationModal
          open={isTerminationModalOpen}
          productName={productName}
          onCancel={() => {
            if (isTerminateSubmitting) {
              return;
            }

            setIsTerminationModalOpen(false);
            setTerminateErrorMessage('');
          }}
          onConfirm={handleTerminateConfirm}
          isSubmitting={isTerminateSubmitting}
          errorMessage={terminateErrorMessage}
        />
      )}
    </>
  );
};

export default ChildGranaryProductHistoryPage;
