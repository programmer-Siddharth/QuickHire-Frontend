import { useRef, useContext, useEffect, Component } from 'react'
import { AllContext } from '../context/AllState'
import { useNavigate } from 'react-router-dom'

function Post({ post, _for, applied, openModal2 }) {
    const all_state = useContext(AllContext)
    const navigate=useNavigate();

    const openConfirmation = (e) => {
        document.getElementById('id02').style.display = 'block'
        document.getElementsByName('Delete')[0].id = e.target.id;
    }

    const handleApply = (e) => {
        if (!all_state.profile) {
            all_state.Apply(e,navigate);
        }
        else {
            openModal2();
        }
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
                        <h5 className="w3-center" style={{ color: '#E6AF91', fontFamily: 'Times New Roman, Times, serif' }}>{post.Company_Name.toUpperCase()}</h5>
                    </div>

                    <div className='w3-display-container w3-border-bottom w3-round-large w3-border-blue' style={{ height: '20px' }}>
                        <b className="w3-text-aqua w3-small w3-display-topleft w3-margin-left" style={style2}>"{post.Date}"</b>
                        <span className="w3-small w3-display-topright w3-margin-right" style={style}>Mobile no : <b className="w3-text-aqua w3-small" style={{ fontFamily: 'Times New Roman, Times, serif' }}>{post.Mobile_Number}</b></span>
                    </div>

                    <div className='w3-display-container w3-margin-top w3-round-large w3-border-bottom w3-border-top w3-border-aqua' style={{ height: '100px', overflowWrap: 'break-word', overflowY: 'auto',overscrollBehavior: 'contain' }}>
                        <div className={div_desc_cls}>
                            <span className={span_desc_cls} style={style}>Post :</span>
                            <span className={span2_desc_cls} style={style2}>{post.Post_Vacant}</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Salary :</span>
                            <span className={span2_desc_cls} style={style2}>{post.Salary}</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Education :</span>
                            {post.Education_Required === 'Not Provided' || post.Education_Required === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{post.Education_Required}</span>
                            }
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>City :</span>
                            <span className={span2_desc_cls} style={style2}>{post.City}</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Place :</span>
                            <span className={span2_desc_cls} style={style2}>{post.Place}</span>
                        </div>
                        <div className={div_desc_cls} style={{ marginTop: '4px' }}>
                            <span className={span_desc_cls} style={style}>Work Desc. :</span>
                            {post.Work_Desc === 'Not Provided' || post.Work_Desc === '' ?
                                <span className='w3-col s8 w3-text-grey' style={style2}>Not Provided</span>
                                :
                                <span className={span2_desc_cls} style={style2}>{post.Work_Desc}</span>
                            }
                        </div>
                    </div>
                    <br />
                    <br />
                    <br />
                    {_for === 'findjobs' ?
                        applied ? <button className={btn_cls} style={{ width: '50%', fontFamily: 'Georgia, serif' }} id={post._id} name='ReApply' onClick={handleApply}>ReApply</button>
                            :
                            <button className={btn_cls} style={{ width: '50%', fontFamily: 'Georgia, serif' }} id={post._id} name='Apply' onClick={handleApply}>Apply</button>
                        :
                        <button className={btn_cls} style={{ width: '50%', fontFamily: 'Georgia, serif' }} id={post._id} onClick={openConfirmation}>Delete</button>
                    }

                </div>
            </div>
        </>
    )
}

export default Post