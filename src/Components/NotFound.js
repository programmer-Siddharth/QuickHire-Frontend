import { useNavigate } from 'react-router-dom'

function PageNotFound() {
    const navigate=useNavigate();

    const pushBack = () => {
        navigate(-1);
    }

    return (
        <>
            <div className='w3-display-container' style={{backgroundColor: '#95c2de',height: '100vh',width: '100%'}}>
                <div className='w3-row-padding w3-display-topmiddle'>
                    <span className='w3-col s12 w3-jumbo w3-text-indigo w3-center'>404</span>
                    <div className='w3-col s12 w3-large w3-text-teal w3-center' style={{ color: 'black', fontFamily: 'Georgia, serif' }}>Maybe this page moved? Got deleted? Never existed in the first place?<p>Let's go <span className='w3-text-cyan w3-hover-text-purple' style={{ textDecoration: 'underline', cursor: 'pointer' }} onClick={pushBack}>Back</span> and try from there.</p></div>
                </div>
            </div>
        </>
    )
}

export default PageNotFound;