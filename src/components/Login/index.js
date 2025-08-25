import {useState} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

const Login = props => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrormsg] = useState('')

  const onSuccessLogin = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = props
    history.replace('/')
  }

  const onFailureLogin = msg => {
    setErrormsg(msg)
  }

  const onSubmitForm = async event => {
    event.preventDefault()

    const userDetails = {username, password}
    const LoginApiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(LoginApiUrl, options)
    const data = await response.json()

    if (response.ok === true) {
      onSuccessLogin(data.jwt_token)
    } else {
      onFailureLogin(data.error_msg)
    }
  }

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={onSubmitForm}>
        <h1 className="text-white">Restaurant App</h1>
        <div className="input-field-container">
          <label htmlFor="username" className="login-input-label">
            USERNAME
          </label>
          <input
            type="text"
            value={username}
            className="login-input-field"
            placeholder="Enter Username"
            id="username"
            onChange={e => setUsername(e.target.value)}
          />
        </div>
        <div className="input-field-container">
          <label htmlFor="password" className="login-input-label">
            PASSWORD
          </label>
          <input
            type="password"
            value={password}
            className="login-input-field"
            placeholder="Enter Password"
            id="password"
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <div>
          <button type="submit" className="login-button">
            Login
          </button>
          {errorMsg !== '' && <p className="error-msg">*{errorMsg}</p>}
        </div>
      </form>
    </div>
  )
}

export default Login
