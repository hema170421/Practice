import React, { Component } from 'react';
import './FormClass.css'

export default class FormClass extends Component {
  constructor() {
    super();
    this.state = {
      fname: '',
      lname: '',
      number: '',
      gender:'',
      email: '',
      pass: '',
      confirmPass: '',
      drop:''
    };
  }
  
  submit = (e) => {
    e.preventDefault();
    console.log(this.state); 
  };

  render() {
    return ( 
      <div>
        <form onSubmit={this.submit}>
          <label>First Name</label> <br />
          <input type="text" name="fname" placeholder="Enter your first name" value={this.state.fname} onChange={(e)=>{this.setState({fname:e.target.value})}} required/><br /><br />

          <label>Last Name</label> <br />
          <input type="text" name="lname" placeholder="Enter your last name" value={this.state.lname} onChange={(e)=>{this.setState({lname:e.target.value})}} required/><br /><br />

          <label>Phone Number</label><br />
          <input type="number" name="number" placeholder="Enter your phone number" value={this.state.number} onChange={(e)=>{this.setState({number:e.target.value})}} required/><br /><br />

          <label>Gender</label><br />
          <input type="radio" name="gender" value="Male" checked={this.state.gender === 'Male'} onChange={(e) => this.setState({ gender: e.target.value })}/> Male &nbsp;
          <input type="radio" name="gender" value="Female" checked={this.state.gender === 'Female'} onChange={(e) => this.setState({ gender: e.target.value })}/> Female &nbsp;
          <input type="radio" name="gender" value="Other" checked={this.state.gender === 'Other'} onChange={(e) => this.setState({ gender: e.target.value })}/> Other
          <br /><br />

          <label>E-mail</label><br />
          <input type="email" name="email" placeholder="Enter your email" value={this.state.email} onChange={(e)=>{this.setState({email:e.target.value})}} required/><br /><br />
          
          <label>Password</label><br />
          <input type="password" name="pass" placeholder="Enter your password" value={this.state.pass} onChange={(e)=>{this.setState({pass:e.target.value})}} required/><br /><br />

          <label>Confirm Password</label><br />
          <input type="password" name="confirmPass" placeholder="Confirm your password" value={this.state.confirmPass} onChange={(e)=>this.setState({confirmPass:e.target.value})} required/><br /><br />

          <select value={this.state.drop} onChange={(e)=>{this.setState({drop:e.target.value})}}>
            <option value="">Profession</option>
            <option value="engineer">Engineer</option>
            <option value="graduate">Graduate</option>
            <option value="intern">Intern</option>
            <option value="student">Student</option>

        </select> <br /><br />

          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
