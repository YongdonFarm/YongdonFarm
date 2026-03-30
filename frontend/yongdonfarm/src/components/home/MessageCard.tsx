import BaseCard from '@/components/common/BaseCard.tsx';
import { type ReactNode } from 'react';

interface MessageCardProps {
  icon?: ReactNode;
  title?: string;
  speakerLabel?: string;
  message: string;
  statusLabel?: string;
  generatedAtLabel?: string;
  isLoading?: boolean;
}

const MessageCard = ({
  icon,
  title,
  speakerLabel,
  message,
  isLoading = false,
}: MessageCardProps) => {
  return (
    <BaseCard
      className="relative overflow-hidden border-[rgba(223,191,105,0.46)] bg-[linear-gradient(180deg,rgba(255,253,245,1)_0%,rgba(255,243,197,0.94)_100%)] shadow-[0_20px_36px_rgba(170,130,39,0.12)]"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-24 w-24 rounded-br-[36px] bg-[radial-gradient(circle_at_top_left,rgba(241,212,101,0.42)_0%,rgba(241,212,101,0.16)_56%,rgba(241,212,101,0)_84%)]" />

      <div className="relative flex items-start gap-4">
        {icon ? (
          <div className="flex h-20 w-20 shrink-0 items-start justify-start pt-3">
            {icon}
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col justify-start py-1">
          <p className="mb-2 text-[0.95rem] font-black tracking-[-0.02em] text-[var(--yd-text)]">
            {speakerLabel || title || 'AI 메시지'}
          </p>

          <div className="relative flex min-h-[132px] items-center rounded-[24px] border border-[rgba(223,191,105,0.28)] bg-[rgba(255,255,255,0.96)] px-5 py-5 shadow-[0_12px_24px_rgba(170,130,39,0.09)]">
            <div className="absolute -left-2 top-6 h-4 w-4 rotate-45 rounded-[4px] border-l border-t border-[rgba(223,191,105,0.24)] bg-[rgba(255,255,255,0.96)]" />
            <p
              className={[
                'relative whitespace-pre-line text-[0.9rem] font-semibold leading-6',
                isLoading ? 'text-[rgba(111,88,58,0.72)]' : 'text-[var(--yd-text)]',
              ].join(' ')}
            >
              {message}
            </p>
          </div>
        </div>
      </div>
    </BaseCard>
  );
};

export default MessageCard;
