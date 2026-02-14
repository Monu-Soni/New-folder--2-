import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import {motion} from 'framer-motion'

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState('')
    const [category, setCategory] = useState('personal')
    const [isShaking, setIsShaking] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!text.trim()) {
            setIsShaking(true)
            setTimeout(() => setIsShaking(false), 500)
            return
        }
        onAdd(text, category)
        setText('')
    }

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="todo-form glass-panel"
            style={{ padding: '1rem', display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}
            animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
        >
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ minWidth: '100px' }}
            >
                <option value="personal">Personal</option>
                <option value="work">Work</option>
                <option value="urgent">Urgent</option>
                <option value="shopping">Shopping</option>
            </select>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new task..."
                style={{ flex: 1 }}
                autoFocus
            />
            <button type="submit" className="btn btn-primary">
                <Plus size={20} />
                Add
            </button>
        </motion.form>
    )
}
