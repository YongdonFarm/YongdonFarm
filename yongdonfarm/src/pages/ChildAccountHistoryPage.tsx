import AccountHistoryPageBase, {
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase';
import BaseCard from '@/components/common/BaseCard';
import PrimaryButton from '@/components/common/PrimaryButton';

interface ChildAccountHistoryPageProps {
  childName: string;
  onBack?: () => void;
  onTransferClick?: () => void;
}

const childAccountHistory: AccountHistoryRecord[] = [
  { id: '1', title: '용돈 자동이체', amount: 50000, balance: 318000, date: new Date('2026-03-12') },
  { id: '2', title: '편의점 간식', amount: -4200, balance: 268000, date: new Date('2026-03-10') },
  { id: '3', title: '문구점', amount: -7800, balance: 272200, date: new Date('2026-03-04') },
  { id: '4', title: '저축 챌린지 보상', amount: 10000, balance: 280000, date: new Date('2026-02-25') },
  { id: '5', title: '카페 간식', amount: -5300, balance: 270000, date: new Date('2026-02-20') },
  { id: '6', title: '설날 세뱃돈', amount: 70000, balance: 275300, date: new Date('2026-01-28') },
];

const ChildAccountSummaryCard = ({ onTransferClick }: { onTransferClick?: () => void }) => {
  return (
    <BaseCard className="space-y-8 rounded-[34px] px-6 py-6">
      <div className="space-y-3">
        <p className="text-base font-extrabold text-[var(--yd-text)]">내 계좌</p>
        <h2 className="text-[1.65rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">자유 입출금</h2>
        <p className="text-[1.45rem] font-extrabold tracking-[-0.03em] text-[var(--yd-text-soft)]">
          98112345612123
        </p>
      </div>

      <div className="flex justify-end">
        <PrimaryButton
          fullWidth={false}
          className="min-w-[180px] px-8 py-4 text-base"
          onClick={onTransferClick}
        >
          이체하기
        </PrimaryButton>
      </div>
    </BaseCard>
  );
};

const ChildAccountHistoryPage = ({ childName, onBack, onTransferClick }: ChildAccountHistoryPageProps) => {
  return (
    <AccountHistoryPageBase
      title={`${childName} 계좌 상세내역`}
      headerContent={<ChildAccountSummaryCard onTransferClick={onTransferClick} />}
      records={childAccountHistory}
      onBack={onBack}
    />
  );
};

export default ChildAccountHistoryPage;
