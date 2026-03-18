import { useNavigate } from 'react-router-dom'

function ServerError() {
    const navigate = useNavigate();

    const pushBack = () => {
        navigate(-1);
    }

    return (
        <>
            <div className='w3-display-container' style={{ backgroundColor: '#95c2de', height: '100vh', width: '100%' }}>
                <div className='w3-row-padding w3-display-topmiddle'>
                    <span className='w3-col s12 w3-large w3-text-indigo w3-center w3-hide-large w3-hide-medium'>(500) <p>Internal Server Error</p></span>
                    <div className='w3-col s12 w3-medium w3-text-teal w3-center w3-hide-large w3-hide-medium' style={{ color: 'black', fontFamily: 'Georgia, serif' }}>Sorry, something went wrong on our end. We are currently trying to fix the problem.<p>We suggest you to <span className='w3-text-cyan w3-hover-text-purple' style={{ textDecoration: 'underline', cursor: 'pointer' }} onClick={pushBack}>Go Back</span> or visit here later.</p></div>
                    <span className='w3-col s12 w3-xxlarge w3-text-indigo w3-center w3-hide-small'>(500) <p>Internal Server Error</p></span>
                    <div className='w3-col s12 w3-large w3-text-teal w3-center w3-hide-small' style={{ color: 'black', fontFamily: 'Georgia, serif' }}>Sorry, something went wrong on our end. We are currently trying to fix the problem.<p>We suggest you to <span className='w3-text-cyan w3-hover-text-purple' style={{ textDecoration: 'underline', cursor: 'pointer' }} onClick={pushBack}>Go Back</span> or visit here later.</p></div>
                </div>
            </div>
        </>
    )
}

export default ServerError;

