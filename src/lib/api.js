
import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, getDocs, getDoc, query, where} from "firebase/firestore/lite";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDLhrrjFGh0BTKRfXPnnRqna99UBR-dEBI",
  authDomain: "vanlife-7466f.firebaseapp.com",
  projectId: "vanlife-7466f",
  storageBucket: "vanlife-7466f.firebasestorage.app",
  messagingSenderId: "449576812419",
  appId: "1:449576812419:web:20cdd3d593acfaf48900b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const vansCollectionRef = collection(db, "vans")



/*  (Vans.jsx) */
export async function getVans(){
    const querySnapshot = await getDocs(vansCollectionRef)
    const dataArr = querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
    return dataArr;
}


/*  (VanDetail.jsx)  */
export async function getVanDetail(id){
    const docRef = doc(db, "vans", id)
    const vanSnapshot = await getDoc(docRef)
    return {
        ...vanSnapshot.data(),
        id: vanSnapshot.id
    }
}


/*  (HostVans.jsx) */
export async function getHostVans(){
    const q = query(vansCollectionRef, where("hostId", "==", "123"))
    const querySnapshot = await getDocs(q)
    const dataArr = querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
    return dataArr
}


/*  (HostVanDetailLayout.jsx) 
    Use the getVanDetail function for now to pull in the van details
*/
// export async function getHostVanDetail(id){
    
// }

