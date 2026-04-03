import React from "react";
import s from './content.module.css'
import Post from './Post'


const Content = () => {
    return (
        <div>
            <div>
                <img src='https://www.adobe.com/il_en/creativecloud/design/discover/media_1c66507b68db7c7927c0f978345701fe0b2200583.png?width=750&format=png&optimize=medium'></img>
            </div>
            <div>
                ava + description
            </div>
            <div>
                My posts
                <div>
                    <textarea></textarea> <br></br>
                    <button>add post</button>
                </div>
                <div>
                    <div>
                        <Post />
                        <Post />
                    </div>
                    <div />
                </div>
            </div>
        </div>
    )
}

export default Content 