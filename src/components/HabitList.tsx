import HabitItem from "./HabitItem"
import type { Habit } from "../types/Habit";

interface HabitListProps {
    habits: Habit[];
    onToggle: (id: string) => void;
}

export default function HabitList({habits, onToggle}: HabitListProps) {

    return (
        <div>
            {habits.map(habit => (
                <HabitItem key={habit.id} habit={habit} onToggle={onToggle}></HabitItem>
            ))}
        </div>
    )
}