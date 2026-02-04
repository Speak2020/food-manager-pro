import { base44 } from '@/api/base44Client';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';
import { examQuestions } from '@/components/exams/examQuestions';

const OFFLINE_STORAGE_KEY = 'servsafe_offline_data';
const PENDING_SYNC_KEY = 'servsafe_pending_sync';

export const offlineService = {
  // Check if user has offline access (paid users only, not trial)
  async hasOfflineAccess() {
    try {
      const user = await base44.auth.me();
      const status = user?.data?.subscription_status;
      return status === 'active' || status === 'lifetime';
    } catch {
      return false;
    }
  },

  // Download all content for offline use
  async downloadOfflineContent() {
    try {
      const [progress, quizzes, flashcardProgress, exams, points, badges, streaks] = await Promise.all([
        base44.entities.StudyProgress.list(),
        base44.entities.QuizScore.list(),
        base44.entities.FlashcardProgress.list(),
        base44.entities.PracticeExam.list(),
        base44.entities.UserPoints.list(),
        base44.entities.UserBadge.list(),
        base44.entities.StudyStreak.list()
      ]);

      const offlineData = {
        curriculum: curriculumData,
        flashcards,
        examQuestions,
        userProgress: {
          studyProgress: progress,
          quizScores: quizzes,
          flashcardProgress,
          practiceExams: exams,
          points,
          badges,
          streaks
        },
        lastSync: new Date().toISOString(),
        version: '1.0'
      };

      localStorage.setItem(OFFLINE_STORAGE_KEY, JSON.stringify(offlineData));
      return { success: true, size: JSON.stringify(offlineData).length };
    } catch (error) {
      console.error('Failed to download offline content:', error);
      return { success: false, error: error.message };
    }
  },

  // Get offline data
  getOfflineData() {
    try {
      const data = localStorage.getItem(OFFLINE_STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  // Check if offline data exists
  hasOfflineData() {
    return !!this.getOfflineData();
  },

  // Save progress offline (to be synced later)
  savePendingSync(type, data) {
    try {
      const pending = this.getPendingSync();
      const id = `${type}_${Date.now()}_${Math.random()}`;
      pending[id] = { type, data, timestamp: new Date().toISOString() };
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(pending));
      return id;
    } catch (error) {
      console.error('Failed to save pending sync:', error);
      return null;
    }
  },

  // Get all pending sync items
  getPendingSync() {
    try {
      const data = localStorage.getItem(PENDING_SYNC_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  },

  // Sync all pending changes to server
  async syncToServer() {
    if (!navigator.onLine) {
      return { success: false, message: 'No internet connection' };
    }

    const pending = this.getPendingSync();
    const pendingItems = Object.entries(pending);

    if (pendingItems.length === 0) {
      return { success: true, synced: 0 };
    }

    let synced = 0;
    const failed = [];

    for (const [id, item] of pendingItems) {
      try {
        const { type, data } = item;

        switch (type) {
          case 'studyProgress':
            await base44.entities.StudyProgress.create(data);
            break;
          case 'quizScore':
            await base44.entities.QuizScore.create(data);
            break;
          case 'flashcardProgress':
            // Check if exists, update or create
            const existing = await base44.entities.FlashcardProgress.filter({
              card_id: data.card_id,
              created_by: (await base44.auth.me()).email
            });
            if (existing.length > 0) {
              await base44.entities.FlashcardProgress.update(existing[0].id, data);
            } else {
              await base44.entities.FlashcardProgress.create(data);
            }
            break;
          case 'practiceExam':
            await base44.entities.PracticeExam.create(data);
            break;
          case 'studySession':
            await base44.entities.StudySession.create(data);
            break;
          case 'userPoints':
            await base44.entities.UserPoints.create(data);
            break;
          case 'studyStreak':
            await base44.entities.StudyStreak.create(data);
            break;
          default:
            console.warn('Unknown sync type:', type);
        }

        // Remove synced item
        delete pending[id];
        synced++;
      } catch (error) {
        console.error(`Failed to sync ${id}:`, error);
        failed.push({ id, error: error.message });
      }
    }

    // Update pending sync storage
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(pending));

    return { 
      success: failed.length === 0, 
      synced, 
      failed: failed.length,
      remaining: Object.keys(pending).length 
    };
  },

  // Auto-sync when connection is restored
  setupAutoSync() {
    if (!window.offlineSyncListenerAdded) {
      window.addEventListener('online', async () => {
        console.log('Connection restored - syncing...');
        const result = await this.syncToServer();
        if (result.success && result.synced > 0) {
          console.log(`Synced ${result.synced} items successfully`);
        }
      });
      window.offlineSyncListenerAdded = true;
    }
  },

  // Clear offline data
  clearOfflineData() {
    localStorage.removeItem(OFFLINE_STORAGE_KEY);
  },

  // Get download info
  getDownloadInfo() {
    const data = this.getOfflineData();
    if (!data) return null;

    return {
      lastSync: data.lastSync,
      hasContent: true,
      size: JSON.stringify(data).length,
      itemCount: {
        lessons: data.curriculum?.length || 0,
        flashcards: Object.values(data.flashcards || {}).flat().length,
        questions: data.examQuestions?.length || 0
      }
    };
  }
};