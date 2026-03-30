import { useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import backIcon from '@/assets/icons/back.svg';
import ChildBankProductSignupPage from '@/pages/ChildBankProductSignupPage.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import cowIcon from '@/assets/icons/cow.png';
import documentIcon from '@/assets/icons/document.svg';
import goldboxIcon from '@/assets/icons/goldbox.png';
import gourdIcon from '@/assets/icons/gourd.png';
import trackerIcon from '@/assets/icons/tracker.png';
import {
  getDepositProductDetail,
  getSavingProductDetail,
  parseBankProductRouteId,
  type BankProductDetailData,
} from '@/api/bankProducts.ts';
import { getBankProductTermsAgreed } from '@/constants/bankProductDetails.ts';

interface ChildBankProductDetailPageProps {
  onBack?: () => void;
  onTermsClick?: (productId: string) => void;
}

interface DetailSection {
  title: string;
  description: string;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;
const formatRate = (value: number) => `연 ${value}%`;
const formatPeriod = (value: number) => `${value}일`;
const formatAmountRange = (minAmount: number, maxAmount: number) =>
  `${formatCurrency(minAmount)} ~ ${formatCurrency(maxAmount)}`;

const formatProductNameLines = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length <= 1) {
    return [name];
  }

  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(' '), words.slice(midpoint).join(' ')].filter(Boolean);
};

const createDetailSections = (product: BankProductDetailData): DetailSection[] => [
  {
    title: '상품 혜택',
    description: product.depositFeat,
  },
  {
    title: '가입 금액',
    description: formatAmountRange(product.minAmount, product.maxAmount),
  },
  {
    title: '가입 기간',
    description: formatPeriod(product.period),
  },
  {
    title: '최소 신용 점수',
    description: `${product.minCreditScore}점`,
  },
  {
    title: '상품 안내',
    description: product.content,
  },
  {
    title: '이자 계산 방식',
    description: product.interestMethodDescription,
  },
  {
    title: '신용 점수 상승폭',
    description: `${product.increase}점`,
  },
];

const getHeroImage = (product: BankProductDetailData, category: 'deposit' | 'saving') => {
  if (category === 'deposit') {
    return goldboxIcon;
  }

  if (product.minCreditScore >= 700) {
    return trackerIcon;
  }

  if (product.increase >= 30) {
    return gourdIcon;
  }

  return cowIcon;
};

