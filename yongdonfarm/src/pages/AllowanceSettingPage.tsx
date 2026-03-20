import { useEffect, useMemo, useRef, useState } from 'react';
import PageHeader from '@/components/common/PageHeader';
import PrimaryButton from '@/components/common/PrimaryButton';

interface AllowanceSettingPageProps {
  onBack?: () => void;
  onComplete?: (payload: { amount: number; transferDay: number }) => void;
}

const AllowanceSettingPage = ({ onBack, onComplete }: AllowanceSettingPageProps) => {
  const [amount, setAmount] = useState('20000');
  const [selectedDay, setSelectedDay] = useState(9);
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

  return (
    <div className="min-h-screen bg-transparent pb-8">
      <PageHeader
        title="용돈 자동 이체"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'←'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-8 max-w-[520px] px-5">
        <section className="rounded-[32px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-6 py-7 shadow-[var(--yd-shadow)]">
          <h2 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            매달 얼마를 보낼지 설정해 주세요
          </h2>

          <label className="mt-8 block">
            <span className="sr-only">용돈 금액 입력</span>
            <div className="flex items-end gap-1 border-b-2 border-[var(--yd-accent)] pb-3">
              <input
                type="text"
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full bg-transparent text-[1.8rem] font-black tracking-[-0.03em] text-[var(--yd-text)] outline-none"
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
              좌우로 밀어서 이체일을 선택하세요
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
                      className={`h-24 w-24 shrink-0 snap-center rounded-[24px] px-3 py-4 text-base font-black transition ${
                        isSelected
                          ? 'scale-[1.02] bg-[var(--yd-accent)] text-white shadow-[0_12px_18px_rgba(89,63,24,0.18)]'
                          : 'bg-[var(--yd-surface-strong)] text-[var(--yd-text-soft)] hover:bg-[#f6edcf] hover:text-[var(--yd-text)]'
                      }`}
                    >
                      {day}일
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8">
          <PrimaryButton
            type="button"
            disabled={!parsedAmount}
            onClick={() => onComplete?.({ amount: parsedAmount, transferDay: selectedDay })}
          >
            완료
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
};

export default AllowanceSettingPage;
