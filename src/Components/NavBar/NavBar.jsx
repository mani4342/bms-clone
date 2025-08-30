import "./NavBar.css";

function NavBar() {
  return (
    <nav className="nav_bar">
      <div className="nav_left">
        <ul>
          <a href="home">
            <li>Movies</li>
          </a>
          <a href="home">
            <li>Stream</li>
          </a>
          <a href="home">
            <li>Events</li>
          </a>
          <a href="home">
            <li>Plays</li>
          </a>
          <a href="home">
            <li>Sports</li>
          </a>
          <a href="home">
            <li>Activities</li>
          </a>
        </ul>
      </div>
      <div className="nav_right">
        <ul>
          <a href="home">
            <li>ListYourShow</li>
          </a>
          <a href="home">
            <li>Corporates</li>
          </a>
          <a href="home">
            <li>Offers</li>
          </a>
          <a href="home">
            <li>Gift Cards</li>
          </a>
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;
