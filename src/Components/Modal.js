import { useContext } from 'react'
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AllContext } from '../context/AllState'
import ForgotPassword from './ForgotPassword'

const Modal = memo((props) => {
    const all_state = useContext(AllContext)
    const navigate = useNavigate();
    const modal = props.modal;
    const host = all_state.host;
    const handleChange = (e) => {
        let eventName = e.target.name;
        let eventValue = e.target.value;
        all_state.setData({ ...all_state.data, [eventName]: eventValue })
    }
    const onFocus = (e) => {
        document.getElementById(`warning-${e.target.name}`).style.display = 'none';
        document.getElementById(`warning-${e.target.name}-message`).innerText = ``
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        all_state.startSpinner();
        if (all_state.urltype === 'findjobs') {
            const response = await fetch(`${host}/employee/${all_state.modalValue}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ Name: all_state.data.Name, Mobile_Number: all_state.data.Mobile_Number, Password: all_state.data.Password })
            })
            const json = await response.json();

            if (json.InternalServerError){
                navigate('/servererror')
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-${err.param}`).style.display = 'block';
                    document.getElementById(`warning-${err.param}-message`).innerText = `${err.msg}.`
                });
                all_state.stopSpinner();
            }
            else if (json.param === 'Mobile_Number' || json.param === 'Password') {
                document.getElementById(`warning-${json.param}`).style.display = 'block';
                document.getElementById(`warning-${json.param}-message`).innerText = `${json.message}.`
                all_state.stopSpinner();
            }
            else {
                localStorage.setItem('user', JSON.stringify({ auth: json.authToken, urltype: all_state.urltype }))
                navigate(`/${all_state.urltype}`,{replace:true})
            }
        }
        else {
            const response = await fetch(`${host}/PostJob/${all_state.modalValue}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ Name: all_state.data.Name, Mobile_Number: all_state.data.Mobile_Number, Password: all_state.data.Password })
            })
            const json = await response.json();

            if (json.InternalServerError){
                navigate('/servererror')
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-${err.param}`).style.display = 'block';
                    document.getElementById(`warning-${err.param}-message`).innerText = `${err.msg}.`
                });
                all_state.stopSpinner();
            }
            else if (json.param === 'Mobile_Number' || json.param === 'Password') {
                document.getElementById(`warning-${json.param}`).style.display = 'block';
                document.getElementById(`warning-${json.param}-message`).innerText = `${json.message}.`
                all_state.stopSpinner();
            }
            else {
                localStorage.setItem('user', JSON.stringify({ auth: json.authToken, urltype: all_state.urltype }))
                navigate(`/${all_state.urltype}`,{replace:true})
            }
        }
    }

    const changeModalValue = (e) => {
        all_state.setmodalValue(e.target.name);
        let warning_elements = document.getElementsByClassName('WARNING')
        for (let i = 0; i < warning_elements.length; i++) {
            warning_elements[i].style.display = 'none'
        }
    }

    const closeModal = () => {
        modal.current.style.display = 'none';
        all_state.setmodalValue('login')
        let warning_elements = document.getElementsByClassName('WARNING')
        for (let i = 0; i < warning_elements.length; i++) {
            warning_elements[i].style.display = 'none'
        }
    }
    const seePassword = (e) => {
        if (document.getElementsByName('Password')[0].type === 'password') {
            document.getElementsByName('Password')[0].type = 'text';
            e.target.className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye-slash';
        }
        else {
            document.getElementsByName('Password')[0].type = 'password';
            e.target.className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye';
        }
    }

    // Some Class Name for this Component
    const input_cls = "w3-input w3-margin-bottom w3-black w3-border w3-round-large w3-border-light-blue";
    const div_warn_cls = "w3-panel WARNING";
    const span_warn_cls = 'w3-text-red w3-medium w3-serif';
    const a_cls = 'w3-text-cyan w3-hover-text-purple';
    const btn_cls = "w3-btn w3-display-topmiddle w3-black w3-text-cyan w3-large w3-padding w3-hover-text-purple";

    //Some Style for this Component
    const style = { color: '#E6AF91', fontFamily: 'Georgia, serif' };

    return (
        <>
            {all_state.modalValue === 'forgotpassword' ?
                <>
                    <ForgotPassword />
                </>
                :
                <div id="id01" className="w3-modal" ref={modal}>
                    <div className="w3-modal-content w3-card-4 w3-animate-zoom w3-black w3-border w3-round-large w3-border-aqua" style={{ maxWidth: '400px', opacity: 0.9 }}>

                        <div className="w3-center"><br />
                            <span onClick={closeModal} className="w3-btn w3-large w3-display-topright w3-hover-text-red" title="Close">✖</span>
                        </div>

                        <form className="w3-container" onSubmit={handleSubmit}>
                            <div className="w3-section">
                                {all_state.modalValue === 'signup' &&
                                    <>
                                        <label style={style}><b>Username</b></label>
                                        <input className={input_cls} type="text" placeholder="Enter Username" name="Name" value={all_state.data.Name || ''} onChange={handleChange} onFocus={onFocus} maxLength='25' required />
                                        <div className={div_warn_cls} id='warning-Name' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Name-message'>  </span>
                                        </div>
                                    </>
                                }
                                <label style={style}><b>Mobile Number</b></label>
                                <input className={input_cls} type="tel" placeholder="Enter 10-digits mobile number" name="Mobile_Number" value={all_state.data.Mobile_Number || ''} onChange={handleChange} onFocus={onFocus} required />
                                <div className={div_warn_cls} id='warning-Mobile_Number' style={{ display: 'none' }}>
                                    <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                    <span className={span_warn_cls} id='warning-Mobile_Number-message'>  </span>
                                </div>
                                <label><b style={style}>Password</b><i className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye' style={{ marginTop: '5px',cursor:'pointer' }} onClick={seePassword}></i></label>
                                <input className="w3-input w3-black w3-border w3-round-large w3-border-light-blue" type="password" placeholder="Enter Password" name="Password" value={all_state.data.Password || ''} onChange={handleChange} onFocus={onFocus} maxLength='20' required />
                                <div className={div_warn_cls} id='warning-Password' style={{ display: 'none' }}>
                                    <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                    <span className={span_warn_cls} id='warning-Password-message'>  </span>
                                </div>
                                {all_state.modalValue === 'login' ?
                                    <>
                                        <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                                            <button className={btn_cls} type="submit" style={{ width: '40%', fontFamily: 'Georgia, serif' }} name='login' >Log in</button>
                                        </div>
                                        <span className="w3-right w3-margin-top w3-small" style={style}>Forgot  <a href='#' className={a_cls} name='forgotpassword' onClick={changeModalValue}>password?</a></span>
                                        <br /><br />
                                        <span className="w3-right w3-small" style={{ color: '#E6AF91', fontFamily: 'Georgia, serif', marginTop: '4px' }}>Need an account? <a href='#' className={a_cls} name='signup' onClick={changeModalValue}>Sign up</a></span>
                                        <br /><br />
                                    </>
                                    :
                                    <>
                                        <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                                            <button className={btn_cls} type="submit" style={{ width: '40%', fontFamily: 'Georgia, serif' }} name='signup' >Sign up</button>
                                        </div>
                                        <span className="w3-right w3-margin-top w3-small" style={style}>Already have an account?  <a href='#' className={a_cls} name='login' onClick={changeModalValue}>Log in</a></span>
                                        <br /><br />
                                    </>
                                }
                            </div>
                        </form>

                    </div>
                </div>
            }
        </>
    )
})

