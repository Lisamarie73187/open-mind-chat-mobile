import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRoute, useNavigation, RouteProp, NavigationProp } from '@react-navigation/native';
import Background from '../Components/Background';
import { EmotionButton } from '../Components/EmotionButton';

type MoodRouteParams = { mood?: string };

interface MoodOption {
  icon: string;
  text: string;
  color: string;
}

const moods: MoodOption[] = [
  { icon: 'happy-outline', text: 'Happy', color: '#ffcbce' },
  { icon: 'sad-outline', text: 'Sad', color: '#c2dcff' },
  { icon: 'bolt', text: 'Angry', color: '#fbcdae' },
  { icon: 'alert-outline', text: 'Anxious', color: '#b8b8f8' },
];

interface MoodLog {
  mood: string;
  time: string;
}

const Mood: React.FC = () => {
  const [logs, setLogs] = useState<MoodLog[]>([]);
  const route = useRoute<RouteProp<Record<string, MoodRouteParams>, string>>();
  const navigation = useNavigation<NavigationProp<Record<string, MoodRouteParams>>>();

  const logMood = (mood: string) => {
    setLogs((prev) => [{ mood, time: new Date().toLocaleString() }, ...prev]);
  };

  // Auto-log a mood passed in from another screen (e.g. the Home dashboard),
  // then clear the param so it isn't logged again on the next visit.
  useEffect(() => {
    const incoming = route.params?.mood;
    if (incoming) {
      logMood(incoming);
      navigation.setParams({ mood: undefined });
    }
  }, [route.params?.mood, navigation]);

  return (
    <Background>
      <View style={styles.container}>
        <Text style={styles.title}>How are you feeling?</Text>
        <Text style={styles.subtitle}>Tap a mood to check in.</Text>

        <View style={styles.moodCard}>
          <View style={styles.buttonRow}>
            {moods.map((m) => (
              <EmotionButton
                key={m.text}
                icon={m.icon}
                text={m.text}
                color={m.color}
                onPress={() => logMood(m.text)}
              />
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent check-ins</Text>
        <ScrollView style={styles.logs}>
          {logs.length === 0 ? (
            <Text style={styles.empty}>No mood logged yet today.</Text>
          ) : (
            logs.map((log, index) => (
              <View key={index} style={styles.logItem}>
                <Text style={styles.logMood}>{log.mood}</Text>
                <Text style={styles.logTime}>{log.time}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e297e',
  },
  subtitle: {
    fontSize: 16,
    color: '#2e297e',
    paddingTop: 5,
    paddingBottom: 15,
  },
  moodCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e297e',
    marginBottom: 10,
  },
  logs: {
    flex: 1,
  },
  empty: {
    color: '#2e297e',
    fontStyle: 'italic',
  },
  logItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logMood: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e297e',
  },
  logTime: {
    fontSize: 12,
    color: '#564fbc',
  },
});

export default Mood;
