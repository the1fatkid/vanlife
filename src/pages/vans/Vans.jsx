import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getVans } from "../../lib/api";

export default function Vans() {
  const [vans, setVans] = React.useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const typeFilter = searchParams.get("type");
  // console.log(typeFilter);
  // console.log(`Component re-rendered!! vans : ${vans}, loading: ${loading}, error : ${error}`)

  React.useEffect(() => {
    async function loadVans() {
      setLoading(true);
      try { 
      // getVans() function either returns a promise resolve with "data.vans" or it throws an error
        const data = await getVans();
        setVans(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadVans();
  }, []);

  // console.log(vans);

  const displayedVans = typeFilter
    ? vans.filter((van) => van.type === typeFilter)
    : vans;

  const vanElements = displayedVans.map((van) => (
    <div key={van.id} className="van-tile">
      <Link 
        to={`/vans/${van.id}`}
        state= {{
          search : `?${searchParams.toString()}`,
          type: typeFilter
        }}
      >
        <img
          src={van.imageUrl}
          className="van-img"
          alt={`Image of ${van.name} van.`}
        />

        <div className="van-info">
          <p>{van.name}</p>
          <p>
            ${van.price} <br /> <span>/day</span>
          </p>
        </div>
        <i className={`van-type ${van.type} selected`}>
          {van.type[0].toUpperCase() + van.type.slice(1)}
        </i>
      </Link>
    </div>
  ));

  function handleFilterChange(key, value) {
    // Unlike prevState in setState, prevParams can be directly mutated
    setSearchParams((prevParams) => {
      if (value === null) {
        prevParams.delete(key);
      } else {
        prevParams.set(key, value);
      }
      return prevParams;
    });
  }

  if (loading) {
    return <h1 aria-live="polite">Loading...</h1>;
  }

  if (error) {
    return <h1 aria-live="assertive">There was an error: {error.message}</h1>;
  }

  return (
    <div className="van-list-container container">
      <h1>Explore our van options</h1>

      <div className="van-list-filter-buttons">

        <button
          onClick={() => handleFilterChange("type", "simple")}
          className={`van-type simple ${
            typeFilter === "simple" ? "selected" : ""
          }`}
        >
          Simple
        </button>
        <button
          onClick={() => handleFilterChange("type", "luxury")}
          className={`van-type luxury ${
            typeFilter === "luxury" ? "selected" : ""
          }`}
        >
          Luxury
        </button>
        <button
          onClick={() => handleFilterChange("type", "rugged")}
          className={`van-type rugged ${
            typeFilter === "rugged" ? "selected" : ""
          }`}
        >
          Rugged
        </button>
        {/* Conditionally rendering 'Clear filter' button */}
        {typeFilter ? (
          <button
            onClick={() => handleFilterChange("type", null)}
            className="van-type clear-filters"
          >
            Clear filter
          </button>
        ) : null}
      </div>

      <div className="van-list">{vanElements}</div>
    </div>
  );
}
