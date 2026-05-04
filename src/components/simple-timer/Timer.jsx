import { useRef,useState,useEffect, use } from "react";

const Timer = () => {
    const timerRef = useRef();
    const [timer, setTimer] = useState(()=>{
        return Number(localStorage.getItem('timer')) || 0;
    });
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const startButtonRef=useRef(null);
    useEffect(() => {
        localStorage.setItem('timer', timer);
    }, [timer]);
const toggleTimer = () => {
    if (isTimerRunning) {
        clearInterval(timerRef.current); 
        timerRef.current = null;   

    } else {
        timerRef.current = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1);
        }, 1000);
    }
    setIsTimerRunning(!isTimerRunning);
};
const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;    
    setTimer(0);
    setIsTimerRunning(false);
    localStorage.removeItem('timer');
};
useEffect(() => {
    if(startButtonRef.current){
        startButtonRef.current.focus();
    } 
}, []);
    return (  
        <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg text-center shadow-lg" >
        <h2 className="text-2xl font-bold mb-4">Timer: {timer}</h2>
        <button onClick={toggleTimer} className="mt-3 mr-3 bg-green-500 text-white px-4 py-2 rounded hover-bg-green">
            {isTimerRunning ? 'Stop Timer' : 'Start Timer'}
        </button>
        <button onClick={resetTimer} className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover-bg-red">
            Reset Timer
        </button>
        
        </div>
        );
}
 
export default Timer;