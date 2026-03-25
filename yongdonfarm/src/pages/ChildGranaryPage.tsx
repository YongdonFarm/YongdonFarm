import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import rewardIcon from '@/assets/icons/reward.svg';
import CategoryChip from '@/components/bank-products/CategoryChip';
import BottomTabBar from '@/components/common/BottomTabBar';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';
import {
  granaryCategoryLabels,
  granaryProducts,
  type GranaryCategory,
  type GranaryProduct,
} from '@/constants/granary';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildGranaryPageProps {
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onQuestClick?: () => void;
  onProductClick?: (productId: string) => void;
  onLoanRepaymentClick?: (payload: { productId: string; productName: string }) => void;
}

interface GranaryLocationState {
  initialCategory?: GranaryCategory;
}

const categories: GranaryCategory[] = ['deposit', 'saving', 'loan'];

const DefaultProductCard = ({
  product,
  onClick,
}: {
  product: GranaryProduct;
  onClick?: () => void;
}) => (
  <button type="button" onClick={onClick} className="block w-full text-left">
    <BaseCard className="rounded-[24px] border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-5 shadow-none transition hover:-translate-y-0.5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              {product.name}
            </h3>
            <p className="text-[0.9rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
              {product.accountNumber}
            </p>
          </div>

          {product.gift ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fff1a4] px-3 py-1 text-[0.78rem] font-black text-[var(--yd-text)]">
              <img src={rewardIcon} alt="" className="h-3.5 w-3.5 shrink-0" />
              {product.gift}
            </span>
          ) : null}
        </div>

        <div className="flex items-end justify-between gap-3">
          <p className="text-[0.9rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {product.amountLabel}
          </p>
          <p className="pb-0.5 text-[0.9rem] font-black text-[var(--yd-text)]">{product.rateLabel}</p>
        </div>
      </div>
    </BaseCard>
  </button>
);

const LoanProductCard = ({
  product,
  onRepaymentClick,
}: {
  product: GranaryProduct;
  onRepaymentClick?: () => void;
}) => {
  const isActiveLoan = product.loanStatus === 'ACTIVE';

  return (
    <BaseCard className="rounded-[24px] border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-5 shadow-none">
      <div className="space-y-4">
        <h3 className="text-[1.12rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
          {product.name}
        </h3>

        {isActiveLoan ? (
          <div className="space-y-4">
            <div className="flex justify-end">
              <PrimaryButton
                type="button"
                fullWidth={false}
                className="w-[48%] rounded-full border-2 border-[#1F1A14] bg-white px-6 py-3 text-[0.95rem] text-[#1F1A14] shadow-none hover:bg-[#fff8e5]"
                onClick={onRepaymentClick}
              >
                상환하기
              </PrimaryButton>
            </div>

            <div className="flex items-end justify-between gap-4">
              <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                대출일자 - {product.loanStartedAt ?? '-'}
              </p>
              <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                남은 대출금액 - {product.remainingAmountLabel ?? '-'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-4">
            <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
              대출 원금 - {product.requestedAmountLabel ?? '-'}
            </p>
            <div className="text-right">
              <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                신청일자 - {product.loanRequestedAt ?? '-'}
              </p>
              <p className="mt-2 text-[0.9rem] font-black text-[var(--yd-text-soft)]">
                부모님 승인 대기중...
              </p>
            </div>
          </div>
        )}
      </div>
    </BaseCard>
  );
};

const ChildGranaryPage = ({
  onHomeClick,
  onProductPageClick,
  onQuestClick,
  onProductClick,
  onLoanRepaymentClick,
}: ChildGranaryPageProps) => {
  const location = useLocation();
  const locationState = (location.state ?? {}) as GranaryLocationState;
  const initialCategory = locationState.initialCategory ?? 'deposit';

  const [selectedCategory, setSelectedCategory] = useState<GranaryCategory>(initialCategory);
  const sectionRefs = useRef<Record<GranaryCategory, HTMLElement | null>>({
    deposit: null,
    saving: null,
    loan: null,
  });
  const hasScrolledToInitialCategory = useRef(false);

  useEffect(() => {
    const observers = categories
      .map((category) => {
        const element = sectionRefs.current[category];
        if (!element) return null;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setSelectedCategory(category);
              }
            });
          },
          {
            rootMargin: '-20% 0px -55% 0px',
            threshold: 0.15,
          }
        );

        observer.observe(element);
        return observer;
      })
      .filter(Boolean);

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  useEffect(() => {
    if (hasScrolledToInitialCategory.current) {
      return;
    }

    const target = sectionRefs.current[initialCategory];

    if (!target) {
      return;
    }

    hasScrolledToInitialCategory.current = true;
    requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    });
  }, [initialCategory]);

  const tabItems = createChildHomeTabs({
    activeKey: 'store',
    onTabClick: (key) => {
      if (key === 'home') onHomeClick?.();
      if (key === 'allowance') onProductPageClick?.();
      if (key === 'quest') onQuestClick?.();
    },
  });

  const scrollToCategory = (category: GranaryCategory) => {
    setSelectedCategory(category);
    sectionRefs.current[category]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="min-h-screen bg-transparent pb-32">
      <div className="sticky top-0 z-30 border-b border-[rgba(63,44,28,0.08)] bg-[linear-gradient(180deg,rgba(255,247,216,0.98)_0%,rgba(248,239,201,0.94)_100%)] shadow-[0_10px_24px_rgba(121,93,36,0.08)] backdrop-blur">
        <div className="mx-auto max-w-[500px] px-4 pb-3 pt-5">
          <header>
            <h1 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              내 쌀가마니
            </h1>
          </header>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <CategoryChip
                key={category}
                active={selectedCategory === category}
                label={granaryCategoryLabels[category]}
                onClick={() => scrollToCategory(category)}
              />
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto mt-4 max-w-[500px] px-4">
        <section className="space-y-6">
          {categories.map((category) => (
            <section
              key={category}
              ref={(element) => {
                sectionRefs.current[category] = element;
              }}
              className="scroll-mt-28 space-y-3"
            >
              <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
                {granaryCategoryLabels[category]}
              </h2>

              <div className="space-y-3">
                {granaryProducts
                  .filter((product) => product.category === category)
                  .map((product) =>
                    category === 'loan' ? (
                      <LoanProductCard
                        key={product.id}
                        product={product}
                        onRepaymentClick={
                          product.loanStatus === 'ACTIVE'
                            ? () => onLoanRepaymentClick?.({ productId: product.id, productName: product.name })
                            : undefined
                        }
                      />
                    ) : (
                      <DefaultProductCard
                        key={product.id}
                        product={product}
                        onClick={() => onProductClick?.(product.id)}
                      />
                    )
                  )}
              </div>
            </section>
          ))}
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildGranaryPage;
