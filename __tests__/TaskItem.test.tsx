import { render } from '@testing-library/react-native';
import TaskItem from '../components/TaskItem';
import { DEFAULT_LIST } from '../constants';

const mockOnDeleteTask = jest.fn();
const mockOnCompleteTask = jest.fn();

describe('TaskItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render item correctly', () => {
    const { getByTestId } = render(
      <TaskItem
        item={DEFAULT_LIST[0]}
        onDeleteTask={mockOnDeleteTask}
        onCompleteTask={mockOnCompleteTask}
      />,
    );

    expect(getByTestId('task.item.1')).toBeTruthy();
  });
});
