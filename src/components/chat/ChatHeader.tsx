import { Sparkles, RotateCcw } from 'lucide-react';

interface ChatHeaderProps {
  onReset: () => void;
}

export function ChatHeader({ onReset }: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-foreground">오늘 뭐하지?</h1>
            <p className="text-xs text-muted-foreground">심리 기반 활동 큐레이터</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          title="처음부터 다시"
        >
          <RotateCcw className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
