import React, { Component } from 'react';

class Props extends Component {
    render() {
        const{name,location,age}=this.props;
        //destructuring of props
        return (
            <div>
                <h1>{name}</h1>
                <h1>{location}</h1>
                <h1>{age}</h1>
            </div>
        );
    }
}
export default Props
