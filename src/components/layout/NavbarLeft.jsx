export default function NavbarLeft(){
    const NavLinks = ["Home","Messages","Discover","Wallet","Projects"]
    return(
        <>
        <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
                <span className="font-semibold text-xl">Twisty</span>
            </div>

        <nav className="hidden lg:flex items-center gap-8">
            {NavLinks.map((link)=>(
                <button 
                    key={link}
                    className="text-gray-600 hover:text-black transition font-medium"
                >{link}</button>
            ))}
        </nav>

        <button className="text-2xl lg:hidden">
            Hamb
        </button>
        </div>

        </>
    )
}