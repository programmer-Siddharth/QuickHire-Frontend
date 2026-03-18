import { useRef, useEffect, useContext } from 'react'
import { memo } from 'react'
import { Modal2 } from './Modal'
import { AllContext } from '../context/AllState'
import Post from './Post'
import { useNavigate } from 'react-router-dom'



function Navbar(props) {
    const navigate = useNavigate();
    const sidebar = useRef();
    const myOverlay = useRef();
    const modal_two = useRef();

    const all_state = useContext(AllContext)

    useEffect(() => {
        all_state.startSpinner();
        if (localStorage.getItem('user') === null) {
            navigate('/', { replace: true });
            return;
        }

        else if (JSON.parse(localStorage.getItem('user')).urltype === 'postjobs') {
            navigate('/postjobs', { replace: true });
        }
        else {
            all_state.getUser('employee', navigate);
            all_state.setUrlType('findjobs');
            window.addEventListener('storage', (event) => {
                window.location.reload();
            })
        }
    }, [])
    const closeSideBar = () => {
        sidebar.current.style.display = "none";
        myOverlay.current.style.display = "none";
    }

    const openSideBar = () => {
        sidebar.current.style.display = "block";
        myOverlay.current.style.display = "block";
    }

    const openModal2 = () => {
        modal_two.current.style.display = 'block';
        sidebar.current.style.display = "none";
        myOverlay.current.style.display = "none";
    }

    const logout = () => {
        all_state.startSpinner();
        setTimeout(() => {
            sidebar.current.style.display = "none";
            myOverlay.current.style.display = "none";
            all_state.setUser({});
            all_state.setDetail({});
            all_state.setProfile(true);
            all_state.setPosts([]);
            localStorage.removeItem('user');
            navigate('/', { replace: true });
        }, 1000);
    };

    // Class Name for all elements of this component
    const menu_open_btn_cls = "w3-btn w3-text-teal w3-large w3-left w3-hide-small";
    const menu_close_btn_cls = "w3-bar-item w3-btn w3-text-teal w3-large w3-border-bottom w3-border-grey";
    const navbar_btn_cls = "w3-bar-item w3-btn w3-text-cyan w3-border-bottom w3-round-large w3-border-light-blue w3-medium w3-hover-text-purple w3-right";
    const navbar_btn2_cls = "w3-bar-item w3-medium w3-mobile w3-text-cyan w3-btn w3-right w3-hide-medium w3-hide-large w3-hover-text-purple";
    const span_cls = " w3-bar-item w3-small w3-mobile w3-right w3-hide-medium w3-hide-large";
    const span2_cls = " w3-bar-item w3-large w3-mobile w3-right w3-hide-medium w3-hide-large";
    const span3_cls = " w3-bar-item w3-right w3-hide-small";
    const div_sidebar_cls = "w3-sidebar w3-bar-block w3-black w3-animate-left w3-hide-small w3-border-bottom w3-border-right w3-border-top w3-round-large w3-border-aqua";
    const div_navbar_cls = "w3-bar w3-large w3-border-bottom w3-round-xlarge w3-border-aqua";

    return (
        <>
            {/* # Side Bar (only for medium and large screen) */}
            <div className={div_sidebar_cls} style={{ display: 'none', zIndex: 4, height: '40%', width: "20%" }} ref={sidebar} id="mySidebar">
                <button className={menu_close_btn_cls} onClick={closeSideBar}>|||</button>
                <button className={navbar_btn_cls} style={{ fontFamily: 'Georgia, serif' }} name='edit' onClick={openModal2}>Edit Profile</button>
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

                    {/* QuickHire (Centered for mobile) */}
                    <span
                        className="w3-hide-medium w3-hide-large"
                        style={{
                            position: "absolute",
                            top: "4px",
                            left: "10px", //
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
                        Edit Profile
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

                    {/* # Navbar for medium and large screens */}
                    <button
                        className={menu_open_btn_cls}
                        onClick={openSideBar}
                        style={{ zIndex: 5 }}
                    >
                        |||
                    </button>

                    {/* QuickHire (for desktop near menu) */}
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

                </div>
            </div>
            <div className='w3-display-middle'>
                {all_state.posts.length === 0 &&
                    <>
                        <span className='w3-center w3-small w3-black w3-border w3-border-aqua w3-round-large w3-padding w3-text-blue-grey' style={{ fontFamily: 'Georgia, serif' }}>No jobs have been posted yet.</span>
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

            <div className="w3-row-padding">
                {all_state.posts.map((post) => {
                    if (!all_state.profile) {
                        if (all_state.user.Applied.includes(post._id)) {
                            return <Post key={post._id} post={post} _for={'findjobs'} applied={true} openModal2={openModal2} />
                        }
                        else {
                            return <Post key={post._id} post={post} _for={'findjobs'} applied={false} openModal2={openModal2} />
                        }
                    }
                    else {
                        return <Post key={post._id} post={post} _for={'findjobs'} applied={false} openModal2={openModal2} />
                    }

                })}
            </div>


            <div className="w3-overlay" onClick={closeSideBar} style={{ cursor: 'pointer' }} ref={myOverlay} id="myOverlay"></div>
            <Modal2 modal_two={modal_two} for='employees' />
        </>
    )
}



export default memo(Navbar);



{/* # Navbar */ }
// <div className="w3-top">
//     <div className={div_navbar_cls} style={{ backgroundColor: '#000000', opacity: 0.9 }}>

{/* # Navbar for mobile or small Screen. */ }
// <span className={span_cls}><img src="images/user (2).png" alt="" /></span>
// <span className={span2_cls} style={{ overflowWrap: 'break-word', color: '#E6AF91', fontFamily: 'Georgia, serif' }}>{all_state.user.Name}</span>
// <button className={navbar_btn2_cls} style={{ fontFamily: 'Georgia, serif' }} name='edit' onClick={openModal2}>Edit Profile</button>
// <button className={navbar_btn2_cls} style={{ fontFamily: 'Georgia, serif' }} name='logout' onClick={logout}>Logout</button>

{/* # Navbar for medium and Large Screen. */ }
//         <button className={menu_open_btn_cls} onClick={openSideBar} style={{ zIndex: 5 }}>|||</button>
//         <span className={span3_cls} ><span className='w3-large' style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}>{all_state.user.Name}  </span><img src="images/user (2).png" alt="" /></span>
//     </div>
// </div>