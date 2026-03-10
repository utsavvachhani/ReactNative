import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import React, { createContext, useContext, useEffect } from "react";
import { storage } from "../utils/storage";

type ThemeMode = "light" | "dark" | "system";

interface ThemeContextType {
    colorScheme: "light" | "dark";
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "@shopzy_theme_mode";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const { colorScheme, setColorScheme } = useNativeWindColorScheme();
    const [themeMode, setThemeState] = React.useState<ThemeMode>("system");

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        const savedMode = await storage.getItem(STORAGE_KEY);
        if (savedMode) {
            const mode = savedMode as ThemeMode;
            setThemeState(mode);
            if (mode !== "system") {
                setColorScheme(mode);
            }
        }
    };

    const setThemeMode = async (mode: ThemeMode) => {
        setThemeState(mode);
        await storage.setItem(STORAGE_KEY, mode);
        if (mode === "system") {
            setColorScheme("system"); // NativeWind will follow system
        } else {
            setColorScheme(mode);
        }
    };

    const toggleTheme = () => {
        const nextMode = colorScheme === "dark" ? "light" : "dark";
        setThemeMode(nextMode);
    };

    return (
        <ThemeContext.Provider
            value={{
                colorScheme: colorScheme ?? "light",
                themeMode,
                setThemeMode,
                toggleTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};
