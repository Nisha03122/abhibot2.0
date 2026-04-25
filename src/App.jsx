import "./App.css";
import Sidebar from "./Sidebar.jsx";
import Chatwindow from "./chatwindow.jsx";
import {MyContext} from "./MyContext.jsx";
import { useState } from 'react';
import {v1 as uuidv1} from "uuid";

function App(){
  const [prompt , setPrompt] = useState("");
  const [reply , setReply] = useState(null);
  const [currThreadId , setcurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //stores all previos chat
  const [newChat , setNewChat] = useState(true);
  const [allThreads , setAllThread] = useState([]);
  const providerValues = {
    prompt, setPrompt,
    reply , setReply,
    currThreadId , setcurrThreadId,
    newChat ,  setNewChat,
    prevChats , setPrevChats,
    allThreads , setAllThread
  };
  return (
    <div className="app">
      <MyContext.Provider value ={providerValues}>
      <Sidebar></Sidebar>
      <Chatwindow></Chatwindow>
      </MyContext.Provider>
    </div>
  )
}

export default App;
