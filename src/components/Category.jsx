import { useEffect, useState, useRef } from "react";
import {Link} from "react-router-dom"


function Category() {
  const [constants,setConstants]= useState(undefined);
  useEffect(()=>{
    loadConstants();
  },[]);
  const loadConstants = async ()=>{
    const res = await fetch("http://localhost:3000/api/constants");
    const responses = await res.json();
    if(responses.status){
      setConstants(responses.data);
    }
  }

  return (
    <div className="grid grid-cols-2 gap-2 justify-center">
       {constants?.category.map((cat)=>
            <Link to={`/category/${cat}`} key={cat} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition">
              <h2 className="text-lg font-semibold text-pink-600 text-center">{cat}</h2>
            </Link>
       )}
    </div>
  );
}

export default Category;
