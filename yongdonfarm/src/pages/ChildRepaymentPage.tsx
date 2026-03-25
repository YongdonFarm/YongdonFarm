import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BaseCard from '@/components/common/BaseCard';
import PageHeader from '@/components/common/PageHeader';
import PrimaryButton from '@/components/common/PrimaryButton';
import { getChildHome } from '@/api/child';
import { getLoanRepaymentInfo } from '@/api/loan';

interface ChildRepaymentPageProps {
  onBack?: () => void;
  onRepaymentSubmit?: (payload: {
    senderAccountTitle: string;
    senderAccountNumber: string;
    senderName: string;
    receiverAccountTitle: string;
    receiverAccountNumber: string;
    receiverName: string;
    transferAmount: string;
  }) => void;
}

interface LoanRepaymentLocationState {
  source?: 'granary-loan';
  productId?: string;
  productName?: string;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const AccountCard = ({ title, accountNumber }: { title: string; accountNumber: string }) => {
  return (
    <BaseCard className="rounded-[30px] border border-[rgba(31,26,20,0.14)] px-6 py-5 shadow-none">
      <div className="space-y-2">
        <p className="text-[1.05rem] font-black text-[var(--yd-text)]">{title}</p>
        <p className="text-[0.95rem] font-extrabold text-[var(--yd-text)]">계좌번호 - {accountNumber}</p>
      </div>
    </BaseCard>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-[1.05rem] font-black text-[var(--yd-text)]">{label}</span>
      <span className="text-[1.05rem] font-black text-[var(--yd-text-soft)]">{value}</span>
    </div>
  );
};

const ChildRepaymentPage = ({ onBack, onRepaymentSubmit }: ChildRepaymentPageProps) => {
  const location = useLocation();
  const locationState = (location.state ?? {}) as LoanRepaymentLocationState;
  const isLoanRepaymentFlow = locationState.source === 'granary-loan';
  const [repaymentAmount, setRepaymentAmount] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderAccountNumber, setSenderAccountNumber] = useState('');
  const [receiverAccountNumber, setReceiverAccountNumber] = useState('');
  const [availableAmount, setAvailableAmount] = useState(0);
  const [remainingRepaymentAmount, setRemainingRepaymentAmount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const sanitizedAmount = repaymentAmount.replace(/[^0-9]/g, '');

  useEffect(() => {
    let isMounted = true;

    const initializeRepaymentPage = async () => {
      if (!locationState.productId) {
        setErrorMessage('대출 정보를 확인할 수 없어요.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage('');

        const [childResponse, loanResponse] = await Promise.all([
          getChildHome(),
          getLoanRepaymentInfo(locationState.productId),
        ]);

        if (!isMounted) {
          return;
        }

        setSenderName(childResponse.data.nickname);
        setSenderAccountNumber(loanResponse.data.withdrawalAccountNumber);
        setReceiverAccountNumber(loanResponse.data.depositAccountNumber);
        setAvailableAmount(loanResponse.data.balance);
        setRemainingRepaymentAmount(loanResponse.data.loanBalance);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('상환 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void initializeRepaymentPage();

    return () => {
      isMounted = false;
    };
  }, [locationState.productId]);

  const senderAccountTitle = useMemo(
    () => `${senderName || '내'}의 입출금 통장`,
    [senderName]
  );

  const receiverAccountTitle = useMemo(
    () =>
      isLoanRepaymentFlow
        ? `${locationState.productName ?? '대출'} 상환 계좌`
        : '상환 계좌',
    [isLoanRepaymentFlow, locationState.productName]
  );

  const amountTitle = isLoanRepaymentFlow ? '얼마를 상환할까요?' : '얼마를 보낼까요?';
  const receiverDisplayLabel = isLoanRepaymentFlow ? '통장에 표시될 메모' : '받는 분';
  const receiverDisplayValue = isLoanRepaymentFlow
    ? locationState.productName ?? '대출 상환'
    : receiverAccountTitle;

  return (
    <div className="min-h-screen bg-transparent pb-10">
      <PageHeader
        title=""
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="이전으로 이동"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'<'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-3 max-w-[520px] px-5">
        {isLoading ? (
          <p className="text-sm font-semibold text-[var(--yd-text-soft)]">상환 정보를 불러오고 있어요.</p>
        ) : (
          <section className="space-y-7">
            {errorMessage ? <p className="text-sm font-semibold text-[#d55442]">{errorMessage}</p> : null}

            <div className="space-y-4">
              <AccountCard title={senderAccountTitle} accountNumber={senderAccountNumber} />
              <AccountCard title={receiverAccountTitle} accountNumber={receiverAccountNumber} />
            </div>

            <section className="space-y-3">
              <h1 className="text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                {amountTitle}
              </h1>
              <p className="text-[1.05rem] font-bold text-[#b3aea4]">
                출금 가능 금액 - {formatCurrency(availableAmount)}
              </p>
              <p className="text-[1.05rem] font-bold text-[#b3aea4]">
                상환 가능 금액 - {formatCurrency(remainingRepaymentAmount)}
              </p>
            </section>

            <div className="space-y-3">
              <input
                type="text"
                inputMode="numeric"
                value={repaymentAmount}
                onChange={(event) => setRepaymentAmount(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
                placeholder="상환 금액을 입력해 주세요"
              />
            </div>

            <section className="mt-8 space-y-5">
              <InfoRow label={receiverDisplayLabel} value={receiverDisplayValue} />
              <InfoRow label="보내는 분" value={senderName || '-'} />

              <PrimaryButton
                disabled={!sanitizedAmount || Boolean(errorMessage)}
                onClick={() =>
                  onRepaymentSubmit?.({
                    senderAccountTitle,
                    senderAccountNumber,
                    senderName,
                    receiverAccountTitle,
                    receiverAccountNumber,
                    receiverName: locationState.productName ?? '대출 상환',
                    transferAmount: `${Number(sanitizedAmount).toLocaleString('ko-KR')}원`,
                  })
                }
              >
                {isLoanRepaymentFlow ? '상환하기' : '이체하기'}
              </PrimaryButton>
            </section>
          </section>
        )}
      </main>
    </div>
  );
};

export default ChildRepaymentPage;
