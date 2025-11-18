import { useState } from "react"

export default function HabitForm(){
    const [habit, setHabit] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setHabit(e.target.value);
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault;
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">
                    Habit
                    <input 
                    type="text" 
                    id="name" 
                    value={habit} 
                    placeholder="Enter a new habit" 
                    onChange={handleChange}/>
                </label>
                <button type="submit">Add new habit</button>
            </form>
        </div>

    )
}