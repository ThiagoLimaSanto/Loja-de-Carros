import { NavLink } from "../NavLink";

export function Navbar() {
  return (
    <header className="fixed left-1/2 transform -translate-x-1/2 grid grid-cols-[1fr_600px] w-[80%] gap-20 items-center z-2">
      <img className="w-60" src="https://i.ibb.co/y0L6bvp/logo.png" alt="Logo FP" />
      <nav>
        <ul className="grid grid-cols-[repeat(3,_200px)]">
          <NavLink href="#">Home</NavLink>
          <NavLink href="#carros">Carros</NavLink>
          <NavLink href="#contato">Fale Conosco</NavLink>
        </ul>
      </nav>
    </header>
  );
}
