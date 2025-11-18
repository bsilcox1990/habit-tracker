import { useState } from 'react'
import type { Habit } from './types/Habit';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import './App.css'

function App() {
  const [habits, setHabits] = useState<Habit []>([]);

  const addHabit = (title: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      title,
      completedToday: false,
    }
    setHabits(prev => [...prev, newHabit]);
  }

  const handleToggle = (id: string) => {
    setHabits(prev =>
      prev.map(habit => habit.id === id ? {...habit, completedToday: !habit.completedToday} : habit)
    );
  }

  return (
    <div>
      <h1>Habit Tracker</h1>
      <HabitForm onAdd={addHabit}/>
      <HabitList habits={habits} onToggle={handleToggle}/>
    </div>
  )
}

export default App
