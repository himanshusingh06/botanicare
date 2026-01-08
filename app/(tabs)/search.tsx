// import React, { useState } from 'react';
// import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
// import { Search, Leaf, Star } from 'lucide-react-native';

// /**
//  * Medicinal Value Search Screen Component
//  * Allows users to search for plants and view their medicinal properties
//  * Uses mock data for demonstration purposes
//  */
// export default function SearchScreen() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchResults, setSearchResults] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   // Mock medicinal plants database
//   const mockPlantsDatabase = [
//     {
//       id: 1,
//       name: 'Aloe Vera',
//       scientificName: 'Aloe barbadensis',
//       medicinalUses: ['Skin healing', 'Burns treatment', 'Digestive health', 'Anti-inflammatory'],
//       description: 'Known for its soothing and healing properties, especially for skin conditions.',
//       rating: 4.8,
//       category: 'Succulent'
//     },
//     {
//       id: 2,
//       name: 'Turmeric',
//       scientificName: 'Curcuma longa',
//       medicinalUses: ['Anti-inflammatory', 'Antioxidant', 'Joint health', 'Immune support'],
//       description: 'Powerful anti-inflammatory spice with numerous health benefits.',
//       rating: 4.9,
//       category: 'Herb'
//     },
//     {
//       id: 3,
//       name: 'Echinacea',
//       scientificName: 'Echinacea purpurea',
//       medicinalUses: ['Immune system boost', 'Cold prevention', 'Wound healing', 'Anti-viral'],
//       description: 'Popular herb for supporting immune system and fighting infections.',
//       rating: 4.6,
//       category: 'Flower'
//     },
//     {
//       id: 4,
//       name: 'Ginseng',
//       scientificName: 'Panax ginseng',
//       medicinalUses: ['Energy boost', 'Stress relief', 'Cognitive function', 'Blood sugar control'],
//       description: 'Adaptogenic herb known for increasing energy and reducing stress.',
//       rating: 4.7,
//       category: 'Root'
//     },
//     {
//       id: 5,
//       name: 'Lavender',
//       scientificName: 'Lavandula angustifolia',
//       medicinalUses: ['Relaxation', 'Sleep aid', 'Anxiety relief', 'Headache treatment'],
//       description: 'Aromatic herb with calming and relaxing properties.',
//       rating: 4.5,
//       category: 'Herb'
//     }
//   ];

//   const handleSearch = () => {
//     if (!searchQuery.trim()) {
//       Alert.alert('Error', 'Please enter a plant name to search');
//       return;
//     }

//     setLoading(true);
    
//     // Simulate API call delay
//     setTimeout(() => {
//       const results = mockPlantsDatabase.filter(plant =>
//         plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         plant.medicinalUses.some(use => 
//           use.toLowerCase().includes(searchQuery.toLowerCase())
//         )
//       );
      
//       setSearchResults(results);
//       setLoading(false);
//     }, 1000);
//   };

//   const renderStars = (rating: number) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 !== 0;

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<Star key={i} size={12} color="#FCD34D" fill="#FCD34D" />);
//     }

//     if (hasHalfStar) {
//       stars.push(<Star key="half" size={12} color="#FCD34D" />);
//     }

//     return stars;
//   };

//   return (
//     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
//       <View style={styles.content}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Medicinal Plants</Text>
//           <Text style={styles.subtitle}>
//             Search for plants and discover their healing properties
//           </Text>
//         </View>

//         {/* Search Bar */}
//         <View style={styles.searchContainer}>
//           <View style={styles.searchBar}>
//             <Search size={20} color="#6B7280" />
//             <TextInput
//               style={styles.searchInput}
//               placeholder="Search plants, uses, or scientific names..."
//               value={searchQuery}
//               onChangeText={setSearchQuery}
//               placeholderTextColor="#9CA3AF"
//               onSubmitEditing={handleSearch}
//             />
//           </View>
//           <TouchableOpacity 
//             style={styles.searchButton}
//             onPress={handleSearch}
//             disabled={loading}
//           >
//             <Text style={styles.searchButtonText}>
//               {loading ? 'Searching...' : 'Search'}
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Search Results */}
//         {searchResults.length > 0 && (
//           <View style={styles.resultsContainer}>
//             <Text style={styles.resultsTitle}>
//               Found {searchResults.length} plant{searchResults.length !== 1 ? 's' : ''}
//             </Text>
            
