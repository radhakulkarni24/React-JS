import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    const incrementCount = () => {
        return count + 1;
    }

    const decrementCount = () => {
        return count - 1
    }


    return (
        <div>
            <h2>Count:{count}</h2>
            <button onClick={() => setCount(incrementCount())}> +</button>
           
            <button onClick={() => setCount(decrementCount())}> - </button>
            
            <button onClick={() => setCount(0)}> Reset </button>
        </div>
    )
}