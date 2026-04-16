import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, TextInput,
} from 'react-native';
import { TURKISH_CITIES, City } from '../services/locationService';

interface Props {
  selectedCity: City | null;
  onSelect: (city: City) => void;
}

export default function CityPicker({ selectedCity, onSelect }: Props) {
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = TURKISH_CITIES.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <TouchableOpacity style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>
          {selectedCity ? `📍 ${selectedCity.name}` : '📍 Şehir Seç'}
        </Text>
      </TouchableOpacity>
      <Modal visible={visible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>Şehir Seç</Text>
            <TextInput
              style={styles.search}
              placeholder="Şehir ara..."
              placeholderTextColor="#666"
              value={query}
              onChangeText={setQuery}
            />
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.cityItem, selectedCity?.name === item.name && styles.selected]}
                  onPress={() => { onSelect(item); setVisible(false); setQuery(''); }}
                >
                  <Text style={[styles.cityText, selectedCity?.name === item.name && styles.selectedText]}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.close} onPress={() => setVisible(false)}>
              <Text style={styles.closeText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: { color: '#fff', fontSize: 14 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modal: {
    backgroundColor: '#1a1a2e',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '70%',
  },
  title: { color: '#FFD700', fontSize: 18, fontWeight: '600', marginBottom: 12 },
  search: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 10,
    color: '#fff',
    marginBottom: 10,
  },
  cityItem: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  selected: { backgroundColor: 'rgba(255,215,0,0.12)', borderRadius: 8, paddingHorizontal: 8 },
  cityText: { color: '#ccc', fontSize: 16 },
  selectedText: { color: '#FFD700', fontWeight: '600' },
  close: { marginTop: 12, alignItems: 'center', paddingVertical: 12 },
  closeText: { color: '#888', fontSize: 16 },
});
