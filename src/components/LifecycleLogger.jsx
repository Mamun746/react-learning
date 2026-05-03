import { useState,useEffect} from 'react';
const LifecycleLogger = () => {
    const [count, setCount] = useState(0);
    //Component DidMount and ComponentWillUnmount
    useEffect(() => {
        console.log('LifecycleLogger function component mounted');
        return () => {
            console.log('LifecycleLogger function component unmounted');
        };
    }, []);
    //Component DidUpdate for count state
    useEffect(() => {
        console.log(`Count changed to ${count}`);
    }, [count]);
    return (  
    <div className="logger-container">
        <h2>Lifecycle logger component function</h2>
        <p>Count: {count}</p>
        <button className="secondary-btn" onClick={() => setCount(count + 1)}>Update</button>
    </div>
    );
}
 
export default LifecycleLogger;