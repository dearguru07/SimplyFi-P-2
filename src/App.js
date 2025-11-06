import "./App.css";
// import array from "./mockData/data";
import { useState, useEffect } from "react";
import ShimmerCard from "./Shimmer";
import AvatarGallery from "./data";

const UserCard = (props) => {
  const [text, setText] = useState(<i class="bi bi-heart"></i>);
  const handleClick = () => {
    setText(<i class="bi bi-heart-fill"></i>);
  };
  return (
    <div className="userCard">
      <AvatarGallery />
      <div className="inner-card">
        <h3 className="name">{props.data.name}</h3>
        <p className="info">
          <i class="bi bi-envelope"></i> {props.data.email}
        </p>
        <p className="info">
          <i class="bi bi-telephone"></i> {props.data.phone}
        </p>
        <p className="info">
          <i class="bi bi-globe"></i> {props.data.website}
        </p>
      </div>
      <div className="slection">
        <button className="selcn" onClick={handleClick}>
          {text}
        </button>
        <button className="selcn">
          <i class="bi bi-pencil"></i>
        </button>
        <button className="selcn">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [userInfo, setUserInfo] = useState([]);
  useEffect(() => {
    async function UserData() {
      const data = await fetch("https://jsonplaceholder.typicode.com/users");
      const OriginalData = await data.json();
      console.log(OriginalData);
      setUserInfo(OriginalData);
    }
    UserData();
  }, []);
  if (userInfo.length === 0) {
    return <ShimmerCard />;
  } else {
    return (
      <div className="flex">
        {userInfo.map((x) => {
          return <UserCard key={x.id} data={x} />;
        })}
      </div>
    );
  }
};

export default App;
