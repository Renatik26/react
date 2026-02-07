import { useState, useCallback } from 'react';
import { useTodoStore } from '../../store/todoStore';
import { createTodo } from '../../api/todoApi';
import styles from './TodoForm.module.css';

export const TodoForm = () => {
  const [title, setTitle] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!title.trim()) return;

      const newTodo = await createTodo({
        title,
        completed: false,
      });

      addTodo(newTodo);
      setTitle('');
    },
    [title, addTodo]
  );

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add new task"
      />
      <button>Add</button>
    </form>
  );
};