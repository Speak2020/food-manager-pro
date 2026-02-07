import { base44 } from '@/api/base44Client';
import { 
  initDB, 
  addToSyncQueue as addToIndexedDB, 
  getSyncQueue as getIndexedDBQueue,
  removeFromSyncQueue
} from './indexedDBStorage';

const SYNC_QUEUE_KEY = 'servsafe_sync_queue';
const OFFLINE_DATA_KEY = 'servsafe_offline_data';

/**
 * Queue a mutation to be synced when online
 */
export async function queueMutation(entity, operation, data) {
  try {
    // Use IndexedDB for better reliability
    await addToIndexedDB(entity, operation, data);
  } catch (e) {
    console.warn('IndexedDB unavailable, falling back to localStorage:', e);
    // Fallback to localStorage
    const queue = getSyncQueue();
    queue.push({
      id: `${Date.now()}_${Math.random()}`,
      entity,
      operation,
      data,
      timestamp: Date.now()
    });
    localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
  }

  // Register background sync if available
  if ('serviceWorker' in navigator && 'sync' in ServiceWorkerRegistration.prototype) {
    try {
      const registration = await navigator.serviceWorker.ready;
      await registration.sync.register('sync-offline-data');
    } catch (e) {
      console.warn('Background sync not available:', e);
    }
  }
}

/**
 * Get current sync queue
 */
export function getSyncQueue() {
  try {
    const queue = localStorage.getItem(SYNC_QUEUE_KEY);
    return queue ? JSON.parse(queue) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Clear sync queue
 */
export function clearSyncQueue() {
  localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify([]));
}

/**
 * Sync all queued mutations
 */
export async function syncQueuedMutations() {
  try {
    // Try IndexedDB first
    await initDB();
    const indexedQueue = await getIndexedDBQueue();
    
    if (indexedQueue.length > 0) {
      return await syncFromIndexedDB(indexedQueue);
    }
  } catch (e) {
    console.warn('IndexedDB sync failed, using localStorage:', e);
  }

  // Fallback to localStorage
  const queue = getSyncQueue();
  if (queue.length === 0) return { success: true, synced: 0 };

  const results = [];
  const failed = [];

  for (const item of queue) {
    try {
      if (item.operation === 'create') {
        await base44.entities[item.entity].create(item.data);
      } else if (item.operation === 'update') {
        await base44.entities[item.entity].update(item.data.id, item.data);
      } else if (item.operation === 'delete') {
        await base44.entities[item.entity].delete(item.data.id);
      }
      results.push(item.id);
    } catch (e) {
      console.error('Failed to sync mutation:', item, e);
      failed.push(item);
    }
  }

  localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(failed));

  return {
    success: failed.length === 0,
    synced: results.length,
    failed: failed.length
  };
}

async function syncFromIndexedDB(queue) {
  const results = [];
  const failed = [];

  for (const item of queue) {
    try {
      if (item.operation === 'create') {
        await base44.entities[item.entity].create(item.data);
      } else if (item.operation === 'update') {
        await base44.entities[item.entity].update(item.data.id, item.data);
      } else if (item.operation === 'delete') {
        await base44.entities[item.entity].delete(item.data.id);
      }
      
      // Remove from IndexedDB on success
      await removeFromSyncQueue(item.id);
      results.push(item.id);
    } catch (e) {
      console.error('Failed to sync mutation:', item, e);
      failed.push(item);
    }
  }

  return {
    success: failed.length === 0,
    synced: results.length,
    failed: failed.length
  };
}

/**
 * Create mutation with offline support
 */
export async function createWithOfflineSupport(entity, data) {
  if (!navigator.onLine) {
    queueMutation(entity, 'create', data);
    return { ...data, id: `offline_${Date.now()}`, _offline: true };
  }

  try {
    return await base44.entities[entity].create(data);
  } catch (e) {
    queueMutation(entity, 'create', data);
    return { ...data, id: `offline_${Date.now()}`, _offline: true };
  }
}

/**
 * Update mutation with offline support
 */
export async function updateWithOfflineSupport(entity, id, data) {
  if (!navigator.onLine) {
    queueMutation(entity, 'update', { ...data, id });
    return { ...data, id, _offline: true };
  }

  try {
    return await base44.entities[entity].update(id, data);
  } catch (e) {
    queueMutation(entity, 'update', { ...data, id });
    return { ...data, id, _offline: true };
  }
}

/**
 * Cache data for offline use
 */
export function cacheOfflineData(key, data) {
  try {
    const offlineData = getOfflineData();
    offlineData[key] = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(OFFLINE_DATA_KEY, JSON.stringify(offlineData));
  } catch (e) {
    console.error('Failed to cache offline data:', e);
  }
}

/**
 * Get cached offline data
 */
export function getOfflineData(key = null) {
  try {
    const data = localStorage.getItem(OFFLINE_DATA_KEY);
    const parsed = data ? JSON.parse(data) : {};
    return key ? parsed[key]?.data : parsed;
  } catch (e) {
    return key ? null : {};
  }
}

/**
 * Initialize offline sync listener
 */
export function initOfflineSync() {
  window.addEventListener('online', async () => {
    console.log('Back online - syncing queued mutations...');
    const result = await syncQueuedMutations();
    console.log('Sync complete:', result);
    
    // Dispatch event for UI updates
    window.dispatchEvent(new CustomEvent('offline-sync-complete', { detail: result }));
  });
}