import { useEffect, useState } from "react";

export default function useFetch(url){
    const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(url);
      

      if (!response.ok) {
        throw new Error("Failed to fetch");
      }

     const data = await response.json();
      setData(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(()=>{
    if(!url) return;
    fetchData();
  },[])

  return {  data  , setData ,   loading  ,error, refetch : fetchData };
}