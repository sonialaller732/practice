import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import Datagrid from "./component/datagrid";
import Header from "./component/header";
import Footer from "./component/footer";

function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/datagrid" element={<Datagrid/>}/>
          <Route path="/header" element={<Header/>}/>
          <Route path="/footer" element={<Footer/>}/>
          </Routes>
    </Router>
  )
}
export default App;



