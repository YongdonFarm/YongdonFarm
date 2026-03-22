import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BaseCard from '@/components/common/BaseCard';
import PageHeader from '@/components/common/PageHeader';
import PrimaryButton from '@/components/common/PrimaryButton';

interface ChildRepaymentPageProps {
  onBack?: () => void;
  onRepaymentSubmit?: (payload: {
    senderAccountTitle: string;
    senderAccountNumber: string;
    receiverAccountTitle: string;
    receiverAccountNumber: string;
    transferAmount: string;
  }) => void;
}

interface LoanRepaymentLocationState {
  source?: 'granary-loan';
  productId?: string;
  productName?: string;
}

const senderAccountTitle = 'SSAFY 은행 계좌에서';
const senderAccountNumber = '110785998256';
const receiverAccountNumber = '981025681234567';
const availableAmount = '1,240,000원';
const remainingRepaymentAmount = '40,000원';
const senderDisplayName = '김민수';

const AccountCard = ({ title, accountNumber }: { title: string; accountNumber: string }) => {
  return (
    <BaseCard className="rounded-[30px] border border-[rgba(31,26,20,0.14)] px-6 py-5 shadow-none">
      <div className="space-y-2">
        <p className="text-[1.05rem] font-black text-[var(--yd-text)]">{title}</p>
        <p className="text-[0.95rem] font-extrabold text-[var(--yd-text)]">통장번호 - {accountNumber}</p>
      </div>
    </BaseCard>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-[1.05rem] font-black text-[var(--yd-text)]">{label}</span>
      <span className="flex items-center gap-2 text-[1.05rem] font-black text-[var(--yd-text-soft)]">
        {value}
        <span aria-hidden="true" className="text-[1.35rem] leading-none">
          ›
        </span>
      </span>
    </div>
  );
};

const ChildRepaymentPage = ({ onBack, onRepaymentSubmit }: ChildRepaymentPageProps) => {
  const location = useLocation();
  const locationState = (location.state ?? {}) as LoanRepaymentLocationState;
  const isLoanRepaymentFlow = locationState.source === 'granary-loan';
  const [repaymentAmount, setRepaymentAmount] = useState('');
  const sanitizedAmount = repaymentAmount.replace(/[^0-9]/g, '');

  const receiverAccountTitle = useMemo(
    () =>
      isLoanRepaymentFlow
        ? `${locationState.productName ?? '대출'} 상품으로`
        : 'SSAFY 은행 계좌로',
    [isLoanRepaymentFlow, locationState.productName]
  );

  const amountTitle = isLoanRepaymentFlow ? '얼마를 상환할까요?' : '얼마를 이체하시겠어요?';
  const receiverDisplayLabel = isLoanRepaymentFlow ? '상환 상품 통장표기' : '받는 분 통장표기';
  const receiverDisplayValue = isLoanRepaymentFlow
    ? locationState.productName ?? '대출 상품'
    : '홍길동';

  return (
    <div className="min-h-screen bg-transparent pb-10">
      <PageHeader
        title=""
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'‹'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-3 max-w-[520px] px-5">
        <section className="space-y-7">
          <div className="space-y-4">
            <AccountCard title={senderAccountTitle} accountNumber={senderAccountNumber} />
            <AccountCard title={receiverAccountTitle} accountNumber={receiverAccountNumber} />
          </div>

          <section className="space-y-3">
            <h1 className="text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              {amountTitle}
            </h1>
            <p className="text-[1.05rem] font-bold text-[#b3aea4]">출금 가능 금액 - {availableAmount}</p>
            <p className="text-[1.05rem] font-bold text-[#b3aea4]">
              남은 상환 금액 - {remainingRepaymentAmount}
            </p>
          </section>

          <div className="space-y-3">
            <input
              type="text"
              inputMode="numeric"
              value={repaymentAmount}
              onChange={(event) => setRepaymentAmount(event.target.value.replace(/[^0-9]/g, ''))}
              className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
              placeholder="상환 금액을 입력하세요"
            />
          </div>

          <section className="mt-8 space-y-5">
            <InfoRow label={receiverDisplayLabel} value={receiverDisplayValue} />
            <InfoRow label="내 통장표기" value={senderDisplayName} />

            <PrimaryButton
              disabled={!sanitizedAmount}
              onClick={() =>
                onRepaymentSubmit?.({
                  senderAccountTitle,
                  senderAccountNumber,
                  receiverAccountTitle,
                  receiverAccountNumber,
                  transferAmount: `${Number(sanitizedAmount).toLocaleString('ko-KR')}원`,
                })
              }
            >
              {isLoanRepaymentFlow ? '상환하기' : '이체'}
            </PrimaryButton>
          </section>
        </section>
      </main>
    </div>
  );
};

export default ChildRepaymentPage;
