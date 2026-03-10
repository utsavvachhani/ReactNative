/// <reference types="nativewind/types" />
import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { ChevronRight, Check } from 'lucide-react-native';

export const CTAButton = ({ text, onPress, disabled, className = '' }: { text: string, onPress?: () => void, disabled?: boolean, className?: string }) => (
    <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        {...{ className: `w-full h-16 bg-primary rounded-2xl flex-row items-center justify-center gap-3 shadow-xl shadow-primary/30 ${disabled ? 'opacity-50' : ''} ${className}` } as any}
    >
        <Text className="text-white text-xl font-outfit-bold tracking-wide">{text}</Text>
        <ChevronRight {...{ color: "white", size: 24 } as any} />
    </TouchableOpacity>
);

export const LanguageButton = ({ label, isActive, onPress, className = '' }: { label: string, isActive: boolean, onPress: () => void, className?: string }) => (
    <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className={`h-16 rounded-2xl items-center justify-center relative ${isActive ? 'bg-primary' : 'bg-surface-dark border border-gray-800'
            } ${className}`}
    >
        {isActive && (
            <View className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full items-center justify-center shadow-lg">
                <Check {...{ color: "#E8305E", size: 14, strokeWidth: 3 } as any} />
            </View>
        )}
        <Text className={`text-base font-outfit-bold ${isActive ? 'text-white' : 'text-white'}`}>
            {label}
        </Text>
    </TouchableOpacity>
);
