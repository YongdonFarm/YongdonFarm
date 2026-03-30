import { useEffect, useMemo, useRef, useState } from 'react';
import backIcon from '@/assets/icons/back.svg';
import PageHeader from '@/components/common/PageHeader.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import {
  getParentChildAllowance,
  updateParentChildAllowance,
} from '@/api/parent.ts';

interface AllowanceSettingPageProps {
  childId: number;
  onBack?: () => void;
  onComplete?: (payload: { amount: number; transferDay: number }) => void;
}

const AllowanceSettingPage = ({ childId, onBack, onComplete }: AllowanceSettingPageProps) => {
  const [amount, setAmount] = useState('');
  const [selectedDay, setSelectedDay] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const dayItemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const days = useMemo(() => Array.from({ length: 28 }, (_, index) => index + 1), []);
  const parsedAmount = Number(amount.replace(/[^0-9]/g, ''));

  useEffect(() => {
    dayItemRefs.current[selectedDay - 1]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [selectedDay]);

  useEffect(() => {
    let isMounted = true;

    const fetchAllowance = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getParentChildAllowance(childId);

        if (!isMounted) {
          return;
        }

        setAmount(String(response.data.amount));
        setSelectedDay(response.data.paymentDay);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('용돈 설정 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchAllowance();

    return () => {
      isMounted = false;
    };
  }, [childId]);

  const handleSubmit = async () => {
    if (!parsedAmount || isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');

      await updateParentChildAllowance(childId, {
        amount: parsedAmount,
        paymentDay: selectedDay,
      });

      onComplete?.({ amount: parsedAmount, transferDay: selectedDay });
    } catch {
      setErrorMessage('용돈 설정을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-8">
      <PageHeader
        title="용돈 설정"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto mt-8 max-w-[520px] px-5">
        <section className="rounded-[32px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-6 py-7 shadow-[var(--yd-shadow)]">
          <h2 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            매달 보낼 용돈 금액을 설정해 주세요
          </h2>

          <label className="mt-8 block">
            <span className="sr-only">용돈 금액</span>
            <div className="flex items-end gap-1 border-b-2 border-[var(--yd-accent)] pb-3">
              <input
                type="text"
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value.replace(/[^0-9]/g, ''))}
                disabled={isLoading || isSubmitting}
                className="w-full bg-transparent text-[1.8rem] font-black tracking-[-0.03em] text-[var(--yd-text)] outline-none disabled:text-[var(--yd-text-soft)]"
              />
              <span className="pb-1 text-[1.35rem] font-black text-[var(--yd-text)]">원</span>
            </div>
          </label>
        </section>

        <section className="mt-6 rounded-[32px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-6 py-7 shadow-[var(--yd-shadow)]">
          <h2 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            매달 몇 일에 용돈을 보낼까요?
          </h2>

          <div className="mt-6 rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,240,0.88)] px-3 py-5">
            <div className="mb-4 text-center text-sm font-bold text-[var(--yd-text-soft)]">
              원하는 날짜를 눌러서 선택해 주세요
            </div>
            <div className="overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex snap-x snap-mandatory gap-3 px-[calc(50%-3rem)]">
                {days.map((day) => {
                  const isSelected = selectedDay === day;

                  return (
                    <button
                      key={day}
                      ref={(element) => {
                        dayItemRefs.current[day - 1] = element;
                      }}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      disabled={isLoading || isSubmitting}
                      className={`h-24 w-24 shrink-0 snap-center rounded-[24px] px-3 py-4 text-base font-black transition ${
                        isSelected
                          ? 'scale-[1.02] bg-[var(--yd-accent)] text-white shadow-[0_12px_18px_rgba(89,63,24,0.18)]'
                          : 'bg-[var(--yd-surface-strong)] text-[var(--yd-text-soft)] hover:bg-[#f6edcf] hover:text-[var(--yd-text)]'
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      {day}일
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {errorMessage ? (
          <p className="mt-4 text-sm font-semibold text-[#d55442]">{errorMessage}</p>
        ) : null}

        <div className="mt-8">
          <PrimaryButton
            type="button"
            disabled={!parsedAmount || isLoading || isSubmitting}
            onClick={() => void handleSubmit()}
          >
            {isLoading ? '불러오는 중...' : isSubmitting ? '저장 중...' : '저장하기'}
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
};

export default AllowanceSettingPage;
