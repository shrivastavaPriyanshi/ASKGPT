import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import {BeatLoader} from "react-spinners";

function ChatWindow() {
    // ✅ also pull currThreadId and setCurrThreadId from context
    const { prompt, setPrompt, reply, setReply, currThreadId, prevChats, setPrevChats,setNewChat} = useContext(MyContext);
    const [loading, setLoading] = useState(false); 
    const [isOpen, setIsOpen] = useState(false);

    const getReply = async () => {
        setLoading(true);
        setNewChat(false);
        console.log("message:", prompt, " threadId:", currThreadId);

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch("http://localhost:8080/api/chat", options); 
            const res = await response.json();
            console.log(res);

            // ✅ store AI reply
            setReply(res.reply);

            // ✅ update threadId if backend sends new one
            if (res.threadId) {
                setCurrThreadId(res.threadId);
            }
        } catch (err) {
            console.log("Error fetching reply:", err);
        }
        setLoading(false);
    };

     useEffect(() => {
        if(prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    content: prompt
                },{
                    role: "assistant",
                    content: reply
                }]
            ));
        }

        setPrompt("");
    }, [reply]);

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }


    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>ASKGPT <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {
                isOpen &&
                <div className="dropDown">
                    <div className="dropDownItem"><i class="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"><i class="fa-solid fa-cloud-arrow-up"></i> Upgrade plan</div>
                    <div className="dropDownItem"><i class="fa-solid fa-arrow-right-from-bracket"></i> Log out</div>
                </div>   
            }

            <Chat />

            {loading && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.6)", // dim background
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
  >
    <BeatLoader color="#fff" loading={loading} />
  </div>
)}




            <div className="chatInput">
                <div className="userInput">
                    <input
                        placeholder="Ask anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter'? getReply() : ''}
                    />
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <p className="info">
                    ChatGPT can make mistakes. Check important info. See Cookies
                </p>
            </div>
        </div>
    );
}

export default ChatWindow;
