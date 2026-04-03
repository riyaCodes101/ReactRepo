import React from "react";
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

function Child() {
  const user = useContext(UserContext);

  return <h1>Hello {user}</h1>;
}

export default Child;