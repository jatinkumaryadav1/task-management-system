import React, {useState} from 'react'; 
import userService from '../services/userService';
import '../styles/Resgister.css';
function Register () {

    // store all fileds using useState like variables

    const [user, setUser] = useState({
        name : "",
        mobileNumber : "",
        username : "",
        password : ""
    });

    // handle input field changes

    const handleChange = (event) => {
        const {name, value} = event.target;

        setUser({
            ...user,
            [name]: value
        });
    };

    // handle register button click

    const handleSubmit = async (event) => {
        event.preventDefault();

        console.log("Registration Details:", user);

        try {
            const response = await userService.registerUser(user);
                  
            console.log("API Response:", response);
            alert("User registered successfully!");


        } catch (error) {
            console.error("Registration failed:", error);
            alert("Something went wrong!");
        }
    };


    return (
        <div className="register-component">
            <h2>Register User</h2>

            <form onSubmit={handleSubmit}>
                
                <div className="form-group">
                    <label > Name</label>
                    <input 
                    type="text"
                    name="name"
                    placeholder = "Enter your name"
                    value={user.name}
                    onChange={handleChange}
                    required />
                </div>

                <div className="form-group">
                    <label > Mobile Number</label>
                    <input 
                    type="text"
                    name="mobileNumber"
                    placeholder = "Contact Number"
                    value={user.mobileNumber}
                    onChange={handleChange}
                    required />
                </div>

                <div className="form-group">
                    <label > Username</label>
                    <input 
                    type="text"
                    name="username"
                    placeholder = "Username"
                    value={user.username}
                    onChange={handleChange}
                    required />
                </div>

                <div className="form-group">
                    <label > Password</label>
                    <input 
                    type="text"
                    name="password"
                    placeholder = "Enter your password"
                    value={user.password}
                    onChange={handleChange}
                    required />
                </div>

                <button  type="submit"> 
                    Register
                </button>
            </form>
        </div>
    )
}

export default Register;