import { AiFillGitlab } from "react-icons/ai";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { navitems } from "./data/navitems";
import {Fragment, useState} from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import Dropdown from "./dropdown";


const Navbar = () =>{

        const [loged,setLoged] = useState(true)
        const [menu,setMenu] = useState(false)

        const toggleMenu  =() =>{
            setMenu(!menu)
        }

        return(
            //nav shouldn;t have flex it's a container for a contrainer fot the three parts
            <nav className=" relative w-full px-6 py-3 shadow-md big-container">
                <div className="flex items-center justify-between">
                    {/*logo */}
                    <div className="flex items-center gap-2 justify-center">
                        <AiFillGitlab className="text-4xl text-[orange]" />
                        <h1 className="text-2xl pb-1">newProg </h1>
                    </div>
                    {/* navitems */}
                    
                        <ul className="hidden md:flex flex-1 items-center justify-center ">
                            {navitems.map((item)=>(
                                <li className="px-4 py-2 hover:text-[orange] cursor-pointer" key={item.id}><a href={item.path}>{item.name}</a></li>
                            ))}
                        </ul>
                    {/*user Section */}
                    <div className=" hidden md:flex items-center gap-2.5">
                            {loged ?(
                                <>
                                    <Dropdown  label={<FaUser className="text-2xl"/>} hoverable={true}>
                                        <ul className="">
                                            <li className="px-4 py-2 hover:text-[orange] cursor-pointer">Profile</li>
                                            <li className="px-4 py-2 hover:text-[orange] cursor-pointer">Logout</li>
                                        </ul>
                                    </Dropdown>
                                    <Dropdown label={<FaShoppingCart className="text-2xl"/>} hoverable={true}>
                                        <ul>
                                            
                                        </ul>
                                    </Dropdown>
                                </>
                            ):(
                                <>
                                <div className="">
                                    <a className=" px-4 py-2 rounded-md hover:bg-orange-100 transition  ">Login</a>
                                </div>
                                </>
                            )}
                    </div>
                    {/*mobile menu */}
                    <button className="md:hidden text-3xl " onClick={toggleMenu}>
                        {menu ? <IoMdClose / > : <RxHamburgerMenu />}
                    </button>

                  
                        
                    

                </div>
                {/*mobile menu items */}
                {menu && (
                    <ul className="md:hidden space-y-2 my-5 flex items-center justify-center flex-col">
                        {navitems.map((item)=>(
                            <li className="hover:text-[orange] cursor-pointer" key={item.id}><a href={item.path}>{item.name}</a></li>
                            
                        ))}
                        
                        {loged?(
                            <>
                                <li className="px-4  hover:text-[orange] cursor-pointer">Profile</li>
                                <li className="px-4  hover:text-[orange] cursor-pointer">Logout</li>
                                <li className="px-4  hover:text-[orange] cursor-pointer">cart</li>
                            </>
                        ):(
                            <>
                                <li className="px-4  hover:text-[orange] cursor-pointer">Login</li>
                            </>
                        )}
                    
                    </ul>
                )}


            </nav>  
        )}

export default Navbar