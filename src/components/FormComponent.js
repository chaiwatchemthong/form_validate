import './FormComponent.css'
import { useState } from 'react'
const FormComponent = ()=>{
    const [userName,setUsername]= useState('')
    const [email,setEmail]=useState('')
    const [passWord,setPassWord]=useState('')
    const [rePassWord,setRePassword] = useState('')


    const [errorUserName, setErrorUserName] = useState('')
    const [errorEmail, setErrorEmail] = useState('')
    const [errorPassWord, setErrorPassWord] = useState('')
    const [errorRePassWord, setRePassWord] = useState('')
    
    const [userNameColor, setUserNameColor] = useState('')
    const [emailColor, setEmailColor] = useState('')
    const [passWordcolor, setPasswordColor] = useState('')
    const [rePasswordColor , setRePassWordColor] = useState('')
    const validateForm = (e) =>{
        e.preventDefault()
        if(userName.length>8){
            setErrorUserName("")
            setUserNameColor("green")
        }else{
            setErrorUserName("กรุณาป้อนชื่อผู้ใช้ให้เกิน 8 ตัวอักษร")
            setUserNameColor('red')
        }

        if(email.includes("@gmail") || email.includes("@hotmail")){
            setErrorEmail("")
            setEmailColor("green")
        }else{
            setErrorEmail("รูปแบบอีเมลไม่ถูกต้อง")
            setEmailColor("red")
        }
        if(passWord.length>8){
            setErrorPassWord("")
            setPasswordColor("green")
        }else{
            setErrorPassWord("กรุณาป้อน Password ให้มากกว่า 8 ตัวอักษร")
            setPasswordColor("red")
        }

        if(rePassWord !== "" && rePassWord === passWord){
            setRePassWord("")
            setRePassWordColor("green")
        }else{
            setRePassWord("กรุณากรอก Password ให้ตรงกัน")
            setRePassWordColor("red")
        }
    }
    return(
        <div className="container">
            <form className="Form" onSubmit={validateForm}>
                <h2>แบบฟอร์มลงทะเบียน</h2>
                <div className="form-control">
                    <label>ชื่อผู้ใช้</label>
                    <input type="text" value={userName} onChange={(e)=>setUsername(e.target.value)} style={{borderColor:userNameColor}} ></input>
                    <small style={{color:userNameColor}}>{errorUserName}</small>
                </div>
                <div className="form-control">
                    <label>อีเมลผู้ใช้</label>
                    <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} style={{borderColor:emailColor}}></input>
                    <small style={{color:emailColor}}>{errorEmail}</small>
                </div>
                <div className="form-control">
                    <label>รหัสผ่าน</label>
                    <input type="password" value={passWord} onChange={(e)=>setPassWord(e.target.value)} style={{borderColor:passWordcolor}}></input>
                    <small style={{color:passWordcolor}}>{errorPassWord}</small>
                </div>
                <div className="form-control">
                    <label>ยืนยันรหัสผ่าน</label>
                    <input type="password" value={rePassWord} onChange={(e)=>setRePassword(e.target.value)} style={{borderColor:rePasswordColor}}></input>
                    <small style={{color:rePasswordColor}}>{errorRePassWord}</small>
                </div>
                <button type="submit">ลงทะเบียน</button>
            </form>
        </div>
    )
}
export default FormComponent