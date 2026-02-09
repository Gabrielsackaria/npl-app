import { Text, View, StyleSheet, ScrollView } from 'react-native';

const standings = [
  { position: 1, team: 'NPL City', played: 18, points: 42 },
  { position: 2, team: 'Harbor FC', played: 18, points: 39 },
  { position: 3, team: 'Riverside United', played: 18, points: 36 },
  { position: 4, team: 'Northern Stars', played: 18, points: 33 },
  { position: 5, team: 'Southside Rovers', played: 18, points: 31 },
];

export default function StandingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>NPL Standings</Text>
        <Text style={styles.subText}>Latest ladder after Matchweek 18.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.rowHeader}>
          <Text style={styles.rowHeaderText}>Pos</Text>
          <Text style={[styles.rowHeaderText, styles.teamHeader]}>Team</Text>
          <Text style={styles.rowHeaderText}>Pld</Text>
          <Text style={styles.rowHeaderText}>Pts</Text>
        </View>
        {standings.map((entry) => (
          <View key={entry.team} style={styles.row}>
            <Text style={styles.cell}>{entry.position}</Text>
            <Text style={[styles.cell, styles.teamCell]}>{entry.team}</Text>
            <Text style={styles.cell}>{entry.played}</Text>
            <Text style={styles.cell}>{entry.points}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  header: { padding: 20, paddingTop: 40 },
  greeting: { fontSize: 28, fontWeight: 'bold', color: '#1c1c1e' },
  subText: { fontSize: 16, color: '#8e8e93', marginTop: 4 },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5ea',
    paddingBottom: 8,
    marginBottom: 8,
  },
  rowHeaderText: { color: '#8e8e93', fontSize: 12, fontWeight: '600' },
  teamHeader: { flex: 1, marginLeft: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f7',
  },
  cell: { width: 40, fontSize: 14, color: '#1c1c1e' },
  teamCell: { flex: 1, marginLeft: 12, width: 'auto', fontWeight: '600' },
});
