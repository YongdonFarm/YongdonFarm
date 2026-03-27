import { useEffect, useRef, useState } from 'react';
import CategoryChip from '@/components/bank-products/CategoryChip';
import LoanApplicationSection from '@/components/bank-products/LoanApplicationSection';
import MoreButton from '@/components/bank-products/MoreButton';
import ProductOfferCard from '@/components/bank-products/ProductOfferCard';
import BottomTabBar from '@/components/common/BottomTabBar';
import {
  getDepositProducts,
  getLoanRate,
  getSavingProducts,
  type BankProductListData,
  type BankProductListItem,
} from '@/api/bankProducts';
import { granaryCategoryLabels, type GranaryCategory } from '@/constants/granary';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildBankProductsPageProps {
  onHomeClick?: () => void;
  onStoreClick?: () => void;
  onQuestClick?: () => void;
  onLoanApplyClick?: () => void;
  onProductClick?: (productId: string) => void;
}

interface ProductSectionState {
  products: ProductOffer[];
  totalCount: number;
  visibleCount: number;
  nextCursor: number | null;
  hasNext: boolean;
  isLoading: boolean;
  hasFetched: boolean;
}

interface ProductOffer {
  id: string;
  name: string;
  description: string;
  amountText: string;
  periodText: string;
  rateText: string;
}

const categories: GranaryCategory[] = ['deposit', 'saving', 'loan'];
const initialVisibleCount = 4;
const DEFAULT_LOAN_RATE = 0;

const createEmptySectionState = (): ProductSectionState => ({
  products: [],
  totalCount: 0,
  visibleCount: initialVisibleCount,
  nextCursor: null,
  hasNext: false,
  isLoading: false,
  hasFetched: false,
});

const formatAmountRange = (minAmount: number, maxAmount: number) =>
  `가입금액 (최소) ${minAmount.toLocaleString('ko-KR')}원 ~ (최대) ${maxAmount.toLocaleString('ko-KR')}원`;

const formatPeriod = (period: number) => `가입기간 ${period}일`;
const formatRate = (rate: number) => `연 ${rate}%`;

const mapProductToOffer = (
  category: 'deposit' | 'saving',
  product: BankProductListItem
): ProductOffer => ({
  id: `${category}-offer-${product.productId}`,
  name: product.name,
  description: product.content,
  amountText: formatAmountRange(product.minAmount, product.maxAmount),
  periodText: formatPeriod(product.period),
  rateText: formatRate(product.rate),
});

const mergeSectionState = (
  currentState: ProductSectionState,
  data: BankProductListData,
  category: 'deposit' | 'saving'
): ProductSectionState => {
  const mergedProducts = [
    ...currentState.products,
    ...data.productList.map((product) => mapProductToOffer(category, product)),
  ];
  const lastProduct = data.productList[data.productList.length - 1];

  return {
    products: mergedProducts,
    totalCount: data.totalCount,
    visibleCount: currentState.products.length === 0 ? data.currentCount : currentState.visibleCount,
    nextCursor: lastProduct?.productId ?? currentState.nextCursor,
    hasNext: data.hasNext,
    isLoading: false,
    hasFetched: true,
  };
};

