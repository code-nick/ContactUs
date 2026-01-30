import React from "react";

function Button(props) {
  return (
    <button className=" p-2 bg-black text-white rounded-md flex items-center gap-2  text-sm justify-center">
      {props.icon}
      {props.text}
    </button>
  );
}

export default Button;
