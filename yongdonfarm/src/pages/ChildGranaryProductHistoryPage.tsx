import { useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ActionButton from '@/components/common/ActionButton';
import AccountHistoryPageBase from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';
import ProductTerminationModal from '@/components/common/ProductTerminationModal';
import { getGranaryProductById, type GranaryCategory } from '@/constants/granary';

interface SavingTransferPayload {
  productId: string;
  productName: string;
  accountNumber: string;
}

interface LoanRepaymentPayload {
  productId: string;
  productName: string;
}

interface ChildGranaryProductHistoryPageProps {
  onBack?: () => void;
  onTerminateConfirm?: () => void;
  onTermsClick?: (productId: string) => void;
  onSavingTransferClick?: (payload: SavingTransferPayload) => void;
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

interface ProductSummaryCardProps {
  productId: string;
  category: GranaryCategory;
  name: string;
  accountNumber: string;
  onTermsClick?: (productId: string) => void;
  onSavingTransferClick?: (payload: SavingTransferPayload) => void;
  onLoanRepaymentClick?: (payload: LoanRepaymentPayload) => void;
}

const ProductSummaryCard = ({
  productId,
  category,
  name,
  accountNumber,
  onTermsClick,
  onSavingTransferClick,
  onLoanRepaymentClick,
}: ProductSummaryCardProps) => {
  const actionButtons = useMemo(() => {
    if (category === 'deposit') {
      return [
        <PrimaryButton
          key="terms"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
          onClick={() => onTermsClick?.(productId)}
        >
          약관 보기
        </PrimaryButton>,
      ];
    }

    if (category === 'saving') {
      return [
        <ActionButton
          key="terms"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-4 py-2.5 text-[0.85rem] shadow-none"
          onClick={() => onTermsClick?.(productId)}
        >
          약관 보기
        </ActionButton>,
        <PrimaryButton
          key="saving-action"
          type="button"
          fullWidth={false}
          className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
          onClick={() =>
            onSavingTransferClick?.({
              productId,
              productName: name,
              accountNumber,
            })
          }
        >
          이체하기
        </PrimaryButton>,
      ];
    }

    return [
      <PrimaryButton
        key="repay"
        type="button"
        fullWidth={false}
        className="rounded-[10px] px-5 py-2.5 text-[0.85rem] shadow-none"
        onClick={() => onLoanRepaymentClick?.({ productId, productName: name })}
      >
        상환하기
      </PrimaryButton>,
    ];
  }, [accountNumber, category, name, onLoanRepaymentClick, onSavingTransferClick, onTermsClick, productId]);

  return (
    <BaseCard className="rounded-[30px] border-[rgba(63,44,28,0.18)] bg-white/90 px-6 py-5 shadow-none">
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {name}
          </h2>
          <p className="text-[0.95rem] font-extrabold tracking-[-0.02em] text-[var(--yd-text)]">
            {accountNumber}
          </p>
        </div>

        <div className="flex flex-wrap justify-end gap-2">{actionButtons}</div>
      </div>
    </BaseCard>
  );
};

const ChildGranaryProductHistoryPage = ({
  onBack,
  onTerminateConfirm,
  onTermsClick,
  onSavingTransferClick,
  onLoanRepaymentClick,
}: ChildGranaryProductHistoryPageProps) => {
  const { productId } = useParams();
  const [isTerminationModalOpen, setIsTerminationModalOpen] = useState(false);
  const product = productId ? getGranaryProductById(productId) : undefined;

  if (!product) {
    return <Navigate to="/child/store" replace />;
  }

  return (
    <>
      <AccountHistoryPageBase
        title="상품 거래 내역"
        records={product.history}
        onBack={onBack}
        showFilters={product.category !== 'deposit'}
        headerContent={
          <ProductSummaryCard
            productId={product.id}
            category={product.category}
            name={product.name}
            accountNumber={product.accountNumber}
            onTermsClick={onTermsClick}
            onSavingTransferClick={onSavingTransferClick}
            onLoanRepaymentClick={onLoanRepaymentClick}
          />
        }
        footerContent={
          product.category === 'loan' ? null : (
            <div className="pb-6">
              <button
                type="button"
                onClick={() => setIsTerminationModalOpen(true)}
                className="w-full rounded-[12px] border border-[var(--yd-border)] bg-[rgba(255,252,244,0.96)] px-5 py-3.5 text-[1rem] font-black text-[var(--yd-text)]"
              >
                해지하기
              </button>
            </div>
          )
        }
      />

      {product.category === 'loan' ? null : (
        <ProductTerminationModal
          open={isTerminationModalOpen}
          productName={product.name}
          onCancel={() => setIsTerminationModalOpen(false)}
          onConfirm={onTerminateConfirm ?? onBack ?? (() => undefined)}
        />
      )}
    </>
  );
};

export default ChildGranaryProductHistoryPage;
