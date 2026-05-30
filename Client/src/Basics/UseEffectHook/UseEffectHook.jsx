import { useEffect, useState } from "react"

const UseEffectHook = () =>{
    const [name,setName] = useState("")
    const [address,setAddress] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

   useEffect(()=> {
        console.log('hai');
        setName(prompt("Enter your name"))
        setAddress(prompt("Enter your Address"))
        setEmail(prompt("Enter your email"))
        setPassword(prompt("Enter your password"))

    },[])
    return(       
         <div>
           <div>{name}</div>
           <div>{address}</div>
           <div>{email}</div>
           <div>{password}</div>
           </div> 
        
            
    )
}
export default UseEffectHook