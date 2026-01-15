import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../../constants/api';
import { GitHubUser } from '../../constants/types';
import { useBookmarks } from '../../context/BookmarkContext';

export default function UserDetails() {
    const { username } = useLocalSearchParams();
    const [user, setUser] = useState<GitHubUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(`${API_URL}/${username}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch user details');
                }
                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        if (username) {
            fetchUser();
        }
    }, [username]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#60A5FA" />
            </View>
        );
    }

    if (error || !user) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{error || 'User not found'}</Text>
            </View>
        );
    }

    const bookmarked = isBookmarked(user.id);

    const toggleBookmark = () => {
        if (bookmarked) {
            removeBookmark(user.id);
        } else {
            addBookmark(user);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
                <Text style={styles.name}>{user.name || user.login}</Text>
                <Text style={styles.login}>@{user.login}</Text>

                <TouchableOpacity onPress={toggleBookmark} style={styles.bookmarkButton}>
                    <Ionicons
                        name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                        size={24}
                        color={bookmarked ? '#F59E0B' : '#64748B'}
                    />
                    <Text style={styles.bookmarkText}>
                        {bookmarked ? 'Bookmarked' : 'Add to Bookmarks'}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.stats}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.public_repos}</Text>
                    <Text style={styles.statLabel}>Repos</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.followers}</Text>
                    <Text style={styles.statLabel}>Followers</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.following}</Text>
                    <Text style={styles.statLabel}>Following</Text>
                </View>
            </View>

            <View style={styles.details}>
                {user.company && (
                    <View style={styles.detailItem}>
                        <Ionicons name="business" size={20} color="#94A3B8" />
                        <Text style={styles.detailText}>{user.company}</Text>
                    </View>
                )}
                {user.location && (
                    <View style={styles.detailItem}>
                        <Ionicons name="location" size={20} color="#94A3B8" />
                        <Text style={styles.detailText}>{user.location}</Text>
                    </View>
                )}
                {user.blog && (
                    <View style={styles.detailItem}>
                        <Ionicons name="link" size={20} color="#94A3B8" />
                        <Text style={styles.detailText}>{user.blog}</Text>
                    </View>
                )}
                {user.bio && (
                    <View style={styles.bioContainer}>
                        <Text style={styles.bioHeader}>Bio</Text>
                        <Text style={styles.bioText}>{user.bio}</Text>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Deep dark background
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F172A',
    },
    header: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#1E293B', // Card background
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 16,
        borderWidth: 3,
        borderColor: '#60A5FA', // Accent border
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#E5E7EB', // Light text
        marginBottom: 4,
    },
    login: {
        fontSize: 18,
        color: '#94A3B8', // Secondary text
        marginBottom: 16,
    },
    bookmarkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 20,
        backgroundColor: '#334155', // Dark button background
        borderWidth: 1,
        borderColor: '#475569',
    },
    bookmarkText: {
        marginLeft: 8,
        fontSize: 16,
        color: '#E5E7EB', // Light text
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
        backgroundColor: '#1E293B',
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#60A5FA', // Accent color for numbers
    },
    statLabel: {
        fontSize: 14,
        color: '#94A3B8', // Secondary text
    },
    details: {
        padding: 20,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        backgroundColor: '#1E293B',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    detailText: {
        marginLeft: 10,
        fontSize: 16,
        color: '#E5E7EB', // Light text
    },
    bioContainer: {
        marginTop: 10,
        backgroundColor: '#1E293B',
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    bioHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#60A5FA', // Accent color
    },
    bioText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#94A3B8', // Secondary text
    },
    errorText: {
        color: '#EF4444', // Modern red
        fontSize: 16,
    },
});
