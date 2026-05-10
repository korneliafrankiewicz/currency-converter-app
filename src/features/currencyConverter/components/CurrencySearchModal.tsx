import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Currency } from '../../../api/models/Currency';

interface Props {
  visible: boolean;
  searchText: string;
  onSearchChange: (text: string) => void;
  currencies: Currency[];
  onSelect: (currency: Currency) => void;
  onClose: () => void;
  label: string;
}

export const CurrencySearchModal = ({
  visible,
  searchText,
  onSearchChange,
  currencies,
  onSelect,
  onClose,
  label,
}: Props) => {
  return (
    <Modal visible={visible} animationType='slide' transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{label}</Text>

          <TextInput
            style={styles.searchInput}
            placeholder='Search currency...'
            value={searchText}
            onChangeText={onSearchChange}
            autoFocus
          />

          <FlatList
            data={currencies}
            keyExtractor={(item) => item.short_code}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => onSelect(item)}
              >
                <Text style={styles.modalItemText}>
                  {item.short_code} - {item.name}
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No matching currencies found</Text>
            }
          />

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    margin: 16,
    padding: 14,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    fontSize: 16,
  },
  modalItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalItemText: {
    fontSize: 17,
  },
  emptyText: {
    textAlign: 'center',
    padding: 30,
    color: '#999',
    fontSize: 16,
  },
  closeButton: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closeButtonText: {
    color: '#0066ff',
    fontWeight: '600',
    fontSize: 16,
  },
});
