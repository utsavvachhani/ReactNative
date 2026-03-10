import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronDown, ShoppingBag } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CTAButton, LanguageButton } from '../../../components/shopzy/Buttons';
import { BodyText, H1, H2, LinkText, SmallText } from '../../../components/shopzy/Typography';
import { useLanguage } from '../../../context/LanguageContext';
import { storage } from '../../../utils/storage';

export default function WelcomeScreen() {
    const router = useRouter();
    const { selectedLanguage, changeLanguage, t } = useLanguage();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));

        const checkUser = async () => {
            try {
                const storedNumber = await storage.getItem('user_phone');
                if (storedNumber && storedNumber.length === 10) {
                    router.replace('/(tabs)');
                    return;
                }
            } catch (error) {
                console.error('Error checking stored user:', error);
            } finally {
                setIsLoading(false);
            }
        };
        checkUser();

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    const handleContinue = async () => {
        if (phoneNumber.length === 10) {
            try {
                await storage.setItem('user_phone', phoneNumber);
                router.replace('/(tabs)');
            } catch (error) {
                console.error('Error saving phone number:', error);
            }
        }
    };

    if (isLoading) {
        return <View className="flex-1 bg-white items-center justify-center">
            <Text className="font-outfit-medium text-gray-500">Loading...</Text>
        </View>;
    }

    return (
        <View className="flex-1 bg-white">
            <StatusBar style="dark" />

            <View className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
            <View className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full -ml-40 -mb-40" />

            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        className="flex-1"
                    >
                        <View className="flex-1 px-6">
                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{ flexGrow: 1 }}
                                keyboardShouldPersistTaps="handled"
                            >
                                {/* Conditionally hide image grid on keyboard */}
                                {!isKeyboardVisible && (
                                    <View className="flex-row gap-4 h-56 mt-4">
                                        <View className="flex-[1.2] rounded-[40px] overflow-hidden bg-gray-100 shadow-2xl shadow-black/10">
                                            <Image
                                                source={{ uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop' }}
                                                className="w-full h-full"
                                                resizeMode="cover"
                                            />
                                        </View>
                                        <View className="flex-1 gap-4 justify-between">
                                            <View className="flex-1 rounded-[40px] overflow-hidden bg-gray-100 shadow-xl shadow-black/5">
                                                <Image
                                                    source={{ uri: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop' }}
                                                    className="w-full h-full"
                                                    resizeMode="cover"
                                                />
                                            </View>
                                            <View className="h-20 w-20 self-end bg-primary rounded-[24px] items-center justify-center shadow-2xl shadow-primary/40 rotate-12">
                                                <ShoppingBag {...{ color: "white", size: 36 } as any} />
                                            </View>
                                        </View>
                                    </View>
                                )}

                                {/* Branding */}
                                <View className={`items-center ${isKeyboardVisible ? 'py-4 mt-8' : 'py-8'}`}>
                                    <H1 className={`${isKeyboardVisible ? 'text-4xl' : 'text-6xl'} font-outfit-bold text-gray-900 tracking-tighter`}>ShopZy</H1>
                                    <View className="h-1.5 w-12 bg-primary rounded-full mt-1" />
                                    {!isKeyboardVisible && (
                                        <BodyText className="text-gray-500 text-center px-6 mt-4 font-outfit-medium text-lg leading-7">
                                            {t('appSubtitle')}
                                        </BodyText>
                                    )}
                                </View>

                                {/* Form Content */}
                                <View className={`gap-8 flex-1 ${isKeyboardVisible ? 'mt-4' : 'justify-center -mt-4'}`}>
                                    {/* Language Selection */}
                                    <View className="gap-4">
                                        <View className="flex-row items-center gap-2 px-1">
                                            <View className="w-1.5 h-4 bg-primary rounded-full" />
                                            <SmallText {...{ className: "text-gray-400 font-outfit-bold tracking-[2px] text-xs uppercase" } as any}>{t('selectLanguage')}</SmallText>
                                        </View>
                                        <View className="flex-row gap-3">
                                            {(['English', 'Hindi', 'Gujarati'] as const).map((lang) => (
                                                <View key={lang} className="flex-1">
                                                    <LanguageButton
                                                        label={lang === 'Hindi' ? 'हिंदी' : lang === 'Gujarati' ? 'ગુજરાતી' : lang}
                                                        isActive={selectedLanguage === lang}
                                                        onPress={() => changeLanguage(lang)}
                                                    />
                                                </View>
                                            ))}
                                        </View>
                                    </View>

                                    {/* Phone Input */}
                                    <View className="gap-4">
                                        <View className="flex-row items-center gap-2 px-1">
                                            <View className="w-1.5 h-4 bg-primary rounded-full" />
                                            <H2 className="text-base text-gray-900 font-outfit-bold">{t('enterMobileNumber')}</H2>
                                        </View>
                                        <View className="flex-row items-center bg-white h-20 rounded-[28px] border border-gray-100 shadow-2xl shadow-black/5 px-6">
                                            <View className="flex-row items-center gap-2 pr-4 border-r border-gray-100">
                                                <BodyText className="font-outfit-bold text-gray-900 text-lg">IN</BodyText>
                                                <BodyText className="font-outfit-bold text-gray-900 text-lg">+91</BodyText>
                                                <ChevronDown {...{ color: "#E8305E", size: 18 } as any} />
                                            </View>
                                            <TextInput
                                                className="flex-1 h-full px-5 text-2xl font-outfit-medium text-gray-900"
                                                placeholder="98765 43210"
                                                placeholderTextColor="#CBD5E1"
                                                keyboardType="phone-pad"
                                                maxLength={10}
                                                value={phoneNumber}
                                                onChangeText={(text) => {
                                                    setPhoneNumber(text);
                                                    if (text.length === 10) Keyboard.dismiss();
                                                }}
                                            />
                                        </View>
                                    </View>
                                </View>

                                {/* Bottom Actions */}
                                <View className={`pb-8 gap-6 ${isKeyboardVisible ? 'mt-8' : 'mt-auto'}`}>
                                    <CTAButton
                                        text={t('continue')}
                                        onPress={handleContinue}
                                        disabled={phoneNumber.length !== 10}
                                        className={`${phoneNumber.length === 10 ? 'opacity-100' : 'opacity-60'} shadow-2xl`}
                                    />

                                    <View className="items-center px-4">
                                        <SmallText className="text-center text-gray-400 text-[11px] leading-5 font-outfit-medium">
                                            {t('termsAndPrivacy').split('Terms of Service').shift()}
                                            <LinkText className="text-primary font-outfit-bold underline text-[11px]">Terms of Service</LinkText>
                                            {' & '}
                                            <LinkText className="text-primary font-outfit-bold underline text-[11px]">Privacy Policy</LinkText>
                                        </SmallText>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </TouchableWithoutFeedback>
        </View>
    );
}
