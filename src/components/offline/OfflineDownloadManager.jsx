import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle, AlertCircle, Wifi, WifiOff, Loader2, Trash2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { offlineService } from './offlineService';

export default function OfflineDownloadManager() {
  const [hasAccess, setHasAccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [downloadInfo, setDownloadInfo] = useState(null);
  const [syncStatus, setSyncStatus] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
        const access = await offlineService.hasOfflineAccess();
        setHasAccess(access);
        
        if (access) {
          const info = offlineService.getDownloadInfo();
          setDownloadInfo(info);
        }
      } catch (e) {
        setHasAccess(false);
      }
    };

    checkAccess();

    // Setup auto-sync
    offlineService.setupAutoSync();

    // Listen for online/offline events
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleDownload = async () => {
    setIsDownloading(true);
    const result = await offlineService.downloadOfflineContent();
    setIsDownloading(false);

    if (result.success) {
      const info = offlineService.getDownloadInfo();
      setDownloadInfo(info);
    } else {
      alert('Failed to download content: ' + result.error);
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    const result = await offlineService.syncToServer();
    setIsSyncing(false);
    setSyncStatus(result);

    // Refresh download info
    const info = offlineService.getDownloadInfo();
    setDownloadInfo(info);

    setTimeout(() => setSyncStatus(null), 5000);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to delete offline content? You can re-download it anytime.')) {
      offlineService.clearOfflineData();
      setDownloadInfo(null);
    }
  };

  const formatSize = (bytes) => {
    const mb = bytes / 1024 / 1024;
    return mb < 1 ? `${(bytes / 1024).toFixed(0)} KB` : `${mb.toFixed(1)} MB`;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffHours = (now - date) / 1000 / 60 / 60;
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${Math.floor(diffHours)} hours ago`;
    return `${Math.floor(diffHours / 24)} days ago`;
  };

  if (!hasAccess) {
    return (
      <div className="bg-amber-50 border-4 border-amber-600 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-start gap-3">
          <Download className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-amber-900 mb-2">Offline Mode - Premium Feature</h3>
            <p className="text-sm text-amber-800 mb-3">
              Download all lessons, flashcards, and quizzes to study without internet. Your progress syncs automatically when you're back online.
            </p>
            <p className="text-sm text-amber-800">
              <strong>Upgrade to a paid plan</strong> to unlock offline mode. Trial users don't have access to this feature.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const pendingSync = offlineService.getPendingSync();
  const pendingCount = Object.keys(pendingSync).length;

  return (
    <div className="space-y-4">
      {/* Status Banner */}
      <div className={`border-4 border-black p-4 ${isOnline ? 'bg-green-50' : 'bg-orange-50'}`}>
        <div className="flex items-center gap-2">
          {isOnline ? (
            <>
              <Wifi className="w-5 h-5 text-green-600" />
              <span className="font-bold text-green-900">Online</span>
            </>
          ) : (
            <>
              <WifiOff className="w-5 h-5 text-orange-600" />
              <span className="font-bold text-orange-900">Offline Mode Active</span>
            </>
          )}
          {pendingCount > 0 && (
            <span className="ml-auto text-sm text-slate-600">
              {pendingCount} item{pendingCount > 1 ? 's' : ''} pending sync
            </span>
          )}
        </div>
      </div>

      {/* Sync Status Message */}
      <AnimatePresence>
        {syncStatus && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`border-4 border-black p-4 ${
              syncStatus.success ? 'bg-green-50' : 'bg-red-50'
            }`}
          >
            <div className="flex items-center gap-2">
              {syncStatus.success ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <span className={`font-bold ${syncStatus.success ? 'text-green-900' : 'text-red-900'}`}>
                {syncStatus.success
                  ? `Successfully synced ${syncStatus.synced} item${syncStatus.synced > 1 ? 's' : ''}`
                  : `Sync failed for ${syncStatus.failed} item${syncStatus.failed > 1 ? 's' : ''}`}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center">
            <Download className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">Offline Mode</h3>
            <p className="text-sm text-slate-600">Study anywhere, sync everywhere</p>
          </div>
        </div>

        {downloadInfo ? (
          <div className="space-y-4">
            <div className="bg-green-50 border-2 border-green-300 p-4">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-bold text-green-900">Content Downloaded</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white border-2 border-black p-3">
                  <p className="text-slate-600">Lessons</p>
                  <p className="text-2xl font-bold text-slate-800">{downloadInfo.itemCount.lessons}</p>
                </div>
                <div className="bg-white border-2 border-black p-3">
                  <p className="text-slate-600">Flashcards</p>
                  <p className="text-2xl font-bold text-slate-800">{downloadInfo.itemCount.flashcards}</p>
                </div>
                <div className="bg-white border-2 border-black p-3">
                  <p className="text-slate-600">Questions</p>
                  <p className="text-2xl font-bold text-slate-800">{downloadInfo.itemCount.questions}</p>
                </div>
                <div className="bg-white border-2 border-black p-3">
                  <p className="text-slate-600">Storage</p>
                  <p className="text-2xl font-bold text-slate-800">{formatSize(downloadInfo.size)}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Last synced: {formatDate(downloadInfo.lastSync)}
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleDownload}
                disabled={isDownloading || !isOnline}
                className="flex-1 bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Update Content
                  </>
                )}
              </Button>

              {pendingCount > 0 && isOnline && (
                <Button
                  onClick={handleSync}
                  disabled={isSyncing}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  {isSyncing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Syncing...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Sync Now ({pendingCount})
                    </>
                  )}
                </Button>
              )}

              <Button
                onClick={handleClear}
                variant="outline"
                className="border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-sky-50 border-2 border-sky-300 p-4">
              <h4 className="font-bold text-slate-800 mb-2">Download Content for Offline Use</h4>
              <ul className="text-sm text-slate-700 space-y-1 mb-3">
                <li>✓ All 15 lessons with full content</li>
                <li>✓ 100+ flashcards across 4 categories</li>
                <li>✓ Practice exam questions</li>
                <li>✓ Your progress and scores</li>
              </ul>
              <p className="text-xs text-slate-600">
                Your progress will automatically sync when you're back online.
              </p>
            </div>

            <Button
              onClick={handleDownload}
              disabled={isDownloading || !isOnline}
              className="w-full bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download All Content
                </>
              )}
            </Button>

            {!isOnline && (
              <p className="text-sm text-orange-600 text-center">
                You need an internet connection to download content
              </p>
            )}
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-slate-50 border-2 border-slate-300 p-4 text-sm">
        <p className="text-slate-700">
          <strong>How it works:</strong> Download content once, study anywhere. All your completions, scores, and progress are saved locally and automatically sync when you reconnect to the internet.
        </p>
      </div>
    </div>
  );
}