import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Background from '../Components/Background';

interface JournalEntry {
  id: string;
  text: string;
  date: string;
  imageUri?: string;
}

const Journal: React.FC = () => {
  const [entry, setEntry] = useState<string>('');
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  // TODO: wire up a real image picker here.
  // Install react-native-image-picker (+ iOS Info.plist / Android permissions,
  // then pod install & rebuild) and replace this body with:
  //
  //   const result = await launchImageLibrary({ mediaType: 'photo' });
  //   const uri = result.assets?.[0]?.uri;
  //   if (uri) setImageUri(uri);
  const pickImage = () => {
    // Placeholder until the picker library is installed. Attaches a sample
    // image so the attach/preview/remove UI is fully testable.
    setImageUri('https://picsum.photos/seed/journal/600/400');
  };

  const removeImage = () => setImageUri(undefined);

  const addEntry = () => {
    const trimmed = entry.trim();
    if (!trimmed && !imageUri) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      text: trimmed,
      imageUri,
      date: new Date().toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    };
    setEntries([newEntry, ...entries]);
    setEntry('');
    setImageUri(undefined);
  };

  const canAdd = entry.trim().length > 0 || !!imageUri;

  return (
    <Background>
      <View style={styles.container}>
        <Text style={styles.title}>Journal</Text>
        <Text style={styles.subtitle}>A quiet space for your thoughts.</Text>

        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="What's on your mind today?"
            placeholderTextColor="#8b88b8"
            value={entry}
            onChangeText={setEntry}
            multiline
          />

          {imageUri && (
            <View style={styles.previewWrap}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={removeImage}
                activeOpacity={0.8}
              >
                <Icon name="close" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.composerActions}>
            <TouchableOpacity
              style={styles.photoButton}
              onPress={pickImage}
              activeOpacity={0.7}
            >
              <Icon name="image-outline" size={20} color="#564fbc" />
              <Text style={styles.photoButtonText}>
                {imageUri ? 'Change photo' : 'Add photo'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.addButton, !canAdd && styles.addButtonDisabled]}
              onPress={addEntry}
              disabled={!canAdd}
              activeOpacity={0.8}
            >
              <Icon name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Add Entry</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {entries.length > 0 ? `Entries (${entries.length})` : 'Entries'}
        </Text>

        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Icon name="book-outline" size={40} color="#8b88b8" />
              <Text style={styles.emptyText}>No entries yet</Text>
              <Text style={styles.emptySubtext}>
                Write your first thought above.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <View style={styles.dateBadge}>
                  <Icon name="calendar-outline" size={12} color="#564fbc" />
                  <Text style={styles.entryDate}>{item.date}</Text>
                </View>
              </View>
              {item.imageUri && (
                <Image
                  source={{ uri: item.imageUri }}
                  style={styles.entryImage}
                />
              )}
              {item.text.length > 0 && (
                <Text style={styles.entryText}>{item.text}</Text>
              )}
            </View>
          )}
        />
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
  composer: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 20,
    padding: 14,
    marginBottom: 20,
  },
  input: {
    fontSize: 16,
    color: '#2e297e',
    minHeight: 90,
    textAlignVertical: 'top',
    padding: 0,
  },
  previewWrap: {
    marginTop: 12,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 160,
    borderRadius: 14,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(46, 41, 126, 0.75)',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  composerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(86, 79, 188, 0.12)',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginRight: 10,
  },
  photoButtonText: {
    color: '#564fbc',
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 6,
  },
  addButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4e48a8',
    paddingVertical: 12,
    borderRadius: 16,
  },
  addButtonDisabled: {
    backgroundColor: '#b0adcf',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e297e',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 20,
  },
  entryCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(86, 79, 188, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  entryDate: {
    fontSize: 12,
    color: '#564fbc',
    fontWeight: '600',
    marginLeft: 4,
  },
  entryImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 10,
  },
  entryText: {
    fontSize: 15,
    color: '#3a3768',
    lineHeight: 22,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8b88b8',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8b88b8',
    marginTop: 4,
  },
});

export default Journal;
