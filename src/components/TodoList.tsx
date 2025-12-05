import { Todo } from '../App';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  toggleComplete: (id: number) => void;
  deleteTodo: (id: number) => void;
}
export default function TodoList({todos, toggleComplete,deleteTodo}:TodoListProps){
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-message">No todos yet! Add one above.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </ul>
  );
};

