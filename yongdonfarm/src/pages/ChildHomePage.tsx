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
  accountNumber?: string;
  demandDepositAmount?: number;
  loanAmount?: number;
  creditScore?: number;
  aiChat?: string;
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
  onQuestClick?: () => void;
  onAccountHistoryClick?: () => void;
  onTransferClick?: () => void;
  onRepaymentClick?: () => void;
  onCreditClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const ChildHomePage = ({
  childName,
  accountNumber = '1002861758034',
  demandDepositAmount = 1000000,
  loanAmount = 45000,
  creditScore = 500,
  aiChat = '오늘도 성실하게 농장을 돌보면 평판이 쑥쑥 올라갈 거야.',
  onAccountHistoryClick,
  onTransferClick,
  onRepaymentClick,
  onProductPageClick,
  onStoreClick,
  onQuestClick,
  onCreditClick,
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
      <TopBar title={`${childName}의 하루`} subtitle="용돈 농장에서 오늘의 금융 상태를 확인해 보세요." />

      <main className="mt-8 space-y-6 px-5">
        <SummaryAmountCard
          title="입출금 통장"
          subtitle={`SSAFY ${accountNumber}`}
          amount={formatCurrency(demandDepositAmount)}
          actions={[
            { label: '거래 내역 보기', onClick: onAccountHistoryClick },
            { label: '송금하기', onClick: onTransferClick },
          ]}
        />

        <SummaryAmountCard
          title="대출 잔액"
          amount={formatCurrency(loanAmount)}
          actions={[{ label: '상환하기', onClick: onRepaymentClick }]}
        />

        <CreditCard title="신용 점수 등급" score={creditScore} onClick={onCreditClick} />

        <MessageCard
          message={aiChat}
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
