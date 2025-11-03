import axios from "axios";
import React, { useState ,useEffect} from "react";
import MyCard from "./MyCard";

export default function Ecommerce () {
    const[userDetail,setUserDetail]=useState([]);
    //const[loading,setLoading]=useState(true);

    useEffect(() => {
      axios.get('https://fakestoreapi.com/products')
      .then((response)=>{
        setUserDetail(response.data);
       
      })
      .catch((e)=>{

      })
      
    }, [])

    return(
        <>
          {console.log(userDetail)} 
          
            {
             
                userDetail.map(user=>(

                    <MyCard user={user}/>
                    // <li key={user.id}>{user.category}--{<img src="user.image"></img>}--{user.price}--{user.price}--{user.price}--{user.title}</li>
                
                ))
            }
        </>
        
    );
    

}