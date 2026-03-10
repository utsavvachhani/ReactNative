/// <reference types="nativewind/types" />
import React from 'react';
import { Text, TextProps } from 'react-native';

export const H1 = ({ children, className = '', ...props }: TextProps & { className?: string }) => (
    <Text
        className={`text-3xl font-outfit-bold text-gray-900 dark:text-white ${className}`}
        style={{ fontFamily: 'Outfit_700Bold' }}
        {...props}
    >
        {children}
    </Text>
);

export const H2 = ({ children, className = '', ...props }: TextProps & { className?: string }) => (
    <Text
        className={`text-xl font-outfit-medium text-gray-800 dark:text-gray-100 ${className}`}
        style={{ fontFamily: 'Outfit_500Medium' }}
        {...props}
    >
        {children}
    </Text>
);

export const BodyText = ({ children, className = '', ...props }: TextProps & { className?: string }) => (
    <Text
        className={`text-base font-inter text-gray-600 dark:text-gray-300 leading-6 ${className}`}
        style={{ fontFamily: 'Inter_400Regular' }}
        {...props}
    >
        {children}
    </Text>
);

export const SmallText = ({ children, className = '', ...props }: TextProps & { className?: string }) => (
    <Text
        className={`text-sm font-inter text-gray-500 dark:text-gray-400 ${className}`}
        style={{ fontFamily: 'Inter_400Regular' }}
        {...props}
    >
        {children}
    </Text>
);

export const LinkText = ({ children, className = '', ...props }: TextProps & { className?: string }) => (
    <Text
        className={`text-sm font-inter-medium text-primary ${className}`}
        style={{ fontFamily: 'Inter_500Medium' }}
        {...props}
    >
        {children}
    </Text>
);
