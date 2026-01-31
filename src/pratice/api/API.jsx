import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';


const API = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(() => {

        async function fetchData() {
            try {
                let response = await axios.get("https://jsonplaceholder.typicode.com/users")
                console.log("data is ", response)
               

                setData(response.data)

            }
            catch (error) {

                console.log("err is ", error.message)
                setError(error.message)
            }
            finally {
                setLoading(false)
            }

        }

        fetchData()


    }, [])
  if (loading) return <h2>Loading...</h2>
  if (error) return <h2>Error: {error}</h2>

    return (
        <>
            <h1>api pratice </h1>
            <h2>{loading}</h2>
            <h2>{error}</h2>
          
                {data.map((ele, inx) => {
                        return (

                            <div>
                                <h1>data id is :{ele.id}</h1>
                                <h1>data id is :{ele.name}</h1>

                                {/* <h1>data id is :{ele.company}</h1> */}


                            </div>


                        )
                    })
                }
        

        </>
    )
}

export default API