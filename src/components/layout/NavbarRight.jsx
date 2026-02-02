import {FiSearch} from 'react-icons/fi';
import {FiBell} from 'react-icons/fi';
import {FiSettings} from 'react-icons/fi';


export default function NavbarRight(){
    return(
        <>
        <div className="flex items-center gap-6">
            <FiSearch className="lg:hidden text-2xl text-gray-600 hover:text-black cursor-pointer transition"/>
            <FiBell className="text-2xl text-gray-600 hover:text-black cursor-pointer transition"/>
            <FiSettings className="text-2xl text-gray-600 hover:text-black cursor-pointer transition"/>

            <img
                src="https://i.pravatar.cc/100"
                alt="user"
                className="w-10 h-10 rounded-full object-cover cursor-pointer"
            />
        </div>
        </>
    )
}