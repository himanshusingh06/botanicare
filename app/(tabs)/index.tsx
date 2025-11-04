import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { Camera, BookOpen, MessageSquare, Leaf, TrendingUp } from 'lucide-react-native';

/**
 * Home Tab Screen Component
 * Main dashboard with feature shortcuts and user greeting
 * Displays quick access to all major app features
 */
export default function HomeScreen() {
  const { user } = useAuth();

  const quickActions = [
    {
      id: 'disease-detection',
      title: 'Detect Disease',
      description: 'Scan your plant',
      icon: Camera,
      color: '#EF4444',
      route: '/disease-detection'
    },
    {
      id: 'cultivation-guide',
      title: 'Growing Guide',
      description: 'Get cultivation tips',
      icon: BookOpen,
      color: '#3B82F6',
      route: '/cultivation-guide'
    },
    {
      id: 'chatbot',
      title: 'Ask AI Expert',
      description: 'Get instant help',
      icon: MessageSquare,
      color: '#8B5CF6',
      route: '/chatbot'
    }
  ];

  const handleActionPress = (route: string) => {
    router.push(route);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header with greeting */}
        <View style={styles.header}>
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>Botanicare</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
          <View style={styles.logoContainer}>
            <Leaf size={32} color="#22C55E" />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <TouchableOpacity
                  key={action.id}
                  style={styles.actionCard}
                  onPress={() => handleActionPress(action.route)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.actionIcon, { backgroundColor: `${action.color}15` }]}>
                    <IconComponent size={24} color={action.color} />
                  </View>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionDescription}>{action.description}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Plant Care Tips */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Today's Plant Care Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <TrendingUp size={20} color="#22C55E" />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Watering Schedule</Text>
                <Text style={styles.tipText}>
                  Most houseplants need water when the top inch of soil feels dry. Check daily!
                </Text>
              </View>
            </View>
            
            <View style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <Leaf size={20} color="#22C55E" />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Light Requirements</Text>
                <Text style={styles.tipText}>
                  Rotate your plants weekly to ensure even growth and prevent leaning.
                </Text>
              </View>
            </View>
          </View>
        </View>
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
    paddingTop: 60,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#22C55E15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionContainer: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  actionsGrid: {
    paddingHorizontal: 24,
  },
  actionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
    flex: 1,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6B7280',
    position: 'absolute',
    right: 20,
    top: 32,
  },
  tipsContainer: {
    paddingHorizontal: 24,
  },
  tipCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tipIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#22C55E15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});