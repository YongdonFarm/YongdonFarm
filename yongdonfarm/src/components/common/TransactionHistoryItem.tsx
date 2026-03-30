interface TransactionHistoryItemProps {
  tradeAtLabel: string;
  title: string;
  amount: number;
  balance: number;
}

const formatCurrency = (value: number) =>
  `${value < 0 ? '-' : '+'}${Math.abs(value).toLocaleString('ko-KR')}원`;

const TransactionHistoryItem = ({
  tradeAtLabel,
  title,
  amount,
  balance,
}: TransactionHistoryItemProps) => {
  const isDeposit = amount > 0;

  return (
    <article className="border-b border-[#ECE7DC] py-4 last:border-b-0">
      <p className="text-xs font-semibold text-[#9A9284]">{tradeAtLabel}</p>
      <div className="mt-2 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-black text-[#1F1A14]">{title}</h3>
          <p className="mt-1 text-sm font-semibold text-[#9A9284]">
            거래 후 잔액 {balance.toLocaleString('ko-KR')}원
          </p>
        </div>

        <strong
          className={`shrink-0 whitespace-nowrap text-right text-lg font-black ${isDeposit ? 'text-[#258B4B]' : 'text-[#2B241B]'}`}
        >
          {formatCurrency(amount)}
        </strong>
      </div>
    </article>
  );
};

export default TransactionHistoryItem;
