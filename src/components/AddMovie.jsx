import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AddMovie = () => {
  const [title,setTitle] = useState()
  const [rating, setRating] = useState()
  const [description, setDescription] = useState()

  const navigate = useNavigate()

  const handleMovies = (e)=> {
    e.preventDefault()
    const newMovies = {
      id:Date.now(),
      title:title,
      rating:rating,
      description:description
    }
    const oldMovies = JSON.parse(localStorage.getItem('movies') || [])
    const updateMovies = [...oldMovies,newMovies]
    localStorage.setItem('movies',JSON.stringify(updateMovies))
    navigate('/')
  }

  return (
    <>
   
<div className='container w-75 border my-3 py-3 rounded'>
<Link type="submit" className="btn btn-outline-dark ms-1"> Back </Link>
 <h3 className='text-warning'>Add New Movie</h3>
  <form onSubmit={handleMovies}>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label text-danger">Title</label>
    <input type="text" className="form-control bg-dark text-white" id="exampleInputEmail1" aria-describedby="emailHelp" 
    onChange={(e)=>setTitle(e.target.value)}/>
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label  text-danger">Rating</label>
    <input type="text" className="form-control bg-dark text-white" id="exampleInputPassword1" 
    onChange={(e)=>setRating(e.target.value)}/>
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label  text-danger">Description</label>
    <input type="text" className="form-control bg-dark text-white" id="exampleInputPassword1" 
    onChange={(e)=>setDescription(e.target.value)}/>
  </div>
  <button type="submit" className="btn btn-warning">Add Movie</button>
</form>
</div>
  </>

  )
}

export default AddMovie