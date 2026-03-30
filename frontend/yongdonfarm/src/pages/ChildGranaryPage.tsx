import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getChildAssets, type ChildAssetsData } from '@/api/child.ts';
import rewardIcon from '@/assets/icons/reward.svg';
import CategoryChip from '@/components/bank-products/CategoryChip.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import { granaryCategoryLabels, type GranaryCategory } from '@/constants/granary.ts';
import { createChildHomeTabs } from '@/constants/navigation.ts';

interface ChildGranaryPageProps {
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onQuestClick?: () => void;
  onProductClick?: (payload: {
    productId: string;
    rawProductId: string;
    category: GranaryCategory;
    productName: string;
    accountNumber: string;
  }) => void;
  onLoanRepaymentClick?: (payload: {
    productId: string;
    userLoanId: string;
    productName: string;
  }) => void;
}

interface GranaryLocationState {
  initialCategory?: GranaryCategory;
}

interface GranaryAssetItem {
  id: string;
  rawProductId: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
  gift?: string;
  amountLabel?: string;
  rateLabel?: string;
  loanStatus?: 'ACTIVE' | 'PENDING';
  loanStartedAt?: string;
  loanRequestedAt?: string;
  remainingAmountLabel?: string;
  requestedAmountLabel?: string;
  userLoanId?: string;
}

const categories: GranaryCategory[] = ['deposit', 'saving', 'loan'];

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;
const formatRate = (value: number) => `연 ${value}%`;

const formatDate = (value: string) => {
  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return '-';
  }

  const year = parsedDate.getFullYear();
  const month = `${parsedDate.getMonth() + 1}`.padStart(2, '0');
  const day = `${parsedDate.getDate()}`.padStart(2, '0');

  return `${year}.${month}.${day}`;
};

const toGranarySections = (data: ChildAssetsData): Record<GranaryCategory, GranaryAssetItem[]> => ({
  deposit: data.deposits.map((deposit) => ({
    id: `deposit-${deposit.productId}`,
    rawProductId: String(deposit.productId),
    category: 'deposit',
    name: deposit.name,
    accountNumber: deposit.accountNumber,
    gift: deposit.reward ?? undefined,
    amountLabel: `잔액 ${formatCurrency(deposit.balance)}`,
    rateLabel: formatRate(deposit.interestRate),
  })),
  saving: data.savings.map((saving) => ({
    id: `saving-${saving.productId}`,
    rawProductId: String(saving.productId),
    category: 'saving',
    name: saving.name,
    accountNumber: saving.accountNumber,
    gift: saving.reward ?? undefined,
    amountLabel: `잔액 ${formatCurrency(saving.balance)}`,
    rateLabel: formatRate(saving.interestRate),
  })),
  loan: [
    ...data.loans.active.map((loan) => ({
      id: `loan-${loan.userLoanId}`,
      rawProductId: String(loan.userLoanId),
      category: 'loan' as const,
      name: loan.name,
      accountNumber: '',
      loanStatus: 'ACTIVE' as const,
      loanStartedAt: formatDate(loan.loanDate),
      remainingAmountLabel: formatCurrency(loan.remainingAmount),
      userLoanId: String(loan.userLoanId),
    })),
    ...data.loans.pending.map((loan) => ({
      id: `loan-${loan.userLoanId}`,
      rawProductId: String(loan.userLoanId),
      category: 'loan' as const,
      name: loan.name,
      accountNumber: '',
      loanStatus: 'PENDING' as const,
      loanRequestedAt: formatDate(loan.requestedAt),
      requestedAmountLabel: formatCurrency(loan.loanAmount),
      userLoanId: String(loan.userLoanId),
    })),
  ],
});

