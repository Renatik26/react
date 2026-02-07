import { useTodoStore } from '../../store/todoStore';
import { TodoItem } from '../TodoItem/TodoItem';
import { AnimatePresence } from 'framer-motion';

export const TodoList = () => {
  const { todos } = useTodoStore();

  return (
    <ul>
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </ul>
  );
};