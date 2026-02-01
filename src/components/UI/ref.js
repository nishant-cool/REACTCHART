import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

function InputFocus(){
    const [input, setInput] =useState('')
    const inputRef = useRef(null)
    const navigate = useNavigate()

    const handleInput =(e)=>{
        setInput(e.target.value)
    }
    const handleFocus =()=>{
        inputRef.current.focus()
    }

    return(
        <div>
            <input type ="text" value={input} ref={inputRef} onChange={handleInput}></input>
            <button onClick={handleFocus}>Add</button>
            <div>
            <button onClick={()=> navigate('/profile')}>Profile</button>
            </div>
            
        </div>

    )
}
export default InputFocus