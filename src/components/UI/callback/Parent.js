import { useCallback, useState } from "react"
import ChildA from "./ChildA"
import { useNavigate } from "react-router-dom"

function Parent(){
    const [count, setCount] = useState(0)
    console.log("Parent Rendered")
    const handleCount =useCallback(() =>{
        setCount(prev => prev+1)

    },[])
    const navigate =useNavigate()
    return(
        <div>   
            <p>Parent Count: {count}</p>
            <button onClick={handleCount}>Increment</button>
            <ChildA onClick ={handleCount} />
            <button onClick={()=> navigate('/ref')}>Ref</button>

        </div>
    )
}
export default Parent;