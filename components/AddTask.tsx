import React, { memo } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onAddTask: () => void;
}

const AddTask = ({
  value,
  onChangeText,
  placeholder = 'Add your task',
  onAddTask,
}: Props) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      <TouchableOpacity onPress={onAddTask}>
        <Text style={styles.text}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

export default memo(AddTask);

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'yellow',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  text: {
    fontWeight: 600,
    color: 'green',
  },
});
