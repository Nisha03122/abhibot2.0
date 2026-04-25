 import "./chatwindow.css";
 import Chat from "./chat.jsx";
 import {MyContext} from "./MyContext.jsx";
 import {useContext , useState, useEffect} from "react";
 import {ScaleLoader} from "react-spinners";
 function Chatwindow() {
    const {prompt , setPrompt , reply, setReply, currThreadId , prevChats , setPrevChats, setNewChat} = useContext(MyContext);  //ye backend me threadset karne ke baad
    const[loading , setLoading] = useState(false);
    const[isOpen , setisOpen] = useState(false);
    const getReply = async () => {
        setLoading(true);
        setNewChat(false);
        const options = {
            method: "Post",
            header: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
           }) 
        };
        try{
            const response = await fetch("http://localhost:8080"); // ye sab run tabhi karega jab backend page run karega to it possible
           const reply = await response.json();
            console.log(response);

        }catch(err){
            console.log(err);
        }
        setLoading(false);
    }
// append new chat to prevChat
    useEffect(() => {
        if(prompt && reply){
           setPrevChats(prevChats =>{
            [...prevChats, {
                role: "user",
                content: prompt
            },{
                role: "assistant",
                content: reply
            }]

           }) 
        }
        setPrompt("");
    },[reply]);

    const handleProfileClick = () => {
        setisOpen(!isOpen);
    }

    return(
        <div className="chatwindow">
            <div className="navbar">
                <span>Shreegpt <i className="fa-solid fa-angle-down"></i></span>
                <div className="User Icon div" onClick={handleProfileClick}>
                 <span className="userIcon"> <i className="fa-solid fa-user"></i></span>
                </div>
            </div>
             {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"><i class="fa-solid fa-cloud-arrow-up"></i>Upgrade Plan</div>
                    <div className="dropDownItem"><i class="fa-solid fa-gear"></i>Settings</div>
                    <div className="dropDownItem"><i class="fa-solid fa-share-from-square"></i>Log out</div>
                </div>
             }
            <Chat></Chat>
            <ScaleLoader color="#fff" loading={loading}>

            </ScaleLoader>
            <div className="chatInput">
                <div className="Inputbox">
                    <input placeholder="How, Can I Help You"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown = {(e) => e.key === 'Enter' ? getReply(): ''}
                    >
                    </input>
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-arrow-up-from-bracket" ></i>
                    </div>
                </div>
                <p className="Info">
                    Shreegpt can make mistakes. check important Info. See cookies Preference.
                </p>
            </div>
            
        </div>
    )

}

export default Chatwindow;