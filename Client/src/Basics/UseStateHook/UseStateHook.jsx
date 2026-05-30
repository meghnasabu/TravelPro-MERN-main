import { useState } from "react"

const UseStateHook = () => {
    const [count,setCount] = useState(0)
    return(
        <div>
            <button onClick={() => setCount(count+1)}>Add</button>
            {count}
        </div>
    )
}
export default UseStateHook