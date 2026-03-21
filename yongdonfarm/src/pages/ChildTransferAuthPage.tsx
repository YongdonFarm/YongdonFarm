import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BaseCard from '@/components/common/BaseCard';
import PageHeader from '@/components/common/PageHeader';
import PrimaryButton from '@/components/common/PrimaryButton';

interface ChildTransferAuthPageProps {
  onBack?: () => void;
  onConfirm?: () => void;
}

interface TransferAuthState {
  senderAccountTitle?: string;
  senderAccountNumber?: string;
  receiverAccountTitle?: string;
  receiverAccountNumber?: string;
  transferAmount?: string;
}

const AUTH_CODE = '1234';
const codeLength = 4;
const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'];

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

const ChildTransferAuthPage = ({ onBack, onConfirm }: ChildTransferAuthPageProps) => {
  const location = useLocation();
  const state = (location.state as TransferAuthState | null) ?? null;
  const [authCode, setAuthCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const transferSummary = useMemo(
    () => ({
      senderAccountTitle: state?.senderAccountTitle ?? '내 SSAFY 은행 계좌에서',
      senderAccountNumber: state?.senderAccountNumber ?? '110785998256',
      receiverAccountTitle: state?.receiverAccountTitle ?? '김민수님 계좌로',
      receiverAccountNumber: state?.receiverAccountNumber ?? '981025681234567',
      transferAmount: state?.transferAmount ?? '10,000원',
    }),
    [state]
  );

  const handleCodeInput = (value: string) => {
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

  const handleSubmit = () => {
    if (authCode !== AUTH_CODE) {
      setAuthCode('');
      setErrorMessage('인증번호가 일치하지 않아요. 다시 확인해주세요.');
      return;
    }

    setErrorMessage('');
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-transparent pb-10">
        <PageHeader title="" />

        <main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-[520px] flex-col items-center justify-center px-5 pb-6 pt-3 text-center">
          <div className="flex flex-1 flex-col items-center justify-center">
            <CompletionMark />

            <div className="mt-10 space-y-4">
              <h1 className="text-[2rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                이체를 완료했어요
              </h1>
              <p className="text-[1.05rem] font-extrabold leading-8 text-[#a7a29a]">
                IBK 은행 {transferSummary.receiverAccountNumber}
                <br />
                김민수님께 {transferSummary.transferAmount}을 보냈어요
              </p>
            </div>
          </div>

          <PrimaryButton onClick={onConfirm}>확인</PrimaryButton>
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

          <section className="rounded-[32px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-6 py-7 shadow-[var(--yd-shadow)]">
            <h1 className="text-[1.6rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              인증번호를 입력해주세요
            </h1>
            <p className="mt-2 text-[1rem] font-bold text-[#b3aea4]">
              이체를 완료하려면 4자리 인증번호가 필요해요
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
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
              <p className="mt-4 text-center text-sm font-bold text-[#c24a3a]">{errorMessage}</p>
            ) : null}
          </section>

          <section className="rounded-[34px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.8)] p-4 shadow-[0_18px_36px_rgba(121,90,32,0.12)] backdrop-blur">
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
                    onClick={() => handleCodeInput(key)}
                    className={`h-16 rounded-[24px] text-lg font-black transition ${
                      isDelete
                        ? 'bg-[#efe1bf] text-[#7c6644] hover:bg-[#e7d5aa]'
                        : 'bg-[rgba(255,250,240,0.96)] text-[var(--yd-text)] shadow-[inset_0_-4px_0_rgba(193,150,54,0.08)] hover:-translate-y-0.5 hover:bg-white'
                    }`}
                  >
                    {isDelete ? '삭제' : key}
                  </button>
                );
              })}
            </div>
          </section>

          <PrimaryButton disabled={authCode.length !== codeLength} onClick={handleSubmit}>
            확인
          </PrimaryButton>
        </section>
      </main>
    </div>
  );
};

export default ChildTransferAuthPage;
