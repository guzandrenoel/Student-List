import { useState } from 'react';
import { StyleSheet, View, Alert, FlatList } from 'react-native';
import StudentCard from './Components/StudentCard';
import StudentForm from './Components/StudentForm';

export default function App() {
  const [studentList, setStudentList] = useState([
    { id: 1, name: 'Guz', course: 'IT', year: '3rd Year', enrolled: true },
    { id: 2, name: 'Toni', course: 'MT', year: '2nd Year', enrolled: true },
    { id: 3, name: 'Gran', course: 'CS', year: '2nd Year', enrolled: false },
    { id: 4, name: 'Patrick', course: 'CPE', year: '3rd Year', enrolled: false },
  ]);

  const [schoolId, setSchoolId] = useState('');
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');

  const addStudent = () => {
    if (!schoolId || !name || !course || !year) {
      Alert.alert('Missing Info');
      return;
    }

    const idNum = Number(schoolId);
    if (Number.isNaN(idNum)) {
      Alert.alert('Invalid ID Input');
      return;
    }

    const idExists = studentList.some((s) => s.id === idNum);
    if (idExists) {
      Alert.alert('Duplicate ID');
      return;
    }

    const toAdd = { id: idNum, name, course, year, enrolled: false };
    setStudentList([...studentList, toAdd]);

    setSchoolId('');
    setName('');
    setCourse('');
    setYear('');
  };

  const toggleEnrolled = (id) => {
    setStudentList(
      studentList.map((s) => (s.id === id ? { ...s, enrolled: !s.enrolled } : s))
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={studentList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <StudentCard
            id={item.id}
            name={item.name}
            course={item.course}
            year={item.year}
            enrolled={item.enrolled}
            onToggle={() => toggleEnrolled(item.id)}
          />
        )}
        ListFooterComponent={
          <StudentForm
            schoolId={schoolId}
            name={name}
            course={course}
            year={year}
            onChangeSchoolId={setSchoolId}
            onChangeName={setName}
            onChangeCourse={setCourse}
            onChangeYear={setYear}
            addStudent={addStudent}
          />
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  listContent: { alignItems: 'center', paddingTop: 50, paddingBottom: 30 },
});