import { type ProductOffer } from '@/constants/bankProducts';

const ProductOfferCard = ({
  name,
  description,
  amountText,
  periodText,
  rateText,
}: ProductOffer) => (
  <article className="rounded-[24px] border border-[rgba(63,44,28,0.18)] bg-white px-4 py-4 shadow-[0_8px_24px_rgba(121,93,36,0.04)]">
    <div className="space-y-1.5">
      <div>
        <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{name}</h3>
        <p className="mt-1 text-[0.72rem] font-bold leading-4 text-[var(--yd-text)]">{description}</p>
      </div>

      <div className="text-right text-[0.78rem] font-black leading-4 text-[var(--yd-text)]">
        <p>{amountText}</p>
        <p>{periodText}</p>
        <p>{rateText}</p>
      </div>
    </div>
  </article>
);

export default ProductOfferCard;
