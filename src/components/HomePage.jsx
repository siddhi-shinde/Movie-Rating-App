import React, { useEffect, useState } from 'react'
import movies from '../data'
import { CiStar } from "react-icons/ci";
import { Link, useParams } from 'react-router-dom';

const HomePage = () => {
  const [movie, setMovie] = useState([])

  useEffect(()=>{  
    if(movie.length>0){
      localStorage.setItem('movies',JSON.stringify(movie))
    }
  },[movie])


  useEffect(()=> {
    const storedMovies = localStorage.getItem('movies')
    if(storedMovies && JSON.parse(storedMovies).length>0){
      setMovie(JSON.parse(storedMovies))
    }else{
      setMovie(movies)
    }
  }, [])

  return (
    <>
    <h3 className='text-warning mt-5 text-center '>MovieList</h3>
    <div className='container h-75 bg-dark rounded p-3 border'>
    
     {
     movies.map((m,i)=> (
       
    <table className="table-dark text-danger"  key={m.id}>
   <tbody>
    <tr className='table'>
      <td >{m.title}</td>
      <td ><CiStar /><CiStar /><CiStar /><CiStar /><CiStar /></td>
    </tr>
    </tbody>
    </table>
        
    ))
  }
<Link to={'/addmovie'} >Add New Movie</Link>
</div> 
    </>
    
  )
}

export default HomePage