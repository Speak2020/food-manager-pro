import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const TCS_BACKUP_KEY = 'tcs_tracker_backup';
const TCS_PENDING_KEY = 'tcs_tracker_pending';
const TCS_LAST_SYNC_KEY = 'tcs_tracker_last_sync';
const BACKUP_INTERVAL = 30000; // 30 seconds

/**
 * Save TCS items to local storage for offline resilience
 */
export const saveTCSBackup = (items) => {
  try {
    localStorage.setItem(TCS_BACKUP_KEY, JSON.stringify({
      items,
      timestamp: new Date().toISOString()
    }));
  } catch (err) {
    console.warn('Failed to save TCS backup:', err);
  }
};

/**
 * Get TCS items from local storage backup
 */
export const getTCSBackup = () => {
  try {
    const backup = localStorage.getItem(TCS_BACKUP_KEY);
    return backup ? JSON.parse(backup) : null;
  } catch (err) {
    console.warn('Failed to read TCS backup:', err);
    return null;
  }
};

/**
 * Queue a pending TCS operation for sync when online
 */
export const queueTCSOperation = (operation) => {
  try {
    const pending = JSON.parse(localStorage.getItem(TCS_PENDING_KEY) || '[]');
    pending.push({
      ...operation,
      queuedAt: new Date().toISOString()
    });
    localStorage.setItem(TCS_PENDING_KEY, JSON.stringify(pending));
  } catch (err) {
    console.warn('Failed to queue TCS operation:', err);
  }
};

/**
 * Get all pending TCS operations
 */
export const getPendingTCSOperations = () => {
  try {
    return JSON.parse(localStorage.getItem(TCS_PENDING_KEY) || '[]');
  } catch (err) {
    console.warn('Failed to read pending operations:', err);
    return [];
  }
};

/**
 * Clear pending operations after successful sync
 */
export const clearPendingTCSOperations = () => {
  try {
    localStorage.removeItem(TCS_PENDING_KEY);
  } catch (err) {
    console.warn('Failed to clear pending operations:', err);
  }
};

/**
 * Sync pending operations to the database with Last-Write-Wins collision detection
 * Only syncs local data if its last_updated_at timestamp is newer than server version
 */
export const syncPendingTCSOperations = async () => {
  if (!navigator.onLine) return { synced: 0, failed: 0 };

  const pending = getPendingTCSOperations();
  if (pending.length === 0) return { synced: 0, failed: 0 };

  let synced = 0;
  let failed = 0;

  for (const op of pending) {
    try {
      if (op.type === 'create') {
        await base44.entities.TCSFood.create({
          ...op.data,
          last_updated_at: new Date().toISOString()
        });
        synced++;
      } else if (op.type === 'update') {
        // Fetch server version to detect collisions
        try {
          const serverItems = await base44.entities.TCSFood.filter({ id: op.id });
          const serverItem = serverItems[0];

          // LWW: Compare timestamps - only push if local is newer
          if (serverItem && op.data.last_updated_at) {
            const localTime = new Date(op.data.last_updated_at).getTime();
            const serverTime = new Date(serverItem.last_updated_at || 0).getTime();

            if (localTime > serverTime) {
              // Local is newer, push the update
              await base44.entities.TCSFood.update(op.id, {
                ...op.data,
                last_updated_at: new Date().toISOString()
              });
              synced++;
            } else {
              // Server is newer, skip this update (server wins)
              console.warn(`Collision detected for TCSFood ${op.id}: server version is newer, skipping update`);
              synced++; // Count as handled to clear queue
            }
          } else {
            // No server item or missing timestamp, proceed with update
            await base44.entities.TCSFood.update(op.id, {
              ...op.data,
              last_updated_at: new Date().toISOString()
            });
            synced++;
          }
        } catch (fetchErr) {
          // If fetch fails, attempt update with fresh timestamp
          console.warn('Could not fetch server version, proceeding with update:', fetchErr);
          await base44.entities.TCSFood.update(op.id, {
            ...op.data,
            last_updated_at: new Date().toISOString()
          });
          synced++;
        }
      } else if (op.type === 'delete') {
        await base44.entities.TCSFood.delete(op.id);
        synced++;
      }
    } catch (err) {
      console.error(`Failed to sync TCS operation:`, err);
      failed++;
    }
  }

  if (synced > 0) {
    clearPendingTCSOperations();
    localStorage.setItem(TCS_LAST_SYNC_KEY, new Date().toISOString());
  }

  return { synced, failed };
};

/**
 * Hook: Manages periodic backup and intelligent sync for TCS tracker
 */
export const useTCSSync = (tcsItems) => {
  const queryClient = useQueryClient();
  const backupIntervalRef = useRef(null);
  const syncIntervalRef = useRef(null);

  useEffect(() => {
    // Periodic backup every 30 seconds
    backupIntervalRef.current = setInterval(() => {
      saveTCSBackup(tcsItems);
    }, BACKUP_INTERVAL);

    return () => {
      if (backupIntervalRef.current) clearInterval(backupIntervalRef.current);
    };
  }, [tcsItems]);

  useEffect(() => {
    // Attempt sync when coming online
    const handleOnline = async () => {
      const result = await syncPendingTCSOperations();
      if (result.synced > 0) {
        await queryClient.invalidateQueries({ queryKey: ['tcsItems'] });
      }
    };

    // Periodic sync check every 60 seconds
    syncIntervalRef.current = setInterval(async () => {
      if (navigator.onLine) {
        const result = await syncPendingTCSOperations();
        if (result.synced > 0) {
          await queryClient.invalidateQueries({ queryKey: ['tcsItems'] });
        }
      }
    }, 60000);

    window.addEventListener('online', handleOnline);

    return () => {
      if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
      window.removeEventListener('online', handleOnline);
    };
  }, [queryClient]);
};

/**
 * Restore items from local backup if database fetch fails
 */
export const restoreTCSFromBackup = () => {
  const backup = getTCSBackup();
  return backup ? backup.items : [];
};