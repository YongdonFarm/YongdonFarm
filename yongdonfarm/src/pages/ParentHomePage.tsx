import ActionButton from '@/components/common/ActionButton';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import SummaryAmountCard from '@/components/home/SummaryAmountCard';
import { parentHomeTabs } from '@/constants/navigation';
import exitIcon from '@/assets/icons/exit.svg';

interface ParentHomePageProps {
  childName: string;
  onExit?: () => void;
  onAllowanceSettingClick?: () => void;
  onDepositHistoryClick?: () => void;
}

const ParentHomePage = ({
  childName,
  onExit,
  onAllowanceSettingClick,
  onDepositHistoryClick,
}: ParentHomePageProps) => {
  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title={`${childName}의 농장`}
        subtitle="오늘도 차근차근 자라고 있어요"
        rightSlot={
          <button
            type="button"
            onClick={onExit}
            aria-label="나가기"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--yd-border)] bg-[var(--yd-surface)] shadow-[0_10px_22px_rgba(118,88,29,0.08)] transition hover:-translate-y-0.5"
          >
            <img src={exitIcon} alt="" className="h-5 w-5 object-contain" />
          </button>
        }
      />

      <main className="mt-8 space-y-6 px-5">
        <SummaryAmountCard
          title="정기 용돈 금액"
          amount="1,000,000원"
          actions={[
            { label: '입금내역 보기', onClick: onDepositHistoryClick },
            { label: '용돈 금액 설정', onClick: onAllowanceSettingClick },
          ]}
        />

        <SummaryAmountCard
          title="이번 달 용돈"
          amount="45,000원"
          actions={[{ label: '자녀 소비 확인' }]}
        />

        <CreditCard title="금융 성장 점수" score={500} rankLabel="새싹 농부" />

        <section className="grid gap-3">
          <ActionButton className="rounded-[24px] px-5 py-4 text-left text-base font-bold">
            자녀의 대출 확인하기 3건
          </ActionButton>
          <ActionButton className="rounded-[24px] px-5 py-4 text-left text-base font-bold">
            자녀의 심부름 남기기 3건
          </ActionButton>
        </section>
      </main>

      <BottomTabBar items={parentHomeTabs} />
    </div>
  );
};

export default ParentHomePage;
