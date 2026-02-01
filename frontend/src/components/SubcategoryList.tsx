import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';
import { Subcategory } from '../types';

interface SubcategoryListProps {
  subcategories: Subcategory[];
  selectedSubcategory: string | null;
  onSelectSubcategory: (subcategoryId: string) => void;
}

export default function SubcategoryList({
  subcategories,
  selectedSubcategory,
  onSelectSubcategory,
}: SubcategoryListProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {subcategories.map((subcategory) => {
          const isSelected = selectedSubcategory === subcategory.id;
          return (
            <TouchableOpacity
              key={subcategory.id}
              style={styles.subcategoryItem}
              onPress={() => onSelectSubcategory(subcategory.id)}
            >
              <View
                style={[
                  styles.imageContainer,
                  isSelected && styles.imageContainerSelected,
                ]}
              >
                <Image
                  source={{ uri: subcategory.image }}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>
              <Text
                style={[
                  styles.subcategoryName,
                  isSelected && styles.subcategoryNameSelected,
                ]}
              >
                {subcategory.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  subcategoryItem: {
    alignItems: 'center',
    gap: 8,
    minWidth: 80,
  },
  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#E5E7EB',
  },
  imageContainerSelected: {
    borderColor: '#6366F1',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  subcategoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    textAlign: 'center',
  },
  subcategoryNameSelected: {
    color: '#6366F1',
    fontWeight: '700',
  },
});
