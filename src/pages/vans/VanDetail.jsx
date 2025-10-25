import React from "react";
import { useParams, Link, useLocation} from "react-router-dom";
import { getVanDetail } from "../../lib/api";

export default function VanDetail() {
  const params = useParams();
  const location= useLocation();
  console.log(location)
  const [van, setVan] = React.useState(null);

  React.useEffect(() => {
    async function loadVanDetail(){
      try{
        //getVanDetail() function either returns a promise resolve with "data" or it throws an error
        const data = await getVanDetail(params.id);
        // console.log(data)
        setVan(data);
      }
      catch(err){
        console.log(`Error: ${err}`)
      }      
    }

    loadVanDetail();
  }, [params.id]);

  const search = location.state?.search || "";
  const type = location.state?.type || "all"

  return (
    <div className="van-detail-container container">
      <Link 
        to={`..${search}`} 
        relative="path"
        className="back-button"
      >
        &larr; <span>Back to {type} vans</span>
      </Link>

      {van ? (
        <div className="van-detail">

          <div className="left-col">
            <img src={van.imageUrl} />
          </div>
        

          <div className="right-col">
            <i className={`van-type ${van.type} selected`}>{van.type[0].toUpperCase() + van.type.slice(1)}</i>
            <h2>{van.name}</h2>
            <p className="van-price">
              ${van.price}<span>/day</span>
            </p>
            <p className="van-desc">{van.description}</p>
            <button className="link-button">Rent this van</button>
          </div>
        </div>
      ) : (
        <h2>Loading...</h2>
      )}
    </div>
  );
}
