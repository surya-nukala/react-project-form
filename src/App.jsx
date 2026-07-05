
import { useForm } from 'react-hook-form'
import './App.css'
import axios from 'axios'
import { useState } from 'react'

function App() {
  const [resObj,setResponseObject]=useState()
  const {register, handleSubmit,formState:{errors}} =useForm()
  const onSubmit = async(data) => {
    const res=await axios.post('http://localhost:6969/check',data)
    const resData=res.data
    setResponseObject(resData)
  }

  return (
    <>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-field">
            <label type='email'>username</label>
            <input type='email' placeholder="Enter your email" {...register('username',{
              required:'Username is required',
              minLength:{
                value:5,
                message:'Username must be at least 5 characters'
              }
            })}></input>
            {errors.username && <p className='error'>{errors.username.message}</p>}
          </div>
          <div className="input-field">
            <label type='password'>Password</label>
            <input type='password' placeholder="Enter your password" {...register('password',{
              required:'Password is required',
              minLength:{
                value:8,
                message:'Password must be at least 8 characters'
              }
            })}></input>
            {errors.password && <p className='error'>{errors.password.message}</p>}
          </div>
          <div className="input-field">
            <label type='User Type'>User Type</label>
            <select {...register('userType',{
              required:'User Type is required'
            })}>
              <option value="">Select user type</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="guest">Guest</option>
            </select>
            {errors.userType && <p className='error'>{errors.userType.message}</p>}
            </div>
              {
            resObj &&
            <p className={resObj.status === 'success' ? 'success' : 'error-message'}>
              {resObj.message}
            </p>
          }
          <button type='submit'>Submit</button>
        </form>
      </div>
    </>
  )
}

export default App
