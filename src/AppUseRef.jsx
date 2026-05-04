import { useRef } from 'react';
const AppUseRef = () => {
    const inputRef = useRef(null);
    console.log(inputRef);
    
    const submit = () => {
        // inputRef.current.blur();
        inputRef.current.style.backgroundColor='red'
        inputRef.current.style.color='white'
        inputRef.current.setAttribute('placeholder','Submitted')
    }
    return ( 

    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg text center">
        <h2 className="text-2xl font-bold  mb-4">UseRef Example</h2>

        <input
            type="text"
            placeholder="Type something..."
            className="w-full p-2 border rounded-lg"
            ref={inputRef}
        />
        <button onClick={submit} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg">Submit</button>
        
        </div>

);
}
 
export default AppUseRef;