//             {searchResults.map((plant) => (
//               <View key={plant.id} style={styles.plantCard}>
//                 <View style={styles.plantHeader}>
//                   <View style={styles.plantIcon}>
//                     <Leaf size={24} color="#22C55E" />
//                   </View>
//                   <View style={styles.plantInfo}>
//                     <Text style={styles.plantName}>{plant.name}</Text>
//                     <Text style={styles.scientificName}>{plant.scientificName}</Text>
//                     <View style={styles.ratingContainer}>
//                       {renderStars(plant.rating)}
//                       <Text style={styles.ratingText}>{plant.rating}</Text>
//                     </View>
//                   </View>
//                   <View style={styles.categoryBadge}>
//                     <Text style={styles.categoryText}>{plant.category}</Text>
//                   </View>
//                 </View>
                
//                 <Text style={styles.plantDescription}>{plant.description}</Text>
                
//                 <View style={styles.medicinalUsesContainer}>
//                   <Text style={styles.usesTitle}>Medicinal Uses:</Text>
//                   <View style={styles.usesGrid}>
//                     {plant.medicinalUses.map((use, index) => (
//                       <View key={index} style={styles.useTag}>
//                         <Text style={styles.useText}>{use}</Text>
//                       </View>
//                     ))}
//                   </View>
//                 </View>
//               </View>
//             ))}
//           </View>
//         )}

//         {/* No Results */}
//         {searchResults.length === 0 && searchQuery && !loading && (
//           <View style={styles.noResults}>
//             <Text style={styles.noResultsText}>
//               No plants found matching "{searchQuery}"
//             </Text>
//             <Text style={styles.noResultsSubtext}>
//               Try searching for common names, scientific names, or medicinal uses
//             </Text>
//           </View>
//         )}

//         {/* Popular Plants Section */}
//         {searchResults.length === 0 && !searchQuery && (
//           <View style={styles.popularPlantsContainer}>
//             <Text style={styles.popularTitle}>Popular Medicinal Plants</Text>
//             {mockPlantsDatabase.slice(0, 3).map((plant) => (
//               <TouchableOpacity 
//                 key={plant.id} 
//                 style={styles.popularCard}
//                 onPress={() => {
//                   setSearchQuery(plant.name);
//                   setSearchResults([plant]);
//                 }}
//               >
//                 <Leaf size={20} color="#22C55E" />
//                 <View style={styles.popularInfo}>
//                   <Text style={styles.popularName}>{plant.name}</Text>
//                   <Text style={styles.popularUse}>{plant.medicinalUses[0]}</Text>
//                 </View>
//               </TouchableOpacity>
//             ))}
//           </View>
//         )}
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F9FAFB',
//   },
//   content: {
//     paddingTop: 60,
//     paddingHorizontal: 24,
//     paddingBottom: 20,
//   },
//   header: {
//     marginBottom: 24,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#6B7280',
//     lineHeight: 24,
//   },
//   searchContainer: {
//     marginBottom: 24,
//   },
//   searchBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderRadius: 12,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   searchInput: {
//     flex: 1,
//     marginLeft: 12,
//     fontSize: 16,
//     color: '#374151',
//   },
//   searchButton: {
//     backgroundColor: '#22C55E',
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   searchButtonText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   resultsContainer: {
//     marginBottom: 24,
//   },
//   resultsTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#374151',
//     marginBottom: 16,
//   },
//   plantCard: {
//     backgroundColor: 'white',
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   plantHeader: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   plantIcon: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: '#22C55E15',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   plantInfo: {
//     flex: 1,
//   },
//   plantName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//     marginBottom: 2,
//   },
//   scientificName: {
//     fontSize: 14,
//     color: '#6B7280',
//     fontStyle: 'italic',
//     marginBottom: 4,
//   },
//   ratingContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   ratingText: {
//     fontSize: 12,
//     color: '#6B7280',
//     marginLeft: 4,
//   },
//   categoryBadge: {
//     backgroundColor: '#E5F3FF',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   categoryText: {
//     fontSize: 12,
//     color: '#3B82F6',
//     fontWeight: '500',
//   },
//   plantDescription: {
//     fontSize: 14,
//     color: '#6B7280',
//     lineHeight: 20,
//     marginBottom: 16,
//   },
//   medicinalUsesContainer: {
//     marginTop: 8,
//   },
//   usesTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#374151',
//     marginBottom: 8,
//   },
//   usesGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 8,
//   },
//   useTag: {
//     backgroundColor: '#F0FDF4',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: '#BBF7D0',
//   },
//   useText: {
//     fontSize: 12,
//     color: '#166534',
//     fontWeight: '500',
//   },
//   noResults: {
//     alignItems: 'center',
//     paddingVertical: 40,
//   },
//   noResultsText: {
//     fontSize: 16,
//     color: '#6B7280',
//     marginBottom: 8,
//   },
//   noResultsSubtext: {
//     fontSize: 14,
//     color: '#9CA3AF',
//     textAlign: 'center',
//   },
//   popularPlantsContainer: {
//     marginTop: 24,
//   },
//   popularTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//     marginBottom: 16,
//   },
//   popularCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   popularInfo: {
//     marginLeft: 12,
//     flex: 1,
//   },
//   popularName: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   popularUse: {
//     fontSize: 12,
//     color: '#6B7280',
//   },
// });




import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert, ActivityIndicator, Animated } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

// ⚡ Initialize LangChain Gemini
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: "AIzaSyDM1IY5BgrYl5qKNZB4UWZY0Pbaly5yMKE", // Replace with secure storage or env variable
});

