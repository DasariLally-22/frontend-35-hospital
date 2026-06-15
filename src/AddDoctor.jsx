import axios from 'axios'
import React, { useState } from 'react'

export default function AddDoctor() {
    const[name,setName] = useState("")
    const[salary,setSalary]=useState("")
    const[gender,setGender]=useState("")
    const[age,setAge]=useState("")
    const[specialization,setSpecialization]=useState("")
    // function handleName(e){
    //     setName(e.target.value)
    // }

    function handleSubmit(e){
        e.preventDefault()
        // axios.post("https://doc-back.onrender.com/doctors",{
        //     // backend key:our key in AddDoctor
        //     name:name,
        //     salary:salary,
        //     gender:gender,
        //     age:age,
        //     specialization:specialization
        // })

        const newDoctor = {
            name:name,
            salary:salary,
            gender:gender,
            age:age,
            specialization:specialization
        }
        const response = axios.post("https://doc-back.onrender.com/doctors",newDoctor)
        response.then((res)=>{
            console.log(res.data)
            alert("Doctor added successfully")
        }).catch((err)=>{
            console.log(err)
        })
    }

  return (
    <div>
      <h1>Register doctor</h1>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" 
        placeholder='enter your name'
        value={name}
        // onChange={handleName}
        onChange={(e)=>setName(e.target.value)}
        name='name'
        />
        <br />
        <input type="text" 
        placeholder='enter your salary'
        value={salary}
        onChange={(e)=>setSalary(e.target.value)}
        name='salary'
        />
        <br />
        <select name="gender" 
        value={gender} onChange={(e)=>setGender(e.target.value)}>
            <option value="">Enter your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
        </select>
        <br />
        <input type="number" 
        placeholder='enter your age'
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        name='age'
        />
        <br />
        <input type="text" 
        placeholder='enter your specialization'
        value={specialization}
        onChange={(e)=>setSpecialization(e.target.value)}
        name='specialization'
        />
        <br />
        <button>Add Doctor</button>
      </form>
    </div>
  )
}