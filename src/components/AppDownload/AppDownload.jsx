import React from "react";
import { assets } from "../../assets/assets";
import "./AppDownload.css";

export const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit,
        laboriosam? <br /> Tomato App
      </p>
      <div className="app-download-platforms">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
      </div>
    </div>
  );
};
