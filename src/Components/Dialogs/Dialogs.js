import React from "react";
import s from './Dialogs.module.css'
import { NavLink } from "react-router-dom";

const DialogItem = (props) => {
    return (
        <div>
            <div className={s.dialog + ' ' + s.active}>
                <NavLink to={'/Dialogs/'+ props.id}>{props.name}</NavLink>
            </div>
        </div>
    )
}

const Massage = (props) =>{
    return(
        <div>
            <div className={s.massage}>
                {props.massage}
            </div>
        </div>
    )
}

const Dialogs = (props) => {


    debugger;
    
    let dialogelemnts = props.Dialog
    .map (d => <DialogItem name={d.name} id = {d.id}/>);


    let massageel = props.Massages.map (m => <Massage massage = {m.massage}/> );
    return (
        <div className={s.dialogs}>
            <div className={s.dialogsItem}>
                {dialogelemnts}
            </div>
            <div className={s.massages}>
                {massageel}
            </div>

        </div>
    )
}

export default Dialogs