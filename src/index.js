import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
let Dialog = [
        {id: 1, name:'Egor'},
        {id: 2, name:'Petr'},
        {id: 3, name:'Vasia'},
        {id: 4, name:'Vanya'}
    ]
let Massages = [
        {id:1, massage:'hi'},
        {id:2, massage:'how are you?'},
        {id:3, massage:'good!'}
    ]
root.render(
  <React.StrictMode>
    <App Dialog={Dialog} Massages={Massages}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
