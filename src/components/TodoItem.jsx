import React, { useState, useEffect, useRef } from 'react'
import { Trash2, Edit2, Check, X } from 'lucide-react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)
    const inputRef = useRef(null)

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus()
        }
    }, [isEditing])

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(todo.id, editText)
            setIsEditing(false)
        }
    }

    const handleCancel = () => {
        setEditText(todo.text)
        setIsEditing(false)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave()
        } else if (e.key === 'Escape') {
            handleCancel()
        }
    }

    if (isEditing) {
        return (
            <div className="todo-item glass-panel editing">
                <input
                    ref={inputRef}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="edit-input"
                    style={{ flex: 1, marginRight: '1rem' }}
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={handleSave}
                        className="btn btn-icon"
                        style={{ color: 'var(--success-color)' }}
                        aria-label="Save"
                    >
                        <Check size={20} />
                    </button>
                    <button
                        onClick={handleCancel}
                        className="btn btn-icon"
                        style={{ color: 'var(--text-color)' }}
                        aria-label="Cancel"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className={`todo-item glass-panel ${todo.completed ? 'completed' : ''}`}>
            <label className="todo-content" style={{ cursor: 'pointer' }}>
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    className="checkbox"
                />
                <span className="todo-info">
                    {todo.category && (
                        <span className={`category-badge badge-${todo.category}`}>
                            {todo.category}
                        </span>
                    )}
                    <span className="todo-text">{todo.text}</span>
                </span>
            </label>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                    onClick={() => setIsEditing(true)}
                    className="btn btn-icon"
                    aria-label="Edit todo"
                >
                    <Edit2 size={18} />
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    className="btn btn-icon"
                    style={{ color: 'var(--danger-color)' }}
                    aria-label="Delete todo"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    )
}
