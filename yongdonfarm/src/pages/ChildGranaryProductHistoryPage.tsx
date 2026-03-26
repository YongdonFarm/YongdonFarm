import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import type { AccountHistoryFilters, AccountHistoryRecord } from '@/components/common/AccountHistoryPageBase';
import ActionButton from '@/components/common/ActionButton';
import AccountHistoryPageBase from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';
import ProductTerminationModal from '@/components/common/ProductTerminationModal';
import {
  getDepositTransactions,
  searchSavingTransactions,
  type AccountHistorySearchData,
  type AccountHistorySearchRequest,
} from '@/api/accountHistory';
import {
  terminateDepositAccount,
  terminateSavingAccount,
} from '@/api/bankProducts';
import { getGranaryProductById, type GranaryCategory } from '@/constants/granary';

interface SavingTransferPayload {
  productId: string;
  productName: string;
  accountNumber: string;
}

interface LoanRepaymentPayload {
  productId: string;
  productName: string;
}

interface ChildGranaryProductHistoryPageProps {
  onBack?: () => void;
  onTerminateConfirm?: () => void;
  onTermsClick?: (productId: string) => void;
  onSavingTransferClick?: (payload: SavingTransferPayload) => void;
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

interface ProductSummaryCardProps {
  productId: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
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
    title: transaction.description,
    amount: transaction.amount,
    balance: transaction.balance,
    date: new Date(transaction.tradeAt),
  }));

const parseNumericProductId = (productId: string) => {
  const [, numericPart] = productId.split('-');
  const parsed = Number(numericPart);
  return Number.isFinite(parsed) ? parsed : null;
};

const ProductSummaryCard = ({
  productId,
  category,
  name,
  accountNumber,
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
        onClick={() => onLoanRepaymentClick?.({ productId, productName: name })}
      >
        상환하기
      </PrimaryButton>,
    ];
  }, [accountNumber, category, name, onLoanRepaymentClick, onSavingTransferClick, onTermsClick, productId]);

  return (
    <BaseCard className="rounded-[30px] border-[rgba(63,44,28,0.18)] bg-white/90 px-6 py-5 shadow-none">
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {name}
          </h2>
          <p className="text-[0.95rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
            {accountNumber}
          </p>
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
  const [isTerminationModalOpen, setIsTerminationModalOpen] = useState(false);
  const [records, setRecords] = useState<AccountHistoryRecord[]>([]);
  const [accountNumber, setAccountNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isTerminateSubmitting, setIsTerminateSubmitting] = useState(false);
  const [terminateErrorMessage, setTerminateErrorMessage] = useState('');
  const product = productId ? getGranaryProductById(productId) : undefined;
  const numericProductId = product ? parseNumericProductId(product.id) : null;

  const loadDepositHistory = useCallback(async () => {
    if (!product || product.category !== 'deposit' || numericProductId === null) {
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await getDepositTransactions(numericProductId);
      setAccountNumber(response.data.accountNumber);
      setRecords(mapTransactionsToRecords(response.data));
    } catch {
      setErrorMessage('거래 내역을 불러오지 못했어요.');
    } finally {
      setIsLoading(false);
    }
  }, [numericProductId, product]);

  const loadSavingHistory = useCallback(
    async (filters: AccountHistoryFilters) => {
      if (!product || product.category !== 'saving' || numericProductId === null) {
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
        setRecords(mapTransactionsToRecords(response.data));
      } catch {
        setErrorMessage('거래 내역을 불러오지 못했어요.');
      } finally {
        setIsLoading(false);
      }
    },
    [numericProductId, product]
  );

  const handleTerminateConfirm = useCallback(async () => {
    if (!product || numericProductId === null) {
      return;
    }

    setIsTerminateSubmitting(true);
    setTerminateErrorMessage('');

    try {
      if (product.category === 'deposit') {
        await terminateDepositAccount(numericProductId);
      } else if (product.category === 'saving') {
        await terminateSavingAccount(numericProductId);
      }

      setIsTerminationModalOpen(false);
      onTerminateConfirm?.();
    } catch {
      setTerminateErrorMessage('해지하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsTerminateSubmitting(false);
    }
  }, [numericProductId, onTerminateConfirm, product]);

  useEffect(() => {
    if (!product) {
      return;
    }

    if (product.category === 'deposit') {
      void loadDepositHistory();
      return;
    }

    if (product.category === 'loan') {
      setAccountNumber(product.accountNumber);
      setRecords(product.history);
    }
  }, [loadDepositHistory, product]);

  if (!product) {
    return <Navigate to="/child/store" replace />;
  }

  return (
    <>
      <AccountHistoryPageBase
        title="상품 거래 내역"
        records={product.category === 'loan' ? product.history : records}
        onBack={onBack}
        isLoading={isLoading}
        errorMessage={errorMessage}
        showFilters={product.category === 'saving'}
        onFiltersChange={product.category === 'saving' ? loadSavingHistory : undefined}
        headerContent={
          <ProductSummaryCard
            productId={product.id}
            category={product.category}
            name={product.name}
            accountNumber={accountNumber || product.accountNumber}
            onTermsClick={onTermsClick}
            onSavingTransferClick={onSavingTransferClick}
            onLoanRepaymentClick={onLoanRepaymentClick}
          />
        }
        footerContent={
          product.category === 'loan' ? null : (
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

      {product.category === 'loan' ? null : (
        <ProductTerminationModal
          open={isTerminationModalOpen}
          productName={product.name}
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
