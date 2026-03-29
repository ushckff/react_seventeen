import React from "react";
import { useId } from "react";
import { useState } from "react";
import "./CheckIn.css";

const CheckIn = () => {
  const loginId = useId();
  const passId = useId();
  const [login, setLogin] = useState("");
  const [pass, setPass] = useState("");
  const [text, setText] = useState("");
  function handleLogin(e) {
    setLogin(e.target.value);
  }
  function handlePass(e) {
    setPass(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (login && pass) {
      setText(`Добро пожаловать, ${login}.`);
    } else {
      setText("Пожалуйста, заполните все поля.");
    }
  }
  return (
    <form type="submit" className="form" onSubmit={handleSubmit}>
      <label htmlFor={loginId}>Введите логин</label>
      <input type="text" id={loginId} onChange={handleLogin} />
      <label htmlFor={passId}>Введите пароль</label>
      <input type="password" id={passId} onChange={handlePass} />
      <button>Отправить</button>
      <p>{text}</p>
    </form>
  );
};

export default CheckIn;