const DefaultProductCard = ({
  product,
  onClick,
}: {
  product: GranaryAssetItem;
  onClick?: () => void;
}) => (
  <button type="button" onClick={onClick} className="block w-full text-left">
    <BaseCard className="rounded-[24px] border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,rgba(255,255,255,0.99)_0%,rgba(255,243,198,0.96)_100%)] px-5 py-5 shadow-[0_16px_28px_rgba(170,130,39,0.1)] transition hover:-translate-y-0.5">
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
  onClick,
  onRepaymentClick,
}: {
  product: GranaryAssetItem;
  onClick?: () => void;
  onRepaymentClick?: () => void;
}) => {
  const isActiveLoan = product.loanStatus === 'ACTIVE';

  return (
    <button type="button" onClick={onClick} className="block w-full text-left">
      <BaseCard className="rounded-[24px] border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,rgba(255,255,255,0.99)_0%,rgba(255,243,198,0.96)_100%)] px-5 py-4 shadow-[0_16px_28px_rgba(170,130,39,0.1)] transition hover:-translate-y-0.5">
        <div className="space-y-3">
          <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {product.name}
          </h3>

          {isActiveLoan ? (
            <div className="space-y-3">
              <div className="flex items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[0.88rem] font-black text-[rgba(63,44,28,0.38)]">
                    남은 대출금액 - {product.remainingAmountLabel ?? '-'}
                  </p>
                  <p className="text-[0.88rem] font-black text-[rgba(63,44,28,0.38)]">
                    대출일자 - {product.loanStartedAt ?? '-'}
                  </p>
                </div>
                <PrimaryButton
                  type="button"
                  fullWidth={false}
                  className="min-w-[132px] rounded-[18px] px-5 py-2.5 text-[0.88rem] text-[#1F1A14]"
                  onClick={(event) => {
                    event.stopPropagation();
                    onRepaymentClick?.();
                  }}
                >
                  상환하기
                </PrimaryButton>
              </div>

              <div className="hidden">
                <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                  대출일 {product.loanStartedAt ?? '-'}
                </p>
                <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                  남은 금액 {product.remainingAmountLabel ?? '-'}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-end justify-between gap-4">
              <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                요청 금액 {product.requestedAmountLabel ?? '-'}
              </p>
              <div className="text-right">
                <p className="text-[0.9rem] font-black text-[var(--yd-text)]">
                  신청일 {product.loanRequestedAt ?? '-'}
                </p>
                <p className="mt-2 text-[0.9rem] font-black text-[var(--yd-text-soft)]">
                  승인 대기 중이에요.
                </p>
              </div>
            </div>
          )}
        </div>
      </BaseCard>
    </button>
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
  const [assets, setAssets] = useState<ChildAssetsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRefs = useRef<Record<GranaryCategory, HTMLElement | null>>({
    deposit: null,
    saving: null,
    loan: null,
  });
  const hasScrolledToInitialCategory = useRef(false);

  const productsByCategory = useMemo(
    () => (assets ? toGranarySections(assets) : { deposit: [], saving: [], loan: [] }),
    [assets]
  );

  useEffect(() => {
    let isMounted = true;

    const fetchAssets = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getChildAssets();

        if (!isMounted) {
          return;
        }

        setAssets(response.data);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('곡식 상품 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchAssets();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const observers = categories
      .map((category) => {
        const element = sectionRefs.current[category];

        if (!element) {
          return null;
        }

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
      if (key === 'product') onProductPageClick?.();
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
    <div className="min-h-screen bg-[#fffdfa] pb-32">
      <div className="sticky top-0 z-30 border-b border-[rgba(223,191,105,0.3)] bg-[linear-gradient(180deg,#fff5c4_0%,#fff8df_100%)] shadow-[0_12px_26px_rgba(170,130,39,0.1)] backdrop-blur">
        <div className="mx-auto max-w-[500px] px-4 pb-3 pt-5">
          <header>
            <h1 className="text-[1.45rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              내 곳간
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
                {productsByCategory[category].length === 0 && !isLoading ? (
                  <BaseCard className="rounded-[24px] border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,rgba(255,255,255,0.99)_0%,rgba(255,243,198,0.96)_100%)] px-5 py-5 shadow-[0_16px_28px_rgba(170,130,39,0.1)]">
                    <p className="text-[0.95rem] font-bold text-[var(--yd-text-soft)]">
                      {errorMessage || `${granaryCategoryLabels[category]} 상품이 아직 없어요.`}
                    </p>
                  </BaseCard>
                ) : null}

                {productsByCategory[category].map((product) =>
                  category === 'loan' ? (
                    <LoanProductCard
                      key={product.id}
                      product={product}
                      onClick={
                        product.loanStatus === 'ACTIVE'
                          ? () =>
                              onProductClick?.({
                                productId: product.id,
                                rawProductId: product.rawProductId,
                                category: product.category,
                                productName: product.name,
                                accountNumber: product.accountNumber,
                              })
                          : undefined
                      }
                      onRepaymentClick={
                        product.loanStatus === 'ACTIVE'
                          ? () =>
                              onLoanRepaymentClick?.({
                                productId: product.id,
                                userLoanId: product.userLoanId ?? product.rawProductId,
                                productName: product.name,
                              })
                          : undefined
                      }
                    />
                  ) : (
                    <DefaultProductCard
                      key={product.id}
                      product={product}
                      onClick={() =>
                        onProductClick?.({
                          productId: product.id,
                          rawProductId: product.rawProductId,
                          category: product.category,
                          productName: product.name,
                          accountNumber: product.accountNumber,
                        })
                      }
                    />
                  )
                )}
              </div>
            </section>
          ))}
        </section>

        {isLoading ? (
          <div className="py-6 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
            곡식 창고 정보를 불러오고 있어요.
          </div>
        ) : null}
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ChildGranaryPage;
