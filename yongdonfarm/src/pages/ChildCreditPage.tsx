import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import { createChildHomeTabs } from '@/constants/navigation';

interface CreditHistoryRecord {
  creditScoreId: number;
  date: string;
  changeType: 'INCREASE' | 'DECREASE';
  scoreDelta: number;
  description: string;
  beforeScore: number;
  afterScore: number;
}

interface ChildCreditPageProps {
  creditScore?: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onQuestClick?: () => void;
  onStoreClick?: () => void;
}

const mockCreditHistories: CreditHistoryRecord[] = [
  {
    creditScoreId: 20,
    date: '2026.02.27',
    changeType: 'INCREASE',
    scoreDelta: 10,
    description: '풍년제 적금 가입',
    beforeScore: 750,
    afterScore: 760,
  },
  {
    creditScoreId: 19,
    date: '2026.02.27',
    changeType: 'DECREASE',
    scoreDelta: 10,
    description: '미리내 씨앗 대출 신청',
    beforeScore: 760,
    afterScore: 750,
  },
  {
    creditScoreId: 18,
    date: '2026.02.27',
    changeType: 'INCREASE',
    scoreDelta: 40,
    description: '풍부한 밭 결제',
    beforeScore: 710,
    afterScore: 750,
  },
  {
    creditScoreId: 17,
    date: '2026.02.27',
    changeType: 'INCREASE',
    scoreDelta: 40,
    description: '풍년제 적금 가입',
    beforeScore: 670,
    afterScore: 710,
  },
  {
    creditScoreId: 16,
    date: '2026.02.27',
    changeType: 'INCREASE',
    scoreDelta: 50,
    description: '농부의 평판 퀘스트 성공',
    beforeScore: 620,
    afterScore: 670,
  },
];

const CreditHistoryItem = ({ history }: { history: CreditHistoryRecord }) => {
  const isIncrease = history.changeType === 'INCREASE';
  const deltaLabel = `${history.scoreDelta}점 ${isIncrease ? '상승' : '하락'}`;
  const deltaClassName = isIncrease ? 'text-[#f0643b]' : 'text-[#4f7cff]';

  return (
    <article className="border-b border-[rgba(63,44,28,0.08)] py-4 last:border-b-0">
      <p className="text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">{history.date}</p>
      <div className="mt-1 flex items-start gap-2">
        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--yd-text)]" />
        <div>
          <p className="text-[0.98rem] font-black leading-snug text-[var(--yd-text)]">
            {history.description}
            <span className={`ml-1 ${deltaClassName}`}>{deltaLabel}</span>
          </p>
          <p className="mt-1 text-[0.78rem] font-semibold text-[var(--yd-text-soft)]">
            농부의 평판 {history.beforeScore}점 → {history.afterScore}점
          </p>
        </div>
      </div>
    </article>
  );
};

const ChildCreditPage = ({
  creditScore = 500,
  onBack,
  onHomeClick,
  onProductPageClick,
  onQuestClick,
  onStoreClick,
}: ChildCreditPageProps) => {
  const tabItems = createChildHomeTabs({
    activeKey: 'home',
    onTabClick: (key) => {
      if (key === 'home') onHomeClick?.();
      if (key === 'allowance') onProductPageClick?.();
      if (key === 'quest') onQuestClick?.();
      if (key === 'store') onStoreClick?.();
    },
  });

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title="농부 평판 조회"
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

      <main className="mx-auto mt-5 max-w-[520px] px-5">
        <CreditCard score={creditScore} />

        <section className="mt-8">
          <h2 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            조회 변동 내역
          </h2>

          <div className="mt-3 rounded-[28px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-5 py-2 shadow-[var(--yd-shadow)]">
            {mockCreditHistories.map((history) => (
              <CreditHistoryItem key={history.creditScoreId} history={history} />
            ))}
          </div>
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildCreditPage;