const ChildBankProductsPage = ({
  onHomeClick,
  onStoreClick,
  onQuestClick,
  onLoanApplyClick,
  onProductClick,
}: ChildBankProductsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<GranaryCategory>('deposit');
  const [depositSection, setDepositSection] = useState<ProductSectionState>(createEmptySectionState);
  const [savingSection, setSavingSection] = useState<ProductSectionState>(createEmptySectionState);
  const [loanRate, setLoanRate] = useState(DEFAULT_LOAN_RATE);
  const [hasFetchedLoanRate, setHasFetchedLoanRate] = useState(false);
  const [isLoanRateLoading, setIsLoanRateLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRefs = useRef<Record<GranaryCategory, HTMLElement | null>>({
    deposit: null,
    saving: null,
    loan: null,
  });

  const tabItems = createChildHomeTabs({
    activeKey: 'allowance',
    onTabClick: (key) => {
      if (key === 'home') onHomeClick?.();
      if (key === 'quest') onQuestClick?.();
      if (key === 'store') onStoreClick?.();
    },
  });

  const visibleDepositOffers = depositSection.products.slice(0, depositSection.visibleCount);
  const visibleSavingOffers = savingSection.products.slice(0, savingSection.visibleCount);
  const isDepositExpanded = !depositSection.hasNext;
  const isSavingExpanded = !savingSection.hasNext;

  const fetchDepositSection = async (cursor?: number) => {
    setDepositSection((currentState) => ({ ...currentState, isLoading: true }));

    try {
      const response =
        typeof cursor === 'number' ? await getDepositProducts(cursor) : await getDepositProducts();

      setDepositSection((currentState) =>
        mergeSectionState(typeof cursor === 'number' ? currentState : createEmptySectionState(), response.data, 'deposit')
      );
    } catch {
      setDepositSection((currentState) => ({ ...currentState, isLoading: false }));
      setErrorMessage('금융상품 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  const fetchSavingSection = async (cursor?: number) => {
    setSavingSection((currentState) => ({ ...currentState, isLoading: true }));

    try {
      const response =
        typeof cursor === 'number' ? await getSavingProducts(cursor) : await getSavingProducts();

      setSavingSection((currentState) =>
        mergeSectionState(typeof cursor === 'number' ? currentState : createEmptySectionState(), response.data, 'saving')
      );
    } catch {
      setSavingSection((currentState) => ({ ...currentState, isLoading: false }));
      setErrorMessage('금융상품 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  const fetchLoanRateSection = async () => {
    setIsLoanRateLoading(true);

    try {
      const response = await getLoanRate();
      setLoanRate(response.data.rate);
      setHasFetchedLoanRate(true);
    } catch {
      setErrorMessage('대출 금리 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoanRateLoading(false);
    }
  };

  const ensureCategoryData = (category: GranaryCategory) => {
    if (category === 'deposit') {
      if (!depositSection.hasFetched && !depositSection.isLoading) {
        void fetchDepositSection();
      }
      return;
    }

    if (category === 'saving') {
      if (!savingSection.hasFetched && !savingSection.isLoading) {
        void fetchSavingSection();
      }
      return;
    }

    if (!hasFetchedLoanRate && !isLoanRateLoading) {
      void fetchLoanRateSection();
    }
  };

  useEffect(() => {
    ensureCategoryData('deposit');
  }, []);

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
                ensureCategoryData(category);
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
  }, [depositSection.hasFetched, depositSection.isLoading, hasFetchedLoanRate, isLoanRateLoading, savingSection.hasFetched, savingSection.isLoading]);

  const scrollToCategory = (category: GranaryCategory) => {
    setSelectedCategory(category);
    ensureCategoryData(category);
    sectionRefs.current[category]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const loadMoreProducts = async (category: 'deposit' | 'saving') => {
    const section = category === 'deposit' ? depositSection : savingSection;
    const setSection = category === 'deposit' ? setDepositSection : setSavingSection;
    const fetchProducts = category === 'deposit' ? getDepositProducts : getSavingProducts;

    if (section.visibleCount >= section.totalCount) {
      setSection((currentState) => ({
        ...currentState,
        visibleCount: initialVisibleCount,
      }));
      return;
    }

    const nextVisibleCount = Math.min(section.visibleCount + initialVisibleCount, section.totalCount);

    if (section.products.length >= nextVisibleCount || !section.hasNext) {
      setSection((currentState) => ({
        ...currentState,
        visibleCount: nextVisibleCount,
      }));
      return;
    }

    setSection((currentState) => ({ ...currentState, isLoading: true }));

    try {
      const response = await fetchProducts(section.nextCursor ?? undefined);

      setSection((currentState) => ({
        ...mergeSectionState(currentState, response.data, category),
        visibleCount: nextVisibleCount,
      }));
    } catch {
      setSection((currentState) => ({ ...currentState, isLoading: false }));
      setErrorMessage('금융상품 정보를 더 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-32">
      <div className="sticky top-0 z-30 border-b border-[rgba(63,44,28,0.08)] bg-[rgba(255,250,242,0.96)] shadow-[0_10px_24px_rgba(121,93,36,0.06)] backdrop-blur">
        <div className="mx-auto max-w-[500px] px-4 pb-3 pt-5">
          <header>
            <h1 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">금융상품</h1>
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
        {errorMessage ? (
          <div className="rounded-[20px] border border-[rgba(214,69,69,0.18)] bg-[rgba(255,242,242,0.9)] px-4 py-3 text-sm font-semibold text-[#c24343]">
            {errorMessage}
          </div>
        ) : null}

        <section
          ref={(element) => {
            sectionRefs.current.deposit = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">예금 상품</h2>

          <div className="space-y-3">
            {visibleDepositOffers.map((offer) => (
              <ProductOfferCard key={offer.id} {...offer} onClick={() => onProductClick?.(offer.id)} />
            ))}
          </div>

          {!depositSection.isLoading &&
          depositSection.totalCount > initialVisibleCount &&
          depositSection.products.length > 0 ? (
            <MoreButton
              visibleCount={visibleDepositOffers.length}
              totalCount={depositSection.totalCount}
              expanded={isDepositExpanded}
              onClick={() => void loadMoreProducts('deposit')}
            />
          ) : null}
        </section>

        <section
          ref={(element) => {
            sectionRefs.current.saving = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">적금 상품</h2>

          <div className="space-y-3">
            {visibleSavingOffers.map((offer) => (
              <ProductOfferCard key={offer.id} {...offer} onClick={() => onProductClick?.(offer.id)} />
            ))}
          </div>

          {!savingSection.isLoading &&
          savingSection.totalCount > initialVisibleCount &&
          savingSection.products.length > 0 ? (
            <MoreButton
              visibleCount={visibleSavingOffers.length}
              totalCount={savingSection.totalCount}
              expanded={isSavingExpanded}
              onClick={() => void loadMoreProducts('saving')}
            />
          ) : null}
        </section>

        <section
          ref={(element) => {
            sectionRefs.current.loan = element;
          }}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">대출 신청</h2>
          <LoanApplicationSection loanRate={loanRate} onApplyComplete={onLoanApplyClick} />
        </section>
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildBankProductsPage;
