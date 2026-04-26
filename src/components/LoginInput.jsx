import React from 'react';
import PropTypes from 'prop-types';
 
class LoginInput extends React.Component {
 
 
  render() {
   return (
      <form onSubmit={this.onSubmitHandler} className='login-input'>
        <input type="email" placeholder='Email' value={this.state.email} onChange={this.onEmailChangeHandler} />
        <input type="password" placeholder='Password' value={this.state.password} onChange={this.onPasswordChangeHandler} />
        <button>Masuk</button>
      </form>
    );
  }
}
 
LoginInput.propTypes = {
  login: PropTypes.func.isRequired,
}
 
export default LoginInput;