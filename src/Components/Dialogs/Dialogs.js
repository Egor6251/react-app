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
                {props.massag}
            </div>
        </div>
    )
}

const Dialogs = () => {
    return (
        <div className={s.dialogs}>
            <div className={s.dialogsItem}>
                <DialogItem name='Egor' id='1'/>
                <DialogItem name='Petr' id='2'/>
                <DialogItem name='Vasia' id='3'/>
                <DialogItem name='Vanya' id='4'/>
            </div>
            <div className={s.massages}>
                <Massage massag='hi' />
                <Massage massag='how are you?' />
                <Massage massag='good!' />
            </div>

        </div>
    )
}

export default Dialogs