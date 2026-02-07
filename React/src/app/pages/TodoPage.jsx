//import { useEffect } from 'react';//
//import { TodoForm } from '../components/TodoForm/TodoForm';
//import { TodoList } from '../components/TodoList/TodoList';
//import { useTodoStore } from '../store/todoStore';
//import { useFetch } from '../hooks/useFetch';
//import { getTodos } from '../api/todoApi';

//export const TodoPage = () => {
//  const { setTodos } = useTodoStore();
//  const { data, loading } = useFetch(getTodos);

//  useEffect(() => {
//    setTodos(data);
//  }, [data, setTodos]);

//  if (loading) return <p>Loading...</p>;

//  return (
    <>
      <h1>Todo App</h1>
      <TodoForm />
      <TodoList />
    </>
//  );
//};

import { useEffect, useMemo } from 'react';
import { TodoForm } from '../components/TodoForm/TodoForm';
import { TodoList } from '../components/TodoList/TodoList';
import { useTodoStore } from '../store/todoStore';
import { useFetch } from '../hooks/useFetch';
import { getTodos } from '../api/todoApi';

export const TodoPage = () => {
  const { todos, setTodos } = useTodoStore();
  const { data, loading } = useFetch(getTodos);

  useEffect(() => {
    setTodos(data);
  }, [data, setTodos]);

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  );

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h1>Todo App</h1>
      <p>Completed: {completedCount}</p>
      <TodoForm />
      <TodoList />
    </>
  );
};