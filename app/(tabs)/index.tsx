import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const styles = getStyles(isDarkMode);

  return (
    <View style={styles.container}>
      {/* Theme toggle icon */}
      <Pressable onPress={toggleTheme} style={styles.themeIcon}>
        <Ionicons
          name={isDarkMode ? 'sunny-outline' : 'moon-outline'}
          size={28}
          color={isDarkMode ? '#FFD700' : '#333'}
        />
      </Pressable>

      <Text style={styles.title}>Let's Learn English 🇬🇧</Text>

      <Link href="/video" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="play-circle" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Video Lessons</Text>
        </Pressable>
      </Link>

      <Link href="/vocabulary" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="book" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Vocabulary</Text>
        </Pressable>
      </Link>

      <Link href="/chat" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="chatbox" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Chat</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const getStyles = (dark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? '#000' : '#F0F4FF',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    themeIcon: {
      position: 'absolute',
      top: 40,
      right: 30,
      zIndex: 10,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: dark ? '#fff' : '#2B2D42',
      marginBottom: 40,
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#3D5AFE',
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 12,
      marginVertical: 10,
      width: 260,
    },
    icon: {
      marginRight: 10,
    },
    buttonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '600',
    },
  });
