import { useContext, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AllContext } from '../context/AllState'

function ForgotPassword() {
    const all_state = useContext(AllContext);
    const host = all_state.host;
    const navigate = useNavigate();
    const otp_timer = useRef();

    const handleChange = (e) => {
        let eventName = e.target.name;
        let eventValue = e.target.value;
        all_state.setOtpData({ ...all_state.otpdata, [eventName]: eventValue })
    }

    const onFocus = (e) => {
        document.getElementById(`warning-${e.target.name.toLowerCase()}`).style.display = 'none';
        document.getElementById(`warning-${e.target.name.toLowerCase()}-message`).innerText = ``
    }

    const getOTP = async (e) => {
        e.preventDefault();
        all_state.startSpinner();
        if (all_state.urltype === 'findjobs') {
            const response = await fetch(`${host}/employee/giveotp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ Mobile_Number: all_state.otpdata.Mobile_Number })
            })
            const json = await response.json();
            if (json.InternalServerError){
                navigate('/servererror')
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-mobile_number`).style.display = 'block';
                    document.getElementById(`warning-mobile_number-message`).innerText = `${err.msg}.`
                });
            }
            else if (json.param === 'Mobile_Number') {
                document.getElementById(`warning-mobile_number`).style.display = 'block';
                document.getElementById(`warning-mobile_number-message`).innerText = `${json.message}.`
            }
            else {
                //Resend OTP timer.
                let timer_val = 60;
                document.getElementById('resendotp').disabled = true;
                otp_timer.current = setInterval(function () {
                    all_state.setOtptimerval(timer_val);
                    if (timer_val === 0) {
                        document.getElementById('resendotp').disabled = false;
                        all_state.setOtptimerval();
                        clearInterval(otp_timer.current);
                    }
                    else {
                        timer_val--;
                    }
                }, 1000);
                all_state.setOtpData({ ...all_state.otpdata, 'otp_value': json.otp });
                document.getElementById('mobile_number').style.display = 'none';
                document.getElementById('otp').style.display = 'block';
                document.getElementById(`warning-mobile_number`).style.display = 'none';
                document.getElementById(`warning-mobile_number-message`).innerText = ``
            }
        }
        else {
            const response = await fetch(`${host}/PostJob/giveotp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ Mobile_Number: all_state.otpdata.Mobile_Number })
            })
            const json = await response.json();
            if (json.InternalServerError){
                navigate('/servererror')
                all_state.stopSpinner();
                return;
            }
            if (json.errors !== undefined) {
                json.errors.forEach(err => {
                    document.getElementById(`warning-mobile_number`).style.display = 'block';
                    document.getElementById(`warning-mobile_number-message`).innerText = `${err.msg}.`
                });
            }
            else if (json.param === 'Mobile_Number') {
                document.getElementById(`warning-mobile_number`).style.display = 'block';
                document.getElementById(`warning-mobile_number-message`).innerText = `${json.message}.`
            }
            else {
                //Resend OTP timer
                let timer_val = 60;
                document.getElementById('resendotp').disabled = true;
                otp_timer.current = setInterval(function () {
                    all_state.setOtptimerval(timer_val);
                    if (timer_val === 0) {
                        document.getElementById('resendotp').disabled = false;
                        all_state.setOtptimerval();
                        clearInterval(otp_timer.current);
                    }
                    else {
                        timer_val--;
                    }
                }, 1000);
                all_state.setOtpData({ ...all_state.otpdata, 'otp_value': json.otp });
                document.getElementById('mobile_number').style.display = 'none';
                document.getElementById('otp').style.display = 'block';
                document.getElementById(`warning-mobile_number`).style.display = 'none';
                document.getElementById(`warning-mobile_number-message`).innerText = ``
            }
        }
        all_state.stopSpinner();
    }

    const compareOTP = async (e) => {
        if (all_state.otpdata.User_Otp === undefined) {
            document.getElementById(`warning-user_otp`).style.display = 'block';
            document.getElementById(`warning-user_otp-message`).innerText = 'Please enter the OTP sent to your mobile number.';
        }
        else if (all_state.otpdata.User_Otp === all_state.otpdata.otp_value) {
            all_state.startSpinner();
            setTimeout(() => {
                document.getElementById('otp').style.display = 'none';
                document.getElementById('new_password').style.display = 'block';
                document.getElementById(`warning-user_otp`).style.display = 'none';
                document.getElementById(`warning-user_otp-message`).innerText = '';
                all_state.stopSpinner();
            }, 1000)
        }
        else {
            document.getElementById(`warning-user_otp`).style.display = 'block';
            document.getElementById(`warning-user_otp-message`).innerText = 'OTP did not match';
        }
    }

    const changePassword = async (e) => {
        if (all_state.otpdata.New_Password === undefined) {
            document.getElementById(`warning-new_password`).style.display = 'block';
            document.getElementById(`warning-new_password-message`).innerText = 'Please enter your new password.';
        }
        else if (all_state.otpdata.Confirm_Password === undefined) {
            document.getElementById(`warning-confirm_password`).style.display = 'block';
            document.getElementById(`warning-confirm_password-message`).innerText = 'Please confirm your new password.';
        }
        else if (all_state.otpdata.New_Password.length < 8 || all_state.otpdata.New_Password.length > 20) {
            document.getElementById(`warning-new_password`).style.display = 'block';
            document.getElementById(`warning-new_password-message`).innerText = 'Password length should be 8 to 20 characters only.';
        }
        else if (all_state.otpdata.New_Password === all_state.otpdata.Confirm_Password) {
            all_state.startSpinner();
            if (all_state.urltype === 'findjobs') {
                const response = await fetch(`${host}/employee/changepassword`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ Mobile_Number: all_state.otpdata.Mobile_Number, Password: all_state.otpdata.New_Password })
                })
                const json = await response.json()
                if (json.InternalServerError){
                    navigate('/servererror')
                    all_state.stopSpinner();
                    return;
                }
                if (json.errors !== undefined) {
                    json.errors.forEach(err => {
                        document.getElementById(`warning-new_password`).style.display = 'block';
                        document.getElementById(`warning-new_password-message`).innerText = `${err.msg}.`
                    });
                    all_state.stopSpinner();
                }
                else {
                    document.getElementById(`warning-new_password`).style.display = 'none';
                    document.getElementById(`warning-new_password-message`).innerText = ``
                    document.getElementById(`warning-confirm_password`).style.display = 'none';
                    document.getElementById(`warning-confirm_password-message`).innerText = '';
                    localStorage.setItem('user', JSON.stringify({ auth: json.authToken, urltype: all_state.urltype }))
                    closeModal();
                    navigate(`/${all_state.urltype}`,{replace:true});
                }
            }
            else {
                const response = await fetch(`${host}/PostJob/changepassword`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ Mobile_Number: all_state.otpdata.Mobile_Number, Password: all_state.otpdata.New_Password })
                })
                const json = await response.json()
                if (json.InternalServerError){
                    navigate('/servererror')
                    all_state.stopSpinner();
                    return;
                }
                if (json.errors !== undefined) {
                    json.errors.forEach(err => {
                        document.getElementById(`warning-new_password`).style.display = 'block';
                        document.getElementById(`warning-new_password-message`).innerText = `${err.msg}.`
                    });
                    all_state.stopSpinner();
                }
                else {
                    document.getElementById(`warning-new_password`).style.display = 'none';
                    document.getElementById(`warning-new_password-message`).innerText = ``
                    document.getElementById(`warning-confirm_password`).style.display = 'none';
                    document.getElementById(`warning-confirm_password-message`).innerText = '';
                    localStorage.setItem('user', JSON.stringify({ auth: json.authToken, urltype: all_state.urltype }))
                    closeModal();
                    navigate(`/${all_state.urltype}`,{replace:true});
                }
            }
        }
        else {
            document.getElementById(`warning-confirm_password`).style.display = 'block';
            document.getElementById(`warning-confirm_password-message`).innerText = 'New password and confirm password does not match.';
        }
    }

    const closeModal = () => {
        document.getElementById('forgot_password').style.display = 'none'
        all_state.setmodalValue('login')
        all_state.setOtpData({});
        clearInterval(otp_timer.current);
        all_state.setOtptimerval();

    }

    const seePassword = (e) => {
        if (document.getElementsByName(e.target.id)[0].type === 'password') {
            document.getElementsByName(e.target.id)[0].type = 'text';
            e.target.className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye-slash';
        }
        else {
            document.getElementsByName(e.target.id)[0].type = 'password';
            e.target.className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye';
        }
    }

    // Some Class Name for this Component
    const input_cls = "w3-input w3-margin-bottom w3-black w3-border w3-round-large w3-border-light-blue";
    const div_warn_cls = "w3-panel WARNING";
    const span_warn_cls = 'w3-text-red w3-medium w3-serif';
    const btn_cls = "w3-btn w3-display-middle w3-text-cyan w3-padding w3-round-large w3-border w3-border-teal w3-medium w3-hover-border-purple";

    //Some Style for this Component
    const style = { color: '#E6AF91', fontFamily: 'Georgia, serif' };

    return (
        <>
            <div id="forgot_password" className="w3-modal" style={{ display: 'block' }}>
                <div className="w3-modal-content w3-card-4 w3-animate-zoom w3-black w3-border w3-round-large w3-border-aqua" style={{ maxWidth: '350px', maxHeight: '400px', opacity: 0.9 }}>

                    <div className="w3-center"><br />
                        <span onClick={closeModal} className="w3-btn w3-large w3-display-topright w3-hover-text-red" title="Close Modal">✖</span>
                    </div>

                    {/* Mobile number for otp */}
                    <div className="w3-section w3-margin" id='mobile_number' style={{ display: 'block' }}>
                        <label><b style={style}>Mobile Number</b></label>
                        <input className={input_cls} type="tel" placeholder="Enter registered Mobile Number" name="Mobile_Number" value={all_state.otpdata.Mobile_Number || ''} onChange={handleChange} onFocus={onFocus} required />
                        <div className={div_warn_cls} id='warning-mobile_number' style={{ display: 'none' }}>
                            <img src="images/warning.png" style={{ marginRight: '5px' }} alt="warning-sign" />
                            <span className={span_warn_cls} id='warning-mobile_number-message'>  </span>
                        </div>
                        <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                            <button className={btn_cls} type="submit" style={{ width: '30%', fontFamily: 'Georgia, serif' }} onClick={getOTP}>Next</button>
                        </div>
                    </div>

                    {/* OTP Section */}
                    <div className="w3-section w3-margin" id='otp' style={{ display: 'none' }}>
                        <label><b style={style}>OTP sent to Number</b></label>
                        <input className={input_cls} type="text" placeholder="Enter 5-digits otp" name="User_Otp" value={all_state.otpdata.User_Otp || ''} onChange={handleChange} onFocus={onFocus} required />
                        <div className={div_warn_cls} id='warning-user_otp' style={{ display: 'none' }}>
                            <img src="images/warning.png" style={{ marginRight: '5px' }} alt="warning-sign" />
                            <span className={span_warn_cls} id='warning-user_otp-message'>  </span>
                        </div>
                        <div className='w3-display-container w3-margin-top' style={{ height: '30px', width: '100%' }}>
                            <button className="w3-btn w3-right w3-text-cyan w3-padding w3-round-large w3-border w3-border-teal w3-medium w3-hover-border-purple" type="submit" style={{ width: '30%', marginLeft: '4px', fontFamily: 'Georgia, serif' }} onClick={compareOTP}>Next</button>
                            <button id='resendotp' className="w3-btn w3-left w3-text-blue-grey w3-medium w3-hover-text-purple" style={{ width: '51%', fontFamily: 'Georgia, serif' }} onClick={getOTP}>Resend OTP <span className='w3-serif'>· {all_state.otptimerval}</span></button>
                        </div>
                    </div>

                    {/* New Password Section */}
                    <div className="w3-section w3-margin" id='new_password' style={{ display: 'none' }}>
                        <label><b style={style}>New Password</b><i className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye' style={{ marginTop: '5px',cursor:'pointer' }} id='New_Password' onClick={seePassword}></i></label>
                        <input className={input_cls} type="password" placeholder="Enter New Password" name="New_Password" value={all_state.otpdata.New_Password || ''} onChange={handleChange} onFocus={onFocus} required />
                        <div className={div_warn_cls} id='warning-new_password' style={{ display: 'none' }}>
                            <img src="images/warning.png" style={{ marginRight: '5px' }} alt="warning-sign" />
                            <span className={span_warn_cls} id='warning-new_password-message'>  </span>
                        </div>
                        <label><b style={style}>Confirm New Password</b><i className='w3-right w3-margin-right w3-small w3-text-grey far fa-eye' style={{ marginTop: '5px',cursor:'pointer' }} id='Confirm_Password' onClick={seePassword}></i></label>
                        <input className={input_cls} type="password" placeholder="Confirm New Password" name="Confirm_Password" value={all_state.otpdata.Confirm_Password || ''} onChange={handleChange} onFocus={onFocus} required />
                        <div className={div_warn_cls} id='warning-confirm_password' style={{ display: 'none' }}>
                            <img src="images/warning.png" style={{ marginRight: '5px' }} alt="warning-sign" />
                            <span className={span_warn_cls} id='warning-confirm_password-message'>  </span>
                        </div>
                        <div className='w3-display-container w3-margin-top' style={{ height: '30px' }}>
                            <button className={btn_cls} type="submit" style={{ width: '40%', fontFamily: 'Georgia, serif' }} onClick={changePassword}>Save</button>
                        </div>
                    </div>


                </div>
            </div>

        </>
    )
}

export default ForgotPassword