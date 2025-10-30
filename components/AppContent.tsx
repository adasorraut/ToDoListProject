import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import Header from './Header';
import { DEFAULT_LIST } from '../constants';
import { ItemType } from '../types';
import AddTask from './AddTask';
import TaskItem from './TaskItem';

const AppContent = () => {
  const [tasks, setTasks] = useState(DEFAULT_LIST);
  const [value, setValue] = useState('');

  const onAddTask = () => {
    const newTask: ItemType = { id: Date.now().toString(), name: value };
    setTasks([...tasks, newTask]);
    setValue('');
  };

  const onDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const onCompleteTask = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const renderItem = ({ item }: { item: ItemType }) => {
    return (
      <TaskItem
        item={item}
        onDeleteTask={onDeleteTask}
        onCompleteTask={onCompleteTask}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header title="To-Do List" />

      <FlatList
        data={tasks}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <AddTask
            value={value}
            onAddTask={onAddTask}
            onChangeText={setValue}
          />
        }
      />
    </View>
  );
};

export default AppContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: 8,
  },
  list: {
    paddingHorizontal: 16,
    marginTop: 32,
  },
});
