import React, {useState, useEffect} from 'react';
import styled from 'styled-components';
import { useNavigate} from 'react-router-dom';
import loader from "../assets/loader.gif";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { setAvatarRoute } from '../utils/APIRoutes';
import { Buffer } from 'buffer';
function SetAvatar(){
    const api = 'https://api.dicebear.com/7.x/bottts/svg?seed=';
    const navigate  = useNavigate();
    const [avatars, setAvatars] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedAvatar, setSelectedAvatar] = useState(undefined);
    const toastOptions = {
        position : "bottom-right",
        autoClose : 8000,
        pauseOnHover : true,
        draggable : true,
        theme : "dark",
    };

    useEffect(()=>{
            if(!localStorage.getItem("chat-app-user")){ //if no user is logged in atm then cannot enter setAvatar endpoint, instead will throw you to login page
                navigate("/login");
            }
        
    },[])

    const setProfilePicture = async () => {       //works when submit button is clicked
        if(selectedAvatar === undefined){          //if no avatar is selected
            toast.error("Please select an avatar", toastOptions);
        }
        else{
            const user = await JSON.parse(localStorage.getItem("chat-app-user"));   //get the user details and convert into js object
            const {data} = await axios.post(`${setAvatarRoute}/${user._id}`, {  //selects the particular user from db
                image : avatars[selectedAvatar], //stores image code in image
            });
            console.log(data);
            if(data.isSet){  //if the avatar is succesfully set
                user.isAvatarImageSet = true; //store these details
                user.avatarImage = data.image;
                localStorage.setItem("chat-app-user", JSON.stringify(user)); //store user data in local storage
                navigate('/');  //return to main page
            }
            else{
                toast.error("Error setting avatar.Please try again", toastOptions);
            }
        }
    };


useEffect(() => {
        const fetchAvatars = async () => {
            const data = [];
            for (let i = 0; i < 5; i++) {
                const response = await axios.get(`${api}/${Math.round(Math.random() * 1000)}`);
                const buffer = Buffer.from(response.data);
                data.push(buffer.toString("base64"));
            }
            setAvatars(data);
            setIsLoading(false);
        };

        fetchAvatars();
    }, []);


    return (
        <>
        {
           isLoading ? (  //if loader is true => show loader sign as api not yet fetched
           <Container>
            <img src={loader} alt="loader" className='loader' />
           </Container>
           ) : (

                <Container>
                    <div className="title-container">
                        <h1>
                            Pick an Avatar as your profile picture
                        </h1>
                    </div>
                    <div className="avatars">
                        {
                            avatars.map((avatar,index)=>{
                                return (
                                    <div 
                                    key = {index}
                                    className={`avatar ${
                                        selectedAvatar === index ? "selected" : ""
                                    }`}
                                    >
                                        <img src= {`data:image/svg+xml;base64,${avatar}`} alt="avatar" onClick={()=>setSelectedAvatar(index)}/>
                                    </div>
                                )
                            })
                        }
                    </div>
                    <button className='submit-btn' onClick={setProfilePicture}>Set as Profile Picture</button>
                </Container>
                )
        }
        <ToastContainer/>
        </>
    )
}
// const Container = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   flex-direction: column;
//   gap: 3rem;
//   background-color: #131324;
//   height: 100vh;
//   width: 100vw;

//   .loader {
//     max-inline-size: 100%;
//   }

//   .title-container {
//     h1 {
//       color: white;
//     }
//   }
//   .avatars {
//     display: flex;
//     gap: 2rem;

//     .avatar {
//       border: 0.4rem solid transparent;
//       padding: 0.4rem;
//       border-radius: 5rem;
//       display: flex;
//       justify-content: center;
//       align-items: center;
//       transition: 0.5s ease-in-out;
//       img {
//         height: 6rem;
//         transition: 0.5s ease-in-out;
//       }
//     }
//     .selected {
//       border: 0.4rem solid #4e0eff;
//     }
//   }
//   .submit-btn {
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
// `;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 3rem;
  background-color: #1f1f1f; /* Dark grey background */
  height: 100vh;
  width: 100vw;

  .loader {
    max-inline-size: 100%;
  }

  .title-container {
    h1 {
      color: #ffffff; /* White text */
      font-family: 'Poppins', sans-serif;
      letter-spacing: 0.1rem;
      text-transform: uppercase;
    }
  }

  .avatars {
    display: flex;
    gap: 2rem;

    .avatar {
      border: 0.2rem solid transparent;
      padding: 0.4rem;
      border-radius: 50%; /* Make the avatar completely round */
      display: flex;
      justify-content: center;
      align-items: center;
      transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
      img {
        height: 6rem;
        border-radius: 50%;
        transition: transform 0.3s ease-in-out;
      }

      &:hover {
        transform: scale(1.1); /* Slightly increase size on hover */
        box-shadow: 0 0 15px rgba(0, 173, 181, 0.6); /* Teal glow on hover */
      }
    }

    .selected {
      border: 0.4rem solid #00adb5; /* Teal border for selected avatar */
      box-shadow: 0 0 20px rgba(0, 173, 181, 0.8); /* Stronger teal glow when selected */
    }
  }

  .submit-btn {
    background-color: #00adb5; /* Teal button */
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
`;



export default SetAvatar