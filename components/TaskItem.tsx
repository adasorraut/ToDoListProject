import React from 'react';
import { ItemType } from '../types';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface Props {
  item: ItemType;
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskItem = ({ item, onDeleteTask, onCompleteTask }: Props) => {
  return (
    <TouchableOpacity
      style={[
        styles.item,
        {
          opacity: item.completed ? 0.3 : 1,
          backgroundColor: item.completed ? 'grey' : 'yellow',
        },
      ]}
      onPress={() => onCompleteTask(item.id)}
      testID={`task.item.${item.id}`}
    >
      <Text
        style={{
          textDecorationLine: item.completed ? 'line-through' : 'none',
        }}
      >
        {item.name}
      </Text>
      <TouchableOpacity onPress={() => onDeleteTask(item.id)}>
        <Text style={styles.delete}> Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default TaskItem;

const styles = StyleSheet.create({
  item: {
    borderRadius: 12,
    padding: 12,
    backgroundColor: 'yellow',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  delete: {
    color: 'red',
    fontWeight: 600,
  },
});
