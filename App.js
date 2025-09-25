import { StatusBar } from 'expo-status-bar';
import { use, useState } from 'react';
import { StyleSheet, View, FlatList, Button } from 'react-native';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {

  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }
  function addGoalHandler(enteredGoalText) {
    if (enteredGoalText) {
      setCourseGoals(currentCourseGoals => [...currentCourseGoals, { id: Math.random().toString(), text: enteredGoalText }]);
      endAddGoalHandler();
    }
  }

  function deleteGoalHandler(id) {
  setCourseGoals(currentCourseGoals => {
    return currentCourseGoals.filter((goal) => goal.id !== id);
  });
}

  return (
    <View style={styles.appContainer}>
      <Button title='Add New Goal' color='#a065ec' onPress={startAddGoalHandler}/>
      <GoalInput visible={modalIsVisible} 
        onAddGoal={addGoalHandler}
        onCancel={endAddGoalHandler}/>
      <View style={styles.goalsContainer}>
        <FlatList data={courseGoals} renderItem={(itemData) => {
          return (
            <GoalItem text={itemData.item.text} 
              id={itemData.item.id}
              onDelete={deleteGoalHandler}/>
          )
        }} keyExtractor={(item) => item.id}>
        </FlatList>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    paddingTop: 50,
    paddingHorizontal: 16,
    flex: 1
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderRadius: 6,
    borderBottomColor: '#cccccc'
  },
  goalsContainer: {
    flex: 6
  } 

});
