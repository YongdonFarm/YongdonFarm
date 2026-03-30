import { useEffect, useMemo, useRef, useState } from 'react';
import {
  createParentGranaryReward,
  deleteParentGranaryReward,
  getParentChildGranary,
  type ParentGranaryDepositItem,
  type ParentGranarySavingItem,
} from '@/api/parent.ts';
import CategoryChip from '@/components/bank-products/CategoryChip.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import GranaryRewardSettingModal from '@/components/common/GranaryRewardSettingModal.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import { createParentHomeTabs } from '@/constants/navigation.ts';

interface ParentStorePageProps {
  childId: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onLoanClick?: () => void;
  onQuestClick?: () => void;
}

type ParentStoreCategory = 'deposit' | 'saving';
type ParentGranaryType = 'DEPOSIT' | 'SAVING';

interface RewardTarget {
  granaryType: ParentGranaryType;
  granaryId: number;
  accountName: string;
  rewardItem: string | null;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const formatCompactDate = (value: string) => {
  if (!/^\d{8}$/.test(value)) {
    return value;
  }

  return `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}`;
};

const ParentAccountCard = ({
  title,
  balanceLabel,
  balance,
  interestRate,
  accountCreateDate,
  accountExpiryDate,
  rewardItem,
  onRewardClick,
}: {
  title: string;
  balanceLabel: string;
  balance: number;
  interestRate: number;
  accountCreateDate: string;
  accountExpiryDate: string;
  rewardItem: string | null;
  onRewardClick: () => void;
}) => (
  <article className="rounded-[20px] border border-[rgba(63,44,28,0.18)] bg-white/90 px-3.5 py-3 shadow-none">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
          {title}
        </h3>
        <p className="mt-2 text-[0.88rem] font-black text-[var(--yd-text)]">
          {balanceLabel}: {formatCurrency(balance)}
        </p>
        <p className="mt-2 text-[0.78rem] font-semibold text-[var(--yd-text-soft)]">
          {formatCompactDate(accountCreateDate)} ~ {formatCompactDate(accountExpiryDate)}
        </p>
      </div>

      <p className="shrink-0 pt-0.5 text-[0.82rem] font-black text-[var(--yd-text)]">{interestRate}%</p>
    </div>

    <div className="mt-3 flex justify-end">
      {rewardItem ? (
        <button
          type="button"
          onClick={onRewardClick}
          className="rounded-[16px] border border-[rgba(63,44,28,0.18)] bg-[rgba(255,252,244,0.92)] px-4 py-2 text-[0.82rem] font-black text-[var(--yd-text)] shadow-[0_10px_18px_rgba(121,93,36,0.08)]"
        >
          {rewardItem}
        </button>
      ) : (
        <button
          type="button"
          onClick={onRewardClick}
          className="rounded-[16px] border border-[rgba(63,44,28,0.14)] bg-[rgba(255,252,244,0.92)] px-4 py-2 text-[0.82rem] font-black text-[var(--yd-text)] shadow-[0_10px_18px_rgba(121,93,36,0.08)]"
        >
          보상 설정
        </button>
      )}
    </div>
  </article>
);

const ParentStorePage = ({
  childId,
  onHomeClick,
  onLoanClick,
  onQuestClick,
}: ParentStorePageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<ParentStoreCategory>('deposit');
  const [deposits, setDeposits] = useState<ParentGranaryDepositItem[]>([]);
  const [savings, setSavings] = useState<ParentGranarySavingItem[]>([]);
  const [rewardTarget, setRewardTarget] = useState<RewardTarget | null>(null);
  const [rewardInput, setRewardInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRewardSubmitting, setIsRewardSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const depositRef = useRef<HTMLElement | null>(null);
  const savingRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchGranary = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getParentChildGranary(childId);

        if (!isMounted) return;
        setDeposits(response.data.childDeposit);
        setSavings(response.data.childSaving);
      } catch {
        if (!isMounted) return;
        setErrorMessage('곳간 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchGranary();

    return () => {
      isMounted = false;
    };
  }, [childId]);

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'store',
        onTabClick: (key) => {
          if (key === 'home') onHomeClick?.();
          if (key === 'loan') onLoanClick?.();
          if (key === 'quest') onQuestClick?.();
        },
      }),
    [onHomeClick, onLoanClick, onQuestClick]
  );

  const scrollToCategory = (category: ParentStoreCategory) => {
    setSelectedCategory(category);

    const targetRef = category === 'deposit' ? depositRef : savingRef;
    targetRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleOpenRewardModal = (target: RewardTarget) => {
    setRewardTarget(target);
    setRewardInput(target.rewardItem ?? '');
  };

  const handleCloseRewardModal = () => {
    if (isRewardSubmitting) return;
    setRewardTarget(null);
    setRewardInput('');
  };

  const handleRewardSubmit = async () => {
    const trimmedReward = rewardInput.trim();
    if (!rewardTarget || !trimmedReward || isRewardSubmitting) return;

    setIsRewardSubmitting(true);
    setErrorMessage('');

    try {
      await createParentGranaryReward(childId, {
        granaryType: rewardTarget.granaryType,
        granaryId: rewardTarget.granaryId,
        reward: trimmedReward,
      });

      if (rewardTarget.granaryType === 'DEPOSIT') {
        setDeposits((currentDeposits) =>
          currentDeposits.map((deposit) =>
            deposit.depositId === rewardTarget.granaryId
              ? { ...deposit, rewardItem: trimmedReward }
              : deposit
          )
        );
      } else {
        setSavings((currentSavings) =>
          currentSavings.map((saving) =>
            saving.savingId === rewardTarget.granaryId
              ? { ...saving, rewardItem: trimmedReward }
              : saving
          )
        );
      }

      setRewardTarget(null);
      setRewardInput('');
    } catch {
      setErrorMessage('보상 설정에 실패했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsRewardSubmitting(false);
    }
  };

  const handleRewardDelete = async () => {
    if (!rewardTarget || isRewardSubmitting) return;

    setIsRewardSubmitting(true);
    setErrorMessage('');

    try {
      await deleteParentGranaryReward(childId, {
        granaryType: rewardTarget.granaryType,
        granaryId: rewardTarget.granaryId,
      });

      if (rewardTarget.granaryType === 'DEPOSIT') {
        setDeposits((currentDeposits) =>
          currentDeposits.map((deposit) =>
            deposit.depositId === rewardTarget.granaryId ? { ...deposit, rewardItem: null } : deposit
          )
        );
      } else {
        setSavings((currentSavings) =>
          currentSavings.map((saving) =>
            saving.savingId === rewardTarget.granaryId ? { ...saving, rewardItem: null } : saving
          )
        );
      }

      setRewardTarget(null);
      setRewardInput('');
    } catch {
      setErrorMessage('보상 삭제에 실패했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsRewardSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-transparent pb-28">
        <TopBar title="자녀 곳간" compact />

        <main className="mx-auto mt-3 max-w-[472px] space-y-4.5 px-4">
          <div className="flex gap-2">
            <CategoryChip
              active={selectedCategory === 'deposit'}
              label="예금"
              onClick={() => scrollToCategory('deposit')}
            />
            <CategoryChip
              active={selectedCategory === 'saving'}
              label="적금"
              onClick={() => scrollToCategory('saving')}
            />
          </div>

          {errorMessage ? (
            <BaseCard className="rounded-[22px] border-[rgba(214,69,69,0.18)] bg-[rgba(255,242,242,0.92)] px-4 py-3.5 shadow-none">
              <p className="text-[0.82rem] font-semibold text-[#c24343]">{errorMessage}</p>
            </BaseCard>
          ) : null}

          <section
            ref={(element) => {
              depositRef.current = element;
            }}
            className="scroll-mt-28 space-y-3.5"
          >
            <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">예금</h2>

            {isLoading ? (
              <BaseCard className="rounded-[22px] border-[rgba(63,44,28,0.16)] bg-white px-4 py-4 shadow-none">
                <p className="text-sm font-semibold text-[var(--yd-text-soft)]">예금 정보를 불러오는 중이에요.</p>
              </BaseCard>
            ) : null}

            {!isLoading && deposits.length === 0 ? (
              <BaseCard className="rounded-[22px] border-[rgba(63,44,28,0.16)] bg-white px-4 py-4 shadow-none">
                <p className="text-sm font-semibold text-[var(--yd-text-soft)]">가입한 예금 상품이 없어요.</p>
              </BaseCard>
            ) : null}

            {deposits.map((deposit) => (
              <ParentAccountCard
                key={deposit.depositId}
                title={deposit.accountName}
                balanceLabel="잔액"
                balance={deposit.depositBalance}
                interestRate={deposit.interestRate}
                accountCreateDate={deposit.accountCreateDate}
                accountExpiryDate={deposit.accountExpiryDate}
                rewardItem={deposit.rewardItem}
                onRewardClick={() =>
                  handleOpenRewardModal({
                    granaryType: 'DEPOSIT',
                    granaryId: deposit.depositId,
                    accountName: deposit.accountName,
                    rewardItem: deposit.rewardItem,
                  })
                }
              />
            ))}
          </section>

          <section
            ref={(element) => {
              savingRef.current = element;
            }}
            className="scroll-mt-28 space-y-3.5"
          >
            <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">적금</h2>

            {isLoading ? (
              <BaseCard className="rounded-[22px] border-[rgba(63,44,28,0.16)] bg-white px-4 py-4 shadow-none">
                <p className="text-sm font-semibold text-[var(--yd-text-soft)]">적금 정보를 불러오는 중이에요.</p>
              </BaseCard>
            ) : null}

            {!isLoading && savings.length === 0 ? (
              <BaseCard className="rounded-[22px] border-[rgba(63,44,28,0.16)] bg-white px-4 py-4 shadow-none">
                <p className="text-sm font-semibold text-[var(--yd-text-soft)]">가입한 적금 상품이 없어요.</p>
              </BaseCard>
            ) : null}

            {savings.map((saving) => (
              <ParentAccountCard
                key={saving.savingId}
                title={saving.accountName}
                balanceLabel="잔액"
                balance={saving.totalBalance}
                interestRate={saving.interestRate}
                accountCreateDate={saving.accountCreateDate}
                accountExpiryDate={saving.accountExpiryDate}
                rewardItem={saving.rewardItem}
                onRewardClick={() =>
                  handleOpenRewardModal({
                    granaryType: 'SAVING',
                    granaryId: saving.savingId,
                    accountName: saving.accountName,
                    rewardItem: saving.rewardItem,
                  })
                }
              />
            ))}
          </section>
        </main>

        <BottomTabBar items={tabItems} />
      </div>

      <GranaryRewardSettingModal
        open={rewardTarget !== null}
        title={rewardTarget ? `${rewardTarget.accountName} 보상 설정` : ''}
        reward={rewardInput}
        isEditingExistingReward={Boolean(rewardTarget?.rewardItem)}
        onRewardChange={setRewardInput}
        onClose={handleCloseRewardModal}
        onDelete={() => {
          void handleRewardDelete();
        }}
        onSubmit={() => {
          void handleRewardSubmit();
        }}
      />
    </>
  );
};

export default ParentStorePage;
