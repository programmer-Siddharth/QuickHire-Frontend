import { useContext} from 'react'
import { AllContext } from '../context/AllState';
import { useNavigate } from 'react-router-dom'

function Applicants({ applicant, id,indx }) {
    const all_state = useContext(AllContext);
    const navigate=useNavigate();

    const handleRemove = (e) => {
        all_state.startSpinner();
        all_state.removeApplicants({...JSON.parse(e.target.id),applicants:all_state.applicants},navigate);
    }

    // Some Class Name for this Component
    const div_desc_cls = "w3-row w3-margin-left";
    const span_desc_cls = "w3-col s4 w3-block";
    const span2_desc_cls = 'w3-col s8 w3-text-aqua';
    const btn_cls = 'w3-btn w3-text-cyan w3-margin-right w3-margin-bottom w3-display-bottommiddle w3-border w3-border-teal w3-round-large w3-black w3-hover-border-purple';

    //Some Style for this Component
    const style = { color: '#E6AF91', fontFamily: 'Georgia, serif' };
    const style2 = { fontFamily: 'Times New Roman, Times, serif' };

    return (
        <>
            <div className="w3-display-container w3-margin-top w3-col m6" >
                <div className='w3-card-4 w3-black w3-round-large w3-border w3-border-aqua' >
                    <div className="w3-border-bottom w3-border-aqua" style={{ overflowWrap: 'break-word', height: '50px' }}>
                        <h5 className="w3-center" style={{ color: '#E6AF91', fontFamily: 'Times New Roman, Times, serif' }}>{applicant.Name.toUpperCase()}</h5>
                    </div>

                    <div className='w3-display-container w3-border-bottom w3-round-large w3-border-blue' style={{ height: '20px' }}>
                        <b className="w3-text-aqua w3-small w3-display-topleft w3-margin-left" style={style2}>Applied on "{applicant.Date}"</b>
                    </div>

                    <div className='w3-display-container w3-margin-top w3-margin-bottom w3-round-large w3-border-bottom w3-border-top w3-border-aqua' style={{ height: '100px', overflowWrap: 'break-word', overflowY: 'auto',overscrollBehavior: 'contain' }}>
                        <div className={div_desc_cls}>
                            <span className={span_desc_cls} style={style}>Applied for :</span>
                            <span className={span2_desc_cls} style={style2}>" {applicant.Post_Vacant.toUpperCase()} " in your " {applicant.Company_Name.toUpperCase()} "</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Age :</span>
                            <span className={span2_desc_cls} style={style2}>{applicant.Age}</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Education :</span>
                            {applicant.Education === 'Not Provided' || applicant.Education === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{applicant.Education}</span>
                            }
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Previous Job :</span>
                            {applicant.Profession === 'Not Provided' || applicant.Profession === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{applicant.Profession}</span>
                            }
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Experience :</span>
                            {applicant.Experience === 'Not Provided' || applicant.Experience === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{applicant.Experience}</span>
                            }
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Email :</span>
                            {applicant.Email === 'Not Provided' || applicant.Email === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{applicant.Email}</span>
                            }
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Mobile no :</span>
                            <span className={span2_desc_cls} style={style2}>{applicant.Mobile_Number}</span>
                        </div>
                        
                    </div>
                    <br />
                    <br />
                    <button className={btn_cls} style={{ width: '50%', fontFamily: 'Georgia, serif' }} id={JSON.stringify({employee_id:applicant._id,jobpost_id:applicant.Company_id,applicant_indx:indx})} onClick={handleRemove}>Remove</button>
                </div>
            </div>








            {/* <div className="w3-display-container w3-margin-top w3-col m6" >
                <div className='w3-card-4 w3-black w3-round-large w3-border w3-border-purple' >
                    <div className="" style={{ overflowWrap: 'break-word' }}>
                        <h5 className="w3-center">{applicant.Name}</h5>
                    </div>

                    <div className='w3-row w3-round-large w3-black w3-border w3-border-blue w3-margin-left w3-margin-right'>
                        <span className="w3-text-teal w3-col s12 w3-small w3-padding" style={{ overflowWrap: 'break-word' }}>Applied for {applicant.Post_Vacant} in your {applicant.Company_Name} on <b className="w3-text-aqua w3-small">"{applicant.Date}"</b></span>
                    </div>

                    <div className='w3-display-container w3-border-top w3-border-grey w3-margin-top' style={{ height: '100px', overflowWrap: 'break-word', overflowY: 'auto' }}>
                        <div className="w3-row w3-margin-top" style={{ marginLeft: '10px' }}>
                            <span className="w3-col s5 w3-text-teal">Age :</span>
                            <span className='w3-col s7 '>{applicant.Age}</span>
                        </div>
                        <div className="w3-row" style={{ marginTop: '4px', marginLeft: '10px' }}>
                            <span className="w3-col s5 w3-text-teal w3-block ">Education :</span>
                            <span className='w3-col s7 '> {applicant.Education}</span>
                        </div>
                        <div className="w3-row" style={{ marginTop: '4px', marginLeft: '10px' }}>
                            <span className="w3-col s5 w3-text-teal w3-block ">Worked at :</span>
                            <span className='w3-col s7 '>{applicant.Profession}</span>
                        </div>
                        <div className="w3-row" style={{ marginTop: '4px', marginLeft: '10px' }}>
                            <span className=" w3-col s5 w3-text-teal w3-block ">Experience :</span>
                            <span className='w3-col s7 '>{applicant.Experience}</span>
                        </div>
                        <div className="w3-row" style={{ marginTop: '4px', marginLeft: '10px' }}>
                            <span className="w3-col s5 w3-text-teal w3-block ">Email :</span>
                            <span className='w3-col s7 '>{applicant.Email}</span>
                        </div>
                        <div className="w3-row" style={{ marginTop: '4px', marginLeft: '10px' }}>
                            <span className="w3-col s5 w3-text-teal w3-block ">Call :</span>
                            <span className='w3-col s7 '>{applicant.Mobile_Number}</span>
                        </div>
                    </div>

                </div>
            </div> */}

            {/* <div className='w3-display-container w3-black w3-margin-top' style={{ height: '20px' }}>
                            <span className="w3-text-aqua w3-large w3-display-middle">Profile</span>
                        </div> */}
        </>
    )
}

export default Applicants

