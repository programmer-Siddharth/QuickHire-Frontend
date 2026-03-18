import { useRef, useContext, useEffect } from 'react'
import { Modal2 } from './Modal'
import { AllContext } from '../context/AllState'
import Post from './Post'
import Applicants from './Applicants'
import { useNavigate } from 'react-router-dom'

function Navbar_two() {
    const navigate = useNavigate();
    const all_state = useContext(AllContext)
    const sidebar = useRef();
    const myOverlay = useRef()
    useEffect(() => {
        all_state.startSpinner();
        if (localStorage.getItem('user') === null) {
            navigate('/', { replace: true });
            return;
        }

        else if (JSON.parse(localStorage.getItem('user')).urltype === 'findjobs') {
            navigate('/findjobs', { replace: true });
        }
        else {
            all_state.getUser('PostJob', navigate);
            all_state.getApplicants(navigate);
            all_state.setUrlType('postjobs')
            window.addEventListener('storage', (event) => {
                window.location.reload();
            })
        }
    }, [])

    const modal_two = useRef()
    const openModal2 = (e) => {
        modal_two.current.style.display = 'block';
    }
    const closeSideBar = () => {
        sidebar.current.style.display = "none";
        myOverlay.current.style.display = "none";
    }
    const openSideBar = () => {
        sidebar.current.style.display = "block";
        myOverlay.current.style.display = "block";
    }
    const showPost = () => {
        document.getElementById('Allposts').style.display = 'block';
        document.getElementById('AllApplicants').style.display = 'none'
        document.getElementById('empty_applicants').style.display = 'none'
        document.getElementById('empty_posts').style.display = 'block'
        sidebar.current.style.display = "none";
        myOverlay.current.style.display = "none";
    }
    const seeApplicants = () => {
        document.getElementById('Allposts').style.display = 'none';
        document.getElementById('AllApplicants').style.display = 'block'
        document.getElementById('empty_posts').style.display = 'none'
        document.getElementById('empty_applicants').style.display = 'block'
        sidebar.current.style.display = "none";
        myOverlay.current.style.display = "none";
    }
    const handleConfirm = (e) => {
        document.getElementById('id02').style.display = 'none'
        if (e.target.name === 'Delete') {
            all_state.startSpinner();
            all_state.Delete(e.target.id, navigate)
        }
        return;
    }

    const logout = () => {
        all_state.startSpinner();
        setTimeout(() => {
            sidebar.current.style.display = "none";
            myOverlay.current.style.display = "none";
            localStorage.removeItem('user');
            all_state.setUser({ 'Applied': [] });
            all_state.setPosts([]);
            navigate('/', { replace: true });
        }, 1000);
    }

    // Class Name for all elements of this component
    const menu_open_btn_cls = "w3-btn w3-text-teal w3-large w3-left w3-hide-small";
    const menu_close_btn_cls = "w3-bar-item w3-btn w3-text-teal w3-large w3-border-bottom w3-border-grey";
    const navbar_btn_cls = "w3-bar-item w3-btn w3-text-cyan w3-border-bottom w3-round-large w3-border-light-blue w3-medium w3-hover-text-purple w3-right";
    const navbar_btn2_cls = "w3-bar-item w3-medium w3-mobile w3-text-cyan w3-btn w3-right w3-hide-medium w3-hide-large w3-hover-text-purple";
    const navbar_btn3_cls = "w3-col s6 w3-btn w3-text-cyan w3-border-bottom w3-round-large w3-border-light-blue w3-medium w3-hover-text-purple";
    const navbar_btn4_cls = "w3-bar-item w3-right w3-btn w3-text-cyan w3-large w3-hover-text-purple w3-hide-small";
    const span_cls = "w3-bar-item w3-small w3-mobile w3-right w3-hide-medium w3-hide-large";
    const span2_cls = "w3-bar-item w3-large w3-mobile w3-right w3-hide-medium w3-hide-large";
    const span3_cls = "w3-bar-item w3-right w3-hide-small";
    const div_sidebar_cls = "w3-sidebar w3-bar-block w3-black w3-animate-left w3-hide-small w3-border-bottom w3-border-right w3-border-top w3-round-large w3-border-aqua";
    const div_navbar_cls = "w3-bar w3-black w3-large w3-border-bottom w3-round-xlarge w3-border-aqua";

    return (
        <>

            {/* # Side Bar (only for medium and large screen) */}
            <div className={div_sidebar_cls} style={{ display: 'none', zIndex: '5', height: '165px', width: "20%" }} ref={sidebar} id="mySidebar">
                <button className={menu_close_btn_cls} onClick={closeSideBar}>|||</button>
                <button className={navbar_btn_cls} style={{ fontFamily: 'Georgia, serif' }} name='Your Posts' onClick={showPost}>Your Posts</button>
                <button className={navbar_btn_cls} style={{ fontFamily: 'Georgia, serif' }} name='Applicants' onClick={seeApplicants}>Applicants</button>
                <button className={navbar_btn_cls} style={{ fontFamily: 'Georgia, serif' }} name='logout' onClick={logout}>Log out</button>
            </div>

            {/* # Navbar */}
            <div className="w3-top">
                <div
                    className={div_navbar_cls}
                    style={{
                        background: "rgba(0, 0, 0, 0.6)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        borderBottom: "1px solid rgba(255,255,255,0.1)",
                        position: "relative"
                    }}
                >

                    {/*QuickHire (Mobile - Top Left) */}
                    <span
                        className="w3-hide-medium w3-hide-large"
                        style={{
                            position: "absolute",
                            top: "4px",
                            left: "10px",
                            pointerEvents: "none",

                            fontSize: "16px",
                            fontWeight: "bold",
                            fontFamily: "Georgia, serif",

                            background: "linear-gradient(90deg, #2196F3, #9C27B0)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            textShadow: "0 0 8px rgba(156, 39, 176, 0.5)"
                        }}
                    >
                        QuickHire
                    </span>

                    {/* # Navbar for mobile */}
                    <span className={span_cls}>
                        <img src="images/user (2).png" alt="" />
                    </span>

                    <span
                        className={span2_cls}
                        style={{
                            overflowWrap: 'break-word',
                            color: '#E6AF91',
                            fontFamily: 'Georgia, serif'
                        }}
                    >
                        {all_state.user.Name}
                    </span>

                    <button
                        className={navbar_btn2_cls}
                        style={{
                            fontFamily: 'Georgia, serif',
                            background: "transparent",
                            color: "white"
                        }}
                        name='edit'
                        onClick={openModal2}
                    >
                        Post Job
                    </button>

                    <button
                        className={navbar_btn2_cls}
                        style={{
                            fontFamily: 'Georgia, serif',
                            background: "transparent",
                            color: "white"
                        }}
                        name='logout'
                        onClick={logout}
                    >
                        Logout
                    </button>

                    {/* Mobile extra buttons */}
                    <div className='w3-row w3-bar-item w3-mobile w3-right w3-hide-medium w3-hide-large'>
                        <button
                            className={navbar_btn3_cls}
                            style={{ fontFamily: 'Georgia, serif' }}
                            name='Your Posts'
                            onClick={showPost}
                        >
                            Your Posts
                        </button>
                        <button
                            className={navbar_btn3_cls}
                            style={{ fontFamily: 'Georgia, serif' }}
                            name='Applicants'
                            onClick={seeApplicants}
                        >
                            Applicants
                        </button>
                    </div>

                    {/* # Navbar for medium and large screens */}
                    <button
                        className={menu_open_btn_cls}
                        onClick={openSideBar}
                        style={{ zIndex: 4 }}
                    >
                        |||
                    </button>

                    {/* QuickHire (Desktop) */}
                    <span
                        className="w3-bar-item w3-hide-small"
                        style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            fontFamily: "Georgia, serif",

                            background: "linear-gradient(90deg, #2196F3, #9C27B0)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            textShadow: "0 0 8px rgba(156, 39, 176, 0.5)"
                        }}
                    >
                        QuickHire
                    </span>

                    <span className={span3_cls}>
                        <span
                            className='w3-large'
                            style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}
                        >
                            {all_state.user.Name}
                        </span>
                        <img src="images/user (2).png" alt="" />
                    </span>

                    <button
                        className={navbar_btn4_cls}
                        style={{
                            fontFamily: 'Georgia, serif',
                            marginTop: '1px',
                            background: "transparent",
                            color: "white"
                        }}
                        name='Post Job'
                        onClick={openModal2}
                    >
                        Post Job
                    </button>

                </div>
            </div>

            <div className='w3-row-padding w3-display-middle' id='empty_posts' style={{ display: 'block', width: '230px' }}>
                {all_state.posts.length === 0 &&
                    <>
                        <span className='w3-col s12 w3-center w3-small w3-black w3-border w3-border-aqua w3-round-large w3-text-blue-grey' style={{ fontFamily: 'Georgia, serif' }}>No posts to view. Please post job.</span>{/*No jobs have been posted yet */}
                    </>
                }
            </div>

            <div className="w3-row-padding w3-display-middle" id="empty_applicants" style={{ display: 'none', width: '230px' }}>
                {all_state.applicants.length === 0 &&
                    <>
                        <span className="w3-col s12 w3-center w3-small w3-black w3-border w3-border-aqua w3-round-large w3-text-blue-grey" style={{ fontFamily: 'Georgia, serif' }}>No one applied to your job post.</span>{/*No jobs have been posted yet */}
                    </>
                }
            </div>

            <br />
            <br />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />
            <br className='w3-hide-large w3-hide-medium' />

            <div className="w3-row-padding" id='Allposts' style={{ display: 'block' }}>
                {all_state.posts.map((post) => {
                    return <Post key={post._id} post={post} _for={'postjobs'} id={post._id} />
                })}
            </div>
            <div className="w3-row-padding" id='AllApplicants' style={{ display: 'none' }}>
                {all_state.applicants.map((applicant, index) => {
                    return <Applicants key={index} indx={index} applicant={applicant} id={applicant._id} />
                })}
            </div>
            <div id="id02" className="w3-modal">
                <div className="w3-modal-content w3-hide-small w3-row-padding w3-animate-zoom w3-center w3-black w3-border w3-round-large w3-border-grey" style={{ maxWidth: '300px' }}>
                    <span className='w3-col s12 w3-margin-top w3-text-cyan w3-small' style={{ fontFamily: 'Georgia, serif' }}><i className="w3-xlarge w3-margin-right fa-solid fa-circle-exclamation" style={{ color: '#183153' }}></i>Are you sure you want to delete this job post ?</span>
                    <span className='w3-col s12 w3-margin-top w3-text-teal w3-tiny' style={{ fontFamily: 'Georgia, serif' }}><b>Note:-</b>This will also remove all applicants who has applied for this post.</span>
                    <button className="w3-button w3-col s5 w3-text-cyan w3-medium w3-margin-top w3-margin-bottom w3-margin-left w3-border w3-border-green w3-round-large" style={{ fontFamily: 'Georgia, serif' }} name='Delete' onClick={handleConfirm} >Ok</button>
                    <button className="w3-button w3-col s5 w3-text-cyan w3-medium w3-margin-top w3-margin-bottom w3-margin-left w3-border w3-border-red w3-round-large" style={{ fontFamily: 'Georgia, serif' }} name='Cancel' onClick={handleConfirm} >Cancel</button>
                </div>
                <div className="w3-modal-content w3-display-middle w3-hide-large w3-hide-medium w3-black w3-border w3-round-large w3-border-grey" style={{ maxWidth: '500px' }}>
                    <div className='w3-row-padding' style={{ width: '250px' }}>
                        <span className='w3-col s12 w3-center w3-text-cyan w3-medium' style={{ fontFamily: 'Georgia, serif' }}><i className="w3-xlarge w3-margin-top fa-solid fa-circle-exclamation" style={{ color: '#183153', marginRight: '5px' }}></i>Are you sure you want to delete this post ?</span>
                        <span className='w3-col s12 w3-center w3-text-teal w3-small' style={{ marginTop: '5px', fontFamily: 'Georgia, serif' }}><b>Note:-</b>This will also remove all applicants who has applied for this post.</span>
                        <button className="w3-button w3-col s5 w3-text-cyan w3-medium w3-margin-top w3-margin-bottom w3-margin-left w3-border w3-border-green w3-round-large" style={{ fontFamily: 'Georgia, serif' }} name='Delete' onClick={handleConfirm} >Ok</button>
                        <button className="w3-button w3-col s5 w3-text-cyan w3-medium w3-margin-top w3-margin-bottom w3-margin-left w3-border w3-border-red w3-round-large" style={{ fontFamily: 'Georgia, serif' }} name='Cancel' onClick={handleConfirm} >Cancel</button>
                    </div>
                </div>
            </div>

            <div className="w3-overlay" onClick={closeSideBar} style={{ cursor: 'pointer' }} ref={myOverlay} id="myOverlay"></div>
            <Modal2 modal_two={modal_two} for='providers' />

        </>
    )

}

