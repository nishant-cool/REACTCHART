import { useState } from "react";

function CreateProfile(){
    const [form,setForm] =useState ({
        name:"",
        email:"",
        password:"",
        confirmPassword:"",
        role:"user"
    })
    const [error,setError] =useState({})

    const handleChange=(e)=>{
        const {name,value} = e.target;
        setForm((prev)=>({...prev,[name]:value}))
    }
    const handleSubmit =(e)=>{
        e.preventDefault()
            let newErros ={}
    if(!form.name.trim()){
        newErros.name ="Name is required"
    }
    if(!form.email){
        newErros.email ="Email is required"
    }else if(!/\S+@\S+\.\S+/.test(form.email)){
        newErros.email ="Email format is invalid"
    }
    if(!form.password){
        newErros.password ="Password is required"
    }else if(form.password.length<7){
        newErros.password="Password length"
    }
    if(form.password!==form.confirmPassword){
        newErros.confirmPassword = "Password did not match"
    }
    setError(newErros)
    }


    return(
        <div >
            <form onSubmit={handleSubmit}>
                <h2>Create Profile</h2>
                <label style={{marginRight:"30px"}}>Name</label>
                <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} ></input>
                {error.name && <p style={{ color: "red" }}>{error.name}</p>}
                <br></br>
                <label style={{marginRight:"35px"}}>Email</label>
                <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange}  ></input>
                 {error.email && <p style={{ color: "red" }}>{error.email}</p>}
                <br></br>
                <label style={{marginRight:"6px"}}>Password</label>
                <input type="password" name="password" placeholder="password" value={form.password} onChange={handleChange} ></input>
                 {error.password && <p style={{ color: "red" }}>{error.password}</p>}
                <br></br>
                 <label style={{marginRight:"6px"}}>ConfirmPassword</label>
                <input type="password" name="confirmPassword" placeholder="confirm-password" value={form.confirmPassword} onChange={handleChange}  ></input>
                {error.confirmPassword && (
                <p style={{ color: "red" }}>{error.confirmPassword}</p>
                )}
                <br>
                </br>
                <label style={{ marginRight: "35px" }}>Role</label>
                <select name="role" value={form.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                </select>
                <br />

                <button type="submit">Sign Up</button>

            </form>

        </div>
    )
}
export default CreateProfile