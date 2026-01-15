import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GitHubUser } from '../constants/types';
import { useBookmarks } from '../context/BookmarkContext';

interface UserCardProps {
    user: GitHubUser;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
    const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
    const bookmarked = isBookmarked(user.id);

    const toggleBookmark = () => {
        if (bookmarked) {
            removeBookmark(user.id);
        } else {
            addBookmark(user);
        }
    };

    return (
        <View style={styles.card}>
            <Link href={`/user/${user.login}`} asChild>
                <TouchableOpacity style={styles.contentContainer}>
                    <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
                    <View style={styles.info}>
                        <Text style={styles.username}>{user.login}</Text>
                        <Text style={styles.id}>ID: {user.id}</Text>
                    </View>
                </TouchableOpacity>
            </Link>
            <TouchableOpacity onPress={toggleBookmark} style={styles.bookmarkButton}>
                <Ionicons
                    name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={24}
                    color={bookmarked ? '#F59E0B' : '#64748B'}
                />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E293B', // Dark card background
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#334155', // Subtle border
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
        borderWidth: 2,
        borderColor: '#334155', // Avatar border
    },
    info: {
        flex: 1,
    },
    username: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#E5E7EB', // Light text
    },
    id: {
        fontSize: 12,
        color: '#94A3B8', // Secondary text
    },
    bookmarkButton: {
        padding: 8,
    },
});

export default UserCard;
