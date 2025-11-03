import React, { useCallback, useState } from "react";

export default function PasswordGEnerator(){
    const [length, setlength] = useState(8);
    const [numberAllowed, setnumberAllowed] = useState(false);
    const [charAllowed,setCharAllowed] = useState(false);
    const [password,setPassword]=useState("");

    const getPassword=useCallback(()=>{
        let pass=""
        let str="abcdefghijklmnopqtrsuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(numberAllowed) str+="0123456789"
        if(charAllowed) str+="!@#$%^&*().,;:'?/\|`~"

        for(let i=1;i<Array.length();i++){
            let char=Math.floor(Math.random*String.length+1);
            pass=str.charAt(char)
        }
        setPassword(pass)
    },[length,numberAllowed,charAllowed,setPassword])

    return(
        <>
        <h1 className='text-4xl text-center text-white'>Password Generatorr"</>
        </>
    )
}