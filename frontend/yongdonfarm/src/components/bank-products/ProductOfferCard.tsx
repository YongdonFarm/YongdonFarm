import { type ProductOffer } from '@/constants/bankProducts.ts';

interface ProductOfferCardProps extends ProductOffer {
  onClick?: () => void;
}

const ProductOfferCard = ({
  name,
  description,
  amountText,
  periodText,
  rateText,
  available = true,
  onClick,
}: ProductOfferCardProps) => (
  <button
    type="button"
    onClick={available ? onClick : undefined}
    disabled={!available}
    className="block w-full cursor-pointer text-left disabled:cursor-not-allowed"
  >
    <article
      className={[
        'rounded-[24px] border px-4 py-4 shadow-[0_16px_28px_rgba(170,130,39,0.1)] transition',
        available
          ? 'border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,rgba(255,255,255,0.99)_0%,rgba(255,243,198,0.96)_100%)] hover:-translate-y-0.5'
          : 'border-[rgba(148,148,148,0.28)] bg-[linear-gradient(180deg,rgba(244,244,244,0.98)_0%,rgba(228,228,228,0.96)_100%)] opacity-85 grayscale',
      ].join(' ')}
    >
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <div>
          <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{name}</h3>
          <p className="mt-1 text-[0.72rem] font-bold leading-4 text-[var(--yd-text)]">
            {description}
          </p>
          </div>

          {!available ? (
            <span className="shrink-0 rounded-full bg-[rgba(120,120,120,0.16)] px-2.5 py-1 text-[0.7rem] font-black text-[rgba(70,70,70,0.88)]">
              잠금
            </span>
          ) : null}
        </div>

        <div
          className={[
            'text-right text-[0.78rem] font-black leading-4',
            available ? 'text-[var(--yd-text)]' : 'text-[rgba(70,70,70,0.82)]',
          ].join(' ')}
        >
          <p>{amountText}</p>
          <p>{periodText}</p>
          <p>{rateText}</p>
        </div>
      </div>
    </article>
  </button>
);

export default ProductOfferCard;
