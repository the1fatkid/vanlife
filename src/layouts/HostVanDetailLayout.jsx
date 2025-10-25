import React from "react";
import { useParams, Link, Outlet, NavLink } from "react-router-dom";
import { getVanDetail } from "../lib/api";

export default function HostVanDetailLayout() {
  const { id } = useParams();
  const [currentVan, setCurrentVan] = React.useState(null);

  React.useEffect(() => {
    async function loadHostVanDetail() {
      try {
        const data = await getVanDetail(id);
        setCurrentVan(data);
      } catch (err) {
        console.log(`Error: ${err}`);
      }
    }

    loadHostVanDetail();
  }, [id]);

  // if (!currentVan) {
  //   return <h1>Loading...</h1>;
  // }

  return (
    <section className="host-van-detail-container container">
      <Link to=".." relative="path" className="back-button">
        &larr; <span>Back to all vans</span>
      </Link>

      {!currentVan ? (
        <h1>Loading...</h1>
      ) : (
        <div className="host-van-detail-layout-container">
          <div className="host-van-detail">
            <img src={currentVan.imageUrl} />
            <div className="host-van-detail-info-text">
              <span className={`van-type ${currentVan.type} selected`}>
                {currentVan.type[0].toUpperCase() + currentVan.type.slice(1)}
              </span>
              <h3>{currentVan.name}</h3>
              <h4>${currentVan.price}/day</h4>
            </div>
          </div>

          <nav className="host-van-detail-nav">
            <NavLink
              to="."
              end
              className={({ isActive }) => (isActive ? "is-active" : null)}
            >
              Details
            </NavLink>
            <NavLink
              to="pricing"
              className={({ isActive }) => (isActive ? "is-active" : null)}
            >
              Pricing
            </NavLink>
            <NavLink
              to="photos"
              className={({ isActive }) => (isActive ? "is-active" : null)}
            >
              Photos
            </NavLink>
          </nav>
          <Outlet context={{ currentVan }} />
        </div>
      )}
    </section>
  );
}
