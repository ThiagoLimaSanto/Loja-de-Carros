type CardsProps = {
  imgURl: string;
  title: string;
  description: string;
  active?: boolean;
  carInformation?: string;
};

export function Cards({ imgURl, title, description, active, carInformation }: CardsProps) {
  const style = {
    true: "transform translate-x-0 transition-transform duration-700 opacity-100",
    false:
      "transform translate-x-[200px] transition-transform duration-700 opacity-0",
  };
  return (
    <div className="w-[70vw] m-auto h-full absolute transform translate-x-[285px]">
      <div
        className={`absolute inset-0 ${active ? "transform translate-x-0 transition-transform opacity-100 duration-500" : "transform translate-x-[100vw] transition-transform opacity-0 duration-500"} before:content-[''] before:absolute before:h-[200px] before:w-full before:top-1/2 before:border-t-1 before:border-white before:pointer-events-none`}
      >
        <div className="absolute top-1/2 transform -translate-y-1/2 w-[70%] pointer-events-none before:content-[''] before:absolute before:bg-black before:w-full before:h-[100px] before:top-[150%] before:left-[100px] before:border-[50%] before:blur-[50px]">
          <img
            className={`w-full transform ${active ? "rotate-[-20deg]" : "rotate-0"} transition-transform duration-500 delay-300 `}
            src={imgURl}
            alt={title}
          />
        </div>
        <div className="absolute right-24 w-[70%] flex flex-col h-full justify-center items-end gap-5">
          <p className={`font-bold ${active ? style.true : style.false}`}>
            {carInformation}
          </p>

          <h2
            className={`text-7xl leading-tight font-bold ${active ? style.true : style.false} delay-500`}
          >
            {title}
          </h2>

          <p
            className={`text-[#d9d9d9] text-[12px] text-center w-[555px] ${active ? style.true : style.false} delay-700`}
          >
            {description}
          </p>

          <button
            onClick={() => console.log("CLicque")}
            className={`rounded-4xl h-[35px] w-[120px] uppercase border-2 border-[#791fd3]
                bg-[#beff1b] cursor-pointer text-black font-bold
                    ${active ? style.true : style.false} delay-900`}
          >
            Saiba Mais
          </button>
        </div>
      </div>
    </div>
  );
}
