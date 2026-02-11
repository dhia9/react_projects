import { useState } from "react"
import {v4 as uuid} from "uuid";

export default function ScoreKeeper({target,numPlayers}){
    let l =[]
    for (let i=0;i<numPlayers;i++){
        l.push({value:0,id:uuid()})
    }
    const [listScore,SetlistScore]=useState(l)
    const increment=(id,val)=>{
        SetlistScore(pevListScore=>pevListScore.map(objPlay=>{
            
            if(objPlay.id==id){
                return {value:val+1,id:id}
            }else{
                return objPlay
            }
        }
        ))


    }
    const resetAll=()=>{
        SetlistScore(pevListScore=>pevListScore.map(e=>{return {id:e.id,value:0}}
        ))

        
    }
    return (
    <>
        <ul>
        {listScore.map(e => (
            <li key={e.id}>
            Player {e.id}: {e.value} {e.value===target?"Winner":""}
            <button onClick={() => increment(e.id, e.value)}>+1</button>
            </li>
        ))}
        </ul>
        <button onClick={resetAll}>reset all</button>
    </>
    );


}






















// import { useState } from "react";


// function ScoreKeeper(){
//     function addScoreP1 ( ){
//     SetScore((ancientScore)=>{
//         return {...ancientScore, 
//             p1Score: ancientScore.p1Score + 1}
//     })
// }
//     function addScoreP2 ( ){
//     SetScore((ancientScore)=>{
//         return {...ancientScore, 
//             p2Score: ancientScore.p2Score + 1}
//     })
// }

//     const [score,SetScore]=useState({p1Score:0,p2Score:0})
//     console.log(score.p1Score)
//     return <div>
        
//         <button onClick={addScoreP1} >
//         Patient alive {score.p1Score}    
//         </button>
//         <button onClick={addScoreP2}>
//             Patient dead {score.p2Score}
//         </button>
//     </div>

// }
// export default ScoreKeeper;