import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

export default function WeekCompletionCelebration({ studyProgress, earnedBadges, currentStreak }) {
  const celebratedRef = useRef(new Set());

  useEffect(() => {
    const checkWeekCompletion = async () => {
      // Week 1 topics (from curriculum)
      const week1Topics = [
        'pathogens_overview',
        'bacteria_viruses',
        'parasite_hazards',
        'allergens_prevention',
        'cross_contamination_basics'
      ];

      // Check if Week 1 is 100% complete
      const week1Progress = studyProgress.filter(p => week1Topics.includes(p.lesson_id) && p.completed);
      const week1Complete = week1Progress.length === week1Topics.length;

      // Check if "week_warrior" badge already earned
      const hasWeekWarrior = earnedBadges.some(b => b.badge_id === 'week_warrior');

      // If Week 1 complete and badge not yet earned, celebrate!
      if (week1Complete && !hasWeekWarrior && !celebratedRef.current.has('week1')) {
        celebratedRef.current.add('week1');

        try {
          // Award the badge
          await base44.entities.UserBadge.create({
            badge_id: 'week_warrior',
            badge_name: 'Line Cook',
            badge_description: 'Master an entire week of training',
            icon: 'Trophy'
          });

          // Award bonus points
          await base44.entities.UserPoints.create({
            action_type: 'week_complete',
            points_earned: 50,
            related_id: 'week_1_completion'
          });

          // Trigger confetti
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });

          // Show celebratory toast
          toast.success(
            <div className="flex flex-col gap-1">
              <p className="font-bold text-lg">🎉 You're a Line Cook!</p>
              <p className="text-sm">You've completed Week 1! You're on your way to being a Safety Specialist.</p>
            </div>,
            {
              duration: 5000,
              position: 'top-center'
            }
          );
        } catch (error) {
          console.error('Error celebrating Week 1 completion:', error);
        }
      }
    };

    checkWeekCompletion();
  }, [studyProgress, earnedBadges]);

  return null;
}