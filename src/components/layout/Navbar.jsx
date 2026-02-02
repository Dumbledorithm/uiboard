import NavbarLeft from './NavbarLeft';
import NavbarCenter from './NavbarCenter';
import NavbarRight from './NavbarRight';
export default function Navbar(){
    return(
        <>
        <header className="w-full bg-white shadow-sm px-4 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
                <NavbarLeft/>
                <NavbarCenter/>
                <NavbarRight/>
            </div>
        </header>
        </>
    )
}s