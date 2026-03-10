import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronDown, MapPin, Search, ShoppingBag } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGradient, SafeScrollView, Section } from '@/components/shopzy/Layout';
import { ShopCard } from '@/components/shopzy/ShopCard';
import { BodyText, H2, LinkText, SmallText, H1 } from '@/components/shopzy/Typography';
import { DUMMY_SHOPS } from '@/constants/dummyData';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';
import { storage } from '@/utils/storage';

export default function HomeScreen() {
    const router = useRouter();
    const { colorScheme } = useTheme();
    const { favorites, toggleFavorite } = useFavorites();
    const [activeCategory, setActiveCategory] = useState('open-now');
    const [searchQuery, setSearchQuery] = useState('');
    const { t } = useLanguage();

    const translatedFilters = [
        { id: 'open-now', label: t('openNow'), icon: 'storefront' as keyof typeof MaterialIcons.glyphMap },
        { id: 'traditional', label: t('traditional'), icon: 'checkroom' as keyof typeof MaterialIcons.glyphMap },
        { id: 'western', label: t('western'), icon: 'category' as keyof typeof MaterialIcons.glyphMap },
        { id: 'max-discount', label: t('maxDiscount'), icon: 'local-offer' as keyof typeof MaterialIcons.glyphMap },
        { id: 'nearest', label: t('nearest'), icon: 'near-me' as keyof typeof MaterialIcons.glyphMap },
        { id: 'trending', label: t('trending'), icon: 'local-fire-department' as keyof typeof MaterialIcons.glyphMap },
        { id: 'new-stock', label: t('newStock'), icon: 'auto-awesome' as keyof typeof MaterialIcons.glyphMap, iconColor: '#D4AF37' },
    ];

    const filteredShops = DUMMY_SHOPS.filter(shop => {
        const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            shop.category.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        if (activeCategory === 'open-now') return true;
        if (activeCategory === 'traditional') return shop.category === 'Traditional Wear';
        if (activeCategory === 'western') return shop.category === 'Western & Casual';
        if (activeCategory === 'max-discount') return !!shop.offer;

        return true;
    });

    const displayShops = filteredShops.map(shop => ({
        id: shop.id.toString(),
        name: shop.name,
        category: shop.category,
        subcategory: shop.subcategory,
        rating: shop.rating,
        distance: `${shop.distance} km away`,
        image: shop.mainImage,
        thumbnails: shop.thumbnails,
        isFavorite: favorites.includes(shop.id.toString()),
        offer: shop.offer,
        offerType: shop.offerType
    }));

    return (
        <BackgroundGradient>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Decorative Overlays (Welcome Screen Style) */}
            <View className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
            <View className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full -ml-40 -mb-40" />

            <SafeAreaView edges={['top']} className="z-10">
                {/* Header */}
                <View className="px-6 py-4 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                        <View className="w-14 h-14 bg-white dark:bg-gray-800 rounded-[22px] items-center justify-center border border-primary/5 dark:border-gray-700 shadow-2xl shadow-primary/10">
                            <MapPin {...{ size: 24, color: "#E8305E", fill: "#E8305E" } as any} />
                        </View>
                        <View>
                            <View className="flex-row items-center gap-1.5">
                                <SmallText className="text-gray-400 font-outfit-bold uppercase tracking-[2px] text-[10px]">{t('location')}</SmallText>
                                <View className="w-1 h-1 bg-primary rounded-full" />
                            </View>
                            <TouchableOpacity className="flex-row items-center gap-1 mt-0.5">
                                <H2 className="text-gray-900 dark:text-white text-xl font-outfit-bold">Mota Varachha</H2>
                                <ChevronDown {...{ size: 18, color: "#E8305E" } as any} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => router.push('/(tabs)/profile')}
                    >
                        <View className="w-14 h-14 rounded-[22px] overflow-hidden border-2 border-white dark:border-gray-800 shadow-xl shadow-black/5">
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop' }}
                                className="w-full h-full"
                            />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View className="px-6 py-3">
                    <View className="flex-row items-center bg-white dark:bg-gray-800 h-16 rounded-[24px] px-5 border border-gray-100 dark:border-gray-700 shadow-2xl shadow-black/2">
                        <Search {...{ size: 22, color: "#E8305E" } as any} />
                        <TextInput
                            className="flex-1 h-full px-4 text-lg font-outfit-medium text-gray-900 dark:text-white"
                            placeholder={t('searchPlaceholder')}
                            placeholderTextColor={colorScheme === 'dark' ? "#64748B" : "#CBD5E1"}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                </View>
            </SafeAreaView>

            <SafeScrollView className="px-0">
                {/* Categories / Filters */}
                <Section className="py-6">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 24, gap: 14 }}
                    >
                        {translatedFilters.map((cat) => (
                            <TouchableOpacity
                                key={cat.id}
                                activeOpacity={0.9}
                                onPress={() => setActiveCategory(cat.id)}
                                className={`flex-row items-center px-6 py-4 rounded-[22px] border ${activeCategory === cat.id
                                    ? 'bg-primary border-primary shadow-xl shadow-primary/30'
                                    : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 shadow-sm'
                                    }`}
                            >
                                <MaterialIcons
                                    name={cat.icon}
                                    size={20}
                                    color={activeCategory === cat.id ? "white" : (cat.id === 'new-stock' ? '#D4AF37' : "#E8305E")}
                                />
                                <BodyText
                                    className={`font-outfit-bold ml-2.5 text-base ${activeCategory === cat.id ? 'text-white' : 'text-gray-900 dark:text-white'}`}
                                >
                                    {cat.label}
                                </BodyText>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </Section>

                {/* Featured Section */}
                {activeCategory === 'open-now' && searchQuery === '' && (
                    <Section className="px-0 gap-4 mb-4">
                        <View className="px-6 flex-row justify-between items-end">
                            <View>
                                <SmallText className="text-primary font-outfit-bold tracking-[2px] uppercase text-[10px] mb-1">Pick of the week</SmallText>
                                <H2 className="text-gray-900 text-2xl font-outfit-bold">Featured Stores</H2>
                            </View>
                            <TouchableOpacity>
                                <LinkText className="font-outfit-bold text-sm">See All</LinkText>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 20 }}>
                            {displayShops.slice(0, 3).map((shop) => (
                                <TouchableOpacity
                                    key={`featured-${shop.id}`}
                                    activeOpacity={0.9}
                                    onPress={() => router.push(`/shop/${shop.id}`)}
                                    className="w-72 h-44 rounded-[32px] overflow-hidden relative border border-gray-100 shadow-xl shadow-black/5"
                                >
                                    <Image source={{ uri: shop.image }} className="w-full h-full" />
                                    <View className="absolute inset-0 bg-black/30" />
                                    <View className="absolute bottom-5 left-5 right-5">
                                        <View className="bg-primary/90 self-start px-2 py-1 rounded-lg mb-2">
                                            <SmallText className="text-white font-outfit-bold text-[10px] uppercase">Exclusive</SmallText>
                                        </View>
                                        <H2 className="text-white text-lg font-outfit-bold mb-0">{shop.name}</H2>
                                        <SmallText className="text-white/80 font-outfit-medium">{shop.category}</SmallText>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </Section>
                )}

                {/* Shop List */}
                <View className="px-6 pb-40">
                    <View className="flex-row items-center gap-2 mb-6">
                        <View className="w-1.5 h-6 bg-primary rounded-full" />
                        <H2 className="text-gray-900 text-xl font-outfit-bold">
                            {searchQuery ? 'Search Results' : (activeCategory === 'open-now' ? 'All Nearby Stores' : `${translatedFilters.find(f => f.id === activeCategory)?.label} Stores`)}
                        </H2>
                    </View>

                    {displayShops.length > 0 ? (
                        displayShops.map((shop) => (
                            <ShopCard
                                key={shop.id}
                                shop={shop}
                                onPress={() => router.push(`/shop/${shop.id}`)}
                                onFavoritePress={() => toggleFavorite(shop.id)}
                            />
                        ))
                    ) : (
                        <View className="py-20 items-center justify-center bg-white rounded-[32px] border border-dashed border-gray-200">
                            <View className="w-16 h-16 bg-gray-50 rounded-full items-center justify-center mb-4">
                                <Search {...{ size: 24, color: "#CBD5E1" } as any} />
                            </View>
                            <BodyText className="text-gray-400 font-outfit-bold">No shops found</BodyText>
                            <SmallText className="text-gray-400 mt-1">Try a different search or category</SmallText>
                        </View>
                    )}
                </View>
            </SafeScrollView>
        </BackgroundGradient>
    );
}
