import { UserInputs } from '@/types/chat';
import { Battery, Clock, Smile, Target, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConfirmationCardProps {
  inputs: UserInputs;
  onConfirm: () => void;
  onEdit: () => void;
}

const energyLabels: Record<number, string> = {
  1: '매우 지침',
  2: '조금 지침',
  3: '보통',
  4: '활발',
  5: '매우 활발',
};

const moodLabels: Record<string, string> = {
  bored: '심심함/지루함',
  anxious: '불안함/초조함',
  calm: '편안함/차분함',
  happy: '행복함/기쁨',
  tired: '피곤함/무기력',
};

const goalLabels: Record<string, string> = {
  achievement: '성취감/숙달',
  rest: '단순 휴식/재충전',
  fun: '재미/강한 자극',
  social: '사회적 연결',
  learning: '새로운 배움',
};

const timeLabels: Record<string, string> = {
  '30min': '30분',
  '1hour': '1시간',
  '2hours': '2시간',
  '3hours-plus': '3시간 이상',
};

const environmentLabels: Record<string, string> = {
  home: '집',
  cafe: '카페',
  office: '회사/사무실',
  outdoor: '야외',
};

const budgetLabels: Record<string, string> = {
  free: '무료',
  'under-10k': '1만원 미만',
  'under-30k': '3만원 이하',
  'over-30k': '3만원 이상',
};

const companionLabels: Record<string, string> = {
  alone: '혼자',
  friend: '친구와',
  family: '가족과',
  partner: '연인과',
};

export function ConfirmationCard({ inputs, onConfirm, onEdit }: ConfirmationCardProps) {
  const getTimeEnvText = () => {
    if (!inputs.timeEnvironment) return '-';
    return `${timeLabels[inputs.timeEnvironment.time]}, ${environmentLabels[inputs.timeEnvironment.environment]}`;
  };

  const getConstraintsText = () => {
    if (!inputs.constraints) return '-';
    return `${budgetLabels[inputs.constraints.budget]}, ${companionLabels[inputs.constraints.companion]}`;
  };

  return (
    <div className="bg-card rounded-2xl p-5 shadow-card border border-border/50 animate-bounce-in">
      <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
        <span className="text-lg">📋</span>
        입력하신 정보를 확인해주세요
      </h3>
      
      <div className="space-y-3 mb-5">
        <InfoRow
          icon={<Battery className="w-4 h-4" />}
          label="에너지"
          value={inputs.energyLevel ? `${inputs.energyLevel}점 - ${energyLabels[inputs.energyLevel]}` : '-'}
          color="text-primary"
        />
        <InfoRow
          icon={<Clock className="w-4 h-4" />}
          label="시간/환경"
          value={getTimeEnvText()}
          color="text-accent-foreground"
        />
        <InfoRow
          icon={<Smile className="w-4 h-4" />}
          label="기분"
          value={inputs.currentMood ? moodLabels[inputs.currentMood] : '-'}
          color="text-chip-happy"
        />
        <InfoRow
          icon={<Target className="w-4 h-4" />}
          label="목표"
          value={inputs.activityGoal ? goalLabels[inputs.activityGoal] : '-'}
          color="text-goal-achievement"
        />
        <InfoRow
          icon={<Wallet className="w-4 h-4" />}
          label="제약 조건"
          value={getConstraintsText()}
          color="text-muted-foreground"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={onEdit}
          className="flex-1 py-3 px-4 rounded-xl border-2 border-border bg-card text-foreground font-semibold hover:bg-muted transition-all duration-200"
        >
          수정하기
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-button hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          확인
        </button>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
      <span className={cn('p-2 rounded-lg bg-muted', color)}>{icon}</span>
      <span className="text-sm text-muted-foreground w-20">{label}</span>
      <span className="text-sm font-medium text-foreground flex-1">{value}</span>
    </div>
  );
}
