import React from "react";
import UserCard from "./UserCard";  // you'll create this file

function Parent() {
  return (
    <div>
      <UserCard name="Ram" isOnline={true} />
      <UserCard name="Shyam" is isOnline={false} />
    </div>
  );
}

export default Parent;
