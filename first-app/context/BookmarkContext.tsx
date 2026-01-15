import React, { createContext, ReactNode, useContext, useState } from 'react';
import { BookmarkContextType, GitHubUser } from '../constants/types';

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const BookmarkProvider = ({ children }: { children: ReactNode }) => {
    const [bookmarks, setBookmarks] = useState<GitHubUser[]>([]);

    const addBookmark = (user: GitHubUser) => {
        setBookmarks((prev) => {
            if (!prev.find((u) => u.id === user.id)) {
                return [...prev, user];
            }
            return prev;
        });
    };

    const removeBookmark = (userId: number) => {
        setBookmarks((prev) => prev.filter((user) => user.id !== userId));
    };

    const isBookmarked = (userId: number) => {
        return bookmarks.some((user) => user.id === userId);
    };

    return (
        <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
            {children}
        </BookmarkContext.Provider>
    );
};

export const useBookmarks = () => {
    const context = useContext(BookmarkContext);
    if (!context) {
        throw new Error('useBookmarks must be used within a BookmarkProvider');
    }
    return context;
};
