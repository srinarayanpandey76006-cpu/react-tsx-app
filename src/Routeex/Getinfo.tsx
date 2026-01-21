import { useLocation } from "react-router-dom";
import type { Test } from "./Usersshow";

// type for a single array item
type SingleUser = Test["arr"][number];

const Getinfo = () => {
  const loc = useLocation();
  const { info } = loc.state as { info: SingleUser };

  return (
    <>
      <ul>
        <li>username: {info.usrnm}</li>
        <li>email: {info.em}</li>
        <li>dept: {info.dp}</li>
      </ul>
    </>
  );
};

export default Getinfo;
