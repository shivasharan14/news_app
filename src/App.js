import './App.css';
import Navbar from './components/Navbar';
import News  from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingBar from "react-top-loading-bar";
import React, { Component } from 'react'; 

export class App extends Component{
  //apikey= process.env.REACT_APP_NEWS_API
      state = {
    progress:0
  }
  setProgress=(progress) => {
    this.setState({progress:progress})
  }
  render(){

 
  return (
    <div>
      <Router>
        <Navbar/>
              <LoadingBar
              height={5}
        color="#f11946"
        progress={this.state.progress}
        
      />


          <Routes>
            <Route exact  path="/General" element={<News setProgress={this.setProgress}  key="General" pageSize={17}  country="us" category="General"/>} />
          </Routes>
      
          <Routes>
            <Route exact  path="/Sports" element={<News setProgress={this.setProgress}   key="Sports" pageSize={17}  country="us" category="Sports"/>} />
          </Routes>

           <Routes>
            <Route exact path="/Technology" element={<News setProgress={this.setProgress}  key="Technology"  pageSize={17}  country="us" category="Technology"/>} />
          </Routes>
           <Routes>
            <Route exact path="/Business" element={<News setProgress={this.setProgress}  key="Business" pageSize={17}  country="us" category="Business"/>} />
          </Routes>
           <Routes>
            <Route exact path="/Entertainment" element={<News setProgress={this.setProgress}  key="Entertainment" pageSize={17}  country="us" category="Entertainment"/>} />
          </Routes>
           <Routes>
            <Route exact path="/Health" element={<News setProgress={this.setProgress}   key="Health" pageSize={17}  country="us" category="Health"/>} />
          </Routes>
           <Routes>
            <Route exact path="/Science" element={<News setProgress={this.setProgress}   key="Science" pageSize={17}  country="us" category="Science"/>} />
          </Routes>
      
      </Router>
    </div>
  );
}
}

export default App;
