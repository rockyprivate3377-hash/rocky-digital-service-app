import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import Header from '../src/components/Header';
import Carousel from '../src/components/Carousel';
import CategoryList from '../src/components/CategoryList';
import SubcategoryList from '../src/components/SubcategoryList';
import ProductGrid from '../src/components/ProductGrid';

import { carouselImages, categories } from '../src/data/mockData';
import { Item } from '../src/types';

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  // Get current category data
  const currentCategory = categories.find((cat) => cat.id === selectedCategory);
  const subcategories = currentCategory?.subcategories || [];
  
  // Get current items to display
  const currentSubcategory = subcategories.find(
    (sub) => sub.id === selectedSubcategory
  );
  const itemsToDisplay = currentSubcategory?.items || [];

  console.log('Debug - Selected Category:', selectedCategory);
  console.log('Debug - Selected Subcategory:', selectedSubcategory);
  console.log('Debug - Items to display:', itemsToDisplay.length);

  // Handle category selection
  const handleCategorySelect = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      // Deselect if already selected
      setSelectedCategory(null);
      setSelectedSubcategory(null);
    } else {
      setSelectedCategory(categoryId);
      setSelectedSubcategory(null);
    }
  };

  // Handle subcategory selection
  const handleSubcategorySelect = (subcategoryId: string) => {
    console.log('Subcategory selected:', subcategoryId);
    console.log('Items to display:', itemsToDisplay.length);
    setSelectedSubcategory(subcategoryId);
  };

  // Handle product press (ready for future navigation)
  const handleProductPress = (item: Item) => {
    Alert.alert('Product Selected', `You selected: ${item.title}\n\nReady for product details page!`);
    // Future: Navigate to product details page
    // Example: navigation.navigate('ProductDetails', { productId: item.id });
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="dark" />
        
        {/* Sticky Header */}
        <Header />

        {/* Scrollable Content */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Carousel */}
          <Carousel images={carouselImages} />

          {/* Categories */}
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />

          {/* Subcategories (show only if category is selected) */}
          {selectedCategory && subcategories.length > 0 && (
            <SubcategoryList
              subcategories={subcategories}
              selectedSubcategory={selectedSubcategory}
              onSelectSubcategory={handleSubcategorySelect}
            />
          )}

          {/* Product Grid (show only if subcategory is selected) */}
          {selectedSubcategory && (
            <ProductGrid
              items={itemsToDisplay}
              title={currentSubcategory?.name}
              onProductPress={handleProductPress}
            />
          )}
        </ScrollView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
});
