
import { useState } from "react"
import { useSelector, useDispatch } from 'react-redux'
import { add ,sub,div,mult} from "../features/calc/calcSlice";
export default function Calculater() {
    const [firstNumber, setFirstNumber] = useState(0);
    const [secondNumber, setSecondNumber] = useState(0);
   

    const dispatch = useDispatch();
    const  calc = useSelector((state) =>state.calc.value);
    return <div>
        <div style={{display:'flex', flexDirection:"column", gap:10}}>
            <label>First Number:</label>
            <input  value={firstNumber} onChange={(e) => {
                setFirstNumber(e.target.value);
            }} />
            <label>Second Number:</label>
            <input  value={secondNumber} onChange={(e) => {
                setSecondNumber( e.target.value);
            }} />
            <button
            onClick={ ()=>{
                dispatch(
                    add({firstNumber, secondNumber})
                );
            }}
            >Add</button>
            <button
            onClick={()=>{
                dispatch(sub({firstNumber, secondNumber}));
            }}
            >sub</button>
            <button
            onClick={()=>{
                dispatch(mult({firstNumber, secondNumber}));
            }}
            >muilt</button>
            <button
            onClick={()=>{
                dispatch(div({firstNumber, secondNumber}));
            }}
            >divide</button>
        </div>
        <h3>{calc}</h3>
    </div>
}