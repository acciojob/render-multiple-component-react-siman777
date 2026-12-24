import React, { Component, useState } from "react";
import '../styles/App.css';
import data from '../data'
import Card from "./Card";
const App = () => {
  return (
    <div id="ns-wrapper">
      {data.map((ele, index) => (
        <Card
          key={index}
          projectName={ele.name}
          description={ele.description}
        />
      ))}
    </div>
  )
}


export default App;
