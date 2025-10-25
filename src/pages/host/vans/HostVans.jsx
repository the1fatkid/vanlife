import React from "react"
import { Link } from "react-router-dom"
import { getHostVans } from '../../../lib/api';

export default function HostVans() {
    const [vans, setVans] = React.useState([])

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
    }, [])

    const hostVansEls = vans.map(van => (
        <Link
            to={van.id}
            key={van.id}
            className="host-van-link-wrapper"
        >
            <div className="host-van-single" key={van.id}>
                <img src={van.imageUrl} alt={`Photo of ${van.name}`} />
                <div className="host-van-info">
                    <h3>{van.name}</h3>
                    <p>${van.price}/day</p>
                </div>
            </div>
        </Link>
    ))

    return (
        <section className="host-vans">
            <h1 className="host-vans-title container">Your listed vans</h1>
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
        </section>
    )
}