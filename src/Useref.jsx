import React, {useRef} from "react";

function InputFocus() {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };
    return(
        <div>
            <input type="text" ref={inputRef}/>
            <button onClick={focusInput}>focus input</button>
        </div>
    )
}
export default InputFocus;
