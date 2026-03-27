import { useEffect, useMemo, useState } from 'react';
import ActionButton from '@/components/common/ActionButton';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import SummaryAmountCard from '@/components/home/SummaryAmountCard';
import { createParentHomeTabs } from '@/constants/navigation';
import exitIcon from '@/assets/icons/exit.svg';
import { getParentChildHome, type ParentChildHomeData } from '@/api/parent';

interface ParentHomePageProps {
  childId: number;
  onExit?: () => void;
  onAllowanceSettingClick?: () => void;
  onDepositHistoryClick?: () => void;
  onLoanPageClick?: () => void;
  onCreditClick?: () => void;
  onQuestClick?: () => void;
  onStoreClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const ExitButton = ({ onClick }: { onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="자녀 선택으로 돌아가기"
    className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--yd-border)] bg-[var(--yd-surface)] shadow-[0_10px_22px_rgba(118,88,29,0.08)] transition hover:-translate-y-0.5"
  >
    <img src={exitIcon} alt="" className="h-5 w-5 object-contain" />
  </button>
);

const ParentHomePage = ({
  childId,
  onExit,
  onAllowanceSettingClick,
  onDepositHistoryClick,
  onLoanPageClick,
  onCreditClick,
  onQuestClick,
  onStoreClick,
}: ParentHomePageProps) => {
  const [data, setData] = useState<ParentChildHomeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'home',
        onTabClick: (key) => {
          if (key === 'loan') {
            onLoanPageClick?.();
          }

          if (key === 'quest') {
            onQuestClick?.();
          }

          if (key === 'store') {
            onStoreClick?.();
          }
        },
      }),
    [onLoanPageClick, onQuestClick, onStoreClick]
  );

  useEffect(() => {
    let isMounted = true;

    const fetchParentChildHome = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getParentChildHome(childId);

        if (!isMounted) {
          return;
        }

        setData(response.data);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('홈 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchParentChildHome();

    return () => {
      isMounted = false;
    };
  }, [childId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-transparent pb-28">
        <TopBar title="부모 홈" subtitle="자녀 금융 현황을 불러오고 있어요." />
      </div>
    );
  }

  if (!data || errorMessage) {
    return (
      <div className="min-h-screen bg-transparent pb-28">
        <TopBar
          title="부모 홈"
          subtitle="자녀 금융 현황을 불러오지 못했어요."
          rightSlot={<ExitButton onClick={onExit} />}
        />

        <main className="mx-auto mt-8 max-w-[520px] px-5">
          <div className="rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.82)] p-6 text-center shadow-[0_18px_36px_rgba(121,90,32,0.10)]">
            <p className="text-sm font-semibold text-[var(--yd-text-soft)]">
              {errorMessage || '홈 정보를 불러오지 못했어요.'}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title={`${data.childName}님`}
        subtitle="자녀의 용돈 흐름과 금융 상태를 한눈에 확인해 보세요."
        rightSlot={<ExitButton onClick={onExit} />}
      />

      <main className="mx-auto mt-8 max-w-[520px] space-y-6 px-5">
        <SummaryAmountCard
          title="자녀 입출금 통장"
          amount={formatCurrency(data.amount)}
          actions={[
            { label: '입출금 내역 보기', onClick: onDepositHistoryClick },
            { label: '용돈 설정', onClick: onAllowanceSettingClick },
          ]}
        />

        <SummaryAmountCard
          title="자녀 대출 현황"
          amount={formatCurrency(data.totalLoan)}
          actions={[{ label: '대출 현황 보기', onClick: onLoanPageClick }]}
        />

        <CreditCard title="자녀 신용 점수" score={data.creditScore} onClick={onCreditClick} />

        <section className="grid gap-3">
          <ActionButton className="rounded-[24px] px-5 py-4 text-left text-sm font-bold shadow-[0_12px_24px_rgba(121,93,36,0.08)]">
            대출 승인 대기 {data.waitLoanCount}건
          </ActionButton>
          <ActionButton className="rounded-[24px] px-5 py-4 text-left text-sm font-bold shadow-[0_12px_24px_rgba(121,93,36,0.08)]">
            퀘스트 승인 대기 {data.waitQuestCount}건
          </ActionButton>
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ParentHomePage;
