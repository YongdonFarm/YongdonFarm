import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import TermsDetailLayout from '@/components/common/TermsDetailLayout.tsx';
import {
  getDepositProductTerms,
  getSavingProductTerms,
  parseBankProductRouteId,
} from '@/api/bankProducts.ts';
import { setBankProductTermsAgreed } from '@/constants/bankProductDetails.ts';

interface ChildBankProductTermsPageProps {
  onBack?: () => void;
  onAgree?: (productId: string) => void;
}

const ChildBankProductTermsPage = ({ onBack, onAgree }: ChildBankProductTermsPageProps) => {
  const { productId: routeProductId } = useParams();
  const routeMeta = useMemo(
    () => (routeProductId ? parseBankProductRouteId(routeProductId) : null),
    [routeProductId]
  );
  const [terms, setTerms] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchTerms = async () => {
      if (!routeMeta) {
        setErrorMessage('약관 정보를 찾을 수 없어요.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage('');

        const response =
          routeMeta.category === 'deposit'
            ? await getDepositProductTerms(routeMeta.productId)
            : await getSavingProductTerms(routeMeta.productId);

        if (!isMounted) {
          return;
        }

        setTerms(response.data.terms);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('약관 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchTerms();

    return () => {
      isMounted = false;
    };
  }, [routeMeta]);

  if (!routeProductId || !routeMeta) {
    return <Navigate to="/child/bank-products" replace />;
  }

  const handleAgree = () => {
    setBankProductTermsAgreed(routeProductId, true);
    onAgree?.(routeProductId);
  };

  return (
    <TermsDetailLayout
      title="상품 약관"
      onBack={onBack}
      cardClassName="px-0 py-0"
      bodyContent={
        <div className="px-5 py-6">
          {isLoading ? (
            <p className="text-[0.98rem] font-semibold leading-8 text-[var(--yd-text-soft)]">
              약관 정보를 불러오고 있어요.
            </p>
          ) : (
            <div className="whitespace-pre-wrap text-[0.98rem] font-semibold leading-8 text-[var(--yd-text)]">
              {errorMessage || terms}
            </div>
          )}
        </div>
      }
      footerContent={
        <div className="px-5 pb-6">
          <PrimaryButton
            type="button"
            className="rounded-[14px] py-4 text-[1.15rem] shadow-none"
            disabled={isLoading || Boolean(errorMessage)}
            onClick={handleAgree}
          >
            동의하기
          </PrimaryButton>
        </div>
      }
    />
  );
};

export default ChildBankProductTermsPage;
