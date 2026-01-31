import { useParams,useSearchParams } from "react-router-dom";


function User() {
  const { id } = useParams(); // get dynamic value
  const [searchParams,setSearchParams] = useSearchParams()

  setSearchParams({
  category: "mobile",
  price: "20000"
});

const category = searchParams.get("category");
const price = searchParams.get("price");

  return <h2>User ID: {id}</h2>;

}

export default User;
