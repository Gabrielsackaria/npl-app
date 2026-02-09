import { ScrollView, StyleSheet, Text, View } from 'react-native';

const fixtures = [
  {
    round: 'Round 19',
    date: 'Sat, 6 Apr',
    match: 'NPL City vs Harbor FC',
    venue: 'River Park',
    time: '7:30 PM',
  },
  {
    round: 'Round 19',
    date: 'Sun, 7 Apr',
    match: 'Riverside United vs Northern Stars',
    venue: 'Riverside Stadium',
    time: '4:00 PM',
  },
  {
    round: 'Round 19',
    date: 'Sun, 7 Apr',
    match: 'Southside Rovers vs Capital Athletic',
    venue: 'Southside Arena',
    time: '6:15 PM',
  },
];

export default function FixturesScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Upcoming Fixtures</Text>
        <Text style={styles.subtitle}>Matchweek 19 schedule.</Text>
      </View>
      {fixtures.map((fixture) => (
        <View key={`${fixture.match}-${fixture.time}`} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.round}>{fixture.round}</Text>
            <Text style={styles.date}>{fixture.date}</Text>
          </View>
          <Text style={styles.match}>{fixture.match}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Venue</Text>
            <Text style={styles.metaValue}>{fixture.venue}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Kickoff</Text>
            <Text style={styles.metaValue}>{fixture.time}</Text>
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
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  round: { fontSize: 14, fontWeight: '600', color: '#007AFF' },
  date: { fontSize: 14, color: '#8e8e93' },
  match: { fontSize: 18, fontWeight: '600', color: '#1c1c1e', marginBottom: 12 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  metaLabel: { fontSize: 13, color: '#8e8e93' },
  metaValue: { fontSize: 13, color: '#1c1c1e', fontWeight: '500' },
});
