import {FiSearch} from 'react-icons/fi';

export default function NavbarCenter(){
    return(
        <>
        <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-center w-full max-w-md bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
                <FiSearch className="text-gray-500 text-lg"/>

                <input
                type="text"
                placeholder="Search"
                className="ml-3 w-full bg-transparent text-gray-700 focus:outline-none"
                />
            </div>
            
        </div></>
    )
}