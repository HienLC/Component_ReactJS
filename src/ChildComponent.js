import React from 'react';

function ChildComponent(props) {
    return (
        <div>
            <h3>Component Con</h3>
            <p>Số đếm từ component cha: <strong>{props.count}</strong></p>
            <p>Tên người dùng từ component cha: <strong>{props.userName}</strong></p>
        </div>
    );
}

export default ChildComponent;