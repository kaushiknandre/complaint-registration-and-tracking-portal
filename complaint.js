import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1 className="o">
        <strong>
          <marquee behavior="alternate">Hello!</marquee>
        </strong>
      </h1>
    </div>
  );
}

function Adduser() {
  return (
    <div className="ab">
      User ID:
      <input type="text"/><br /><br />
      User Name:
      <input type="text" /><br /><br />
      Email:
      <input type="text" /><br /><br />
      Phone:
      <input type="text"/><br /><br />
      Password:
      <input type="text" /><br /><br />
      Created At:
      <input type="date"/><br/><br/>
      RoleId:
      <input type="text"/><br/><br/>
      <input type="submit" value="Insert" className="i" />
    </div>
  );
}

function Dept() {
  return (
    <div className="ab">
      Department ID:
      <input type="text"/><br /><br />
      Department Name:
      <input type="text" /><br /><br />
      Description:
      <textarea rows="2" cols="80"></textarea><br/><br/>
      <input type="submit"/>
    </div>
  );
}
function Staff() {
  return (
    <div className="ab">
      Staff ID:
      <input type="text"/><br /><br />
      Name:
      <input type="text" /><br /><br />
     Email:
     <intput type="text"/><br/><br/>
     Department Id:
     <input type="text"/><br/><br/>
     RoleId:
     <input type="text"/><br/><br/>
      <input type="submit"/>
    </div>
  );
}

function Complaint() {
  return (
    <div className="ab">
      complaint ID:
      <input type="text"/><br /><br />
       User id:
      <input type="text" /><br /><br />
     Department id:
     <intput type="text"/><br/><br/>
     title:
     <input type="text"/><br/><br/>
     <textarea rows="5" cols="80"> Description</textarea><br/><br/>
     Status:
     <input type="text"/><br/><br/>
     Priority:
     <input type="text"/><br/><br/>
     Created at:
     <input type="date"/><br/><br/>
     Updated at:
     <input type="date"/><br/><br/>
      <input type="submit"/>
    </div>
  );
}

function ComplaintHistory() {
  return (
    <div className="ab">
      History ID:
      <input type="text"/><br /><br />
       Complaint id:
      <input type="text" /><br /><br />
       Status:
     <intput type="text"/><br/><br/>
     Updated by:
     <input type="date"/><br/><br/>
     Remarks:
     <input type="text"/><br/><br/>
     Updated at:
     <input type="date"/><br/><br/>
     
      <input type="submit"/>
    </div>
  );
}
function Role(){
    return(
        <div className="ab">
            Role Id:
            <input type="text"/><br/><br/>
            Role Name:
            <input type="text"/><br/><br/>
            <input type="submit"/>
        </div>
    )
}

function Attachment(){
    return(
        <div className="ab">
        Attachment Id:
        <input type="text"/><br/><br/>
        Complaint Id:
        <input type="text"/><br/><br/>
        File Name:
        <input type="text"/><br/><br/>
        File Path:
        <input type="text"/><br/><br/>
        Updated At:
        <input type="date"/>
        <br/><br/>
        <input type="submit"/>
        </div>
    )
}

function Notification(){
    return(
        <div className="ab" > 
        

            Notification Id:
            <input type="text"/><br/><br/>
            User Id:
            <input type="text"/><br/><br/>
            message:
            <input type="text"/><br/><br/>
            Isread:
            <input type="text"/><br/><br/>
            created at:
            <input type="date"/><br/><br/>
            <input type="submit"/>
        </div>
    )
        
    
}

function Feedback(){
    return(
        <div>
            Feedback Id:
            <input type="text"/><br/><br/>
            complaint Id:
            <input type="text"/><br/><br/>
            Rating:
            <input type="text"/><br/><br/>
            Comments:
            <input type="text"/><br/><br/>
            created At:
            <input type="date"/><br/><br/>
            <input type="submit"/>
        </div>
    )
}

function App() {
  return (
    
    <BrowserRouter>
    <div className="menu">
        <div className="menu-item">
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/adduser">Add User</Link> | 
        <Link to="/dept">Dept</Link>
        <Link to="/Staff">Staff</Link>
        <Link to="/Complaint">Complaint</Link>
        <Link to="/ComplaintHistory">ComplaintHistory</Link>
      <Link to="/Role">Role</Link>
        <Link to="/Attachment">Attachment</Link>
        <Link to="/Notification">Notification</Link>
      </nav></div></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adduser" element={<Adduser />} />
        <Route path="/dept" element={<Dept />} />
        <Route path="/Staff" element={<Staff/>}/>
        <Route path="/Complaint" element={<Complaint/>}/>
        <Route path="/ComplaintHistory" element={<ComplaintHistory/>}/>
        <Route path="/Role" element={<Role/>}/>
        <Route path="/Attachment" element={<Attachment/>}/>
        <Route path="/Notification" element={<Notification/>}/>
      </Routes>
    </BrowserRouter> 
  );
}

export default App;