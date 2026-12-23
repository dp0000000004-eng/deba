import { useState } from "react"
import NavIcons from "./navIcons"
import NavLinks from "./navLinks"

const HeadSection = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className={menuOpen ? "menu-open" : ""}>
            <div className="brand">Debasish Pradhan</div>
            <NavLinks isOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <NavIcons />
            <button
                className="menu-button"
                type="button"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                <span />
                <span />
                <span />
            </button>
        </header>
    )
}

export default HeadSection