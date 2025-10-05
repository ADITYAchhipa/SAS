import React from "react";
import images from "../assets/schedule.png"; // Adjust the path as necessary
import { useAppContext } from "../context/AppContext";
const Card = ({ fromColor, toColor, names,path }) => {
  const {navigate} = useAppContext();
  const [visible, setVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const divRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  
  return (
    <div
      onClick={() => navigate(path)}

      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={`relative w-56 h-72 rounded-xl p-px bg-gradient-to-br from-${fromColor} to-${toColor} backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer`}
    >
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 size-40 absolute z-0 transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: position.y - 80, left: position.x - 80 }}
      />

      <div className="relative z-10 bg-gray-900/75 p-4 h-full w-full rounded-[11px] flex flex-col items-center justify-center text-center">
        <img
          src={images}
          alt="Profile Avatar"
          className="w-20 h-20 rounded-full shadow-none bg-transparent border-none"
          style={{ backgroundColor: "transparent", boxShadow: "none" }}
        />
        {/* Render multiple names if provided */}
        {Array.isArray(names) ? (
          names.map((name, i) => (
            <h2 key={i} className="text-xl font-bold text-white mb-1">
              {name}
            </h2>
          ))
        ) : (
          <h2 className="text-xl font-bold text-white mb-1">{names}</h2>
        )}
      </div>
    </div>
  );
};

const CardList = () => {
  const cards = [
    { fromColor: "orange-400", toColor: "azure", names: "NEW CALL" ,path:"/Meeting"}, // first card with 4 names
    { fromColor: "amber-400", toColor: "azure", names: "Join Interview" ,path:"/Meeting"},
    { fromColor: "blue-400", toColor: "azure", names: "Schedule" ,path:"/Meeting"},
    { fromColor: "fuchsia-400", toColor: "azure", names: "Recordings" ,path:"/Meeting"},
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {cards.map(({ fromColor, toColor, names,path }, idx) => (
        <Card key={idx} fromColor={fromColor} toColor={toColor} names={names} path={path}  />          
      ))}
    </div>
  );
};

export default CardList;
