type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  return (
    <li>
      <a href={href}>{children}</a>
    </li>
  );
}
