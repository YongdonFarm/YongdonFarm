import { useEffect, useRef, useState } from 'react';
import BottomTabBar from '@/components/common/BottomTabBar';
import BaseCard from '@/components/common/BaseCard';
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
  onProductClick?: (productId: string) => void;
}

const categories: GranaryCategory[] = ['deposit', 'saving', 'loan'];

const CategoryChip = ({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={[
      'rounded-full border px-4 py-2 text-[0.9rem] font-black transition',
      active
        ? 'border-[#f3dc80] bg-[#ffe98c] text-[var(--yd-text)] shadow-[0_10px_20px_rgba(243,208,92,0.24)]'
        : 'border-[rgba(63,44,28,0.22)] bg-white/88 text-[var(--yd-text-soft)]',
    ].join(' ')}
  >
    {label}
  </button>
);

const ProductCard = ({
  product,
  onClick,
}: {
  product: GranaryProduct;
  onClick?: () => void;
}) => (
  <button type="button" onClick={onClick} className="block w-full text-left">
    <BaseCard className="rounded-[24px] border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-5 shadow-none transition hover:-translate-y-0.5">
      <div className="flex items-end justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {product.name}
          </h3>
          <p className="text-[0.9rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
            {product.accountNumber}
          </p>
          <p className="text-[0.9rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {product.amountLabel}
          </p>
        </div>

        <p className="pb-0.5 text-[0.9rem] font-black text-[var(--yd-text)]">{product.rateLabel}</p>
      </div>
    </BaseCard>
  </button>
);

const ChildGranaryPage = ({ onHomeClick, onProductPageClick, onProductClick }: ChildGranaryPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<GranaryCategory>('deposit');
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
    activeKey: 'store',
    onTabClick: (key) => {
      if (key === 'home') {
        onHomeClick?.();
      }

      if (key === 'allowance') {
        onProductPageClick?.();
      }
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
        <div className="mx-auto max-w-[500px] px-4 pt-5 pb-3">
          <header>
            <h1 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              나의 곳간
            </h1>
          </header>

          <div className="mt-3">
            <div className="flex flex-wrap gap-2.5">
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
      </div>

      <main className="mx-auto mt-4 max-w-[500px] px-4">
        <section className="space-y-5">
          <div className="space-y-6">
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
                    .map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => onProductClick?.(product.id)}
                      />
                    ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildGranaryPage;
