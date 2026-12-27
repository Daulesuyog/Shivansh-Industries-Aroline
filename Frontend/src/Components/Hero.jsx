import { useState } from "react";

export default function Hero() {
  const [show, setShow] = useState(() => !sessionStorage.getItem("introSeen"));
  if (!show) return null;
  function finish(e) {
    if (e.target !== e.currentTarget) return;
    sessionStorage.setItem("introSeen", "yes");
    setShow(false);
  }
  return (
    <div className="hero-intro" onAnimationEnd={finish}>
      <div className="hero-drop">
        <span />
      </div>
      <img
        src="/images/logo.png"
        alt=""
        height="70"
        className="bg-white rounded p-2 mb-3"
      />
      <h1>AROLINE</h1>
      <p>Drinking Water</p>
    </div>
  );
}
