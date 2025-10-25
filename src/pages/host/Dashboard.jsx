import React from 'react';
import { getHostVans } from '../../lib/api';
import { Link } from "react-router-dom";
import { BsStarFill } from "react-icons/bs";

export default function Dashboard() {
  const [vans, setVans] = React.useState([]);

  React.useEffect(() => {
    async function loadHostVans(){
      try{
        const data = await getHostVans();
        setVans(data);
      }
      catch(err){
        console.log(`Error: ${err}`)
      }
    }
    loadHostVans();
  }, []);

  const hostVansEls = vans.map((van) => (
    <Link to={`vans/${van.id}`} key={van.id} className="host-van-link-wrapper">
      <div className="host-van-single" key={van.id}>
        <img src={van.imageUrl} alt={`Photo of ${van.name}`} />
        <div className="host-van-info">
          <h3>{van.name}</h3>
          <p>${van.price}/day</p>
        </div>
      </div>
    </Link>
  ));

  return (
    <>
      <section className="host-dashboard-earnings">
        <div className="container">
          <div className="info">
            <h1>Welcome!</h1>
            <p>
              Income last <span>30 days</span>
            </p>
            <h2>$2,260</h2>
          </div>
          <Link to="income">Details</Link>
        </div>
      </section>
      <section className="host-dashboard-reviews">
        <div className="container">
          <h2>Review score</h2>

          <BsStarFill className="star" />

          <p>
            <span>5.0</span>/5
          </p>
          <Link to="reviews">Details</Link>
        </div>
      </section>
      <section className="host-dashboard-vans">
        <div className="container">
          <div className="top">
            <h2>Your listed vans</h2>
            <Link to="vans">View all</Link>
          </div>
          <div className="host-vans-list container">
                {
                    vans.length > 0 ? (
                        <section>
                            {hostVansEls}
                        </section>

                    ) : (
                            <h2>Loading...</h2>
                        )
                }
          </div>
        </div>
      </section>
    </>
  );
}
