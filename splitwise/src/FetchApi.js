import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import SahilCards2 from "./SahilCards2";

export default function FetchApi() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://randomuser.me/api/?results=5")
      .then((response) => {
        setUsers(response.data.results);
      })
      .catch((e) => {
        alert("cant fetch data");
      });
  }, []);

  return (
    <>
       {users?.map((user, index) => (
       <SahilCards2 key={index} user={user} />
      ))}
    </>
  );
}
