import { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'

function App() {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos')
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

    const addTodo = (text, category) => {
        setTodos([{
            id: crypto.randomUUID(),
            text,
            category,
            completed: false,
            createdAt: Date.now()
        }, ...todos])
    }

    const toggleTodo = (id) => {
        setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter(t => t.id !== id))
    }

    const editTodo = (id, newText) => {
        setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t))
    }

    return (
        <div className="app-container">
            <h1>My Tasks</h1>
            <TodoForm onAdd={addTodo} />
            <div style={{ marginTop: '2rem' }}>
                <TodoList
                    todos={todos}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                />
            </div>
        </div>
    )
}

export default App
