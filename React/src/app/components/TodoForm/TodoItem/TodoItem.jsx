import { motion } from 'framer-motion';
import { useCallback } from 'react';
import { useTodoStore } from '../../store/todoStore';
import { updateTodo, deleteTodo } from '../../api/todoApi';
import styles from './TodoItem.module.css';

export const TodoItem = ({ todo }) => {
  const { toggleTodo, removeTodo } = useTodoStore();

  const handleToggle = useCallback(async () => {
    await updateTodo(todo.id, { completed: !todo.completed });
    toggleTodo(todo.id);
  }, [todo, toggleTodo]);

  const handleDelete = useCallback(async () => {
    await deleteTodo(todo.id);
    removeTodo(todo.id);
  }, [todo.id, removeTodo]);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={styles.item}
    >
      <span
        onClick={handleToggle}
        className={todo.completed ? styles.completed : ''}
      >
        {todo.title}
      </span>
      <button onClick={handleDelete}>✕</button>
    </motion.li>
  );
};