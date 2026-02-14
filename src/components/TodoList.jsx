import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
    if (todos.length === 0) {
        return (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', opacity: 0.6 }}>
                <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>All done!</p>
                <p style={{ fontSize: '0.9rem' }}>You have no pending tasks.</p>
            </div>
        )
    }

    return (
        <div className="todo-list">
            <AnimatePresence>
                {todos.map(todo => (
                    <motion.div
                        key={todo.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.2 }}
                    >
                        <TodoItem
                            todo={todo}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}