const ChildBankProductDetailPage = ({ onBack, onTermsClick }: ChildBankProductDetailPageProps) => {
  const { productId: routeProductId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const routeMeta = useMemo(
    () => (routeProductId ? parseBankProductRouteId(routeProductId) : null),
    [routeProductId]
  );
  const [product, setProduct] = useState<BankProductDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isTermsAgreed, setIsTermsAgreed] = useState(() =>
    routeProductId ? getBankProductTermsAgreed(routeProductId) : false
  );

  useEffect(() => {
    if (!routeProductId) {
      return;
    }

    setIsTermsAgreed(getBankProductTermsAgreed(routeProductId));
  }, [location.key, routeProductId]);

  useEffect(() => {
    let isMounted = true;

    const fetchProductDetail = async () => {
      if (!routeMeta) {
        setErrorMessage('상품 정보를 찾을 수 없어요.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage('');

        const response =
          routeMeta.category === 'deposit'
            ? await getDepositProductDetail(routeMeta.productId)
            : await getSavingProductDetail(routeMeta.productId);

        if (!isMounted) {
          return;
        }

        setProduct(response.data);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('상품 상세 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchProductDetail();

    return () => {
      isMounted = false;
    };
  }, [routeMeta]);

  if (!routeProductId || !routeMeta) {
    return <Navigate to="/child/bank-products" replace />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fffdfa] pb-10">
        <TopBar
          centerTitle
          title={routeMeta.category === 'deposit' ? '예금' : '적금'}
          leftSlot={
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로 가기"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
            >
              <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
            </button>
          }
        />
        <main className="mx-auto mt-4 max-w-[520px] px-6">
          <p className="text-sm font-semibold text-[var(--yd-text-soft)]">상품 정보를 불러오는 중이에요.</p>
        </main>
      </div>
    );
  }

  if (!product || errorMessage) {
    return (
      <div className="min-h-screen bg-[#fffdfa] pb-10">
        <TopBar
          centerTitle
          title={routeMeta.category === 'deposit' ? '예금' : '적금'}
          leftSlot={
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로 가기"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
            >
              <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
            </button>
          }
        />
        <main className="mx-auto mt-4 max-w-[520px] px-6">
          <p className="text-sm font-semibold text-[#d55442]">
            {errorMessage || '상품 정보를 불러오지 못했어요.'}
          </p>
        </main>
      </div>
    );
  }

  const detailSections = createDetailSections(product);
  const heroImage = getHeroImage(product, routeMeta.category);
  const productNameLines = formatProductNameLines(product.name);

  return (
    <div className="min-h-screen bg-[#fffdfa] pb-10">
      <TopBar
        centerTitle
        title={routeMeta.category === 'deposit' ? '예금' : '적금'}
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto mt-4 max-w-[520px]">
        <section className="bg-[linear-gradient(180deg,#fff0a8_0%,#fff9e4_100%)] px-6 py-6">
          <div className="flex items-center justify-between gap-6">
            <div className="min-w-0 flex-1">
              <p className="text-[1.2rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text-soft)]">
                {product.description}
              </p>

              <div className="mt-5">
                <h2 className="text-[2rem] font-black leading-[1.15] tracking-[-0.05em] text-[var(--yd-text)]">
                  {productNameLines.map((line, index) => (
                    <span key={`${line}-${index}`} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </div>
            </div>

            <div className="flex h-40 w-40 shrink-0 items-center justify-center sm:h-44 sm:w-44">
              <img src={heroImage} alt="" className="h-full w-full object-contain drop-shadow-[0_22px_26px_rgba(146,112,28,0.2)]" />
            </div>
          </div>

          <div className="mt-4 rounded-[24px] border border-[rgba(63,44,28,0.16)] bg-white/92 px-5 py-5 shadow-[0_12px_28px_rgba(121,93,36,0.06)]">
            <dl className="space-y-5">
              <div className="grid grid-cols-[84px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">금리</dt>
                <dd className="text-[1.1rem] font-black text-[#6d95ff]">{formatRate(product.rate)}</dd>
              </div>
              <div className="grid grid-cols-[84px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">가입 기간</dt>
                <dd className="text-[1.1rem] font-black text-[var(--yd-text)]">
                  {formatPeriod(product.period)}
                </dd>
              </div>
              <div className="grid grid-cols-[84px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">가입 금액</dt>
                <dd className="text-[1.1rem] font-black leading-[1.5] text-[var(--yd-text)]">
                  {formatAmountRange(product.minAmount, product.maxAmount)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="space-y-4 bg-white px-6 py-6">
          {detailSections.map((section) => (
            <article
              key={section.title}
              className="border-b border-[rgba(63,44,28,0.08)] pb-5 last:border-b-0 last:pb-0"
            >
              <h3 className="text-[1.25rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                {section.title}
              </h3>
              <p className="mt-3 whitespace-pre-line text-[1rem] font-semibold leading-[1.7] text-[var(--yd-text)]">
                {section.description}
              </p>
            </article>
          ))}
        </section>

        <div className="px-6 py-7">
          <button
            type="button"
            onClick={() => onTermsClick?.(routeProductId)}
            className="flex w-full items-center justify-between rounded-[14px] border border-[rgba(63,44,28,0.2)] bg-white px-5 py-4 text-left shadow-[0_10px_22px_rgba(121,93,36,0.05)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[rgba(255,231,138,0.28)] text-[1.3rem]">
                <img src={documentIcon} alt="" className="h-5 w-5 object-contain" />
              </div>
              <span className="text-[1rem] font-black text-[var(--yd-text)]">상품 약관 확인하기</span>
            </div>
            <span
              className={[
                'inline-flex h-7 w-7 items-center justify-center rounded-[8px] border-2 text-[0.95rem] font-black transition',
                isTermsAgreed
                  ? 'border-[#f0cf4c] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)]'
                  : 'border-[var(--yd-text-soft)] bg-white text-transparent',
              ].join(' ')}
              aria-label={isTermsAgreed ? '약관 동의 완료' : '약관 미동의'}
            >
              ✓
            </span>
          </button>
        </div>
      </main>

      <div className="sticky bottom-0 bg-white/96 px-6 pb-8 pt-2 backdrop-blur">
        <PrimaryButton
          type="button"
          className="rounded-[14px] py-4 text-[1.2rem] shadow-none"
          disabled={!isTermsAgreed}
          onClick={() => {
            if (!isTermsAgreed) return;
            setIsSignupModalOpen(true);
          }}
        >
          가입하기
        </PrimaryButton>
      </div>

      <ChildBankProductSignupPage
        open={isSignupModalOpen}
        productId={routeProductId}
        productName={product.name}
        defaultAmount={product.minAmount}
        minAmount={product.minAmount}
        maxAmount={product.maxAmount}
        onClose={() => setIsSignupModalOpen(false)}
        onConfirm={() =>
          navigate('/child/store', {
            state: { initialCategory: routeMeta.category },
          })
        }
      />
    </div>
  );
};

export default ChildBankProductDetailPage;
