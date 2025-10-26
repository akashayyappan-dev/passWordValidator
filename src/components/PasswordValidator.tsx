import { useState } from 'react';
import './PasswordValidator.css'
const PasswordValidator = () => {
    const[letters,setLetters]=useState<boolean>(false);
    const[symbolState,setSymbolState]=useState<boolean>(false);
    const[numberState,setNumberState]=useState<boolean>(false);
    const symbols:string[] = [
  "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", 
  "-", "_", "=", "+", "[", "]", "{", "}", "\\", "|", 
  ";", ":", "'", "\"", ",", "<", ".", ">", "/", "?", "`", "~"
];
    const numberArray:string[]=['1','2','3','4','5','6','7','8','9','0'];

    const validatePassword=(text:string) : void =>{
        const hasSymbole=symbols.some(ele=>text.includes(ele));
        setSymbolState(hasSymbole);
        const hasNumber=numberArray.some(ele=>text.includes(ele));
        setNumberState(hasNumber);
        if(text.length>=8){
            setLetters(true)
        }
        else{
            setLetters(false)
        }
    }
  return (
    <div className='main'>
        <input type="text" id='passWordField' onChange={(e)=>validatePassword(e.target.value)}/>
        <div className="rules">
            <p className={letters ? 'yes' : 'no'}>Minimum 8 Letters</p>
            <p className={symbolState ? 'yes' : 'no'}>One Symbol Required</p>
            <p className={numberState ? 'yes' : 'no'}>One Number Required</p>
        </div>
    </div>
  )
}

export default PasswordValidator