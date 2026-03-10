import AsyncStorage from "@react-native-async-storage/async-storage";

// In-memory fallback for cases where native AsyncStorage module is null (e.g. build issues or environment mismatch)
const memoryStorage: Record<string, string> = {};
let isNativeModuleAvailable = true;

const checkNativeModule = (error: any) => {
  if (error?.message?.includes("Native module is null")) {
    if (isNativeModuleAvailable) {
      console.log(
        "[Storage] Native module is null, using in-memory storage fallback.",
      );
      isNativeModuleAvailable = false;
    }
    return true;
  }
  return false;
};

export const storage = {
  getItem: async (key: string): Promise<string | null> => {
    if (isNativeModuleAvailable) {
      try {
        const value = await AsyncStorage.getItem(key);
        if (value !== null) return value;
      } catch (error: any) {
        if (!checkNativeModule(error)) {
          console.warn(`[Storage] Failed to getItem for ${key}:`, error);
        }
      }
    }
    return memoryStorage[key] || null;
  },

  setItem: async (key: string, value: string): Promise<void> => {
    // Always save to memory as a backup
    memoryStorage[key] = value;
    if (isNativeModuleAvailable) {
      try {
        await AsyncStorage.setItem(key, value);
      } catch (error: any) {
        if (!checkNativeModule(error)) {
          console.error(`[Storage] Failed to setItem for ${key}:`, error);
        }
      }
    }
  },

  removeItem: async (key: string): Promise<void> => {
    delete memoryStorage[key];
    if (isNativeModuleAvailable) {
      try {
        await AsyncStorage.removeItem(key);
      } catch (error: any) {
        if (!checkNativeModule(error)) {
          console.error(`[Storage] Failed to removeItem for ${key}:`, error);
        }
      }
    }
  },

  clear: async (): Promise<void> => {
    Object.keys(memoryStorage).forEach((key) => delete memoryStorage[key]);
    if (isNativeModuleAvailable) {
      try {
        await AsyncStorage.clear();
      } catch (error: any) {
        if (!checkNativeModule(error)) {
          console.error("[Storage] Failed to clear storage:", error);
        }
      }
    }
  },

  // Helper for Favorites
  toggleFavorite: async (shopId: string): Promise<boolean> => {
    const favoritesStr = await storage.getItem("user_favorites");
    let favorites: string[] = favoritesStr ? JSON.parse(favoritesStr) : [];
    const index = favorites.indexOf(shopId);
    let isNowFavorite = false;

    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(shopId);
      isNowFavorite = true;
    }

    await storage.setItem("user_favorites", JSON.stringify(favorites));
    return isNowFavorite;
  },

  getFavorites: async (): Promise<string[]> => {
    const favoritesStr = await storage.getItem("user_favorites");
    return favoritesStr ? JSON.parse(favoritesStr) : [];
  },
};
