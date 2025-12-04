import { ActivityRecommendation } from '@/types/chat';
import { Clock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: ActivityRecommendation;
  index: number;
}

export function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  return (
    <div
      className={cn(
        'bg-card rounded-2xl p-5 shadow-card border border-border/50',
        'hover:shadow-soft hover:scale-[1.01] transition-all duration-300',
        'animate-slide-up'
      )}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-2xl flex-shrink-0">
          {recommendation.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-primary-foreground bg-primary px-2.5 py-1 rounded-full">
              #{index + 1}
            </span>
            <h3 className="font-bold text-foreground truncate">{recommendation.name}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {recommendation.reason}
          </p>
          <div className="flex items-center gap-1.5 text-sm text-secondary font-semibold">
            <Clock className="w-4 h-4" />
            <span>{recommendation.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RecommendationListProps {
  recommendations: ActivityRecommendation[];
}

export function RecommendationList({ recommendations }: RecommendationListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-primary animate-fade-in">
        <Sparkles className="w-5 h-5" />
        <span className="font-bold">맞춤 활동 추천</span>
      </div>
      {recommendations.map((rec, index) => (
        <RecommendationCard key={rec.id} recommendation={rec} index={index} />
      ))}
    </div>
  );
}
