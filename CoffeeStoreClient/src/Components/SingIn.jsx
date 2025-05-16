import React, {  useContext } from "react";
import {AuthContext} from "../context/AuthContext";

const SingIn = () => {
  const {signInUser} = useContext(AuthContext)
  const handleSingIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const email = formData.get('email')
    const password = formData.get('password');
    console.log(email, password)

    signInUser(email, password)
    .then(result => {
      const signInInfo = {
        email,
        lastSignInTime: result.user?.metadata?.lastSignInTime
      }
      fetch("http://localhost:3000/users", {
        method: "PATCH",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(signInInfo)
      })
      .then(res => res.json())
      .then(data => {
        console.log(data)
      })
    })
    .catch(error => {
      console.log(error)
    })
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-2xl shrink-0 shadow-2xl">
          <h1 className="text-5xl font-bold text-center">Sign In!</h1>
          <div className="card-body">
            <form onSubmit={handleSingIn} className="fieldset">
              <label className="label">Email</label>
              <input type="email" name="email" className="input w-full" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" name="password" className="input w-full" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingIn;