export default Navbar_two

{/* # Navbar */ }
// <div className="w3-top">
//     <div className={div_navbar_cls} style={{ opacity: 0.8 }}>

{/* # Navbar for mobile or small Screen. */ }
// <span className={span_cls} ><img src="images/user (2).png" alt="" /></span>
// <span className={span2_cls} style={{ overflowWrap: 'break-word', color: '#E6AF91', fontFamily: 'Georgia, serif' }}>{all_state.user.Name}</span>
// <button className={navbar_btn2_cls} style={{ fontFamily: 'Georgia, serif' }} name='edit' onClick={openModal2}>Post Job</button>
// <button className={navbar_btn2_cls} style={{ fontFamily: 'Georgia, serif' }} name='logout' onClick={logout}>Logout</button>

// <div className='w3-row w3-bar-item w3-mobile w3-right w3-hide-medium w3-hide-large'>
//     <button className={navbar_btn3_cls} style={{ fontFamily: 'Georgia, serif' }} name='Your Posts' onClick={showPost}>Your Posts</button>
//     <button className={navbar_btn3_cls} style={{ fontFamily: 'Georgia, serif' }} name='Applicants' onClick={seeApplicants}>Applicants</button>
// </div>

{/* # Navbar for medium and Large Screen. */ }
//         <button className={menu_open_btn_cls} onClick={openSideBar} style={{ zIndex: 4 }}>|||</button>
//         <span className={span3_cls} ><span className='w3-large' style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}>{all_state.user.Name}  </span><img src="images/user (2).png" alt="" /></span>
//         <button className={navbar_btn4_cls} style={{ fontFamily: 'Georgia, serif', marginTop: '1px' }} name='Post Job' onClick={openModal2}>Post Job</button>
//     </div>
// </div>
