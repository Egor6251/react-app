import React from "react";
import s from './Post.module.css'


const Post = () => {
    return (
        <div className={s.item}>
            <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/960px-LEGO_logo.svg.png'></img>
            post 1
            <div>
                <span>Like</span>
            </div>
        </div>
    )
}

export default Post