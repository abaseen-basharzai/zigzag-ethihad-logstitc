import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link to="/">
      <img src="/logo/one.png" alt="Trasport Logo" className=" h-20 w-40" />
      {/* <span className=" pt-4 m-0">ZigZag Eithehad campany</span> */}
    </Link>
  );
}

export default Logo;
