import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '@/components/common/PageHeader.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import { checkUserPin } from '@/api/auth.ts';
import { submitLoanRepaymentTransfer, submitTransfer } from '@/api/transfer.ts';

interface ChildTransferAuthPageProps {
  onConfirm?: () => void;
}

interface TransferAuthState {
  source?: 'granary-saving' | 'granary-loan';
  productId?: string;
  userLoanId?: string;
  productName?: string;
  senderAccountTitle?: string;
  senderAccountNumber?: string;
  senderName?: string;
  receiverAccountNumber?: string;
  receiverAccountTitle?: string;
  receiverName?: string;
  transferAmount?: string;
}

type AuthStep = 'enter' | 'confirm';

const codeLength = 4;
const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'];

const CompletionMark = () => {
  return (
    <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] shadow-[0_20px_40px_rgba(209,165,42,0.2)]">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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

const parseAmount = (value?: string) => {
  const sanitized = (value ?? '').replace(/[^0-9]/g, '');
  return sanitized ? Number(sanitized) : 0;
};

const ChildTransferAuthPage = ({ onConfirm }: ChildTransferAuthPageProps) => {
  const location = useLocation();
  const state = (location.state as TransferAuthState | null) ?? null;
  const [authStep, setAuthStep] = useState<AuthStep>('enter');
  const [firstAuthCode, setFirstAuthCode] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const completionCopy = useMemo(() => {
    const amount = state?.transferAmount ?? '10,000원';

    if (state?.source === 'granary-saving') {
      return {
        title: '저금 이체가 완료되었어요',
        description: `${state.productName ?? '저금'} 통장으로\n${amount}을 이체했어요.`,
        authDescription: '저금 이체를 위해 비밀번호 4자리를 입력해 주세요.',
      };
    }

    if (state?.source === 'granary-loan') {
      return {
        title: '대출 상환이 완료되었어요',
        description: `${state.productName ?? '대출'} 상품에\n${amount}을 상환했어요.`,
        authDescription: '대출 상환을 위해 비밀번호 4자리를 입력해 주세요.',
      };
    }

    return {
      title: '이체가 완료되었어요',
      description: `${state?.receiverAccountTitle ?? '받는 계좌'}로\n${amount}을 이체했어요.`,
      authDescription: '이체를 위해 비밀번호 4자리를 입력해 주세요.',
    };
  }, [state]);

  const authTitle =
    authStep === 'confirm' ? '인증번호를 다시 입력해 주세요' : '인증번호를 입력해 주세요';
  const authDescription =
    authStep === 'confirm'
      ? '앞에서 입력한 인증번호와 같은지 한 번 더 확인할게요.'
      : completionCopy.authDescription;

  const handleCodeInput = (value: string) => {
    if (isSubmitting) {
      return;
    }

    if (value === 'delete') {
      setAuthCode((prev) => prev.slice(0, -1));
      return;
    }

    if (!value || authCode.length >= codeLength) {
      return;
    }

    setAuthCode((prev) => `${prev}${value}`);

    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const submitTransferRequest = async () => {
    if (!state) {
      return;
    }

    await checkUserPin(authCode);

    if (state.source === 'granary-loan' && (state.userLoanId || state.productId)) {
      await submitLoanRepaymentTransfer(state.userLoanId ?? state.productId ?? '', {
        withdrawalAccountNumber: state.senderAccountNumber ?? '',
        depositAccountNumber: state.receiverAccountNumber ?? '',
        amount: parseAmount(state.transferAmount),
      });
      return;
    }

    const withdrawalMemo =
      state.source === 'granary-saving'
        ? state.productName ?? state.receiverAccountTitle ?? state.receiverName ?? ''
        : state.receiverName ?? '';

    await submitTransfer({
      withdrawalAccountNumber: state.senderAccountNumber ?? '',
      depositAccountNumber: state.receiverAccountNumber ?? '',
      amount: parseAmount(state.transferAmount),
      withdrawalMemo,
      depositMemo: state.senderName ?? '',
    });
  };

  const handleSubmit = async () => {
    if (authCode.length !== codeLength || isSubmitting || !state) {
      return;
    }

    if (authStep === 'enter') {
      setFirstAuthCode(authCode);
      setAuthCode('');
      setErrorMessage('');
      setAuthStep('confirm');
      return;
    }

    if (authCode !== firstAuthCode) {
      setFirstAuthCode('');
      setAuthCode('');
      setAuthStep('enter');
      setErrorMessage('인증번호가 일치하지 않아요. 처음부터 다시 입력해 주세요.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');
      await submitTransferRequest();

      setIsCompleted(true);
    } catch {
      setFirstAuthCode('');
      setAuthStep('enter');
      setAuthCode('');
      setErrorMessage('비밀번호가 맞지 않아요. 다시 입력해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCompleted) {
    return (
      <div className="h-dvh overflow-hidden bg-transparent">
        <PageHeader title="" />

        <main className="mx-auto flex h-[calc(100dvh-72px)] max-w-[520px] flex-col items-center justify-center px-5 pb-4 pt-2 text-center">
          <div className="flex flex-1 flex-col items-center justify-center">
            <CompletionMark />

            <div className="mt-6 space-y-3">
              <h1 className="text-[1.7rem] font-black tracking-[-0.04em] text-[var(--yd-text)] sm:text-[2rem]">
                {completionCopy.title}
              </h1>
              <p className="whitespace-pre-line text-[0.98rem] font-extrabold leading-7 text-[#a7a29a] sm:text-[1.05rem] sm:leading-8">
                {completionCopy.description}
              </p>
            </div>
          </div>

          <PrimaryButton onClick={onConfirm}>확인</PrimaryButton>
        </main>
      </div>
    );
  }

  return (
    <div className="h-dvh overflow-hidden bg-transparent">
      <PageHeader title="" />

      <main className="mx-auto flex h-[calc(100dvh-72px)] max-w-[520px] flex-col justify-between px-5 pb-4 pt-2">
        <section className="space-y-4">
          <section className="rounded-[28px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-5 py-5 shadow-[var(--yd-shadow)]">
            <h1 className="text-[1.35rem] font-black tracking-[-0.03em] text-[var(--yd-text)] sm:text-[1.5rem]">
              {authTitle}
            </h1>
            <p className="mt-2 text-[0.92rem] font-bold leading-6 text-[#b3aea4] sm:text-[1rem]">
              {authDescription}
            </p>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              {Array.from({ length: codeLength }).map((_, index) => {
                const value = authCode[index];
                const isFilled = Boolean(value);

                return (
                  <div
                    key={index}
                    className={`flex h-12 w-11 items-center justify-center rounded-[16px] border text-lg font-black transition sm:h-14 sm:w-12 sm:text-xl ${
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
              <p className="mt-4 text-center text-sm font-bold text-[#c24a3a]">{errorMessage}</p>
            ) : null}
          </section>

          <section className="rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.8)] p-3 shadow-[0_18px_36px_rgba(121,90,32,0.12)] backdrop-blur">
            <div className="grid grid-cols-3 gap-2.5">
              {keypadNumbers.map((key, index) => {
                if (key === '') {
                  return <div key={`empty-${index}`} aria-hidden="true" className="h-14 sm:h-16" />;
                }

                const isDelete = key === 'delete';

                return (
                  <button
                    key={`${key}-${index}`}
                    type="button"
                    onClick={() => handleCodeInput(key)}
                    className={`h-14 rounded-[20px] text-base font-black transition sm:h-16 sm:rounded-[24px] sm:text-lg ${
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
          </section>

          <PrimaryButton
            className="py-3.5 text-[1rem] sm:py-4 sm:text-[1.05rem]"
            disabled={authCode.length !== codeLength || isSubmitting}
            onClick={handleSubmit}
          >
            {isSubmitting ? '확인 중...' : '확인'}
          </PrimaryButton>
        </section>
      </main>
    </div>
  );
};

export default ChildTransferAuthPage;
