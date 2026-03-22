import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BaseCard from '@/components/common/BaseCard';
import PageHeader from '@/components/common/PageHeader';
import PrimaryButton from '@/components/common/PrimaryButton';

interface ChildTransferPageProps {
  onBack?: () => void;
  onTransferSubmit?: (payload: {
    senderAccountTitle: string;
    senderAccountNumber: string;
    receiverAccountTitle: string;
    receiverAccountNumber: string;
    transferAmount: string;
  }) => void;
}

interface SavingTransferLocationState {
  source?: 'granary-saving';
  productId?: string;
  productName?: string;
  receiverAccountNumber?: string;
}

type TransferStep = 1 | 2 | 3;

const TransferAccountCard = ({
  title,
  accountNumber,
}: {
  title: string;
  accountNumber: string;
}) => {
  return (
    <BaseCard className="rounded-[30px] px-5 py-5">
      <div className="space-y-2">
        <p className="text-[1.05rem] font-black text-[var(--yd-text)]">{title}</p>
        <p className="text-[0.95rem] font-extrabold text-[var(--yd-text)]">통장번호 - {accountNumber}</p>
      </div>
    </BaseCard>
  );
};

const TransferInfoRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-[1.05rem] font-black text-[var(--yd-text)]">{label}</span>
      <span className="text-[1.05rem] font-black text-[var(--yd-text-soft)]">{value}</span>
    </div>
  );
};

const ChildTransferPage = ({ onBack, onTransferSubmit }: ChildTransferPageProps) => {
  const location = useLocation();
  const locationState = (location.state ?? {}) as SavingTransferLocationState;
  const isSavingTransferFlow = locationState.source === 'granary-saving';

  const [step, setStep] = useState<TransferStep>(isSavingTransferFlow ? 2 : 1);
  const [receiverAccountNumber, setReceiverAccountNumber] = useState(
    locationState.receiverAccountNumber ?? ''
  );
  const [transferAmount, setTransferAmount] = useState('');

  const availableAmount = useMemo(() => '1,240,000원', []);
  const senderAccountNumber = '110785998256';
  const senderAccountTitle = '내 SSAFY 은행 계좌에서';
  const receiverName = isSavingTransferFlow
    ? `${locationState.productName ?? '적금'} 계좌`
    : '김민수님';
  const receiverLabel = isSavingTransferFlow ? '어느 적금 계좌로 보낼까요?' : '어떤 계좌로 보낼까요?';
  const amountTitle = isSavingTransferFlow ? '얼마를 이체할까요?' : '얼마를 이체하시겠어요?';
  const receiverDisplayLabel = isSavingTransferFlow ? '받는 계좌 통장표기' : '받는 분 통장표기';
  const receiverDisplayValue = isSavingTransferFlow
    ? locationState.productName ?? '적금 계좌'
    : '홍길동';

  const sanitizedReceiverAccount = receiverAccountNumber.replace(/[^0-9]/g, '');
  const sanitizedAmount = transferAmount.replace(/[^0-9]/g, '');

  const handleBack = () => {
    if (step === 3) {
      setStep(2);
      return;
    }

    if (!isSavingTransferFlow && step === 2) {
      setStep(1);
      return;
    }

    onBack?.();
  };

  const handleAccountNext = () => {
    if (!sanitizedReceiverAccount) {
      return;
    }

    setStep(2);
  };

  const handleAmountNext = () => {
    if (!sanitizedAmount) {
      return;
    }

    setStep(3);
  };

  return (
    <div className="min-h-screen bg-transparent pb-10">
      <PageHeader
        title=""
        leftSlot={
          <button
            type="button"
            onClick={handleBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'‹'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-3 max-w-[520px] px-5">
        {step === 1 ? (
          <section className="space-y-7">
            <h1 className="text-[2rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              {receiverLabel}
            </h1>

            <BaseCard className="rounded-[30px] px-6 py-6">
              <div className="space-y-3">
                <p className="text-[1.05rem] font-black text-[var(--yd-text)]">이체 가능 금액</p>
                <p className="text-right text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                  {availableAmount}
                </p>
              </div>
            </BaseCard>

            <div className="space-y-3">
              <label className="text-[1.05rem] font-bold text-[#b3aea4]">계좌번호 입력</label>
              <input
                type="text"
                inputMode="numeric"
                value={receiverAccountNumber}
                onChange={(event) => setReceiverAccountNumber(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
                placeholder="계좌번호 입력"
              />
            </div>

            <PrimaryButton disabled={!sanitizedReceiverAccount} onClick={handleAccountNext}>
              다음
            </PrimaryButton>
          </section>
        ) : null}

        {step >= 2 ? (
          <section className="space-y-7">
            <div className="space-y-4">
              <TransferAccountCard title={senderAccountTitle} accountNumber={senderAccountNumber} />
              <TransferAccountCard
                title={`${receiverName}로`}
                accountNumber={sanitizedReceiverAccount}
              />
            </div>

            <div className="space-y-3">
              <h1 className="text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                {amountTitle}
              </h1>
              <p className="text-[1.05rem] font-bold text-[#b3aea4]">출금 가능 금액 - {availableAmount}</p>
            </div>

            <div className="space-y-3">
              <label className="text-[1.05rem] font-bold text-[#b3aea4]">출금금액 입력</label>
              <input
                type="text"
                inputMode="numeric"
                value={transferAmount}
                onChange={(event) => setTransferAmount(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
                placeholder="출금금액 입력"
              />
            </div>

            {step === 2 ? (
              <PrimaryButton disabled={!sanitizedAmount} onClick={handleAmountNext}>
                다음
              </PrimaryButton>
            ) : null}
          </section>
        ) : null}

        {step >= 3 ? (
          <section className="mt-8 space-y-5">
            <TransferInfoRow label={receiverDisplayLabel} value={receiverDisplayValue} />
            <TransferInfoRow label="내 통장표기" value="김민수" />

            <PrimaryButton
              onClick={() =>
                onTransferSubmit?.({
                  senderAccountTitle,
                  senderAccountNumber,
                  receiverAccountTitle: `${receiverName}로`,
                  receiverAccountNumber: sanitizedReceiverAccount,
                  transferAmount: `${Number(sanitizedAmount).toLocaleString('ko-KR')}원`,
                })
              }
            >
              이체
            </PrimaryButton>
          </section>
        ) : null}
      </main>
    </div>
  );
};

export default ChildTransferPage;
