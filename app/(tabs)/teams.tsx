import { ScrollView, StyleSheet, Text, View } from 'react-native';

const teams = [
  { name: 'NPL City', coach: 'Alex Moreno', badge: 'NC' },
  { name: 'Harbor FC', coach: 'Priya Desai', badge: 'HF' },
  { name: 'Riverside United', coach: 'Luca Conti', badge: 'RU' },
  { name: 'Northern Stars', coach: 'Jordan Lee', badge: 'NS' },
  { name: 'Southside Rovers', coach: 'Camila Santos', badge: 'SR' },
  { name: 'Capital Athletic', coach: 'Elliot Brooks', badge: 'CA' },
];

export default function TeamsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Teams</Text>
        <Text style={styles.subtitle}>Club directory and head coaches.</Text>
      </View>
      {teams.map((team) => (
        <View key={team.name} style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{team.badge}</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.teamName}>{team.name}</Text>
            <Text style={styles.coach}>Head Coach: {team.coach}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  header: { padding: 20, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1c1c1e' },
  subtitle: { fontSize: 16, color: '#8e8e93', marginTop: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  badgeText: { color: '#fff', fontWeight: '700' },
  cardContent: { flex: 1 },
  teamName: { fontSize: 17, fontWeight: '600', color: '#1c1c1e' },
  coach: { marginTop: 4, fontSize: 13, color: '#8e8e93' },
});
