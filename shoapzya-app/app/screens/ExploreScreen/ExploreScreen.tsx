/// <reference types="nativewind/types" />
import React from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Compass, Sparkles, TrendingUp, Clock, ShieldCheck } from 'lucide-react-native';
import { H1, H2, BodyText, SmallText } from '@/components/shopzy/Typography';
import { BackgroundGradient, Container, Section, SafeScrollView } from '@/components/shopzy/Layout';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

const EXPLORE_CARDS = [
    {
        title: 'New Arrivals',
        desc: 'The latest trends from your favorite local boutiques.',
        icon: <Sparkles {...{ size: 24, color: "#E8305E" } as any} />,
        color: 'bg-primary/5 dark:bg-primary/10',
    },
    {
        title: 'Trending Locally',
        desc: 'What people in Mota Varachha are wearing right now.',
        icon: <TrendingUp {...{ size: 24, color: "#10B981" } as any} />,
        color: 'bg-green-50 dark:bg-green-500/10',
    },
    {
        title: 'Flash Sales',
        desc: 'Limited time offers ending soon. Grab them fast!',
        icon: <Clock {...{ size: 24, color: "#F59E0B" } as any} />,
        color: 'bg-amber-50 dark:bg-amber-500/10',
    },
    {
        title: 'Verified Shops',
        desc: 'Shop with confidence at our 100% verified stores.',
        icon: <ShieldCheck {...{ size: 24, color: "#3B82F6" } as any} />,
        color: 'bg-blue-50 dark:bg-blue-500/10',
    },
];

export default function ExploreScreen() {
    const { t } = useLanguage();
    const { colorScheme } = useTheme();

    return (
        <BackgroundGradient>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Decorative Overlays */}
            <View className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
            <View className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full -ml-40 -mb-40" />

            <SafeAreaView edges={['top']} className="z-10">
                <View className="px-6 py-4 flex-row items-center gap-4">
                    <View className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl items-center justify-center border border-gray-100 dark:border-gray-700 shadow-sm">
                        <Compass {...{ size: 26, color: "#E8305E" } as any} />
                    </View>
                    <H1 className="text-2xl font-outfit-bold text-gray-900 dark:text-white">{t('explore')}</H1>
                </View>
            </SafeAreaView>

            <SafeScrollView className="px-0">
                <Section className="px-6 pb-6 pt-2">
                    <BodyText className="text-gray-500 dark:text-gray-400 font-outfit-medium text-lg leading-7">
                        Discover the best fashion experiences tailored just for you.
                    </BodyText>
                </Section>

                <Section className="px-6 gap-4">
                    {EXPLORE_CARDS.map((card, idx) => (
                        <TouchableOpacity
                            key={idx}
                            activeOpacity={0.7}
                            className={`${card.color} p-6 rounded-[32px] border border-gray-100/50 dark:border-gray-800/50 flex-row items-start gap-4 shadow-sm shadow-black/2`}
                        >
                            <View className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl items-center justify-center shadow-md shadow-black/5 dark:shadow-black/20">
                                {card.icon}
                            </View>
                            <View className="flex-1 gap-1">
                                <H2 className="text-xl font-outfit-bold text-gray-900 dark:text-white">{card.title}</H2>
                                <SmallText className="text-gray-500 dark:text-gray-400 font-outfit-medium leading-5">
                                    {card.desc}
                                </SmallText>
                            </View>
                        </TouchableOpacity>
                    ))}
                </Section>

                {/* Categories Grid */}
                <Section className="px-6 pt-10 pb-40">
                    <View className="flex-row items-center gap-2 mb-6">
                        <View className="w-1.5 h-6 bg-primary rounded-full" />
                        <H2 className="text-xl font-outfit-bold text-gray-900 dark:text-white">Shop by Category</H2>
                    </View>
                    <View className="flex-row flex-wrap gap-4">
                        {['Dresses', 'Traditional', 'Accessories', 'Footwear', 'Casual', 'Jewelry'].map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                activeOpacity={0.8}
                                className="bg-white dark:bg-gray-800 px-8 py-4 rounded-[22px] border border-gray-100 dark:border-gray-700 shadow-sm"
                            >
                                <BodyText className="font-outfit-bold text-gray-700 dark:text-gray-200 text-base">{cat}</BodyText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Section>
            </SafeScrollView>
        </BackgroundGradient>
    );
}
