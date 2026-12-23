const NavLinks = ({ isOpen, onNavigate }) => {
    return(
        <nav id="nav-link" className={isOpen ? "open" : ""}>
            <a href="/#home" onClick={onNavigate}>Home</a>
            <a href="/#about" onClick={onNavigate}>About</a>
            <a href="/#experience" onClick={onNavigate}>Experience</a>
            <a href="/#skills" onClick={onNavigate}>Skills</a>
            <a href="/#hobby" onClick={onNavigate}>hobby</a>
            <a href="/#" onClick={onNavigate}>Contact</a>
        </nav>
    )
}

export default NavLinks