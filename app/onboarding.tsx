import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Camera, BookOpen, MessageSquare, Search, ArrowRight } from 'lucide-react-native';

/**
 * Onboarding Screen Component
 * Displays all available app features after login/signup
 * Acts as a feature showcase and navigation hub
 */
export default function OnboardingScreen() {
  const features = [
    {
      id: 'disease-detection',
      title: 'Disease Detection',
      description: 'Take a photo of your plant to identify diseases and get treatment recommendations',
      icon: Camera,
      color: '#EF4444',
      route: '/disease-detection'
    },
    {
      id: 'cultivation-guide',
      title: 'Crop Cultivation Guide',
      description: 'Get personalized growing guides based on your location, soil type, and season',
      icon: BookOpen,
      color: '#3B82F6',
      route: '/cultivation-guide'
    },
    {
      id: 'chatbot',
      title: 'AI Plant Expert',
      description: 'Chat with our AI assistant for instant answers to your plant care questions',
      icon: MessageSquare,
      color: '#8B5CF6',
      route: '/chatbot'
    },
    {
      id: 'medicinal-search',
      title: 'Medicinal Plant Database',
      description: 'Search for plants and discover their medicinal properties and uses',
      icon: Search,
      color: '#10B981',
      route: '/(tabs)/search'
    }
  ];

  const handleFeaturePress = (route: string) => {
    router.push(route);
  };

  const handleContinueToHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to BotaniCare!</Text>
          <Text style={styles.subtitle}>
            Explore all the amazing features designed to help you care for your plants
          </Text>
        </View>

        {/* Features List */}
        <View style={styles.featuresContainer}>
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <TouchableOpacity
                key={feature.id}
                style={styles.featureCard}
                onPress={() => handleFeaturePress(feature.route)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: `${feature.color}15` }]}>
                  <IconComponent size={24} color={feature.color} />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>{feature.description}</Text>
                </View>
                <ArrowRight size={20} color="#9CA3AF" />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Continue Button */}
        <TouchableOpacity 
          style={styles.continueButton} 
          onPress={handleContinueToHome}
        >
          <Text style={styles.continueButtonText}>Continue to Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    marginBottom: 32,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  continueButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});