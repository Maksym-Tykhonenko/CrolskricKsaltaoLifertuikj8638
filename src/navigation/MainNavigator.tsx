import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LumenCatalog from '../screens/LumenCatalog';
import OrbitConverter from '../screens/OrbitConverter';
import CosmicNotes from '../screens/CosmicNotes';
import MatchTrial from '../screens/MatchTrial';
import RecallChallenge from '../screens/RecallChallenge';
import BottomNav from '../components/BottomNav';
import { cosmicColors } from '../lib/theme';

const Tab = createBottomTabNavigator();

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, sceneContainerStyle: { backgroundColor: cosmicColors.appBackground } }}
      tabBar={(props) => <BottomNav {...props} />}
    >
      <Tab.Screen name="LumenCatalog" component={LumenCatalog} />
      <Tab.Screen name="OrbitConverter" component={OrbitConverter} />
      <Tab.Screen name="CosmicNotes" component={CosmicNotes} />
      <Tab.Screen name="MatchTrial" component={MatchTrial} />
      <Tab.Screen name="RecallChallenge" component={RecallChallenge} />
    </Tab.Navigator>
  );
}
