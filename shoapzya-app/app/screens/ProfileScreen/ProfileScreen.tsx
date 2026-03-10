import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
    Bell,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    Headset,
    LogOut,
    Settings,
    Shield,
    ShoppingBag,
    Star,
    User,
    Moon,
    Sun,
    Users
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Switch, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundGradient, SafeScrollView, Section } from '@/components/shopzy/Layout';
import { BodyText, H1, H2, SmallText } from '@/components/shopzy/Typography';
import { useTheme } from '@/context/ThemeContext';
import { storage } from '@/utils/storage';

export default function ProfileScreen() {
    const router = useRouter();
    const { colorScheme, toggleTheme } = useTheme();
    const [phone, setPhone] = useState<string | null>(null);

    useEffect(() => {
        const getPhone = async () => {
            const storedPhone = await storage.getItem('user_phone');
            setPhone(storedPhone);
        };
        getPhone();
    }, []);

    const handleLogout = async () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        await storage.clear();
                        router.replace('/');
                    }
                }
            ]
        );
    };

    const ProfileItem = ({ icon: Icon, title, subtitle, onPress, color = "#E8305E", rightElement }: any) => (
        <TouchableOpacity
            onPress={onPress}
            disabled={!onPress}
            className="flex-row items-center justify-between py-5 border-b border-gray-100 dark:border-gray-800 last:border-b-0"
        >
            <View className="flex-row items-center gap-4">
                <View className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 items-center justify-center border border-gray-100 dark:border-gray-700 shadow-sm">
                    <Icon size={22} color={color} />
                </View>
                <View>
                    <BodyText className="text-gray-900 dark:text-white font-outfit-bold text-base">{title}</BodyText>
                    {subtitle && <SmallText className="text-gray-400 text-xs mt-0.5">{subtitle}</SmallText>}
                </View>
            </View>
            {rightElement || <ChevronRight size={18} color="#CBD5E1" />}
        </TouchableOpacity>
    );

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
                        <H1 className="text-gray-900 dark:text-white text-2xl font-outfit-bold">Profile</H1>
                    </View>
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 items-center justify-center border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <Settings {...{ size: 20, color: colorScheme === 'dark' ? "white" : "#1E293B" } as any} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <SafeScrollView className="px-0">
                {/* Profile Header */}
                <Section className="items-center py-10">
                    <View className="relative">
                        <View className="w-32 h-32 rounded-[48px] overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl shadow-primary/20">
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop' }}
                                className="w-full h-full"
                            />
                        </View>
                        <View className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-2xl items-center justify-center border-4 border-white dark:border-gray-800">
                            <User size={18} color="white" />
                        </View>
                    </View>
                    <H2 className="text-gray-900 dark:text-white text-2xl mt-5 font-outfit-bold">Harshil Gajipara</H2>
                    <View className="flex-row items-center gap-2 mt-1 px-3 py-1 bg-primary/5 rounded-full">
                        <BodyText className="text-primary font-outfit-bold text-sm">+91 {phone || '9876543210'}</BodyText>
                    </View>
                </Section>

                {/* Participation */}
                <Section className="px-6 gap-4">
                    <H2 className="text-gray-400 text-xs uppercase tracking-[3px] font-outfit-bold mb-1 ml-1">Participation</H2>
                    <View className="bg-white dark:bg-gray-900/50 rounded-[40px] p-2 border border-gray-50 dark:border-gray-800 shadow-2xl shadow-black/5">
                        <View className="px-4">
                            <ProfileItem icon={ShoppingBag} title="My Orders" subtitle="Track your ongoing & past orders" onPress={() => { }} />
                            <ProfileItem icon={Star} title="My Reviews" subtitle="Stores you have rated" onPress={() => { }} />
                            <ProfileItem icon={Users} title="Refer & Earn" subtitle="Invite friends and get rewards" onPress={() => { }} color="#10B981" />
                            <ProfileItem icon={CreditCard} title="Payments" subtitle="Manage your saved cards" onPress={() => { }} color="#3B82F6" />
                        </View>
                    </View>
                </Section>

                {/* App Preferences */}
                <Section className="px-6 gap-4 mt-8">
                    <H2 className="text-gray-400 text-xs uppercase tracking-[3px] font-outfit-bold mb-1 ml-1">App Preferences</H2>
                    <View className="bg-white dark:bg-gray-900/50 rounded-[40px] p-2 border border-gray-50 dark:border-gray-800 shadow-2xl shadow-black/5">
                        <View className="px-4">
                            <ProfileItem
                                icon={colorScheme === 'dark' ? Moon : Sun}
                                title="Dark Mode"
                                subtitle="Enjoy a more comfortable viewing"
                                color={colorScheme === 'dark' ? "#94A3B8" : "#F59E0B"}
                                rightElement={
                                    <Switch
                                        value={colorScheme === 'dark'}
                                        onValueChange={toggleTheme}
                                        trackColor={{ false: "#CBD5E1", true: "#E8305E" }}
                                        thumbColor="#FFFFFF"
                                    />
                                }
                            />
                        </View>
                    </View>
                </Section>

                {/* Management Tools */}
                <Section className="px-6 gap-4 mt-8">
                    <H2 className="text-gray-400 text-xs uppercase tracking-[3px] font-outfit-bold mb-1 ml-1">Account Management</H2>
                    <View className="bg-white dark:bg-gray-900/50 rounded-[40px] p-2 border border-gray-50 dark:border-gray-800 shadow-2xl shadow-black/5">
                        <View className="px-4">
                            <ProfileItem icon={Settings} title="General Settings" onPress={() => { }} color="#9B30FF" />
                            <ProfileItem icon={Bell} title="Notifications" onPress={() => { }} color="#F59E0B" />
                            <ProfileItem icon={Shield} title="Privacy & Security" onPress={() => { }} color="#EC4899" />
                            <ProfileItem icon={Headset} title="Help Support" onPress={() => { }} color="#06B6D4" />
                        </View>
                    </View>
                </Section>

                {/* Logout */}
                <Section className="px-6 pb-40 mt-10">
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="flex-row items-center justify-center gap-3 bg-red-50 dark:bg-red-500/10 py-5 rounded-[28px] border border-red-100 dark:border-red-500/20"
                    >
                        <LogOut size={20} color="#EF4444" />
                        <BodyText className="text-red-500 font-outfit-bold text-lg">Logout Account</BodyText>
                    </TouchableOpacity>
                    <SmallText className="text-center text-gray-400 mt-8 font-outfit-medium tracking-widest uppercase text-[10px]">ShopZy Mobile • Version 1.0.0</SmallText>
                </Section>
            </SafeScrollView>
        </BackgroundGradient>
    );
}
