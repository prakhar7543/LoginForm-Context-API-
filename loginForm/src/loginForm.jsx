import React, { useContext, useState } from "react";
import { FormContext } from "./loginContext";

export default function LoginForm() {
  let { name, setName, password, setPassword } = useContext(FormContext);
  let [nameAlert, setNameAlert] = useState(false);
  let [passwordAlert, setPasswordAlert] = useState(false);
  let [displayNameAlert, setDisplayNameAlert] = useState("");
  let [displayPasswordAlert, setDisplayPasswordAlert] = useState("");

  function validation() {
    if (!name) {
      setNameAlert(true);
      setDisplayNameAlert("Please Enter The Name");
    } else if (name.length < 6) {
      setNameAlert(true);
      setDisplayNameAlert(
        "Minimum Lenght Of The Characters Should Be Atleast 6"
      );
    }

    if (!password) {
      setPasswordAlert(true);
      setDisplayPasswordAlert("Please Enter The Paswword");
    } else if (password.length < 6) {
      setPasswordAlert(true);
      setDisplayPasswordAlert(
        "Minimum Lenght Of The Password Should Be Atleast 6"
      );
    }
  }

  let handleSubmit = (e) => {
    validation();
    e.preventDefault();
    setName("");
    setPassword("");
  };

  return (
    <main className="w-[400px] h-[400px] bg-white rounded-2xl m-auto p-4 flex justify-center items-center shadow-lg">
      <form
        className="flex flex-col justify-start items-center"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col justify-between items-center w-full py-2.5">
          <label className="py-3 pl-5" htmlFor="name">
            Name:{" "}
            <input
              type="text"
              value={name}
              placeholder="Enter Email"
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <div className="text-red-500 text-center">
            {nameAlert && <p>{displayNameAlert}</p>}
          </div>
          <label className="py-4" htmlFor="password">
            Password:{" "}
            <input
              type="password"
              value={password}
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <div className="text-red-500 text-center">
            {passwordAlert && <p>{displayPasswordAlert}</p>}
          </div>
        </div>
        <button className="cursor-pointer" type="submit">Login</button>
        <div className="flex flex-col justify-baseline w-full mt-8">
          <div>
            <span className="text-violet-800">Forgot </span>
            <span>Password? |</span>
          </div>
          <div>
            <span className="text-violet-800">Create </span>
            <span>Account</span>
          </div>
        </div>
      </form>
    </main>
  );
}
