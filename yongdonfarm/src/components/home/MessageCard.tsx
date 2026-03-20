import BaseCard from '@/components/common/BaseCard';
import { type ReactNode } from 'react';

interface MessageCardProps {
  icon?: ReactNode;
  message: string;
}

const MessageCard = ({ icon, message }: MessageCardProps) => {
  return (
    <BaseCard className="flex items-end gap-4">
      {icon && <div className="shrink-0">{icon}</div>}
      <p className="whitespace-pre-line text-[0.95rem] font-bold leading-7 text-[var(--yd-text)]">
        {message}
      </p>
    </BaseCard>
  );
};

export default MessageCard;
