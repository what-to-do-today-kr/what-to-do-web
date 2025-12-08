import { RotateCcw } from 'lucide-react';
import appIcon from '@/assets/app-icon-transparent.png';

interface ChatHeaderProps {
  onReset: () => void;
}

export function ChatHeader({ onReset }: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-gradient-to-r from-primary/5 via-background to-accent/5 backdrop-blur-lg border-b border-border/30">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl overflow-hidden shadow-soft">
            <img src={appIcon} alt="오늘 뭐하지? 아이콘" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-bold text-foreground text-lg">오늘 뭐하지?</h1>
            <p className="text-xs text-muted-foreground">심리 기반 활동 큐레이터</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="p-2.5 rounded-xl hover:bg-muted/80 transition-all duration-200 hover:scale-105 active:scale-95"
          title="처음부터 다시"
        >
          <RotateCcw className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
