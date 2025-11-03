import React from "react";
import { Button, Input} from '@mui/material';

function Form (){
    
    return(
        <>
        <div>
            <p>First Name*</p>
            <input type="text"></input>
            <p>Last Name*</p>
            <input type="text"></input>
            <p>First E mail*</p>
            <input type="text"></input>
            <p>First Contact*</p>
            <input type="text"></input>
            <p>Gender*</p>

            Male <input type="radio" name="gender" ></input>
            Female  <input type="radio" name="gender"></input>
            <p>Your best subjet</p>
            English<input type="checkbox"></input>
            Maths<input type="checkbox"></input>
            Physics<input type="checkbox"></input>

            <p>Upload resume*</p>
            <input type="text"></input>
            <p>Enter URL</p>
            <input type="text"></input>

            <p>Select your choice</p>
            <select name="choices" id="cars">
                <option value="Option A">Option A</option>
                <option value="Option B">Option B</option>
                <option value="Option C">Option C</option>
                <option value="Option D">Option D</option
                
                
                
                >
            </select>
            
            <p>About</p>
            <input type="text-area"></input>

            <Button variant="contained">Reset</Button>
            <Button variant="contained">Submit</Button>


        </div>
        </>
    );
        
}
export default Form;