export default function SearchMedicinalScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const buttonAnim = useRef(new Animated.Value(1)).current;

  // 📸 Pick image
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow media access to upload images.');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: false,
    });

    if (!pickerResult.canceled) {
      setImage(pickerResult.assets[0].uri);
      setResult(null);
    }
  };

  // 🔍 Animate button press
  const animateButton = (toValue: number) => {
    Animated.spring(buttonAnim, { toValue, useNativeDriver: true }).start();
  };

  // 🔬 Analyze plant image with Gemini
  const searchMedicinalValue = async () => {
    if (!image) {
      Alert.alert('No image selected', 'Please upload a plant image first.');
      return;
    }

    setLoading(true);
    try {
      const base64 = await FileSystem.readAsStringAsync(image, { encoding: FileSystem.EncodingType.Base64 });

      const prompt = `
        You are a medicinal plant expert.
        Identify this plant and provide its medicinal properties.
        Sections:
        - 🌱 Plant Name
        - 🌿 Medicinal Benefits (bullet points)
        - ⚠️ Cautions
        - 🧪 Common Uses
        Keep it short, simple, and beginner-friendly.
        Keep the answer very short and to the point, dont overwxplain anything and maximum answer range should be 50 words
      `;

      const res = await model.invoke([
        new HumanMessage({
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: `data:image/jpeg;base64,${base64}` },
          ],
        }),
      ]);

      let output = "No result found.";
      if (typeof res.content === "string") {
        output = res.content;
      } else if (Array.isArray(res.content)) {
        const textPart = res.content.find((c) => c.type === "text");
        if (textPart && "text" in textPart) output = textPart.text;
      }

      setResult(output);
    } catch (error) {
      console.error(error);
      setResult("Error: Could not analyze the image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search Medicinal Value</Text>
        <Text style={styles.headerSubtitle}>Upload a plant image to discover its medicinal benefits</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={pickImage}
          onPressIn={() => animateButton(0.95)}
          onPressOut={() => animateButton(1)}
        >
          <Text style={styles.uploadText}>{image ? 'Change Image' : 'Upload Image'}</Text>
        </TouchableOpacity>

        {image && (
          <Image source={{ uri: image }} style={styles.previewImage} resizeMode="cover" />
        )}

        <Animated.View style={{ transform: [{ scale: buttonAnim }] }}>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={searchMedicinalValue}
            disabled={loading}
          >
            <Text style={styles.searchText}>{loading ? 'Analyzing...' : 'Search'}</Text>
          </TouchableOpacity>
        </Animated.View>

        {loading && <ActivityIndicator size="large" color="#4caf50" style={{ marginTop: 16 }} />}

        {result && !loading && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Medicinal Value</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6fdf6' },
  header: { padding: 20 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#2e7d32' },
  headerSubtitle: { fontSize: 14, color: '#4caf50', marginTop: 4 },
  content: { paddingHorizontal: 20, marginTop: 10 },
  uploadButton: { backgroundColor: '#a5d6a7', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  uploadText: { color: '#1b5e20', fontWeight: '600', fontSize: 16 },
  previewImage: { width: '100%', height: 220, borderRadius: 12, marginVertical: 12 },
  searchButton: { backgroundColor: '#4caf50', padding: 14, borderRadius: 10, alignItems: 'center' },
  searchText: { color: 'white', fontWeight: '600', fontSize: 16 },
  resultCard: { backgroundColor: '#e8f5e9', padding: 16, borderRadius: 12, marginTop: 20 },
  resultTitle: { fontSize: 18, fontWeight: '700', color: '#2e7d32', marginBottom: 6 },
  resultText: { fontSize: 14, color: '#1b5e20', lineHeight: 20 },
});
