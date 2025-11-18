import type {Habit} from "../types/Habit";

interface HabitItemProps {
    habit: Habit;
    onToggle: (id: number) => void;
}

export default function HabitItem ({habit, onToggle}: HabitItemProps) {

    return (
        <div>
            <input 
            type="checkbox"
            checked={habit.completedToday}
            onChange={() => onToggle(habit.id)}
            />
            <h1>{habit.name}</h1>
        </div>
    )
}