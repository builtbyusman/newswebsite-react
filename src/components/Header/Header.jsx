import { useState } from "react";
import Nav from "./Nav";

export default function Header({ getKeywords }) {
//{
  //const onChangeHandler = (event) => {
  //  {/*console.log("i was changed");*/}
  //  const value = event.target.value === ""? false : true;
  //  setKeywords(event.target.value);
  //  setActive(value);
//}

 const [active, setActive] = useState(false);
  const [keywords, setKeywords] = useState('');
  return (
    <>
      <header style={{background: `${active ? "red" : "pink"}`}}>
        <div className="logo">
          Awesome News
        </div>
        <input onChange={getKeywords} />
        {/* <p>Yhe keywords are: {keywords}</p> */}
        <Nav />
      </header>
    </>
  );
}