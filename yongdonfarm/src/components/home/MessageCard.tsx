import BaseCard from '@/components/common/BaseCard';
import { type ReactNode } from 'react';

interface MessageCardProps {
  icon?: ReactNode;
  title?: string;
  message: string;
  statusLabel?: string;
  generatedAtLabel?: string;
  isLoading?: boolean;
}

const MessageCard = ({
  icon,
  title = '오늘의 AI 코치',
  message,
  statusLabel,
  generatedAtLabel,
  isLoading = false,
}: MessageCardProps) => {
  return (
    <BaseCard className="space-y-4">
      <div className="flex items-start gap-4">
        {icon ? <div className="shrink-0">{icon}</div> : null}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-extrabold text-[var(--yd-text)]">{title}</p>
            {statusLabel ? (
              <span className="rounded-full bg-[#f4ecd7] px-3 py-1 text-[0.72rem] font-bold text-[#7a6030]">
                {statusLabel}
              </span>
            ) : null}
          </div>

          {generatedAtLabel ? (
            <p className="mt-2 text-xs font-semibold text-[var(--yd-text-soft)]">{generatedAtLabel}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-[22px] bg-[#fff8ea] px-4 py-4">
        <p
          className={[
            'whitespace-pre-line text-[0.95rem] font-bold leading-7',
            isLoading ? 'text-[#8f7443]' : 'text-[var(--yd-text)]',
          ].join(' ')}
        >
          {message}
        </p>
      </div>
    </BaseCard>
  );
};

export default MessageCard;
