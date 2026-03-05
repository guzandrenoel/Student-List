import { View, Text, StyleSheet } from 'react-native';
import Checkbox from 'expo-checkbox';

export default function StudentCard({ id, name, course, year, enrolled, onToggle }) {
  return (
    <View style={[styles.card, enrolled ? styles.enrolledCard : styles.notEnrolledCard]}>
      <Text>ID: {id}</Text>
      <Text>Name: {name}</Text>
      <Text>Course: {course}</Text>
      <Text>Year: {year}</Text>

      <View style={styles.row}>
        <Text>Enrolled:</Text>
        <Checkbox value={enrolled} onValueChange={onToggle} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 10,
    width: 260,
    marginBottom: 10,
    borderColor: '#000',
  },
  enrolledCard: {
    backgroundColor: 'green',
  },
  notEnrolledCard: {
    backgroundColor: 'red',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
});