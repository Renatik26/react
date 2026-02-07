//import { create } from 'zustand';

//export const useTodoStore = create((set) => ({
//  todos: [],
//  setTodos: (todos) => set({ todos }),
//  addTodo: (todo) =>
 //   set((state) => ({ todos: [...state.todos, todo] })),
//}));

import { create } from 'zustand';

export const useTodoStore = create((set) => ({
  todos: [],

  setTodos: (todos) => set({ todos }),

  addTodo: (todo) =>
    set((state) => ({ todos: [...state.todos, todo] })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),
}));