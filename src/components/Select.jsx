import React,{useId} from 'react'

function Select({
    options,
    label,
    className="",
    ...props

},ref) {
    const id=useId();
  return (
    <div className='w-full'>
        {label && <label htmlFor={id} className=''></label>}
        <select 
        {...props}
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border-gray-200 w-full ${className}`}
        >
            {/* yaha hamne direct options.map nahi use kiya hai kyunki ho sakta hai i options me value hi na ho ar agar option nahi hongi to application pakka crash karegi so we are using ?  */}
            {options?.map((option)=>(
                <option key={option} value={option}>
                    {option}
                </option>
            ))}

        </select>
    </div>
  )
}

export default React.forwardRef(Select)