/* LIFE MANAGER DATABASE ENGINE */

(function () {
  "use strict";

  const DB_NAME = "LifeManagerDB";
  const DB_VERSION = 1;

  let database = null;

  function openDatabase() {
    return new Promise((resolve, reject) => {

      if (database) {
        resolve(database);
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = function (event) {
        const db = event.target.result;

        if (!db.objectStoreNames.contains("records")) {
          db.createObjectStore("records", {
            keyPath: "id"
          });
        }

        if (!db.objectStoreNames.contains("media")) {
          db.createObjectStore("media", {
            keyPath: "id"
          });
        }

        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings", {
            keyPath: "key"
          });
        }
      };

      request.onsuccess = function (event) {
        database = event.target.result;
        resolve(database);
      };

      request.onerror = function () {
        reject(request.error);
      };

    });
  }

  async function save(storeName, data) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);

      store.put(data);

      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async function get(storeName, id) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readonly");
      const request = transaction.objectStore(storeName).get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function getAll(storeName) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readonly");
      const request = transaction.objectStore(storeName).getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function remove(storeName, id) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");

      transaction.objectStore(storeName).delete(id);

      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async function clear(storeName) {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");

      transaction.objectStore(storeName).clear();

      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  }

  window.LMDB = {
    open: openDatabase,
    save,
    get,
    getAll,
    remove,
    clear
  };

})();
