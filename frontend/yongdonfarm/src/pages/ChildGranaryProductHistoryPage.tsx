import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import type {
  AccountHistoryFilters,
  AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase.tsx';
import AccountHistoryPageBase from '@/components/common/AccountHistoryPageBase.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import ProductTerminationModal from '@/components/common/ProductTerminationModal.tsx';
import {
  searchDepositTransactions,
  searchLoanTransactions,
  searchSavingTransactions,
  type AccountHistorySearchData,
  type AccountHistorySearchRequest,
  type LoanHistoryData,
} from '@/api/accountHistory.ts';
import { checkUserPin } from '@/api/auth.ts';
import { terminateDepositAccount, terminateSavingAccount } from '@/api/bankProducts.ts';
import type { GranaryCategory } from '@/constants/granary.ts';

interface LoanRepaymentPayload {
  productId: string;
  userLoanId?: string;
  productName: string;
}

interface ChildGranaryProductHistoryPageProps {
  onBack?: () => void;
  onTerminateConfirm?: () => void;
  onTermsClick?: (productId: string) => void;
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
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

interface TerminationAuthModalProps {
  open: boolean;
  productName: string;
  authCode: string;
  errorMessage: string;
  isSubmitting: boolean;
  onCodeInput: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

const codeLength = 4;
const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'];

const CompletionMark = () => {
  return (
    <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] shadow-[0_20px_40px_rgba(209,165,42,0.2)]">
      <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M18 33.5L28 43.5L46.5 24.5"
          stroke="#1F1A14"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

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
  onLoanRepaymentClick,
}: ProductSummaryCardProps) => {
  const actionButtons = useMemo(() => {
    if (category === 'deposit' || category === 'saving') {
      return [
        <PrimaryButton
          key="terms"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
          onClick={() => onTermsClick?.(productId)}
        >
          약관보기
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
  }, [category, name, onLoanRepaymentClick, onTermsClick, productId, rawProductId]);

  return (
    <BaseCard className="rounded-[30px] border-[rgba(63,44,28,0.18)] bg-white/90 px-6 py-5 shadow-none">
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {name}
          </h2>
          {category === 'loan' && loanSummary ? (
            <p className="text-[0.95rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
              남은 금액 {loanSummary.remainingAmount.toLocaleString('ko-KR')}원 / 전체{' '}
              {loanSummary.totalAmount.toLocaleString('ko-KR')}원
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

const TerminationAuthModal = ({
  open,
  productName,
  authCode,
  errorMessage,
  isSubmitting,
  onCodeInput,
  onCancel,
  onConfirm,
}: TerminationAuthModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(31,26,20,0.4)] px-5 py-6">
      <div className="w-full max-w-[360px] rounded-[28px] bg-white px-5 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <div className="space-y-2 text-center">
          <h2 className="text-[1.25rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            인증번호를 입력해 주세요
          </h2>
          <p className="text-[0.92rem] font-bold leading-6 text-[var(--yd-text-soft)]">
            {`${productName} 해지를 위해\n인증번호 4자리를 입력해 주세요.`}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          {Array.from({ length: codeLength }).map((_, index) => {
            const value = authCode[index];
            const isFilled = Boolean(value);

            return (
              <div
                key={index}
                className={`flex h-14 w-12 items-center justify-center rounded-[18px] border text-xl font-black transition ${
                  isFilled
                    ? 'border-[#c79b3d] bg-[#fff7d9] text-[var(--yd-text)]'
                    : 'border-[var(--yd-border)] bg-[rgba(255,250,240,0.86)] text-[#c9bda6]'
                }`}
              >
                {value || '•'}
              </div>
            );
          })}
        </div>

        {errorMessage ? (
          <p className="mt-4 text-center text-sm font-bold text-[#d14b4b]">{errorMessage}</p>
        ) : null}

        <div className="mt-6 rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.8)] p-4 shadow-[0_18px_36px_rgba(121,90,32,0.12)] backdrop-blur">
          <div className="grid grid-cols-3 gap-3">
            {keypadNumbers.map((key, index) => {
              if (key === '') {
                return <div key={`empty-${index}`} aria-hidden="true" className="h-16" />;
              }

              const isDelete = key === 'delete';

              return (
                <button
                  key={`${key}-${index}`}
                  type="button"
                  onClick={() => onCodeInput(key)}
                  className={`h-16 rounded-[24px] text-lg font-black transition ${
                    isDelete
                      ? 'bg-[#efe1bf] text-[#7c6644] hover:bg-[#e7d5aa]'
                      : 'bg-[rgba(255,250,240,0.96)] text-[var(--yd-text)] shadow-[inset_0_-4px_0_rgba(193,150,54,0.08)] hover:-translate-y-0.5 hover:bg-white'
                  }`}
                >
                  {isDelete ? '지움' : key}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-[20px] bg-[#d8d8d8] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text)] transition hover:bg-[#cfcfcf] disabled:cursor-not-allowed disabled:opacity-60"
          >
            취소하기
          </button>

          <PrimaryButton
            type="button"
            className="px-4 py-3 text-[0.95rem]"
            onClick={onConfirm}
            disabled={authCode.length !== codeLength || isSubmitting}
          >
            {isSubmitting ? '해지 중...' : '해지하기'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

const ChildGranaryProductHistoryPage = ({
  onBack,
  onTerminateConfirm,
  onTermsClick,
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
  const [isTerminationAuthModalOpen, setIsTerminationAuthModalOpen] = useState(false);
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
  const [terminateAuthCode, setTerminateAuthCode] = useState('');
  const [isTerminated, setIsTerminated] = useState(false);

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

  const handleTerminateAuthCodeInput = useCallback(
    (value: string) => {
      if (isTerminateSubmitting) {
        return;
      }

      if (value === 'delete') {
        setTerminateAuthCode((prev) => prev.slice(0, -1));
        return;
      }

      if (!value || terminateAuthCode.length >= codeLength) {
        return;
      }

      setTerminateAuthCode((prev) => `${prev}${value}`);

      if (terminateErrorMessage) {
        setTerminateErrorMessage('');
      }
    },
    [isTerminateSubmitting, terminateAuthCode.length, terminateErrorMessage]
  );

  const handleTerminateConfirm = useCallback(async () => {
    if (!Number.isFinite(numericProductId) || !category) {
      return;
    }

    setIsTerminationModalOpen(false);
    setTerminateErrorMessage('');
    setTerminateAuthCode('');
    setIsTerminationAuthModalOpen(true);
  }, [category, numericProductId]);

  const handleTerminateWithAuth = useCallback(async () => {
    if (!Number.isFinite(numericProductId) || !category || terminateAuthCode.length !== codeLength) {
      return;
    }

    setIsTerminateSubmitting(true);
    setTerminateErrorMessage('');

    try {
      await checkUserPin(terminateAuthCode);

      if (category === 'deposit') {
        await terminateDepositAccount(numericProductId);
      } else if (category === 'saving') {
        await terminateSavingAccount(numericProductId);
      }

      setIsTerminationAuthModalOpen(false);
      setTerminateAuthCode('');
      setIsTerminated(true);
    } catch {
      setTerminateAuthCode('');
      setTerminateErrorMessage('인증번호가 맞지 않거나 해지 처리에 실패했어요. 다시 시도해 주세요.');
    } finally {
      setIsTerminateSubmitting(false);
    }
  }, [category, numericProductId, onTerminateConfirm, terminateAuthCode]);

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

  if (isTerminated) {
    return (
      <div className="h-dvh overflow-hidden bg-transparent">
        <main className="mx-auto flex h-dvh max-w-[520px] flex-col items-center justify-center px-5 pb-6 pt-6 text-center">
          <div className="flex flex-1 flex-col items-center justify-center">
            <CompletionMark />

            <div className="mt-8 space-y-3">
              <h1 className="text-[1.75rem] font-black tracking-[-0.04em] text-[var(--yd-text)] sm:text-[2rem]">
                해지가 완료되었습니다
              </h1>
              <p className="text-[1rem] font-extrabold leading-7 text-[#a7a29a]">
                나의 곳간으로 돌아가서
                <br />
                바뀐 상품 현황을 확인해 보세요.
              </p>
            </div>
          </div>

          <PrimaryButton onClick={onTerminateConfirm}>확인</PrimaryButton>
        </main>
      </div>
    );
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
                  setTerminateAuthCode('');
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
            setTerminateAuthCode('');
          }}
          onConfirm={handleTerminateConfirm}
          isSubmitting={isTerminateSubmitting}
          errorMessage={terminateErrorMessage}
        />
      )}

      {category === 'loan' ? null : (
        <TerminationAuthModal
          open={isTerminationAuthModalOpen}
          productName={productName}
          authCode={terminateAuthCode}
          errorMessage={terminateErrorMessage}
          isSubmitting={isTerminateSubmitting}
          onCodeInput={handleTerminateAuthCodeInput}
          onCancel={() => {
            if (isTerminateSubmitting) {
              return;
            }

            setIsTerminationAuthModalOpen(false);
            setTerminateErrorMessage('');
            setTerminateAuthCode('');
          }}
          onConfirm={handleTerminateWithAuth}
        />
      )}
    </>
  );
};

export default ChildGranaryProductHistoryPage;
