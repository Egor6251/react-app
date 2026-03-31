import logo from './logo.svg';
import React from 'react';
import './App.css';
import Header from './Components/Header/header'
import Navbar from './Components/Navbar/navbar'
import Content from './Components/Content/Content'
import Dialogs from './Components/Dialogs/Dialogs'
import { BrowserRouter, Route, Routes } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
      <div className='app-wrapper'>
        <Header />
        <Navbar />
        <div className='app-wrapper-content'>
          <Routes>
          <Route path='/Dialogs' Component={Dialogs} />
          <Route path='/Profile' Component={Content} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
