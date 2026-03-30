import { useEffect, useMemo, useRef, useState } from 'react';
import backIcon from '@/assets/icons/back.svg';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import CreditCard from '@/components/home/CreditCard.tsx';
import { getChildHome } from '@/api/child.ts';
import {
  CREDIT_HISTORY_PAGE_SIZE,
  getCreditHistories,
  type CreditHistoryItem,
} from '@/api/credit.ts';
import { createChildHomeTabs } from '@/constants/navigation.ts';

interface ChildCreditPageProps {
  creditScore?: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onQuestClick?: () => void;
  onStoreClick?: () => void;
}

const CreditHistoryRow = ({ history }: { history: CreditHistoryItem }) => {
  const isIncrease = history.changeType === 'INCREASE';
  const deltaLabel = `${history.scoreDelta}점 ${isIncrease ? '상승' : '하락'}`;
  const deltaClassName = isIncrease ? 'text-[#f0643b]' : 'text-[#4f7cff]';

  return (
    <article className="border-b border-[rgba(63,44,28,0.08)] py-4 last:border-b-0">
      <p className="text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">{history.date}</p>
      <div className="mt-1 flex items-start gap-2">
        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--yd-text)]" />
        <div className="min-w-0">
          <p className="text-[0.98rem] font-black leading-snug text-[var(--yd-text)]">
            {history.description}
            <span className={`ml-1 ${deltaClassName}`}>{deltaLabel}</span>
          </p>
          <p className="mt-1 text-[0.78rem] font-semibold text-[var(--yd-text-soft)]">
            신용점수 {history.beforeScore}점 {'->'} {history.afterScore}점
          </p>
        </div>
      </div>
    </article>
  );
};

const ChildCreditPage = ({
  creditScore,
  onBack,
  onHomeClick,
  onProductPageClick,
  onQuestClick,
  onStoreClick,
}: ChildCreditPageProps) => {
  const [currentScore, setCurrentScore] = useState<number>(creditScore ?? 500);
  const [histories, setHistories] = useState<CreditHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasNext, setHasNext] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchInitialData = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const [homeResponse, creditResponse] = await Promise.all([
          getChildHome(),
          getCreditHistories({ size: CREDIT_HISTORY_PAGE_SIZE }),
        ]);

        if (!isMounted) {
          return;
        }

        setCurrentScore(homeResponse.data.creditScore);
        setHistories(creditResponse.data.histories);
        setHasNext(creditResponse.data.histories.length === CREDIT_HISTORY_PAGE_SIZE);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('신용점수 내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const target = loadMoreRef.current;

    if (!target || !hasNext || isLoading || isLoadingMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry?.isIntersecting) {
          void handleLoadMore();
        }
      },
      {
        rootMargin: '240px 0px',
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [hasNext, histories, isLoading, isLoadingMore]);

  const handleLoadMore = async () => {
    const lastHistory = histories[histories.length - 1];

    if (!lastHistory || isLoadingMore || !hasNext) {
      return;
    }

    try {
      setIsLoadingMore(true);

      const response = await getCreditHistories({
        cursorCreatedAt: lastHistory.date,
        cursorId: lastHistory.creditScoreId,
        size: CREDIT_HISTORY_PAGE_SIZE,
      });

      const nextHistories = response.data.histories;

      setHistories((currentHistories) => [
        ...currentHistories,
        ...nextHistories.filter(
          (nextHistory) =>
            !currentHistories.some(
              (currentHistory) => currentHistory.creditScoreId === nextHistory.creditScoreId
            )
        ),
      ]);
      setHasNext(nextHistories.length === CREDIT_HISTORY_PAGE_SIZE);
    } catch {
      setErrorMessage('신용점수 내역을 더 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoadingMore(false);
    }
  };

  const tabItems = useMemo(
    () =>
      createChildHomeTabs({
        activeKey: 'home',
        onTabClick: (key) => {
          if (key === 'home') onHomeClick?.();
          if (key === 'product') onProductPageClick?.();
          if (key === 'quest') onQuestClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onHomeClick, onProductPageClick, onQuestClick, onStoreClick]
  );

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title="나의 신용 점수"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="이전으로 이동"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto mt-5 max-w-[520px] px-5">
        <CreditCard score={currentScore} />

        <section className="mt-8">
          <h2 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            신용점수 변동 내역
          </h2>

          <div className="mt-3 rounded-[28px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-5 py-2 shadow-[var(--yd-shadow)]">
            {isLoading ? (
              <div className="py-8 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
                신용점수 내역을 불러오고 있어요.
              </div>
            ) : histories.length > 0 ? (
              <>
                {histories.map((history) => (
                  <CreditHistoryRow key={history.creditScoreId} history={history} />
                ))}
                {isLoadingMore ? (
                  <div className="py-5 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
                    내역을 더 불러오고 있어요.
                  </div>
                ) : null}
                {hasNext ? <div ref={loadMoreRef} className="h-2 w-full" aria-hidden="true" /> : null}
              </>
            ) : (
              <div className="py-8 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
                표시할 신용점수 내역이 없어요.
              </div>
            )}
          </div>

          {errorMessage ? (
            <p className="mt-3 text-sm font-semibold text-[#d55442]">{errorMessage}</p>
          ) : null}
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildCreditPage;
