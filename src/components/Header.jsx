export default function Header({ cartCount }) {
  return (
    <header className="header">
      <h1>Jojiju Music Center</h1>
      <nav>
        <a href="#classes">Classes</a>
        <a href="#shop">Shop</a>
        <a href="#cart">Cart ({cartCount})</a>
      </nav>
    </header>
  );
}
