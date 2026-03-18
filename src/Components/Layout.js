import { Outlet } from "react-router-dom"
import Loader from './Loader'

function Body() {
    return (
        <>
            <div style={{ width: '100%', height: '100vh', position: 'fixed', backgroundColor: 'rgba(224, 181, 137,1.0)' }}>
                <img src='images/geeks-ga.jpg' alt='' style={{ width: '100%', height: '100%', objectFit: 'fill', opacity: 0.8 }} />
            </div>
            <Loader />
            <Outlet />
        </>
    )
}

export default Body