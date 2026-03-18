import { useContext, memo } from 'react'
function Loader() {
    return (
        <>
            <div className='w3-display-middle' id='spinner' style={{ display: 'none', zIndex: '4' }}>
                <i className="w3-spin w3-xxlarge fa-solid fa-spinner" style={{ color: '#183153' }}></i>
            </div>
            <div className="w3-overlay" style={{ cursor: 'pointer',display:'none' }} id="spinnerOverlay"></div>
        </>
    )
}

export default memo(Loader)