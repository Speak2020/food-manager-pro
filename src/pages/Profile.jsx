import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, Upload, Check, ArrowLeft, User, Clock, AlertTriangle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const DEFAULT_AVATARS = [
  { id: 'chef-light', emoji: '👨🏻‍🍳', label: 'Chef' },
  { id: 'chef-medium-light', emoji: '👨🏼‍🍳', label: 'Chef' },
  { id: 'chef-medium', emoji: '👨🏽‍🍳', label: 'Chef' },
  { id: 'chef-medium-dark', emoji: '👨🏾‍🍳', label: 'Chef' },
  { id: 'chef-dark', emoji: '👨🏿‍🍳', label: 'Chef' },
  { id: 'chef-woman-light', emoji: '👩🏻‍🍳', label: 'Chef Woman' },
  { id: 'chef-woman-medium-light', emoji: '👩🏼‍🍳', label: 'Chef Woman' },
  { id: 'chef-woman-medium', emoji: '👩🏽‍🍳', label: 'Chef Woman' },
  { id: 'chef-woman-medium-dark', emoji: '👩🏾‍🍳', label: 'Chef Woman' },
  { id: 'chef-woman-dark', emoji: '👩🏿‍🍳', label: 'Chef Woman' },
  { id: 'professional-light', emoji: '👨🏻‍💼', label: 'Professional' },
  { id: 'professional-medium-light', emoji: '👨🏼‍💼', label: 'Professional' },
  { id: 'professional-medium', emoji: '👨🏽‍💼', label: 'Professional' },
  { id: 'professional-medium-dark', emoji: '👨🏾‍💼', label: 'Professional' },
  { id: 'professional-dark', emoji: '👨🏿‍💼', label: 'Professional' },
  { id: 'professional-woman-light', emoji: '👩🏻‍💼', label: 'Professional Woman' },
  { id: 'professional-woman-medium-light', emoji: '👩🏼‍💼', label: 'Professional Woman' },
  { id: 'professional-woman-medium', emoji: '👩🏽‍💼', label: 'Professional Woman' },
  { id: 'professional-woman-medium-dark', emoji: '👩🏾‍💼', label: 'Professional Woman' },
  { id: 'professional-woman-dark', emoji: '👩🏿‍💼', label: 'Professional Woman' },
  { id: 'student-light', emoji: '👨🏻‍🎓', label: 'Student' },
  { id: 'student-medium-light', emoji: '👨🏼‍🎓', label: 'Student' },
  { id: 'student-medium', emoji: '👨🏽‍🎓', label: 'Student' },
  { id: 'student-medium-dark', emoji: '👨🏾‍🎓', label: 'Student' },
  { id: 'student-dark', emoji: '👨🏿‍🎓', label: 'Student' },
  { id: 'student-woman-light', emoji: '👩🏻‍🎓', label: 'Student Woman' },
  { id: 'student-woman-medium-light', emoji: '👩🏼‍🎓', label: 'Student Woman' },
  { id: 'student-woman-medium', emoji: '👩🏽‍🎓', label: 'Student Woman' },
  { id: 'student-woman-medium-dark', emoji: '👩🏾‍🎓', label: 'Student Woman' },
  { id: 'student-woman-dark', emoji: '👩🏿‍🎓', label: 'Student Woman' },
  { id: 'food', emoji: '🍽️', label: 'Food' },
  { id: 'book', emoji: '📚', label: 'Books' },
  { id: 'star', emoji: '⭐', label: 'Star' },
  { id: 'trophy', emoji: '🏆', label: 'Trophy' },
  { id: 'fire', emoji: '🔥', label: 'On Fire' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 'brain', emoji: '🧠', label: 'Brain' }
];

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [fullName, setFullName] = useState('');
  const [dailyGoal, setDailyGoal] = useState(15);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
        setFullName(userData.full_name || '');
        setSelectedAvatar(userData.avatar || null);
        setDailyGoal(userData.daily_study_goal_minutes || 15);
      } catch (e) {
        navigate(createPageUrl('Landing'), { replace: true });
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    setIsUploading(true);
    try {
      const { data } = await base44.integrations.Core.UploadFile({ file });
      setSelectedAvatar(data.file_url);
    } catch (error) {
      alert('Failed to upload image. Please try again.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await base44.auth.updateMe({
        full_name: fullName,
        avatar: selectedAvatar,
        daily_study_goal_minutes: dailyGoal
      });
      
      // Refresh user data
      const userData = await base44.auth.me();
      setUser(userData);
      
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Failed to update profile. Please try again.');
      console.error('Save error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const getAvatarDisplay = (avatarValue) => {
    if (!avatarValue) {
      return user?.full_name?.[0] || 'U';
    }
    
    // Check if it's an emoji avatar
    const emojiAvatar = DEFAULT_AVATARS.find(a => `emoji:${a.id}` === avatarValue);
    if (emojiAvatar) {
      return emojiAvatar.emoji;
    }
    
    // It's a custom uploaded image
    if (avatarValue.startsWith('http')) {
      return <img src={avatarValue} alt="Avatar" className="w-full h-full object-cover" />;
    }
    
    return avatarValue[0] || 'U';
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      // Delete all user data first
      const [studyProgress, quizScores, flashcardProgress, practiceExams, userPoints, userBadges, studySessions, studyStreaks, trainingModules, studyPath, analyticsEvents] = await Promise.all([
        base44.entities.StudyProgress.list(),
        base44.entities.QuizScore.list(),
        base44.entities.FlashcardProgress.list(),
        base44.entities.PracticeExam.list(),
        base44.entities.UserPoints.list(),
        base44.entities.UserBadge.list(),
        base44.entities.StudySession.list(),
        base44.entities.StudyStreak.list(),
        base44.entities.TrainingModule.list(),
        base44.entities.StudyPath.list(),
        base44.entities.AnalyticsEvent.list()
      ]);

      // Delete all records
      await Promise.all([
        ...studyProgress.map(item => base44.entities.StudyProgress.delete(item.id)),
        ...quizScores.map(item => base44.entities.QuizScore.delete(item.id)),
        ...flashcardProgress.map(item => base44.entities.FlashcardProgress.delete(item.id)),
        ...practiceExams.map(item => base44.entities.PracticeExam.delete(item.id)),
        ...userPoints.map(item => base44.entities.UserPoints.delete(item.id)),
        ...userBadges.map(item => base44.entities.UserBadge.delete(item.id)),
        ...studySessions.map(item => base44.entities.StudySession.delete(item.id)),
        ...studyStreaks.map(item => base44.entities.StudyStreak.delete(item.id)),
        ...trainingModules.map(item => base44.entities.TrainingModule.delete(item.id)),
        ...studyPath.map(item => base44.entities.StudyPath.delete(item.id)),
        ...analyticsEvents.map(item => base44.entities.AnalyticsEvent.delete(item.id))
      ]);

      // Logout and redirect to landing
      base44.auth.logout(createPageUrl('Landing'));
    } catch (error) {
      alert('Failed to delete account. Please try again or contact support.');
      console.error('Delete error:', error);
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <User className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-slate-800 dark:text-slate-100">My Profile</h1>
          </div>
          
          <Button
            onClick={() => navigate(createPageUrl('Home'))}
            variant="outline"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8"
        >
          {/* Current Avatar Preview */}
          <div className="text-center mb-8">
            <div className="inline-block">
              <div className="w-32 h-32 bg-[#2E0854] border-4 border-black flex items-center justify-center text-6xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-3 overflow-hidden">
                {getAvatarDisplay(selectedAvatar)}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Current Avatar</p>
            </div>
          </div>

          {/* Name */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
              Full Name
            </label>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your name"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          {/* Preset Avatars */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Choose an Avatar</h3>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {DEFAULT_AVATARS.map((avatar) => (
                <button
                  key={avatar.id}
                  onClick={() => handleAvatarSelect(`emoji:${avatar.id}`)}
                  className={`relative w-full aspect-square border-4 border-black flex items-center justify-center text-4xl hover:bg-sky-100 transition-colors ${
                    selectedAvatar === `emoji:${avatar.id}` ? 'bg-sky-200' : 'bg-white'
                  }`}
                >
                  {avatar.emoji}
                  {selectedAvatar === `emoji:${avatar.id}` && (
                    <div className="absolute top-1 right-1 w-6 h-6 bg-green-500 border-2 border-black flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Upload Custom Avatar */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Or Upload Your Own</h3>
            <div className="border-4 border-dashed border-slate-300 p-8 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={isUploading}
                className="hidden"
                id="avatar-upload"
              />
              <label
                htmlFor="avatar-upload"
                className="cursor-pointer inline-block"
              >
                <Button
                  type="button"
                  disabled={isUploading}
                  className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  asChild
                >
                  <span>
                    {isUploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Image
                      </>
                    )}
                  </span>
                </Button>
              </label>
              <p className="text-xs text-slate-500 mt-3">
                Max 5MB • JPG, PNG, GIF
              </p>
            </div>
          </div>

          {/* Daily Study Goal */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-slate-700" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Daily Study Goal</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Set your daily study target (5-30 minutes) to build consistency
            </p>
            <div className="bg-slate-50 border-2 border-slate-200 p-6 mb-4">
              <div className="text-center mb-4">
                <span className="text-5xl font-bold text-[#2E0854]">{dailyGoal}</span>
                <span className="text-xl text-slate-600 ml-2">min</span>
              </div>
              <Slider
                value={[dailyGoal]}
                onValueChange={(value) => setDailyGoal(value[0])}
                min={5}
                max={30}
                step={5}
                className="w-full mb-3"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>5 min</span>
                <span>15 min</span>
                <span>30 min</span>
              </div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 p-4">
              <p className="text-xs text-slate-600">
                💡 <strong>Tip:</strong> Consistent daily practice is more effective than long, infrequent sessions. Start small and build your streak!
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button
              onClick={() => navigate(createPageUrl('Home'))}
              variant="outline"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 border-4 border-red-500 shadow-[8px_8px_0px_0px_rgba(239,68,68,1)] p-8 mt-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-500 border-2 border-black flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-600">Danger Zone</h3>
              <p className="text-sm text-slate-600">Irreversible actions</p>
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 p-4 mb-4">
            <p className="text-sm text-slate-700 mb-2">
              <strong>Warning:</strong> Deleting your account is permanent and cannot be undone.
            </p>
            <p className="text-sm text-slate-600">
              This will immediately remove:
            </p>
            <ul className="list-disc ml-5 text-sm text-slate-600 mt-2 space-y-1">
              <li>All your study progress and completed lessons</li>
              <li>Practice exam history and scores</li>
              <li>Flashcard progress and mastery levels</li>
              <li>Earned badges and points</li>
              <li>Study streaks and session data</li>
              <li>Your profile and settings</li>
            </ul>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete My Account
                  </>
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-xl font-bold flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  Are you absolutely sure?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-slate-700">
                  This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                  <br /><br />
                  <strong className="text-red-600">You will lose all your progress, points, and achievements.</strong>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteAccount}
                  className="bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  Yes, Delete My Account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>
      </main>
    </div>
  );
}