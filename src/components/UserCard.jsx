import React from "react"
import './UserCard.css'

const UserCard = (props) => {
    return (
        <div className='user-container'>
            <p id='user-name'>{props.name}</p>
            <img id='user-img' src={props.image} alt={props.name} />
            <p id='user-desc'>{props.desc}</p>
            <h1>Hello User</h1>
        </div>
    )
}

export default UserCard