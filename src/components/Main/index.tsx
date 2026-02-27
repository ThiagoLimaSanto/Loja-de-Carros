import { useState } from "react";
import { Cards } from "../cards";

export function Main() {
  const [value, setValue] = useState(1);
  const cards = [
    {
      title: "Ferrari F40",
      imgURl: "https://i.ibb.co/YbXY36k/2.png",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste culpa adipisci nostrum laudantium facere tempore corrupti dicta est, illum voluptas quidem cupiditate vero quam repellendus unde impedit quia? Magni, expedita.",
      carInformation: "Conversivel",
    },
    {
      title: "Porshe 911",
      imgURl: "https://i.ibb.co/wRqW5gj/1.png",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste culpa adipisci nostrum laudantium facere tempore corrupti dicta est, illum voluptas quidem cupiditate vero quam repellendus unde impedit quia? Magni, expedita.",
      carInformation: "Único Dono",
    },
    {
      title: "Lamborghini",
      imgURl: "https://i.ibb.co/HC0VJLP/3.png",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste culpa adipisci nostrum laudantium facere tempore corrupti dicta est, illum voluptas quidem cupiditate vero quam repellendus unde impedit quia? Magni, expedita. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste culpa adipisci nostrum laudantium facere tempore corrupti dicta est, illum voluptas quidem cupiditate vero quam repellendus unde impedit quia? Magni, expedita.",
      carInformation: "2015",
    },
  ];

  function setClickLeft() {
    if (value === 1) {
      setValue(3);
    } else {
      setValue(value - 1);
    }
  }

  function setClickRight() {
    if (value === 3) {
      setValue(1);
    } else {
      setValue(value + 1);
    }
  }

  return (
    <main
      id="carros"
      className="bg-radial from-[#7f3d9e] via-[#8a4bd1] to-[#6d00d9] h-screen relative"
    >
      {cards.map((c, i) => {
        return (
          <Cards
            carInformation={c.carInformation}
            active={value === i + 1}
            key={c.title}
            imgURl={c.imgURl}
            title={c.title}
            description={c.description}
          />
        );
      })}
      <div className="w-[70vw] absolute top-1/2 left-1/2 transform -translate-1/2 flex justify-between">
        <button
          onClick={setClickLeft}
          className="-scale-x-100 flex justify-center items-center top-[60%] w-[50px] h-[50px] rounded-full cursor-pointer bg-white hover:bg-[#beff1b]"
        >
          <img
            className="w-8 cursor-pointer"
            src="https://i.ibb.co/tbGrWNm/arrow.png"
            alt="Seta esquerda"
          />
        </button>
        <button
          onClick={setClickRight}
          className="top-[60%] flex items-center justify-center w-[50px] h-[50px] rounded-full cursor-pointer bg-white hover:bg-[#beff1b]"
        >
          <img
            className="w-8 cursor-pointer"
            src="https://i.ibb.co/tbGrWNm/arrow.png"
            alt="Seta direita"
          />
        </button>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 h-[200px] w-[90vw] flex flex-col justify-end gap-3.5">
        <div className="text-6xl">0{value}</div>
        <ul className="flex gap-2.5">
          <li
            className={`${value === 1 ? "bg-[#fff]" : "bg-[#beff1b]"} w-[50px] h-[5px]
          rounded-md transition-colors ease-in-out duration-300`}
          ></li>
          <li
            className={`${value === 2 ? "bg-[#fff]" : "bg-[#beff1b]"} w-[50px] h-[5px] 
          rounded-md transition-colors ease-in-out duration-300`}
          ></li>
          <li
            className={`${value === 3 ? "bg-[#fff]" : "bg-[#beff1b]"} w-[50px] h-[5px] 
          rounded-md transition-colors ease-in-out duration-300`}
          ></li>
        </ul>
      </div>
    </main>
  );
}
