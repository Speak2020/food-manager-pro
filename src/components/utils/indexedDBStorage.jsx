// IndexedDB wrapper for offline data storage (more reliable than localStorage for large data)

const DB_NAME = 'FoodManagerProDB';
const DB_VERSION = 1;
const STORES = {
  SYNC_QUEUE: 'syncQueue',
  STUDY_MATERIALS: 'studyMaterials',
  USER_PROGRESS: 'userProgress',
  CACHED_IMAGES: 'cachedImages'
};

let db = null;

// Initialize IndexedDB
export async function initDB() {
  if (db) return db;

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      // Create object stores
      if (!database.objectStoreNames.contains(STORES.SYNC_QUEUE)) {
        const syncStore = database.createObjectStore(STORES.SYNC_QUEUE, { keyPath: 'id', autoIncrement: true });
        syncStore.createIndex('timestamp', 'timestamp');
        syncStore.createIndex('entity', 'entity');
      }

      if (!database.objectStoreNames.contains(STORES.STUDY_MATERIALS)) {
        const materialsStore = database.createObjectStore(STORES.STUDY_MATERIALS, { keyPath: 'id' });
        materialsStore.createIndex('type', 'type');
      }

      if (!database.objectStoreNames.contains(STORES.USER_PROGRESS)) {
        const progressStore = database.createObjectStore(STORES.USER_PROGRESS, { keyPath: 'id' });
        progressStore.createIndex('entity', 'entity');
        progressStore.createIndex('timestamp', 'timestamp');
      }

      if (!database.objectStoreNames.contains(STORES.CACHED_IMAGES)) {
        database.createObjectStore(STORES.CACHED_IMAGES, { keyPath: 'url' });
      }
    };
  });
}

// Add item to sync queue
export async function addToSyncQueue(entity, operation, data) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.SYNC_QUEUE], 'readwrite');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    
    const item = {
      entity,
      operation,
      data,
      timestamp: Date.now(),
      retries: 0
    };

    const request = store.add(item);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Get all items from sync queue
export async function getSyncQueue() {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.SYNC_QUEUE], 'readonly');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Remove item from sync queue
export async function removeFromSyncQueue(id) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.SYNC_QUEUE], 'readwrite');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// Store study materials
export async function storeStudyMaterial(id, type, data) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.STUDY_MATERIALS], 'readwrite');
    const store = transaction.objectStore(STORES.STUDY_MATERIALS);
    
    const request = store.put({ id, type, data, timestamp: Date.now() });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// Get study material
export async function getStudyMaterial(id) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.STUDY_MATERIALS], 'readonly');
    const store = transaction.objectStore(STORES.STUDY_MATERIALS);
    const request = store.get(id);

    request.onsuccess = () => resolve(request.result?.data);
    request.onerror = () => reject(request.error);
  });
}

// Get all study materials by type
export async function getStudyMaterialsByType(type) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.STUDY_MATERIALS], 'readonly');
    const store = transaction.objectStore(STORES.STUDY_MATERIALS);
    const index = store.index('type');
    const request = index.getAll(type);

    request.onsuccess = () => resolve(request.result.map(item => item.data));
    request.onerror = () => reject(request.error);
  });
}

// Cache user progress
export async function cacheUserProgress(entity, data) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.USER_PROGRESS], 'readwrite');
    const store = transaction.objectStore(STORES.USER_PROGRESS);
    
    const item = {
      id: `${entity}_${Date.now()}`,
      entity,
      data,
      timestamp: Date.now()
    };

    const request = store.put(item);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// Get cached user progress
export async function getCachedProgress(entity) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.USER_PROGRESS], 'readonly');
    const store = transaction.objectStore(STORES.USER_PROGRESS);
    const index = store.index('entity');
    const request = index.getAll(entity);

    request.onsuccess = () => resolve(request.result.map(item => item.data));
    request.onerror = () => reject(request.error);
  });
}

// Cache image blob
export async function cacheImage(url, blob) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.CACHED_IMAGES], 'readwrite');
    const store = transaction.objectStore(STORES.CACHED_IMAGES);
    
    const request = store.put({ url, blob, timestamp: Date.now() });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// Get cached image
export async function getCachedImage(url) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.CACHED_IMAGES], 'readonly');
    const store = transaction.objectStore(STORES.CACHED_IMAGES);
    const request = store.get(url);

    request.onsuccess = () => resolve(request.result?.blob);
    request.onerror = () => reject(request.error);
  });
}

// Clear all data
export async function clearAllData() {
  const database = await initDB();
  const storeNames = Object.values(STORES);
  
  return Promise.all(
    storeNames.map(storeName => 
      new Promise((resolve, reject) => {
        const transaction = database.transaction([storeName], 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.clear();
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      })
    )
  );
}