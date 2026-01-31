  
    
    
    
    function useFetch(url){
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(() => {

        async function fetchData() {
            try {
                let response = await axios.get(url)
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


    }, [url])
      return { data, loading, error };
}



export default useFetch;