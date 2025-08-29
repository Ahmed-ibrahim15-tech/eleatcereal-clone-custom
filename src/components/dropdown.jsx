import { useState } from "react"

const Dropdown = ({label , children ,hoverable =true}) =>{
    const [open,setOpen] = useState(false)
    const classContent = `absolute right-0 w-fit bg-gray-200 shadow-md z-10 p-2  ${hoverable ? "hidden group-hover:block " : open? "block" : "hidden"}`
    
    return(
    <div className={`Dropdown relative ${hoverable? "group" : ""}`}>
        <span className="cursor-pointer" onClick={()=>!hoverable && setOpen(!open)}>{label}</span>
        <div className={classContent}>
            {children}
        </div>
    </div>
)
}

export default Dropdown