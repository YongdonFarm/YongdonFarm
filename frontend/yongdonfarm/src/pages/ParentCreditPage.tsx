import { useEffect, useMemo, useRef, useState } from 'react';
import backIcon from '@/assets/icons/back.svg';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import CreditCard from '@/components/home/CreditCard.tsx';
import {
  PARENT_CREDIT_HISTORY_PAGE_SIZE,
  getParentChildCreditHistories,
  getParentChildHome,
  type ParentCreditHistoryItem,
} from '@/api/parent.ts';
import { createParentHomeTabs } from '@/constants/navigation.ts';

interface ParentCreditPageProps {
  childId: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onLoanClick?: () => void;
  onQuestClick?: () => void;
  onStoreClick?: () => void;
}

const ParentCreditHistoryRow = ({ history }: { history: ParentCreditHistoryItem }) => {
  const isIncrease = history.changeType === 'INCREASE';
  const deltaLabel = `${history.scoreDelta}점 ${isIncrease ? '상승' : '하락'}`;
  const deltaClassName = isIncrease ? 'text-[#ff4d4f]' : 'text-[#4f7cff]';

  return (
    <article className="relative pl-5">
      <span className="absolute left-0 top-2.5 h-2.5 w-2.5 rounded-full bg-[#d8d2c6]" />
      <div className="pb-6">
        <p className="text-[0.92rem] font-extrabold text-[#a79f92]">{history.date}</p>
        <p className="mt-1 text-[1.55rem] leading-none font-black text-[var(--yd-text)]">
          농부의 평판 <span className={deltaClassName}>{deltaLabel}</span>
        </p>
        <p className="mt-1 text-[0.88rem] font-semibold text-[var(--yd-text-soft)]">
          {history.description} ({history.beforeScore}점 {'->'} {history.afterScore}점)
        </p>
      </div>
    </article>
  );
};

const ParentCreditPage = ({
  childId,
  onBack,
  onHomeClick,
  onLoanClick,
  onQuestClick,
  onStoreClick,
}: ParentCreditPageProps) => {
  const [currentScore, setCurrentScore] = useState(500);
  const [histories, setHistories] = useState<ParentCreditHistoryItem[]>([]);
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
          getParentChildHome(childId),
          getParentChildCreditHistories({
            childId,
            size: PARENT_CREDIT_HISTORY_PAGE_SIZE,
          }),
        ]);

        if (!isMounted) {
          return;
        }

        setCurrentScore(homeResponse.data.creditScore);
        setHistories(creditResponse.data.histories);
        setHasNext(creditResponse.data.histories.length === PARENT_CREDIT_HISTORY_PAGE_SIZE);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('농부 평판 내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchInitialData();

    return () => {
      isMounted = false;
    };
  }, [childId]);

  const handleLoadMore = async () => {
    const lastHistory = histories[histories.length - 1];

    if (!lastHistory || isLoadingMore || !hasNext) {
      return;
    }

    try {
      setIsLoadingMore(true);

      const response = await getParentChildCreditHistories({
        childId,
        cursorCreatedAt: lastHistory.date,
        cursorId: lastHistory.creditScoreId,
        size: PARENT_CREDIT_HISTORY_PAGE_SIZE,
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
      setHasNext(nextHistories.length === PARENT_CREDIT_HISTORY_PAGE_SIZE);
    } catch {
      setErrorMessage('농부 평판 내역을 더 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoadingMore(false);
    }
  };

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

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'home',
        onTabClick: (key) => {
          if (key === 'home') {
            onHomeClick?.();
          }

          if (key === 'loan') {
            onLoanClick?.();
          }

          if (key === 'quest') {
            onQuestClick?.();
          }

          if (key === 'store') {
            onStoreClick?.();
          }
        },
      }),
    [onHomeClick, onLoanClick, onQuestClick, onStoreClick]
  );

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title="농부 평판 조회"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto mt-4 max-w-[496px] px-4">
        <CreditCard title="우리 자녀 농부의 평판" score={currentScore} />

        <section className="mt-10">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            조회 변동 내역
          </h2>

          <div className="relative mt-4 pl-4">
            <div className="absolute bottom-0 left-[0.3rem] top-3 w-px bg-[#e7e0d2]" />

            {isLoading ? (
              <div className="py-8 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
                농부 평판 내역을 불러오고 있어요.
              </div>
            ) : histories.length > 0 ? (
              <>
                {histories.map((history) => (
                  <ParentCreditHistoryRow key={history.creditScoreId} history={history} />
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
                표시할 평판 내역이 없어요.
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

export default ParentCreditPage;
