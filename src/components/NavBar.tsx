


type NavLink = {
    label: string;
    href: string;
}

const navlinks: NavLink[] = [
    {label: "Shop", href: "/"},
    {label: "Favorites", href: "/favorites"},
    {label: "Cart", href: "/cart"},
]


export const Navbar = () => {
    return (
        <nav className="flex justify-between items-center bg-white p-4 border-b">
            <h1 className="text-3xl font-bold">SummitGear Market</h1>
            <ul className="flex gap-6">
                {navlinks.map(link => (<li key={link.href}><a href={link.href}>{link.label}</a></li>))}
            </ul>
        </nav>
    )
}