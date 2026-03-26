import BaseCard from '@/components/common/BaseCard';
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
    <BaseCard className="overflow-hidden bg-[linear-gradient(180deg,_rgba(255,252,244,0.98)_0%,_rgba(255,244,216,0.95)_100%)]">
      <div className="flex items-start gap-5">
        {icon ? <div className="shrink-0">{icon}</div> : null}

        <div className="min-w-0 flex-1 pt-2">
          <p className="mb-2 text-[0.95rem] font-black tracking-[-0.02em] text-[var(--yd-text)]">
            {speakerLabel || title || 'AI 풍이'}
          </p>

          <div className="relative rounded-[26px] bg-white px-5 py-4 shadow-[0_12px_24px_rgba(121,90,32,0.10)]">
            <div className="absolute -left-2 top-5 h-4 w-4 rotate-45 rounded-[4px] bg-white" />
            <p
              className={[
                'relative whitespace-pre-line text-[0.9rem] font-semibold leading-6',
                isLoading ? 'text-[#8f7443]' : 'text-[var(--yd-text)]',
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
