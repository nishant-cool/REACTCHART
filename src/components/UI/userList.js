import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserList(){
    const [data,setData] =useState([])
    const [page,setPage] =useState(1)
    const [totalPages,setTotalPages] =useState(0)
    const [limit] = useState(5)
    const [loading,setLoading] =useState(false)
    const [error,setError] =useState(null)
    const [search,setSearch] =useState('')
    const navigate = useNavigate()

    const handleSearch=(e)=>{
        setSearch(e.target.value)
    }
    const fetchUser = async (page,limit) => {
  const MAX_RETRY = 3;
  let retry = 0;

  setLoading(true);
  setError(null);

  while (retry < MAX_RETRY) {
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`);
      if (!res.ok) throw new Error("API failed");

      const data = await res.json();
     
      setData(data);
      setLoading(false);
      const totalCount = res.headers.get('X-Total-Count')
      const totalNoPages = totalCount/limit
      setTotalPages(totalNoPages)
      return; 
    } catch (err) {
      retry++;
      if (retry === MAX_RETRY) {
        setError(err.message || "Failed to fetch");
        setLoading(false);
      }
    }
  }
};

    useEffect(()=>{
        fetchUser(page,limit)
    },[page,limit])
    const filteredUser = data.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()) )
    console.log('name',filteredUser)
    return(
        <div>
            <input type="search" value={search} onChange={handleSearch}></input>
            <div>
                {loading &&<p>Loading....</p>}
                {error&&<p> Error: {error}</p>}
            </div>
            <div>
                <>{page} out of {totalPages}</>
                <ul>
                    {!loading && !error && filteredUser.length!==0 ? filteredUser.map((user)=>(
                        <li key={user.id}>{user.name}</li>
                    )):(
                        
                            <p>no user found</p>
                       
                    )}
                </ul>
                <button disabled={page===1} onClick={()=>setPage(page-1)}>Prev</button>
                <button disabled ={page===totalPages} onClick={()=>setPage(page+1)}>Next</button>
            </div>
            <button onClick={()=> navigate('/Parent')}>Parent</button>
            <button onClick={()=> navigate('/Chart')}>Chart</button>
        </div>
    )
}
export default UserList;