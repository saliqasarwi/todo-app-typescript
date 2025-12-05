import { useState, FormEvent } from 'react';
interface AddTodoFormProps {
  addTodo: (text: string) => void;
}
export default function AddTodoForm({addTodo}:AddTodoFormProps){
  const [inputValue, setInputValue] = useState('');
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    addTodo(inputValue);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add A Todo"
        className="todo-input"
        autoFocus
      />
      <button type="submit" className="add-button">
        Add Todo
      </button>
    </form>
  );
};

