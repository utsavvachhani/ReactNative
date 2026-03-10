import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, Heart, Share2 } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Share, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGradient, SafeScrollView, Section } from '@/components/shopzy/Layout';
import { ShopCard } from '@/components/shopzy/ShopCard';
import { BodyText, H1, H2, SmallText } from '@/components/shopzy/Typography';
import { DUMMY_SHOPS } from '@/constants/dummyData';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';
import { storage } from '@/utils/storage';

export default function FavoritesScreen() {
    const router = useRouter();
    const { colorScheme } = useTheme();
    const { favorites, toggleFavorite } = useFavorites();

    const favoriteShops = DUMMY_SHOPS.filter(shop => favorites.includes(shop.id.toString())).map(shop => ({
        id: shop.id.toString(),
        name: shop.name,
        category: shop.category,
        subcategory: shop.subcategory,
        rating: shop.rating,
        distance: `${shop.distance} km away`,
        image: shop.mainImage,
        thumbnails: shop.thumbnails,
        isFavorite: true,
        offer: shop.offer,
        offerType: shop.offerType
    }));

    const handleShare = async () => {
        try {
            await Share.share({
                message: 'Check out my favorite shops on ShopZy! Download the app for exclusive deals.',
                url: 'https://shopzy.app',
                title: 'ShopZy Favorites'
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    return (
        <BackgroundGradient>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Decorative Overlays */}
            <View className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
            <View className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full -ml-40 -mb-40" />

            <SafeAreaView edges={['top']} className="z-10">
                <View className="px-6 py-4 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)')}
                            className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 items-center justify-center border border-gray-100 dark:border-gray-700 shadow-sm"
                        >
                            <ChevronLeft {...{ size: 24, color: colorScheme === 'dark' ? "white" : "#1E293B" } as any} />
                        </TouchableOpacity>
                        <H1 className="text-gray-900 dark:text-white text-2xl font-outfit-bold">My Favorites</H1>
                    </View>
                    <TouchableOpacity
                        onPress={handleShare}
                        className="w-12 h-12 rounded-2xl bg-primary/10 items-center justify-center border border-primary/10 shadow-sm shadow-primary/10"
                    >
                        <Share2 {...{ size: 20, color: "#E8305E" } as any} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <SafeScrollView className="px-0">
                {favoriteShops.length > 0 ? (
                    <View className="px-6 pb-40 pt-4">
                        <View className="mb-8 bg-white dark:bg-gray-900/50 p-6 rounded-[32px] border border-gray-50 dark:border-gray-800 shadow-2xl shadow-black/5 dark:shadow-black/20">
                            <View className="flex-row items-center gap-3">
                                <View className="w-10 h-10 bg-primary/10 rounded-xl items-center justify-center">
                                    <Heart size={20} color="#E8305E" fill="#E8305E" />
                                </View>
                                <View>
                                    <BodyText className="text-gray-900 dark:text-white font-outfit-bold text-lg">Saved Wishlist</BodyText>
                                    <SmallText className="text-gray-400 dark:text-gray-500 font-outfit-medium">You have {favoriteShops.length} stores saved</SmallText>
                                </View>
                            </View>
                        </View>

                        {favoriteShops.map((shop) => (
                            <ShopCard
                                key={shop.id}
                                shop={shop}
                                onPress={() => router.push(`/shop/${shop.id}`)}
                                onFavoritePress={() => toggleFavorite(shop.id)}
                            />
                        ))}
                    </View>
                ) : (
                    <View className="flex-1 items-center justify-center pt-32 px-10">
                        <View className="w-28 h-28 bg-white dark:bg-gray-800 rounded-[40px] items-center justify-center mb-8 border border-gray-50 dark:border-gray-700 shadow-xl shadow-black/2 dark:shadow-black/20">
                            <Heart {...{ size: 52, color: colorScheme === 'dark' ? "#475569" : "#94A3B8" } as any} />
                        </View>
                        <H2 className="text-gray-900 dark:text-white text-2xl font-outfit-bold text-center">No Favorites Yet</H2>
                        <BodyText className="text-gray-500 dark:text-gray-400 text-center mt-3 font-outfit-medium text-lg px-4">
                            Explore shops and tap the heart icon to save them to your wishlist.
                        </BodyText>
                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)')}
                            className="mt-12 bg-primary px-10 py-5 rounded-[28px] shadow-2xl shadow-primary/30"
                        >
                            <BodyText className="text-white font-outfit-bold text-lg">Explore Now</BodyText>
                        </TouchableOpacity>
                    </View>
                )}
            </SafeScrollView>
        </BackgroundGradient>
    );
}
