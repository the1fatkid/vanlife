/*  (Vans.jsx)
    getVans() function either returns a promise resolve with "data.vans" or it throws an error
*/
export async function getVans(){
   
    try{
        const res= await fetch("/api/vans");
        if (!res.ok) {
            throw {
                message: "Failed to fetch vans", 
                statusText: res.statusText,
                status: res.status
            }
        }
        const data = await res.json()
        return data.vans;  
    }
    catch(err){
        throw new Error(err);
    }
}

/*  (VanDetail.jsx)
    getVanDetail() function either returns a promise resolve with "data" or it throws an error
*/
export async function getVanDetail(id){
    try{
        const res = await fetch(`/api/vans/${id}`);
        if (!res.ok) {
            throw {
                message: "Failed to fetch van details", 
                statusText: res.statusText,
                status: res.status
            }
        }

        const data = await res.json();
        return data.vans;
    }
    catch(err){
        throw new Error(err);
    }
}

/*  (HostVans.jsx)
    getHostVans() function either returns a promise resolve with "data.vans" or it throws an error
*/
export async function getHostVans(){
    try{
        const res= await fetch("/api/host/vans");
        if (!res.ok) {
            throw {
                message: "Failed to fetch host vans", 
                statusText: res.statusText,
                status: res.status
            }
        }

        const data = await res.json()
        // console.log(data)
        return data.vans;
    }
    catch(err){
        throw new Error(err);
    }
}


/*  (HostVanDetail.jsx)
    getHostVanDetail() function either returns a promise resolve with "data.vans" or it throws an error
*/
export async function getHostVanDetail(id){
    try{
        const res= await fetch(`/api/host/vans/${id}`);
         if (!res.ok) {
            throw {
                message: "Failed to fetch host van details", 
                statusText: res.statusText,
                status: res.status
            }
        }

        const data = await res.json()
        // console.log(data);
        return data.vans;
    }
    catch(err){
        throw new Error(err);
    }
}


// export async function getVans(id) {
//     const url = id ? `/api/vans/${id}` : "/api/vans"
//     const res = await fetch(url)
//     if (!res.ok) {
//         throw {
//             message: "Failed to fetch vans",
//             statusText: res.statusText,
//             status: res.status
//         }
//     }
//     const data = await res.json()
//     return data.vans
// }

// export async function getHostVans(id) {
//     const url = id ? `/api/host/vans/${id}` : "/api/host/vans"
//     const res = await fetch(url)
//     if (!res.ok) {
//         throw {
//             message: "Failed to fetch vans",
//             statusText: res.statusText,
//             status: res.status
//         }
//     }
//     const data = await res.json()
//     return data.vans
// }
