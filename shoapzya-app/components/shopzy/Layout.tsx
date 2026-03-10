/// <reference types="nativewind/types" />
import React from 'react';
import { View, ViewProps, ScrollView, ScrollViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '../../context/ThemeContext';

export const BackgroundGradient = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
    const { colorScheme } = useTheme();
    return (
        <LinearGradient
            colors={colorScheme === 'dark' ? ['#12080A', '#1A1012', '#22181A'] : ['#FFFFFF', '#F8F6F6', '#F0EBEB']}
            className={`flex-1 ${className}`}
        >
            {children}
        </LinearGradient>
    );
};

export const Container = ({ children, className = '', ...props }: ViewProps & { className?: string }) => (
    <View className={`flex-1 px-6 ${className}`} {...props}>
        {children}
    </View>
);

export const Section = ({ children, className = '', ...props }: ViewProps & { className?: string }) => (
    <View className={`py-4 ${className}`} {...props}>
        {children}
    </View>
);

export const SafeScrollView = ({ children, className = '', ...props }: ScrollViewProps & { className?: string }) => (
    <ScrollView
        className={`flex-1 ${className}`}
        showsVerticalScrollIndicator={false}
        {...props}
    >
        {children}
    </ScrollView>
);
