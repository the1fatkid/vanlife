import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Vans from './pages/vans/Vans'
import VanDetail from './pages/vans/VanDetail'
import Dashboard from './pages/host/Dashboard'
import Income from './pages/host/Income'
import Reviews from './pages/host/Reviews'
import HostVans from './pages/host/vans/HostVans'
import HostVanDetailLayout from './layouts/HostVanDetailLayout'
import HostVanInfo from './pages/host/vans/HostVanInfo'
import HostVanPricing from './pages/host/vans/HostVanPricing'
import HostVanPhotos from './pages/host/vans/HostVanPhotos'
import HostLayout from './layouts/HostLayout'


function App() {

  return (
    <BrowserRouter>
     
      <Routes>
        
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="vans" element={<Vans/>}/>
          <Route path="vans/:id" element={<VanDetail/>}/>

          <Route path="host" element={<HostLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path="income" element={<Income/>}/>
            <Route path="vans" element={<HostVans/>}/>

            <Route path="vans/:id" element={<HostVanDetailLayout/>}>
              <Route index element={<HostVanInfo/>}/>
              <Route path="pricing" element={<HostVanPricing/>}/>
              <Route path="photos" element={<HostVanPhotos/>}/>
            </Route>
          
            <Route path="reviews" element={<Reviews/>}/>
          </Route>

          <Route path="*" element={<NotFound/>} />
        </Route>
      
      </Routes>
       
    </BrowserRouter>
       
  )
}

export default App
