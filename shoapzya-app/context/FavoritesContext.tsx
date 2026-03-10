import React, { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '../utils/storage';

interface FavoritesContextType {
    favorites: string[];
    toggleFavorite: (shopId: string) => Promise<boolean>;
    isFavorite: (shopId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        const favs = await storage.getFavorites();
        setFavorites(favs);
    };

    const toggleFavorite = async (shopId: string) => {
        const isNowFavorite = await storage.toggleFavorite(shopId);
        // Refresh local state to update all observers across the app
        const updatedFavs = await storage.getFavorites();
        setFavorites(updatedFavs);
        return isNowFavorite;
    };

    const isFavorite = (shopId: string) => {
        return favorites.includes(shopId);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};
