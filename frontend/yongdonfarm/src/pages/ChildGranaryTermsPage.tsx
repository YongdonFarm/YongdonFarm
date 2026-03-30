import { useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { getChildHome } from '@/api/child.ts';
import { getDepositTerms, getSavingTerms, type GranaryTermsData } from '@/api/granaryTerms.ts';
import TermsDetailLayout from '@/components/common/TermsDetailLayout.tsx';
import type { GranaryCategory } from '@/constants/granary.ts';

interface ChildGranaryTermsPageProps {
  onBack?: () => void;
}

interface GranaryTermsLocationState {
  category?: GranaryCategory;
  rawProductId?: string;
  productName?: string;
  accountNumber?: string;
}

const parseProductRoute = (productId: string) => {
  const [category, rawProductId] = productId.split('-');

  if ((category === 'deposit' || category === 'saving' || category === 'loan') && rawProductId) {
    return {
      category: category as GranaryCategory,
      rawProductId,
    };
  }

  return null;
};

const ChildGranaryTermsPage = ({ onBack }: ChildGranaryTermsPageProps) => {
  const { productId } = useParams();
  const location = useLocation();
  const locationState = (location.state ?? {}) as GranaryTermsLocationState;
  const parsedProduct = productId ? parseProductRoute(productId) : null;
  const category = locationState.category ?? parsedProduct?.category;
  const rawProductId = locationState.rawProductId ?? parsedProduct?.rawProductId;
  const numericProductId = useMemo(() => {
    if (!rawProductId) {
      return null;
    }

    const parsed = Number(rawProductId);
    return Number.isFinite(parsed) ? parsed : null;
  }, [rawProductId]);

  const [termsData, setTermsData] = useState<GranaryTermsData | null>(null);
  const [signerName, setSignerName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    if (!category || category === 'loan' || numericProductId === null) {
      setIsLoading(false);
      return;
    }

    const request =
      category === 'deposit'
        ? getDepositTerms(numericProductId)
        : getSavingTerms(numericProductId);

    setIsLoading(true);
    setErrorMessage('');

    Promise.all([request, getChildHome()])
      .then(([termsResponse, childResponse]) => {
        if (!isMounted) {
          return;
        }

        setTermsData(termsResponse.data);
        setSignerName(childResponse.data.nickname);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setErrorMessage('약관 정보를 불러오지 못했어요.');
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [category, numericProductId]);

  if (!category || category === 'loan' || numericProductId === null) {
    return <Navigate to="/child/store" replace />;
  }

  return (
    <TermsDetailLayout
      title="약관보기"
      onBack={onBack}
      backgroundClassName="bg-[linear-gradient(180deg,#fffdf8_0%,#fff6e0_100%)]"
      headerContent={
        <div className="mb-5 border-b border-[rgba(63,44,28,0.08)] pb-4">
          <p className="text-sm font-bold text-[var(--yd-text-soft)]">
            {locationState.productName ?? '상품'}
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--yd-text-soft)]">
            {locationState.accountNumber ?? '-'}
          </p>
        </div>
      }
      bodyContent={
        isLoading ? (
          <p className="py-20 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
            약관 정보를 불러오고 있어요.
          </p>
        ) : errorMessage ? (
          <p className="py-20 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
            {errorMessage}
          </p>
        ) : (
          <div className="space-y-3 whitespace-pre-wrap text-[0.98rem] leading-8 text-[var(--yd-text)]">
            {termsData?.terms}
          </div>
        )
      }
      footerContent={
        isLoading || errorMessage ? null : (
          <div className="mt-12 flex items-end justify-between gap-4 border-t border-[rgba(63,44,28,0.08)] pt-6">
            <p className="text-[1.3rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              {termsData?.startDate}
            </p>

            <div className="flex min-w-[150px] flex-col items-end">
              {termsData?.signImageUrl ? (
                <img
                  src={termsData.signImageUrl}
                  alt={`${signerName} 서명`}
                  className="h-16 w-auto object-contain"
                />
              ) : null}
              <p className="mt-1 text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                {signerName} (서명)
              </p>
            </div>
          </div>
        )
      }
    />
  );
};

export default ChildGranaryTermsPage;
