import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function StudentForm(props) {
  return (
    <View style={styles.form}>
      <Text style={styles.label}>School ID</Text>
      <TextInput
        style={styles.input}
        value={props.schoolId}
        onChangeText={props.onChangeSchoolId}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={props.name}
        onChangeText={props.onChangeName}
      />

      <Text style={styles.label}>Course</Text>
      <TextInput
        style={styles.input}
        value={props.course}
        onChangeText={props.onChangeCourse}
      />

      <Text style={styles.label}>Year</Text>
      <TextInput
        style={styles.input}
        value={props.year}
        onChangeText={props.onChangeYear}
      />

      <View style={{ marginTop: 12 }}>
        <Button title="Add" onPress={props.addStudent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: 260,
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
  },
  label: {
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    padding: 8,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 6,
  },
});