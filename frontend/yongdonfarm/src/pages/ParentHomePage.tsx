import { useEffect, useMemo, useState } from 'react';
import exitIcon from '@/assets/icons/exit.svg';
import { getParentChildHome, type ParentChildHomeData } from '@/api/parent.ts';
import ActionButton from '@/components/common/ActionButton.tsx';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import CreditCard from '@/components/home/CreditCard.tsx';
import SummaryAmountCard from '@/components/home/SummaryAmountCard.tsx';
import { createParentHomeTabs } from '@/constants/navigation.ts';

interface ParentHomePageProps {
  childId: number;
  onExit?: () => void;
  onAllowanceSettingClick?: () => void;
  onDepositHistoryClick?: () => void;
  onLoanPageClick?: () => void;
  onWaitLoanClick?: () => void;
  onCreditClick?: () => void;
  onQuestClick?: () => void;
  onWaitQuestClick?: () => void;
  onStoreClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const ExitButton = ({ onClick }: { onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="나가기"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--yd-border)] bg-[var(--yd-surface)] shadow-[0_10px_22px_rgba(118,88,29,0.08)] transition hover:-translate-y-0.5"
  >
    <img src={exitIcon} alt="" className="h-4 w-4 object-contain" />
  </button>
);

const ParentHomePage = ({
  childId,
  onExit,
  onAllowanceSettingClick,
  onDepositHistoryClick,
  onLoanPageClick,
  onWaitLoanClick,
  onCreditClick,
  onQuestClick,
  onWaitQuestClick,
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
          if (key === 'loan') onLoanPageClick?.();
          if (key === 'quest') onQuestClick?.();
          if (key === 'store') onStoreClick?.();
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
        if (!isMounted) return;

        setData(response.data);
      } catch {
        if (!isMounted) return;
        setErrorMessage('홈 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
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
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] pb-28">
        <TopBar title="우리 아이 홈" subtitle="자녀 정보를 불러오는 중이에요." />
      </div>
    );
  }

  if (!data || errorMessage) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] pb-28">
        <TopBar
          title="우리 아이 홈"
          subtitle="자녀 정보를 불러오지 못했어요."
          rightSlot={<ExitButton onClick={onExit} />}
        />

        <main className="mx-auto mt-7 max-w-[496px] px-4">
          <div className="rounded-[24px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.82)] p-5 text-center shadow-[0_18px_36px_rgba(121,90,32,0.10)]">
            <p className="text-sm font-semibold text-[var(--yd-text-soft)]">
              {errorMessage || '홈 정보를 불러오지 못했어요.'}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] pb-28">
      <TopBar
        title={`${data.childName}의 홈`}
        subtitle="자녀의 자산, 대출, 일과 상태를 한눈에 확인해 보세요."
        rightSlot={<ExitButton onClick={onExit} />}
      />

      <main className="mx-auto mt-7 max-w-[496px] space-y-5 px-4">
        <SummaryAmountCard
          title="정기 용돈 설정"
          amount={formatCurrency(data.amount)}
          actions={[
            { label: '용돈 입금내역 확인', onClick: onDepositHistoryClick },
            { label: '정기 용돈 설정', onClick: onAllowanceSettingClick },
          ]}
        />

        <SummaryAmountCard
          title="자녀 대출 현황"
          amount={formatCurrency(data.totalLoan)}
          actions={[{ label: '대출 거래내역 확인', onClick: onLoanPageClick }]}
        />

        <CreditCard title="자녀 신용 점수" score={data.creditScore} onClick={onCreditClick} />

        <section className="grid gap-3">
          <ActionButton onClick={onWaitLoanClick} className="rounded-[24px] border-[rgba(223,191,105,0.48)] bg-[linear-gradient(180deg,rgba(255,248,220,0.98)_0%,rgba(255,234,154,0.96)_100%)] px-5 py-4 text-left text-sm font-bold text-[rgba(63,44,28,0.9)] shadow-[0_14px_26px_rgba(170,130,39,0.1)]">
            대출 승인 대기 {data.waitLoanCount}건
          </ActionButton>
          <ActionButton onClick={onWaitQuestClick ?? onQuestClick} className="rounded-[24px] border-[rgba(223,191,105,0.48)] bg-[linear-gradient(180deg,rgba(255,248,220,0.98)_0%,rgba(255,234,154,0.96)_100%)] px-5 py-4 text-left text-sm font-bold text-[rgba(63,44,28,0.9)] shadow-[0_14px_26px_rgba(170,130,39,0.1)]">
            일과 리뷰 대기 {data.waitQuestCount}건
          </ActionButton>
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ParentHomePage;
