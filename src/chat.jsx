import "./chat.css";
import {useContext} from "react";
import {useState ,useEffect} from "react";
import {MyContext} from "./MyContext";
import ReactMarkdown from "react";
import rehypeHighlight from "react";
import "highlight.js/styles/github-dark.css";
//react-markdown(format form me chat display ke liye use this package)
//rehype-highlight()

function Chat() {
    const {newChat, prevChats ,reply} = useContext (MyContext);
    const [latestReply ,setLatestReply] = useState(null);
    useEffect(() => {
        if(reply === null){
            setLatestReply(null);
            return;
        }
        //latestReply seperate => typing effect create
        if(!prevChats?.length) return;
        const content = reply.split(" "); //indiviudals word store
        let idx= 0;
        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx+1).join(""))

            idx++;
            if(idx >= content.length) clearInterval();
        } ,40);

        return () => clearInterval(interval);

    }, [prevChats, reply])
    return(
        <>
        {newChat && <h1>Start a new Chat</h1>}
        <div className="Chats">
            {
                prevChats?.slice(0, -1).map((chat,idx) => 
                    <div className={chat.role === "user"? "userDiv" : "gptDiv"} key={idx}>
                        {
                            chat.role === "user"? <p className="userMessage">{chat.content}</p>:  
                            <ReactMarkdown rehypeplugins={[rehypeHighlight]}>{chat.content}</ReactMarkdown>
                        }

                    </div>

                )
            }
{/*latest reply print  */}
            {
                prevChats.length > 0 && latestReply !== null &&
                <div className="gptDiv" key={"typing"}>
                    <ReactMarkdown rehypeplugins={[rehypeHighlight]}>{latestReply}</ReactMarkdown>
                </div>
            }
            {
                prevChats.length > 0 && latestReply !== null &&
                <div className="gptDiv" key={"non-typing"}>
                    <ReactMarkdown rehypeplugins={[rehypeHighlight]}>{prevChats[prevChats.length-1].content}</ReactMarkdown>
                </div>
            }
        </div>
        </>
    )
}

export default Chat;