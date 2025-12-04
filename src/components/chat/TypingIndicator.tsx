export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="chat-bubble-bot px-4 py-3 shadow-soft">
        <div className="flex items-center gap-1">
          <span className="typing-dot w-2 h-2 bg-muted-foreground/50 rounded-full" />
          <span className="typing-dot w-2 h-2 bg-muted-foreground/50 rounded-full" />
          <span className="typing-dot w-2 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </div>
  );
}
