import { useState,createContext,useRef,memo } from "react";
let AllContext=createContext();

const AllStates=memo((props)=>{
    const [modalValue,setmodalValue]=useState('login');//for switching btw login and signup.
    const [urltype,setUrlType]=useState()
    const [user,setUser]=useState({})
    const [data, setData] = useState({})
    const [detail, setDetail] = useState({})
    const [posts,setPosts]=useState([])
    const [applicants,setApplcants]=useState([])
    const [profile,setProfile]=useState('')
    const [otpdata,setOtpData]=useState({});
    const [otptimerval,setOtptimerval]=useState('');//for timer
    const loader=useRef();
    
    let host = 'https://quickhire-n192.onrender.com'; // for mobile use - 192.168.4.181, for pc use - http://192.168.4.181:5000

    const startSpinner=()=>{
        document.getElementById('spinner').style.display='block';
        document.getElementById('spinnerOverlay').style.display='block';
    }
    const stopSpinner=()=>{
        document.getElementById('spinner').style.display='none';
        document.getElementById('spinnerOverlay').style.display='none';
    }

    const getUser = async (urlType,navigate) => {
        const response = await fetch(`${host}/${urlType}/getuser`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "auth-token": JSON.parse(localStorage.getItem('user')).auth
            }
        })
        const json = await response.json();

        if (json.error==='Invalid token'){
            localStorage.removeItem('user');
            navigate('/',{replace:true})
            return;
        }
        if (json.InternalServerError){
            navigate('/servererror')
            return;
        }
        setUser({...user,...json.user_data})
        setDetail({...detail,...json.user_data})
        setPosts(json.user_posts)
        if(urlType==='employee'){
            setProfile(json.complete_profile)
        }
        stopSpinner();
    }

    const Delete=async(postid,navigate)=>{
        const response = await fetch(`${host}/PostJob/deletepost`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                "auth-token": JSON.parse(localStorage.getItem('user')).auth
            },
            body:JSON.stringify({postid,applicants})
        })
        let json=await response.json();
        if (json.error==='Invalid token'){
            localStorage.removeItem('user');
            navigate('/',{replace:true})
            return;
        }
        if (json.InternalServerError){
            navigate('/servererror')
            return;
        }
        setPosts(json.user_posts)
        setApplcants(json.applicants)
        stopSpinner();
    }
    const Apply=async(e,navigate)=>{
        const response = await fetch(`${host}/employee/apply`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "auth-token": JSON.parse(localStorage.getItem('user')).auth
            },
            body:JSON.stringify({job_id:e.target.id})
        })
        const json=await response.json()
        if (json.error==='Invalid token'){
            localStorage.removeItem('user');
            navigate('/',{replace:true})
            return;
        }
        if (json.InternalServerError){
            navigate('/servererror')
            return;
        }
        if(e.target.name==='Apply'){
            e.target.name='ReApply';
            e.target.innerText='ReApply';
        }
    }

    const getApplicants=async(navigate)=>{
        const response = await fetch(`${host}/PostJob/getapplicants`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "auth-token": JSON.parse(localStorage.getItem('user')).auth
            },
        })
        const json=await response.json()
        if (json.error==='Invalid token'){
            localStorage.removeItem('user');
            navigate('/',{replace:true})
            return;
        }
        if (json.InternalServerError){
            navigate('/servererror')
            return;
        }
        setApplcants(json.applicants);
    }

    const removeApplicants=async(data,navigate)=>{
        const response = await fetch(`${host}/PostJob/removeapplicants`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "auth-token": JSON.parse(localStorage.getItem('user')).auth
            },
            body:JSON.stringify(data)
        })
        const json=await response.json()
        if (json.error==='Invalid token'){
            localStorage.removeItem('user');
            navigate('/',{replace:true})
            return;
        }
        if (json.InternalServerError){
            navigate('/servererror')
            return;
        }
        setApplcants(json.applicants);
        stopSpinner();
        document.getElementById('empty_posts').style.display='block';
    }

    return(
        <AllContext.Provider value={{modalValue,setmodalValue,urltype,setUrlType,user,setUser,getUser,data,setData,detail,setDetail,posts,setPosts,Delete,Apply,applicants,getApplicants,profile,setProfile,otpdata,setOtpData,otptimerval,setOtptimerval,removeApplicants,loader,startSpinner,stopSpinner,host}}>
            {props.children}
        </AllContext.Provider>
    )
})
export {AllStates,AllContext}