const Modal2 = memo((props) => {
    const all_state = useContext(AllContext);
    let host = all_state.host
    const navigate = useNavigate();
    const handleChange = (e) => {
        let evantName = e.target.name;
        let eventValue = e.target.value;
        all_state.setDetail({ ...all_state.detail, [evantName]: eventValue })
    }
    const onFocus = (e) => {
        document.getElementById(`warning-${e.target.name}`).style.display = 'none';
        document.getElementById(`warning-${e.target.name}-message`).innerText = ``
        document.getElementById(`warning2-${e.target.name}`).style.display = 'none';
        document.getElementById(`warning2-${e.target.name}-message`).innerText = ``
    }
    const handleSubmit = async (event) => {
        event.preventDefault();
        all_state.startSpinner();
        if (all_state.urltype === 'findjobs') {
            const response = await fetch(`${host}/employee/updateprofile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    "auth-token": JSON.parse(localStorage.getItem('user')).auth
                },
                body: JSON.stringify({ Name: all_state.detail.Name, Mobile_Number: all_state.detail.Mobile_Number, Age: all_state.detail.Age, Education: all_state.detail.Education, Email: all_state.detail.Email, Profession: all_state.detail.Profession, Experience: all_state.detail.Experience })
            })

            const json = await response.json();
            if (json.error==='Invalid token'){
                localStorage.removeItem('user');
                navigate('/',{replace:true})
                return;
            }
            if (json.InternalServerError){
                navigate('/servererror')
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-${err.param}`).style.display = 'block';
                    document.getElementById(`warning-${err.param}-message`).innerText = `${err.msg}.`
                    document.getElementById(`warning2-${err.param}`).style.display = 'block';
                    document.getElementById(`warning2-${err.param}-message`).innerText = `${err.msg}.`
                });
                all_state.stopSpinner();
            }
            else {
                all_state.setUser({ ...all_state.user, ...json.user })
                all_state.setProfile(false)
                props.modal_two.current.style.display = 'none';
                all_state.stopSpinner();
            }
        }
        else {
            const response = await fetch(`${host}/PostJob/postjob`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    "auth-token": JSON.parse(localStorage.getItem('user')).auth
                },
                body: JSON.stringify({ Company_Name: all_state.detail.Company_Name, Mobile_Number: all_state.detail.Mobile_Number, Post_Vacant: all_state.detail.Post_Vacant, Education_Required: all_state.detail.Education_Required, Salary: all_state.detail.Salary, Place: all_state.detail.Place, City: all_state.detail.City, Work_Desc: all_state.detail.Work_Desc })
            })

            const json = await response.json();
            if (json.error==='Invalid token'){
                localStorage.removeItem('user');
                navigate('/',{replace:true})
                return;
            }
            if (json.InternalServerError){
                navigate('/servererror');
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-${err.param}`).style.display = 'block';
                    document.getElementById(`warning-${err.param}-message`).innerText = `${err.msg}.`
                    document.getElementById(`warning2-${err.param}`).style.display = 'block';
                    document.getElementById(`warning2-${err.param}-message`).innerText = `${err.msg}.`
                });
                all_state.stopSpinner();
            }
            else {
                all_state.setPosts(all_state.posts.concat(json.user))
                props.modal_two.current.style.display = 'none';
                all_state.stopSpinner();
            }
        }
    }
    const closeModal2 = () => {
        props.modal_two.current.style.display = 'none';
    }

    const div_cls = 'w3-bar w3-black';
    const div_warn_cls = "w3-col s6 m5 w3-center";
    const label_left_cls = 'w3-bar-item w3-center';
    const label_right_cls = 'w3-bar-item w3-right w3-center';
    const input_right_cls = "w3-bar-item w3-input w3-black w3-border w3-round-large w3-border-light-blue w3-right";
    const input_left_cls = "w3-bar-item w3-input w3-margin-bottom w3-black w3-border w3-round-large w3-border-light-blue";
    const span_warn_cls = 'w3-text-red w3-medium w3-serif';
    const btn_cls = "w3-btn w3-display-middle w3-text-cyan w3-padding w3-round-large w3-border w3-border-teal w3-large w3-hover-border-purple";

    return (
        <>
            {props.for === 'employees' ?
                <>
                    <div id="id01" className="w3-modal" ref={props.modal_two}>
                        <div className="w3-modal-content w3-card-4 w3-animate-zoom w3-black w3-border w3-round-large w3-border-aqua" style={{ width: '95%', opacity: 0.9}}>

                            <div className="w3-center"><br />
                                <span onClick={closeModal2} className="w3-btn w3-large w3-display-topright w3-hover-text-red" title="Close">✖</span>
                            </div>

                            <form className="w3-container" onSubmit={handleSubmit}>
                                <div className="w3-section w3-hide-small">
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Username</b></label>
                                        <label className={label_right_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Age</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '47%' }} type="text" placeholder="Enter Your Name" name="Name" value={all_state.detail.Name || ''} onChange={handleChange} maxLength='25' onFocus={onFocus} required />
                                        <input className={input_right_cls} style={{ width: '47%' }} type="number" placeholder="Enter Your Age" name="Age" value={all_state.detail.Age || ''} onChange={handleChange} onFocus={onFocus} min='15' max='99' required />
                                    </div>
                                    <div className='w3-row'>
                                        <div className={div_warn_cls} id='warning-Name' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Name-message'></span>
                                        </div>
                                        <div className={div_warn_cls} id='warning-Age' style={{ display: 'none', float: 'left' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Age-message'> </span>
                                        </div>
                                    </div>
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Email</b></label>
                                        <label className={label_right_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Education</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '47%' }} type="email" placeholder="Enter Your Email" name="Email" value={all_state.detail.Email || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' />
                                        <input className={input_right_cls} style={{ width: '47%' }} type="text" placeholder="Enter your highest education" name="Education" value={all_state.detail.Education || ''} onChange={handleChange} onFocus={onFocus} maxLength='30'/>
                                    </div>
                                    <div className='w3-row'>
                                        <div className={div_warn_cls} id='warning-Email' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Email-message'></span>
                                        </div>
                                        <div className={div_warn_cls} id='warning-Education' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Education-message'> </span>
                                        </div>
                                    </div>
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Previous Work</b></label>
                                        <label className={label_right_cls} style={{ width: '47%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Experience</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '47%' }} type="text" placeholder="Where did you work before" name="Profession" value={all_state.detail.Profession || ''} onChange={handleChange} onFocus={onFocus} maxLength='100' />
                                        <input className={input_right_cls} style={{ width: '47%' }} type="text" placeholder="Enter years of experience" name="Experience" value={all_state.detail.Experience || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' />
                                    </div>
                                    <div className='w3-row'>
                                        <div className={div_warn_cls} id='warning-Profession' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Profession-message'></span>
                                        </div>
                                        <div className={div_warn_cls} id='warning-Experience' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Experience-message'> </span>
                                        </div>
                                    </div>
                                    <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                                        <button className={btn_cls} type="submit" style={{ width: '30%', fontFamily: 'Georgia, serif' }} name='findjobs'>Save</button>
                                    </div>
                                </div>
                                <div className="w3-section w3-hide-large w3-hide-medium">
                                    <div className='w3-bar-block w3-black' >
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Username</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter Your Name" name="Name" value={all_state.detail.Name || ''} onChange={handleChange} onFocus={onFocus} maxLength='25' required />
                                        <div className="w3-panel" id='warning2-Name' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Name-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Age</b></label>
                                        <input className={input_left_cls} type="number" placeholder="Enter Your Age" name="Age" value={all_state.detail.Age || ''} onChange={handleChange} onFocus={onFocus} min='15' max='99' required />
                                        <div className="w3-panel" id='warning2-Age' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Age-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Email</b></label>
                                        <input className={input_left_cls} type="email" placeholder="Enter Your Email" name="Email" value={all_state.detail.Email || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' />
                                        <div className="w3-panel" id='warning2-Email' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Email-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Education</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter Your highest education" name="Education" value={all_state.detail.Education || ''} onChange={handleChange} onFocus={onFocus} maxLength='30'/>
                                        <div className="w3-panel" id='warning2-Education' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Education-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Previous Work</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Where did you work before" name="Profession" value={all_state.detail.Profession || ''} onChange={handleChange} onFocus={onFocus} maxLength='100' />
                                        <div className="w3-panel" id='warning2-Profession' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Profession-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Experience</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter years of experience" name="Experience" value={all_state.detail.Experience || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' />
                                        <div className="w3-panel" id='warning2-Experience' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Experience-message'>  </span>
                                        </div>
                                    </div>
                                    <br /><br /><br />
                                    <div className='w3-display-container' style={{ height: '30px' }}>
                                        <button className={btn_cls} type="submit" style={{ width: '30%', fontFamily: 'Georgia, serif' }} name='findjobs'>Save</button>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </>
                :
                <>
                    <div id="id01" className="w3-modal" ref={props.modal_two}>
                        <div className="w3-modal-content w3-card-4 w3-animate-zoom w3-black w3-border w3-round-large w3-border-aqua" style={{ width: '95%', opacity: 0.9 }}>

                            <div className="w3-center"><br />
                                <span onClick={closeModal2} className="w3-btn w3-large w3-display-topright w3-hover-text-red" title="Close">✖</span>
                            </div>

                            <form className="w3-container" onSubmit={handleSubmit}>
                                <div className="w3-section w3-hide-small">
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '50%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Business Name</b></label>
                                        <label className={label_right_cls} style={{ width: '40%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Post Vacant</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '50%' }} type="text" placeholder="Enter your Store/Company name" name="Company_Name" value={all_state.detail.Company_Name || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                        <input className={input_right_cls} style={{ width: '40%' }} type="text" placeholder="Which position is vacant" name="Post_Vacant" value={all_state.detail.Post_Vacant || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                    </div>
                                    <div className='w3-row'>
                                        <div className={div_warn_cls} id='warning-Company_Name' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Company_Name-message'></span>
                                        </div>
                                        <div className={div_warn_cls} id='warning-Post_Vacant' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Post_Vacant-message'> </span>
                                        </div>
                                    </div>
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '50%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Required Education</b></label>
                                        <label className={label_right_cls} style={{ width: '40%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Salary</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '50%' }} type="text" placeholder="Enter the required education" name="Education_Required" value={all_state.detail.Education_Required || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' />
                                        <input className={input_right_cls} style={{ width: '40%' }} type="text" placeholder="Enter salary for this position" name="Salary" value={all_state.detail.Salary || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                    </div>
                                    <div className='w3-row'>
                                        <div className={div_warn_cls} id='warning-Education_Required' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Education_Required-message'></span>
                                        </div>
                                        <div className={div_warn_cls} id='warning-Salary' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Salary-message'> </span>
                                        </div>
                                    </div>
                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '50%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Place</b></label>
                                        <label className={label_right_cls} style={{ width: '40%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>City</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <input className={input_left_cls} style={{ width: '50%' }} type="text" placeholder="Enter Store/Company location" name="Place" value={all_state.detail.Place || ''} onChange={handleChange} onFocus={onFocus} maxLength='60' required />
                                        <input className={input_right_cls} style={{ width: '40%' }} type="text" placeholder="Enter City Name" name="City" value={all_state.detail.City || ''} onChange={handleChange} onFocus={onFocus} maxLength='25' required />
                                    </div>
                                    <div className='w3-row'>
                                        <div className="w3-col s6 m5" id='warning-Place' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-Place-message'></span>
                                        </div>
                                        <div className="w3-col s6 m5" id='warning-City' style={{ display: 'none', float: 'right' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning-City-message'></span>
                                        </div>
                                    </div>

                                    <div className={div_cls}>
                                        <label className={label_left_cls} style={{ width: '50%', color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Work Description</b></label>
                                    </div>
                                    <div className={div_cls}>
                                        <textarea className={input_left_cls} rows='4' cols='40' placeholder='Write something about work' maxLength='115' name='Work_Desc' value={all_state.detail.Work_Desc || ''} onChange={handleChange} wrap='hard'></textarea>
                                    </div>
                                    <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                                        <button className={btn_cls} type="submit" style={{ width: '30%', fontFamily: 'Georgia, serif' }} name='postjobs'>Post</button>
                                    </div>
                                </div>
                                <div className="w3-section w3-hide-large w3-hide-medium">
                                    <div className='w3-bar-block w3-black' >
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Business Name</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter your Store/Company name" name="Company_Name" value={all_state.detail.Company_Name || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                        <div className="w3-panel" id='warning2-Company_Name' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className=' w3-text-red w3-medium w3-serif' id='warning2-Company_Name-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Post Vacant</b></label>
                                        <input className={input_left_cls} type="text" placeholder="which position is vacant" name="Post_Vacant" value={all_state.detail.Post_Vacant || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                        <div className="w3-panel" id='warning2-Post_Vacant' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Post_Vacant-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Required Education</b></label>
                                        <input className="w3-input w3-bar-item w3-margin-bottom w3-black w3-border w3-round-large w3-border-light-blue" type="text" placeholder="Enter the required education" name="Education_Required" value={all_state.detail.Education_Required || ''} onChange={handleChange} onFocus={onFocus} maxLength='30'/>
                                        <div className="w3-panel" id='warning2-Education_Required' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Education_Required-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Salary</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter salary for this position" name="Salary" value={all_state.detail.Salary || ''} onChange={handleChange} onFocus={onFocus} maxLength='30' required />
                                        <div className="w3-panel" id='warning2-Salary' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Salary-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Place</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter Store/Company location" name="Place" value={all_state.detail.Place || ''} onChange={handleChange} onFocus={onFocus} maxLength='60' required />
                                        <div className="w3-panel" id='warning2-Place' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-Place-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>City</b></label>
                                        <input className={input_left_cls} type="text" placeholder="Enter City name" name="City" value={all_state.detail.City || ''} onChange={handleChange} onFocus={onFocus} maxLength='25' required />
                                        <div className="w3-panel" id='warning2-City' style={{ display: 'none' }}>
                                            <img src="images/warning.png" style={{marginRight:'5px'}} alt="warning-sign" />
                                            <span className={span_warn_cls} id='warning2-City-message'>  </span>
                                        </div>
                                        <label className={label_left_cls} style={{ color: '#E6AF91', fontFamily: 'Georgia, serif' }}><b>Work Descrpition</b></label>
                                        <textarea className={input_left_cls} rows='4' cols='50' placeholder="Write something about work" name="Work_Desc" value={all_state.detail.Work_Desc || ''} onChange={handleChange} maxLength='115' wrap='hard'></textarea>
                                    </div>
                                    <br /><br /><br />
                                    <div className='w3-display-container' style={{ height: '30px' }}>
                                        <button className={btn_cls} type="submit" style={{ width: '30%', fontFamily: 'Georgia, serif' }} name='postjobs'>Post</button>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </>
            }
        </>
    )
})

export { Modal, Modal2 }