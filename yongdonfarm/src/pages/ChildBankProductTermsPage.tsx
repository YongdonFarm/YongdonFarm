import { Navigate, useParams } from 'react-router-dom';
import PrimaryButton from '@/components/common/PrimaryButton';
import TermsDetailLayout from '@/components/common/TermsDetailLayout';
import {
  getBankProductById,
  setBankProductTermsAgreed,
} from '@/constants/bankProductDetails';

interface ChildBankProductTermsPageProps {
  onBack?: () => void;
  onAgree?: (productId: string) => void;
}

const ChildBankProductTermsPage = ({ onBack, onAgree }: ChildBankProductTermsPageProps) => {
  const { productId } = useParams();
  const product = productId ? getBankProductById(productId) : undefined;

  if (!product) {
    return <Navigate to="/child/bank-products" replace />;
  }

  const handleAgree = () => {
    setBankProductTermsAgreed(product.id, true);
    onAgree?.(product.id);
  };

  return (
    <TermsDetailLayout
      title={product.termsData.title}
      onBack={onBack}
      cardClassName="px-0 py-0"
      bodyContent={
        <div className="px-5 py-6">
          <div className="whitespace-pre-wrap text-[0.98rem] font-semibold leading-8 text-[var(--yd-text)]">
            {product.termsData.content}
          </div>
        </div>
      }
      footerContent={
        <div className="px-5 pb-6">
          <PrimaryButton
            type="button"
            className="rounded-[14px] py-4 text-[1.15rem] shadow-none"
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
