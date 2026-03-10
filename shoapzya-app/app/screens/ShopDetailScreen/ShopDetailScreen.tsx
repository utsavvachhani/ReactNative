import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, Clock, ExternalLink, Heart, MapPin, MessageSquare, Phone, Share2, Star, Tag } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Share, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGradient, SafeScrollView, Section } from '@/components/shopzy/Layout';
import { BodyText, H1, H2, SmallText } from '@/components/shopzy/Typography';
import { DUMMY_SHOPS } from '@/constants/dummyData';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';

export default function ShopDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [shop, setShop] = useState<any>(null);
    const { colorScheme } = useTheme();
    const { toggleFavorite, isFavorite: checkFavoriteGlobal } = useFavorites();
    const isDark = colorScheme === 'dark';

    useEffect(() => {
        const foundShop = DUMMY_SHOPS.find(s => s.id.toString() === id);
        if (foundShop) {
            setShop(foundShop);
        }
    }, [id]);

    const handleToggleFavorite = async () => {
        if (!shop) return;
        await toggleFavorite(shop.id.toString());
    };

    const handleShare = async () => {
        if (!shop) return;
        try {
            await Share.share({
                message: `Check out ${shop.name} on ShopZy! Discover the best fashion at ${shop.distance}km away.`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    if (!shop) return null;

    return (
        <View className="flex-1 bg-white dark:bg-gray-950">
            <StatusBar style="light" />

            {/* Header / Image Section */}
            <View className="relative h-[48vh] w-full">
                <Image
                    source={{ uri: shop.mainImage }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/30" />

                <SafeAreaView className="absolute top-0 left-0 right-0 flex-row justify-between px-6 py-4">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="w-12 h-12 bg-black/40 rounded-2xl items-center justify-center border border-white/20 backdrop-blur-md"
                    >
                        <ChevronLeft {...{ size: 28, color: "white" } as any} />
                    </TouchableOpacity>
                    <View className="flex-row gap-3">
                        <TouchableOpacity
                            onPress={handleShare}
                            className="w-12 h-12 bg-black/40 rounded-2xl items-center justify-center border border-white/20 backdrop-blur-md"
                        >
                            <Share2 {...{ size: 22, color: "white" } as any} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleToggleFavorite}
                            className="w-12 h-12 bg-black/40 rounded-2xl items-center justify-center border border-white/20 backdrop-blur-md"
                        >
                            <Heart {...{ size: 22, color: checkFavoriteGlobal(shop.id.toString()) ? "#E8305E" : "white", fill: checkFavoriteGlobal(shop.id.toString()) ? "#E8305E" : "transparent" } as any} />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>

                {/* Overlapping Info Card Header */}
                <View className="absolute -bottom-10 left-6 right-6 bg-white dark:bg-gray-900 rounded-[40px] p-8 shadow-2xl shadow-black/10 border border-gray-50 dark:border-gray-800">
                    <View className="flex-row justify-between items-start">
                        <View className="flex-1">
                            <SmallText className="text-primary font-outfit-bold uppercase tracking-[3px] text-[10px] mb-2">{shop.category}</SmallText>
                            <H1 className="text-3xl text-gray-900 dark:text-white leading-9 font-outfit-bold">{shop.name}</H1>
                        </View>
                        <View className="bg-green-50 dark:bg-green-500/10 px-4 py-2 rounded-2xl flex-row items-center gap-1.5 border border-green-100 dark:border-green-500/20">
                            <Star {...{ size: 16, color: "#10B981", fill: "#10B981" } as any} />
                            <BodyText className="text-green-600 dark:text-green-400 font-outfit-bold text-base">{shop.rating}</BodyText>
                        </View>
                    </View>
                </View>
            </View>

            <SafeScrollView className="mt-14 px-0">
                <Section className="px-6 py-6 gap-8">
                    {/* Basic Info Row */}
                    <View className="flex-row items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800">
                        <View className="flex-row items-center gap-3">
                            <View className="w-10 h-10 bg-primary/5 dark:bg-primary/10 rounded-full items-center justify-center">
                                <MapPin {...{ size: 20, color: "#E8305E" } as any} />
                            </View>
                            <BodyText className="text-gray-500 dark:text-gray-400 font-outfit-medium">{shop.distance} km away</BodyText>
                        </View>
                        <View className="flex-row items-center gap-3">
                            <View className="w-10 h-10 bg-green-50 dark:bg-green-500/10 rounded-full items-center justify-center">
                                <Clock {...{ size: 20, color: "#10B981" } as any} />
                            </View>
                            <BodyText className="text-gray-500 dark:text-gray-400 font-outfit-medium">Open Now</BodyText>
                        </View>
                    </View>

                    {/* Offer Section */}
                    {shop.offer && (
                        <View className="bg-primary/5 dark:bg-primary/10 p-6 rounded-[32px] border border-primary/10 dark:border-primary/20 flex-row items-center gap-4">
                            <View className="w-14 h-14 bg-white dark:bg-gray-800 rounded-[20px] items-center justify-center shadow-sm dark:shadow-black/20">
                                <Tag {...{ size: 24, color: "#E8305E" } as any} />
                            </View>
                            <View className="flex-1">
                                <H2 className="text-primary text-lg font-outfit-bold m-0">Special Offer</H2>
                                <BodyText className="text-gray-600 dark:text-gray-300 font-outfit-medium text-base">{shop.offer}</BodyText>
                            </View>
                        </View>
                    )}

                    {/* About Section */}
                    <View className="gap-3">
                        <H2 className="text-2xl text-gray-900 dark:text-white font-outfit-bold">About the Store</H2>
                        <BodyText className="text-gray-500 dark:text-gray-400 leading-7 font-outfit-medium text-base">
                            Experience the finest collection of {shop.subcategory || 'fashion items'} at {shop.name}. We pride ourselves on quality and trending styles that fit your lifestyle. Visit us for an exclusive in-store experience.
                        </BodyText>
                    </View>

                    {/* Gallery / Thumbnails */}
                    <View className="gap-5">
                        <H2 className="text-2xl text-gray-900 dark:text-white font-outfit-bold">Store Gallery</H2>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
                            <View className="flex-row gap-4 mb-4">
                                {shop.thumbnails?.map((thumb: string, idx: number) => (
                                    <TouchableOpacity key={idx} activeOpacity={0.9} className="w-40 h-40 rounded-[32px] overflow-hidden bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <Image source={{ uri: thumb }} className="w-full h-full" />
                                    </TouchableOpacity>
                                ))}
                                <TouchableOpacity className="w-40 h-40 rounded-[32px] bg-white dark:bg-gray-800 items-center justify-center border border-dashed border-gray-300 dark:border-gray-700">
                                    <SmallText className="text-gray-400 font-outfit-bold">View More</SmallText>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>

                    {/* Actions */}
                    <View className="gap-4 mt-4 pb-20">
                        <View className="flex-row gap-4">
                            <TouchableOpacity className="flex-1 bg-primary h-20 rounded-[28px] flex-row items-center justify-center gap-3 shadow-2xl shadow-primary/30">
                                <Phone {...{ size: 22, color: "white" } as any} />
                                <BodyText className="text-white font-outfit-bold text-lg">Contact Shop</BodyText>
                            </TouchableOpacity>
                            <TouchableOpacity className="w-20 h-20 bg-gray-900 dark:bg-gray-800 rounded-[28px] items-center justify-center shadow-2xl shadow-black/20">
                                <MessageSquare {...{ size: 24, color: "white" } as any} />
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 h-20 rounded-[28px] flex-row items-center justify-center gap-3 shadow-sm">
                            <ExternalLink {...{ size: 22, color: isDark ? "white" : "#1E293B" } as any} />
                            <BodyText className="text-gray-900 dark:text-white font-outfit-bold text-lg">Visit Online Store</BodyText>
                        </TouchableOpacity>
                    </View>
                </Section>
            </SafeScrollView>

            {/* Subtle Gradient Overlays */}
            <View className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 pointer-events-none" />
        </View>
    );
}
