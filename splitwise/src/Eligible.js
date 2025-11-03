import React from "react";

function Eligible(props){

    let a="";
    console.log("#######")
    console.log(a)

    if(props.age >= 18){
            a="You are eligible";
        }else{
            a="You are not eligible";
        }

    return (
        <>
           {a}
        </>
       
    );
    
}

export default Eligible;