import React, { useRef, useContext, useEffect } from 'react'
import { Modal } from './Modal'
import { AllContext } from '../context/AllState'
import { useNavigate } from 'react-router-dom'


function Home(props) {
    const navigate = useNavigate();
    const all_state = useContext(AllContext);
    const modal = useRef();

    useEffect(() => {
        if (localStorage.getItem('user') === null) {
            all_state.stopSpinner();
        } else {
            navigate(`/${JSON.parse(localStorage.getItem('user')).urltype}`, { replace: true });
        }
    }, []);

    const openModal = (e) => {
        if (localStorage.getItem('user') != null) {
            window.location.reload();
        } else {
            modal.current.style.display = 'block';
            all_state.setUrlType(e.target.name);
        }
    };

    const btnStyle = {
        width: "100%",
        padding: "12px",
        fontSize: "18px",
        background: "linear-gradient(90deg, #36d1dc, #5b86e5)",
        color: "white",
        border: "none",
        transition: "all 0.3s ease",
        cursor: "pointer"
    };

    return (
        <>
            <div className="w3-display-container" style={{ height: "100vh" }}>

                <div className="w3-display-middle w3-center w3-animate-opacity" style={{ width: "90%", maxWidth: "500px" }}>

                    {/* Glass Card */}
                    <div
                        className="w3-card-4 w3-round-xlarge"
                        style={{
                            padding: "45px 25px",
                            background: "rgba(255, 255, 255, 0.1)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.3)",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.2)"
                        }}
                    >

                        {/* Build Your Future With */}
                        <div
                            style={{
                                fontSize: "18px",
                                marginBottom: "8px",
                                fontWeight: "400",
                                letterSpacing: "0.5px",
                                background: "linear-gradient(90deg, #0f2027, #2c5364, #11998e)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                opacity: 0.9
                            }}
                        >
                            Build Your Future With
                        </div>

                        {/* QuickHire Branding */}
                        <div
                            style={{
                                fontSize: "36px",
                                fontWeight: "bold",
                                letterSpacing: "1px",
                                fontFamily: "Georgia, serif",
                                background: "linear-gradient(90deg, #2196F3, #9C27B0)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                textShadow: "0 0 8px rgba(156, 39, 176, 0.5)"
                            }}
                        >
                            QuickHire
                        </div>

                        {/* Subtitle */}
                        <div style={{
                            fontSize: "18px",
                            marginBottom: "25px",
                            fontWeight: "400",
                            letterSpacing: "0.5px",
                            background: "linear-gradient(90deg, #0f2027, #2c5364, #11998e)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            opacity: 0.9
                        }}>
                            Quickly Find or Post Jobs in your area.
                        </div>

                        {/* Buttons */}
                        <button
                            className="w3-button w3-round-xlarge w3-margin-bottom"
                            style={btnStyle}
                            name="postjobs"
                            onClick={openModal}
                            onMouseOver={(e) => {
                                e.target.style.transform = "scale(1.05)";
                                e.target.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
                            }}
                            onMouseOut={(e) => {
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "none";
                            }}
                            onMouseDown={(e) => {
                                e.target.style.transform = "scale(0.97)";
                            }}
                            onMouseUp={(e) => {
                                e.target.style.transform = "scale(1.05)";
                            }}
                        >
                            Post Jobs
                        </button>

                        <button
                            className="w3-button w3-round-xlarge"
                            style={btnStyle}
                            name="findjobs"
                            onClick={openModal}
                            onMouseOver={(e) => {
                                e.target.style.transform = "scale(1.05)";
                                e.target.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
                            }}
                            onMouseOut={(e) => {
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "none";
                            }}
                            onMouseDown={(e) => {
                                e.target.style.transform = "scale(0.97)";
                            }}
                            onMouseUp={(e) => {
                                e.target.style.transform = "scale(1.05)";
                            }}
                        >
                            Find Jobs
                        </button>

                    </div>
                </div>
            </div>

            <Modal modal={modal} />
        </>
    );
}

export default Home

// style={maxWidth:'90vw',height:'50vh', position: 'relative', top: '10px', left: '10px',overflowY:'scroll',overflowX:'hidden' }

// function Home(props) {
//     const navigate = useNavigate();
//     const all_state = useContext(AllContext)
//     useEffect(() => {
//         if (localStorage.getItem('user') === null) {
//             all_state.stopSpinner();
//             return;
//         }
//         else {
//             navigate(`/${JSON.parse(localStorage.getItem('user')).urltype}`, { replace: true })
//         }
//     }, [])

//     // Class Name for all elements of this component.
//     const div_cls = "w3-bar-block w3-display-container w3-display-middle";
//     const btn_cls = "w3-bar-item w3-margin-top w3-center w3-btn w3-serif w3-2019-eden w3-round-xlarge w3-border w3-border-aqua w3-xlarge w3-hover-black";
//     const span1_cls = "w3-bar-item w3-center w3-xxlarge";
//     const span2_cls = "w3-bar-item w3-center w3-xlarge"
//     //

//     const modal = useRef() // this ref used for show and hide in Login and signup Modal
//     const openModal = (e) => {
//         if (localStorage.getItem('user') != null) {
//             window.location.reload();
//         }
//         else {
//             modal.current.style.display = 'block';
//             all_state.setUrlType(e.target.name)
//         }
//     }
//     return (
//         <>

//             <div className={div_cls} style={{ position: 'fixed' }}>
//                 <span className={span1_cls} style={{ fontFamily: 'Georgia, serif', color: '#363945' }}>Welcome</span>
//                 <span className={span2_cls} style={{ fontFamily: 'Georgia, serif', color: '#6A2E2A' }}>Find or Post Jobs in your area.</span>{/*#6A2E2A */}
//                 <button className={btn_cls} style={{ opacity: 0.9 }} name='postjobs' onClick={openModal}>Post Jobs</button>
//                 <button className={btn_cls} style={{ opacity: 0.9 }} name='findjobs' onClick={openModal}>Find Jobs</button>
//             </div>
//             <Modal modal={modal} />
//         </>
//     )
// }
















































































