import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import MessageCard from '@/components/home/MessageCard';
import SummaryAmountCard from '@/components/home/SummaryAmountCard';
import { childHomeTabs } from '@/constants/navigation';
import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';

interface ChildHomePageProps {
  childName: string;
  onExit?: () => void;
  onAccountHistoryClick?: () => void;
  onTransferClick?: () => void;
}

const ChildHomePage = ({ childName, onAccountHistoryClick, onTransferClick }: ChildHomePageProps) => {
  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar title={`${childName}의 농장`} subtitle="오늘도 즐겁게 용돈을 키워봐요" />

      <main className="mt-8 space-y-6 px-5">
        <SummaryAmountCard
          title="자유입출금"
          subtitle="연결 계좌 1002-861-758034"
          amount="10,000원"
          actions={[
            { label: '계좌 상세내역 조회', onClick: onAccountHistoryClick },
            { label: '이체하기', onClick: onTransferClick },
          ]}
        />

        <SummaryAmountCard
          title="대출 총액"
          amount="45,000원"
          actions={[{ label: '상환하기' }]}
        />

        <CreditCard title="나의 농부평판" score={500} rankLabel="새싹 농부" />

        <MessageCard
          message={`오늘 소비가 평소보다 많아요.\n평균 소비: 15,000원, 오늘 소비: 38,000원\n내일은 소비를 조금 줄여볼까요?`}
          icon={
            <div className="rounded-[28px] bg-[#efe5b8] p-3">
              <img src={scarecrowNormalIcon} alt="풍이" className="h-16 w-16 object-contain" />
            </div>
          }
        />
      </main>

      <BottomTabBar items={childHomeTabs} />
    </div>
  );
};

export default ChildHomePage;
