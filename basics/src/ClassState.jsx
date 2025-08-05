import React, { Component } from 'react';

class ClassState extends Component {

    constructor() {
        super()
        this.state = {
            msg: "Hi Message"
        }
    }
   
    greeting(){
        this.setState((prev)=>({
            msg: prev.msg=="hello" ? "good morning":"hello"
        }))
    }

    render() {
        return (
            <div>
                <h1>{this.state.msg}</h1>
                <button onClick={() => this.greeting()}>Click here</button>
            </div>
        );
    }
}
export default ClassState
