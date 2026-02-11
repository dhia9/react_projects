import { useState } from "react"
import {v4 as uuid} from "uuid";

export default function EmojiClicker(){
    const [listEmoji,setListEmoji]=useState([{id:uuid(),emoji:randomEmojiPicker()}])
    const AddEmoji=()=>{
        return setListEmoji((AncientListEmoji)=>{
            return [...AncientListEmoji,{id:uuid(),emoji:randomEmojiPicker()}]
        })
    }
    function randomEmojiPicker(){
        let emojiList=["👌","😂","👍","😊","🤣","❤️","🙌","😍","💕","😘","😒","😁"]
        return emojiList[Math.floor(Math.random()*emojiList.length)]
    }
    function deleteEmojie(id){
        console.log(id)
        
        setListEmoji(prevlistEmoji=>prevlistEmoji.filter(e=>{
            return e.id!==id
        }))
    
    }

    function replaceEmoji(emoji){
        setListEmoji(prevlistEmoji=>prevlistEmoji.map(e=>{
            return (
                {id:uuid(),emoji:emoji}

            )
        }))

    }
    return (
    <div>
        {listEmoji.map(objEmoj=>{
            return(
                <span onClick={()=>deleteEmojie(objEmoj.id)} style={{fontSize:"4rem"}} key={objEmoj.id}>{objEmoj.emoji}</span>
            )
        })}
        <button onClick={AddEmoji}>Add Emoji</button>
        <button onClick={()=>replaceEmoji("❤️")}>
            make them all hearts 
        </button>
    </div>)
    
}