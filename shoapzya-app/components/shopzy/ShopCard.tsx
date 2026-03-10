/// <reference types="nativewind/types" />
import { ChevronRight, Heart, MapPin, Star, Tag } from 'lucide-react-native';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { H2, SmallText } from './Typography';

export interface ShopData {
    id: string;
    name: string;
    category: string;
    subcategory?: string;
    rating: number;
    distance: string;
    image: string;
    thumbnails?: string[];
    isFavorite: boolean;
    offer?: string;
    offerType?: string;
}

export const ShopCard = ({ shop, onPress, onFavoritePress }: { shop: ShopData, onPress: () => void, onFavoritePress?: () => void }) => (
    <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className="bg-white dark:bg-gray-900/50 rounded-[28px] overflow-hidden mb-5 border border-gray-50 dark:border-gray-800 shadow-lg shadow-black/5 dark:shadow-black/20"
    >
        {/* Main Image Section */}
        <View className="relative h-52 w-full">
            <Image
                source={{ uri: shop.image }}
                className="w-full h-full"
                resizeMode="cover"
            />

            {/* Favorite Button */}
            <TouchableOpacity
                onPress={onFavoritePress}
                className="absolute top-4 right-4 w-9 h-9 bg-black/40 rounded-full items-center justify-center backdrop-blur-md border border-white/20"
            >
                <Heart {...{ size: 18, color: "white", fill: shop.isFavorite ? "white" : "transparent" } as any} />
            </TouchableOpacity>

            {/* Offer Badge */}
            {shop.offer && (
                <View className="absolute top-4 left-4 bg-primary/90 px-2.5 py-1.5 rounded-xl flex-row items-center gap-1.5">
                    <Tag {...{ size: 12, color: "white" } as any} />
                    <Text className="text-white font-outfit-bold text-[10px] uppercase tracking-wide">{shop.offer}</Text>
                </View>
            )}
        </View>

        {/* Content Section */}
        <View className="p-4">
            <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                    <H2 className="text-lg text-gray-900 dark:text-white font-outfit-bold mb-0">{shop.name}</H2>
                    <SmallText className="text-gray-500 font-outfit-medium">
                        {shop.category}
                    </SmallText>
                </View>
                <View className="flex-row items-center bg-[#10b981]/10 px-2 py-1 rounded-lg gap-1 border border-[#10b981]/20">
                    <Star {...{ size: 12, color: "#10B981", fill: "#10B981" } as any} />
                    <Text className="text-[#10b981] font-outfit-bold text-xs">{shop.rating}</Text>
                </View>
            </View>

            <View className="h-px bg-gray-100 dark:bg-gray-800/60 my-3" />

            <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-1.5">
                    <MapPin {...{ size: 14, color: "#E8305E" } as any} />
                    <SmallText className="text-gray-400 dark:text-gray-500 font-outfit-medium">{shop.distance}</SmallText>
                </View>

                <TouchableOpacity
                    onPress={onPress}
                    className="flex-row items-center bg-primary px-4 py-2.5 rounded-xl gap-1.5 shadow-md shadow-primary/20"
                >
                    <Text className="text-white font-outfit-bold text-xs">Details</Text>
                    <ChevronRight {...{ size: 16, color: "white" } as any} />
                </TouchableOpacity>
            </View>
        </View>
    </TouchableOpacity>
);
