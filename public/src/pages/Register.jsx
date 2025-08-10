import React, {useState, useEffect} from 'react';
import styled from 'styled-components';
import {Link, useNavigate} from 'react-router-dom';
import Logo from "../assets/logo.svg";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { registerRoute } from '../utils/APIRoutes';
function Register(){
    const navigate = useNavigate();
    const [values, setValues] = useState({
        username : "",
        email : "",
        password : "", 
        confirmPassword : "",
    });

    const toastOptions = {
        position : "bottom-right",
        autoClose : 8000,
        pauseOnHover : true,
        draggable : true,
        theme : "dark",
    }
    useEffect(()=> {
        if(localStorage.getItem('chat-app-user')){
            navigate('/')
        }
    }, []);
    const handleSubmit = async (event) => {
        event.preventDefault();                                           //it will just stop the default work that would have been done by the event

        if(handleValidation()){
            const{password, username, email} = values;   //this is destructuring. bascically, here 'values' is an object with given parameters and now 
                                                                          //instead of 'values.password' or 'values.username', we can direclty just use 'password' or 
                                                                          //'username' to access it like we have used in axios below.

            const {data} = await axios.post(registerRoute, {      //using async await helps make the code become more synchronous and waits for the axios to reply with the 
                                                                  //result of promise and then further work ahead.
                username,email,password
            });
            console.log(data.status);
            if(data.status === false){
                toast.error(data.msg, toastOptions); 
                return;    //if after the post request username or email is not unique it will send error message and that s displayed with toast options
            }
            else if(data.status === true){
                localStorage.setItem('chat-app-user', JSON.stringify(data.user));  //once user is registered, we will store its data in local storage of browser under key name chat-app-user
                navigate("/");  //if everything goes right we will then navigate to the chat endpoint
            }
        }
    };

    const handleValidation = ()=>{
        const{password, confirmPassword, username, email} = values;
        if(password!==confirmPassword){
            toast.error("Password and Confirm Password should be same", 
                toastOptions
            ); 
            return false;
        }
        else if(username.length<3){
            toast.error("Username should be greater than 3 characters", 
                toastOptions
            ); 
            return false;
        }
        else if(password.length<8){
            toast.error("Password should be equal or greater than 8 characters", 
                toastOptions
            ); 
            return false;
        }
        else if(email === ""){
            toast.error("Email is required",  toastOptions);
        }
        return true;
    };

    const handleChange = (event) => {
        setValues({...values, [event.target.name] : event.target.value}); //using spread operator so that it selects the particular event eg : name,email etc and updates its name to the value we are puting in that text box
    };

    return (
        <>
            <FormContainer>
                <form onSubmit={(event)=> handleSubmit(event)}>
                    <div className="brand">
                        <img src={Logo} alt="Logo" />
                        <h1>Vortext</h1>
                    </div>
                    <input type="text" placeholder='Username' name='username' onChange={(e)=> handleChange(e)} />
                    <input type="email" placeholder='Email ' name='email' onChange={(e)=> handleChange(e)} />
                    <input type="password" placeholder='Password' name='password' onChange={(e)=> handleChange(e)} />
                    <input type="password" placeholder='Confirm Password' name='confirmPassword' onChange={(e)=> handleChange(e)} />
                    <button type='submit'>Create User</button> 
                    <span>Already have an account ? <Link to="/login">Login</Link></span>     
                </form>
            </FormContainer>
            <ToastContainer/>
        </>
    )
}
//<Link> tag is used here just like <a> tag in html, unlike <a> tag which reloads the page everytime we click it, <Link> tag doesnt reload using (to = "/") prop



// const FormContainer = styled.div`
//   height: 100vh;
//   width: 100vw;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   gap: 1rem;
//   align-items: center;
//   background-color: #131324;
//   .brand {
//     display: flex;
//     align-items: center;
//     gap: 1rem;
//     justify-content: center;
//     img {
//       height: 5rem;
//     }
//     h1 {
//       color: white;
//       text-transform: uppercase;
//     }
//   }

//   form {
//     display: flex;
//     flex-direction: column;
//     gap: 2rem;
//     background-color: #00000076;
//     border-radius: 2rem;
//     padding: 3rem 5rem;
//   }
//   input {
//     background-color: transparent;
//     padding: 1rem;
//     border: 0.1rem solid #4e0eff;
//     border-radius: 0.4rem;
//     color: white;
//     width: 100%;
//     font-size: 1rem;
//     &:focus {
//       border: 0.1rem solid #997af0;
//       outline: none;
//     }
//   }
//   button {
//     background-color: #4e0eff;
//     color: white;
//     padding: 1rem 2rem;
//     border: none;
//     font-weight: bold;
//     cursor: pointer;
//     border-radius: 0.4rem;
//     font-size: 1rem;
//     text-transform: uppercase;
//     &:hover {
//       background-color: #4e0eff;
//     }
//   }
//   span {
//     color: white;
//     text-transform: uppercase;
//     a {
//       color: #4e0eff;
//       text-decoration: none;
//       font-weight: bold;
//     }
//   }
// `;

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #1f1f1f; /* Dark grey background */
  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    img {
      height: 5rem;
    }
    h1 {
      color: #ffffff;
      text-transform: uppercase;
      font-family: 'Poppins', sans-serif;
      letter-spacing: 0.1rem;
    }
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background-color: #2c2c2c; /* Darker grey background for the form */
    border-radius: 1rem;
    padding: 3rem 5rem;
    box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.3); /* Soft shadow */
  }
  
  input {
    background-color: #3a3a3a; /* Medium grey input background */
    padding: 1rem;
    border: 0.1rem solid #555555; /* Darker grey border */
    border-radius: 0.4rem;
    color: #ffffff;
    width: 100%;
    font-size: 1rem;
    transition: border 0.2s ease-in-out;
    &:focus {
      border: 0.1rem solid #00adb5; /* Teal border on focus */
      outline: none;
      background-color: #444444;
    }
  }
  
  button {
    background-color: #00adb5; /* Bright teal button */
    color: #ffffff;
    padding: 1rem 2rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 0.4rem;
    font-size: 1rem;
    text-transform: uppercase;
    transition: background-color 0.3s ease-in-out;
    &:hover {
      background-color: #007a7e; /* Darker teal on hover */
    }
  }
  
  span {
    color: #cccccc;
    text-transform: uppercase;
    font-family: 'Poppins', sans-serif;
    a {
      color: #00adb5;
      text-decoration: none;
      font-weight: bold;
    }
  }
`;





export default Register;