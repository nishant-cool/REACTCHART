import React from "react";


const ChildA = React.memo(({onClick})=>{
    console.log("child rendered")
    return(
        <div>
            {/* <p>Child Count Display: {count}</p> */}
          <button onClick={onClick}>Child Button</button>

        </div>
    )
})
export default ChildA;