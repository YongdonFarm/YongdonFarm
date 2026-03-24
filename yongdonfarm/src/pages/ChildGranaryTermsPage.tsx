import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import TermsDetailLayout from '@/components/common/TermsDetailLayout';
import { getGranaryTerms, type GranaryTermsData } from '@/api/granaryTerms';
import { getGranaryProductById } from '@/constants/granary';

interface ChildGranaryTermsPageProps {
  childName: string;
  onBack?: () => void;
}

const ChildGranaryTermsPage = ({ childName, onBack }: ChildGranaryTermsPageProps) => {
  const { productId } = useParams();
  const product = productId ? getGranaryProductById(productId) : undefined;

  const [termsData, setTermsData] = useState<GranaryTermsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    if (!productId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    getGranaryTerms(productId)
      .then((response) => {
        if (!isMounted) return;
        setTermsData(response.data);
      })
      .finally(() => {
        if (!isMounted) return;
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [productId]);

  if (!product) {
    return <Navigate to="/child/store" replace />;
  }

  return (
    <TermsDetailLayout
      title="약관 상세"
      onBack={onBack}
      backgroundClassName="bg-[linear-gradient(180deg,#fffdf8_0%,#fff6e0_100%)]"
      headerContent={
        <div className="mb-5 border-b border-[rgba(63,44,28,0.08)] pb-4">
          <p className="text-sm font-bold text-[var(--yd-text-soft)]">{product.name}</p>
          <p className="mt-1 text-sm font-semibold text-[var(--yd-text-soft)]">{product.accountNumber}</p>
        </div>
      }
      bodyContent={
        isLoading ? (
          <p className="py-20 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
            약관을 불러오는 중입니다.
          </p>
        ) : (
          <div className="space-y-3 whitespace-pre-wrap text-[0.98rem] leading-8 text-[var(--yd-text)]">
            {termsData?.terms}
          </div>
        )
      }
      footerContent={
        isLoading ? null : (
          <div className="mt-12 flex items-end justify-between gap-4 border-t border-[rgba(63,44,28,0.08)] pt-6">
            <p className="text-[1.3rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              {termsData?.startDate}
            </p>

            <div className="flex min-w-[150px] flex-col items-end">
              {termsData?.signImageUrl ? (
                <img
                  src={termsData.signImageUrl}
                  alt={`${childName} 서명`}
                  className="h-16 w-auto object-contain"
                />
              ) : null}
              <p className="mt-1 text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                {childName} (서명)
              </p>
            </div>
          </div>
        )
      }
    />
  );
};

export default ChildGranaryTermsPage;
