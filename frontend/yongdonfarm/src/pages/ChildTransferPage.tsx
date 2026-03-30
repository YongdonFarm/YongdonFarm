import { useEffect, useMemo, useState } from 'react';
import backIcon from '@/assets/icons/back.svg';
import { useLocation } from 'react-router-dom';
import BaseCard from '@/components/common/BaseCard.tsx';
import PageHeader from '@/components/common/PageHeader.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import { getAccountBalance, getAccountHolderName } from '@/api/account.ts';
import { getChildHome } from '@/api/child.ts';

interface ChildTransferPageProps {
  onBack?: () => void;
  onTransferSubmit?: (payload: {
    senderAccountTitle: string;
    senderAccountNumber: string;
    senderName: string;
    receiverAccountTitle: string;
    receiverAccountNumber: string;
    receiverName: string;
    transferAmount: string;
  }) => void;
}

interface SavingTransferLocationState {
  source?: 'granary-saving';
  productId?: string;
  productName?: string;
  receiverAccountNumber?: string;
}

interface ReceiverAccountInfo {
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
}

type TransferStep = 1 | 2 | 3;

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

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
        <p className="text-[0.95rem] font-extrabold text-[var(--yd-text)]">계좌번호 - {accountNumber}</p>
      </div>
    </BaseCard>
  );
};

const TransferInfoRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-[1.05rem] font-black text-[var(--yd-text)]">{label}</span>
      <span className="text-right text-[1.05rem] font-black text-[var(--yd-text-soft)]">{value}</span>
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
  const [senderAccountNumber, setSenderAccountNumber] = useState('');
  const [senderBalance, setSenderBalance] = useState(0);
  const [senderAccountTitle, setSenderAccountTitle] = useState('내 입출금 통장');
  const [senderName, setSenderName] = useState('');
  const [receiverInfo, setReceiverInfo] = useState<ReceiverAccountInfo | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isResolvingReceiver, setIsResolvingReceiver] = useState(false);
  const [pageErrorMessage, setPageErrorMessage] = useState('');
  const [receiverErrorMessage, setReceiverErrorMessage] = useState('');

  const sanitizedReceiverAccount = receiverAccountNumber.replace(/[^0-9]/g, '');
  const sanitizedAmount = transferAmount.replace(/[^0-9]/g, '');

  useEffect(() => {
    let isMounted = true;

    const initializeTransferPage = async () => {
      try {
        setIsInitializing(true);
        setPageErrorMessage('');

        const childResponse = await getChildHome();
        const accountNumber = childResponse.data.accountNumber;
        const balanceResponse = await getAccountBalance(accountNumber);

        if (!isMounted) {
          return;
        }

        setSenderName(childResponse.data.nickname);
        setSenderAccountNumber(balanceResponse.data.accountNumber);
        setSenderBalance(balanceResponse.data.balance);
        setSenderAccountTitle(`${childResponse.data.nickname}의 입출금 통장`);
      } catch {
        if (!isMounted) {
          return;
        }

        setPageErrorMessage('송금 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    };

    void initializeTransferPage();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isSavingTransferFlow || !sanitizedReceiverAccount) {
      return;
    }

    let isMounted = true;

    const resolveReceiver = async () => {
      try {
        setIsResolvingReceiver(true);
        setReceiverErrorMessage('');

        const response = await getAccountHolderName(sanitizedReceiverAccount);

        if (!isMounted) {
          return;
        }

        setReceiverInfo(response.data);
      } catch {
        if (!isMounted) {
          return;
        }

        setReceiverInfo(null);
        setReceiverErrorMessage('받는 계좌 정보를 확인할 수 없어요.');
      } finally {
        if (isMounted) {
          setIsResolvingReceiver(false);
        }
      }
    };

    void resolveReceiver();

    return () => {
      isMounted = false;
    };
  }, [isSavingTransferFlow, sanitizedReceiverAccount]);

  const receiverName = receiverInfo?.accountHolderName ?? '';

  const receiverAccountTitle = useMemo(() => {
    if (isSavingTransferFlow && locationState.productName) {
      return `${locationState.productName} 통장`;
    }

    if (receiverInfo) {
      return `${receiverInfo.bankName} ${receiverInfo.accountHolderName}`;
    }

    return '받는 계좌';
  }, [isSavingTransferFlow, locationState.productName, receiverInfo]);

  const receiverLabel = isSavingTransferFlow
    ? '어느 적금 계좌로 보낼까요?'
    : '어떤 계좌로 보낼까요?';
  const amountTitle = isSavingTransferFlow ? '얼마를 이체할까요?' : '얼마를 보낼까요?';
  const receiverDisplayLabel = isSavingTransferFlow ? '받는 계좌 통장 표기' : '받는 분';
  const receiverDisplayValue = isSavingTransferFlow
    ? receiverAccountTitle
    : receiverInfo
      ? `${receiverInfo.bankName} ${receiverInfo.accountHolderName}`
      : '-';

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

  const handleAccountNext = async () => {
    if (!sanitizedReceiverAccount || isResolvingReceiver) {
      return;
    }

    try {
      setIsResolvingReceiver(true);
      setReceiverErrorMessage('');

      const response = await getAccountHolderName(sanitizedReceiverAccount);
      setReceiverInfo(response.data);
      setStep(2);
    } catch {
      setReceiverInfo(null);
      setReceiverErrorMessage('계좌번호를 다시 확인해 주세요.');
    } finally {
      setIsResolvingReceiver(false);
    }
  };

  const handleAmountNext = () => {
    if (!sanitizedAmount) {
      return;
    }

    setStep(3);
  };

  if (isInitializing) {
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
              <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
            </button>
          }
        />
        <main className="mx-auto mt-3 max-w-[520px] px-5">
          <p className="text-sm font-semibold text-[var(--yd-text-soft)]">송금 정보를 불러오고 있어요.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-10">
      <PageHeader
        title=""
        leftSlot={
          <button
            type="button"
            onClick={handleBack}
            aria-label="이전으로 이동"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto mt-3 max-w-[520px] px-5">
        {pageErrorMessage ? (
          <p className="mb-4 text-sm font-semibold text-[#d55442]">{pageErrorMessage}</p>
        ) : null}

        {step === 1 ? (
          <section className="space-y-7">
            <h1 className="text-[2rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              {receiverLabel}
            </h1>

            <BaseCard className="rounded-[30px] px-6 py-6">
              <div className="space-y-3">
                <p className="text-[1.05rem] font-black text-[var(--yd-text)]">보낼 수 있는 금액</p>
                <p className="text-right text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                  {formatCurrency(senderBalance)}
                </p>
              </div>
            </BaseCard>

            <div className="space-y-3">
              <label className="text-[1.05rem] font-bold text-[#b3aea4]">계좌번호 입력</label>
              <input
                type="text"
                inputMode="numeric"
                value={receiverAccountNumber}
                onChange={(event) => {
                  setReceiverAccountNumber(event.target.value.replace(/[^0-9]/g, ''));
                  setReceiverInfo(null);
                  setReceiverErrorMessage('');
                }}
                className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
                placeholder="계좌번호를 입력해 주세요"
              />
              {receiverErrorMessage ? (
                <p className="text-sm font-semibold text-[#d55442]">{receiverErrorMessage}</p>
              ) : null}
            </div>

            <PrimaryButton disabled={!sanitizedReceiverAccount || isResolvingReceiver} onClick={handleAccountNext}>
              {isResolvingReceiver ? '확인 중...' : '다음'}
            </PrimaryButton>
          </section>
        ) : null}

        {step >= 2 ? (
          <section className="space-y-7">
            <div className="space-y-4">
              <TransferAccountCard title={senderAccountTitle} accountNumber={senderAccountNumber} />
              <TransferAccountCard title={receiverAccountTitle} accountNumber={sanitizedReceiverAccount} />
            </div>

            <div className="space-y-3">
              <h1 className="text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                {amountTitle}
              </h1>
              <p className="text-[1.05rem] font-bold text-[#b3aea4]">
                보낼 수 있는 금액 - {formatCurrency(senderBalance)}
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-[1.05rem] font-bold text-[#b3aea4]">송금 금액 입력</label>
              <input
                type="text"
                inputMode="numeric"
                value={transferAmount}
                onChange={(event) => setTransferAmount(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full border-0 border-b border-[#1f1a14] bg-transparent px-1 pb-3 text-[1.45rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[#b3aea4]"
                placeholder="송금 금액을 입력해 주세요"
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
            <TransferInfoRow label="보내는 분" value={senderName || senderAccountTitle} />

            <PrimaryButton
              onClick={() =>
                onTransferSubmit?.({
                  senderAccountTitle,
                  senderAccountNumber,
                  senderName,
                  receiverAccountTitle,
                  receiverAccountNumber: sanitizedReceiverAccount,
                  receiverName,
                  transferAmount: `${Number(sanitizedAmount).toLocaleString('ko-KR')}원`,
                })
              }
            >
              이체하기
            </PrimaryButton>
          </section>
        ) : null}
      </main>
    </div>
  );
};

export default ChildTransferPage;
