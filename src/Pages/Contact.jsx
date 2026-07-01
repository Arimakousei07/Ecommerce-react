import React, { useState } from 'react'

function Contact() {
const [form, setForm] = useState({
    name:'',
    phone:'',
    message:''
  })

  const [submitData, setSubmitData] = useState(null);

  const handaleChange =(e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = (e)=>{
    e.preventDefault()
    setSubmitData(form)
    console.log(e)
  }
  return (
    <div className=''>
      <div className='w-2xl m-auto my-15 border border-gray-200 p-4'>
        <p className='text-center text-3xl font-extrabold'>Contact Us</p>
        <form action="" onSubmit={handleSubmit} >
          <div className='mt-5'>
            <label htmlFor="" >Name <span className='text-red-500'>*</span></label>
            <input type="text" placeholder='Enter Name' onChange={handaleChange} name='name' className='border-gray-200 border w-full p-2 pl-3 focus:outline-gray-300'/>
          </div>
          <div className='mt-5'>
            <label htmlFor="" >Phone <span className='text-red-500'>*</span></label>
            <input type="phone" placeholder='Enter Phone Number' onChange={handaleChange} name='phone' className='border-gray-200 border w-full p-2 pl-3 focus:outline-gray-300'/>
          </div>
          <div className='mt-5'>
            <label htmlFor="" >Message <span className='text-red-500'>*</span></label>
            <textarea name="" id="" rows= '6' placeholder='Type your message here....' onChange={handaleChange} name='message' className='border-gray-200 border w-full p-2 pl-3 focus:outline-gray-300 '></textarea>
          </div>
          <div className='text-right mt-4'>
            <button type='submit' className='bg-black text-white p-2 px-4 rounded-md'>Submit</button>
          </div>
        </form>
        {
          submitData &&(
            <div className='mt-5'>
              <h1>================== Result ===================</h1>
              <p>Name: {form.name}</p>
              <p>Phone:  {form.phone}</p>
              <p>Address:  {form.message}</p>
            </div>
          )
        }
      </div>
      
    </div>
  )
}

export default Contact