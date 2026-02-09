import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen
        name="standings"
        options={{ title: 'Standings' }}
      />
      <Tabs.Screen
        name="fixtures"
        options={{ title: 'Fixtures' }}
      />
      <Tabs.Screen
        name="teams"
        options={{ title: 'Teams' }}
      />
    </Tabs>
  );
}
