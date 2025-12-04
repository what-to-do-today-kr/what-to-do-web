import { cn } from '@/lib/utils';
import { Message } from '@/types/chat';

interface ChatBubbleProps {
  message: Message;
  isLatest?: boolean;
}

export function ChatBubble({ message, isLatest }: ChatBubbleProps) {
  const isBot = message.role === 'bot';

  return (
    <div
      className={cn(
        'flex w-full',
        isBot ? 'justify-start' : 'justify-end',
        isLatest && 'animate-slide-up'
      )}
    >
      <div
        className={cn(
          'max-w-[85%] px-4 py-3 shadow-soft',
          isBot
            ? 'chat-bubble-bot'
            : 'chat-bubble-user'
        )}
      >
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
    </div>
  );
}
