import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import UserCard from '../../components/UserCard';
import { useBookmarks } from '../../context/BookmarkContext';

export default function BookmarksScreen() {
    const { bookmarks } = useBookmarks();

    if (bookmarks.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyText}>No bookmarks yet</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={bookmarks}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <UserCard user={item} />}
                contentContainerStyle={styles.list}
            />
        </View>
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
    list: {
        padding: 16,
    },
    emptyText: {
        fontSize: 18,
        color: '#E5E7EB', // Light gray text
    },
});
