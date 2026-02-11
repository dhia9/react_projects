import { useState } from "react"


export default function Counter(){
    const [num,setNum]=useState(0)
    const increment=()=>{setNum(num+1)}
    const increment3=()=>{
        setNum((CurrentNum)=>CurrentNum+1)
        setNum((CurrentNum)=>CurrentNum+1)
        setNum((CurrentNum)=>CurrentNum+1)
        
    }
    return (<div>
        <h1>{num}
        </h1>
        <button onClick={increment}> +1
        </button>
        <button onClick={increment3}> +3
        </button>
        <button onClick={()=>{setNum(0)}}> reset
        </button>
        </div>)
}