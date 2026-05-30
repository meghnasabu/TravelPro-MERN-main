import { useState } from "react"

const RegistrationUseState = () =>{
    const [name,setName] = useState("")
    console.log(name);
    const [pass,setPass] = useState("")
    console.log(pass);
    const [email,setEmail] = useState("")
    console.log(email);
    
    return(
        <div>
            <div><h1>Registration Page</h1></div>
            <div><input type="text" placeholder="Enter your Name" onChange={(e)=> setName(e.target.value)}></input></div><br></br>
            <div><input type="text" placeholder="Enter your password" onChange={(g)=> setPass(g.target.value)}></input></div><br></br>
            <div><input type="email" placeholder="Enter your Email" onChange={(h)=> setEmail(h.target.value)}></input></div>
        </div>
    )
}
export default RegistrationUseState