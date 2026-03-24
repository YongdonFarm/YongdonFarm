import { useMemo } from 'react';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import MessageCard from '@/components/home/MessageCard';
import SummaryAmountCard from '@/components/home/SummaryAmountCard';
import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildHomePageProps {
  childName: string;
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
  onQuestClick?: () => void;
  onAccountHistoryClick?: () => void;
  onTransferClick?: () => void;
  onRepaymentClick?: () => void;
}

const ChildHomePage = ({
  childName,
  onAccountHistoryClick,
  onTransferClick,
  onRepaymentClick,
  onProductPageClick,
  onStoreClick,
  onQuestClick,
}: ChildHomePageProps) => {
  const tabItems = useMemo(
    () =>
      createChildHomeTabs({
        activeKey: 'home',
        onTabClick: (key) => {
          if (key === 'allowance') onProductPageClick?.();
          if (key === 'quest') onQuestClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onProductPageClick, onQuestClick, onStoreClick]
  );

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar title={`${childName}의 농장`} subtitle="오늘도 차근차근 모으고, 알뜰하게 써봐요" />

      <main className="mt-8 space-y-6 px-5">
        <SummaryAmountCard
          title="자유 입출금"
          subtitle="SSAFY 은행 1002-861-758034"
          amount="10,000원"
          actions={[
            { label: '거래 내역 보기', onClick: onAccountHistoryClick },
            { label: '이체하기', onClick: onTransferClick },
          ]}
        />

        <SummaryAmountCard
          title="대출 총액"
          amount="45,000원"
          actions={[{ label: '상환하기', onClick: onRepaymentClick }]}
        />

        <CreditCard title="나의 신용 점수" score={500} rankLabel="성실한 새싹 농부" />

        <MessageCard
          message={`${childName}님, 오늘도 계획적으로 잘하고 있어요.\n이번 달 저축 금액: 15,000원 / 이번 달 사용 금액: 38,000원\n조금만 더 아끼면 목표에 더 빨리 가까워질 수 있어요.`}
          icon={
            <div className="rounded-[28px] bg-[#efe5b8] p-3">
              <img src={scarecrowNormalIcon} alt="허수아비" className="h-16 w-16 object-contain" />
            </div>
          }
        />
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildHomePage;
