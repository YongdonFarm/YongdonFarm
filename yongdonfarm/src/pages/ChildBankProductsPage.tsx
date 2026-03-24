import { useEffect, useRef, useState } from 'react';
import CategoryChip from '@/components/bank-products/CategoryChip';
import LoanApplicationSection from '@/components/bank-products/LoanApplicationSection';
import MoreButton from '@/components/bank-products/MoreButton';
import ProductOfferCard from '@/components/bank-products/ProductOfferCard';
import BottomTabBar from '@/components/common/BottomTabBar';
import {
  depositOffers,
  initialVisibleCount,
  savingOffers,
} from '@/constants/bankProducts';
import { granaryCategoryLabels, type GranaryCategory } from '@/constants/granary';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildBankProductsPageProps {
  onHomeClick?: () => void;
  onStoreClick?: () => void;
  onLoanApplyClick?: () => void;
  onProductClick?: (productId: string) => void;
}

const categories: GranaryCategory[] = ['deposit', 'saving', 'loan'];

const ChildBankProductsPage = ({
  onHomeClick,
  onStoreClick,
  onLoanApplyClick,
  onProductClick,
}: ChildBankProductsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<GranaryCategory>('deposit');
  const [isDepositExpanded, setIsDepositExpanded] = useState(false);
  const [isSavingExpanded, setIsSavingExpanded] = useState(false);
  const sectionRefs = useRef<Record<GranaryCategory, HTMLElement | null>>({
    deposit: null,
    saving: null,
    loan: null,
  });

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

  const tabItems = createChildHomeTabs({
    activeKey: 'allowance',
    onTabClick: (key) => {
      if (key === 'home') {
        onHomeClick?.();
      }

      if (key === 'store') {
        onStoreClick?.();
      }
    },
  });

  const visibleDepositOffers = isDepositExpanded
    ? depositOffers
    : depositOffers.slice(0, initialVisibleCount);
  const visibleSavingOffers = isSavingExpanded
    ? savingOffers
    : savingOffers.slice(0, initialVisibleCount);

  const scrollToCategory = (category: GranaryCategory) => {
    setSelectedCategory(category);
    sectionRefs.current[category]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="min-h-screen bg-transparent pb-32">
      <div className="sticky top-0 z-30 border-b border-[rgba(63,44,28,0.08)] bg-[rgba(255,250,242,0.96)] shadow-[0_10px_24px_rgba(121,93,36,0.06)] backdrop-blur">
        <div className="mx-auto max-w-[500px] px-4 pt-5 pb-3">
          <header>
            <h1 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              은행 상품
            </h1>
          </header>

          <div className="mt-4 flex flex-wrap gap-2.5">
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

      <main className="mx-auto mt-4 max-w-[500px] space-y-6 px-4">
        <section
          ref={(element) => {
            sectionRefs.current.deposit = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            쌀가마니 예금
          </h2>

          <div className="space-y-3">
            {visibleDepositOffers.map((offer) => (
              <ProductOfferCard key={offer.id} {...offer} onClick={() => onProductClick?.(offer.id)} />
            ))}
          </div>

          <MoreButton
            visibleCount={visibleDepositOffers.length}
            totalCount={depositOffers.length}
            expanded={isDepositExpanded}
            onClick={() => setIsDepositExpanded((current) => !current)}
          />
        </section>

        <section
          ref={(element) => {
            sectionRefs.current.saving = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            만년 풍년제 적금
          </h2>

          <div className="space-y-3">
            {visibleSavingOffers.map((offer) => (
              <ProductOfferCard key={offer.id} {...offer} onClick={() => onProductClick?.(offer.id)} />
            ))}
          </div>

          <MoreButton
            visibleCount={visibleSavingOffers.length}
            totalCount={savingOffers.length}
            expanded={isSavingExpanded}
            onClick={() => setIsSavingExpanded((current) => !current)}
          />
        </section>

        <section
          ref={(element) => {
            sectionRefs.current.loan = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            미리내 씨앗 대출
          </h2>

          <LoanApplicationSection onApplyComplete={onLoanApplyClick} />
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildBankProductsPage;
