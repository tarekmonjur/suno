import { forwardRef, useId, ReactNode } from "react";
interface inputObj  {
    label?: string;
    type?: string;
    className?: string;
    placeholder?: string;
    name?: string
    errorMsg?: string
    children?: ReactNode
}
function InputCompo(
    {label, type = "text", className = "",placeholder = "", name, errorMsg, children, ...props}:inputObj,
    ref:any
){
    const id = useId()
    return (
        <div>
            {label && 
            <label htmlFor={id}>
                <input
                placeholder={placeholder}
                type={type}
                className={` ${className}`}
                ref={ref}
                id={id}
                {...props}
                />
            </label>
            }

            {
            !label?  
            <>
            {/* {errorMsg && <p></p>} */}
            <input
                placeholder={placeholder}
                type={type}
                className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 max-h-50px ${className}`}
                ref={ref}
                id={id}
                {...props}
                name={name}
                />
                {children}
            </>
                 : ""
                 }
        </div>
    )
}

export default forwardRef(InputCompo)


