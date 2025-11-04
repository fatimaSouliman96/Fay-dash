import { NavLink } from "react-router-dom";
import '../style/sideBar.css'
import { FaBookOpen } from "react-icons/fa6";
import logo from '/Fay logo.svg'
import { BiSolidCategory } from "react-icons/bi";
import { FaComments } from "react-icons/fa";
import { MdContactMail } from "react-icons/md";
import { IoLogoFacebook } from "react-icons/io";
import { MdSpaceDashboard } from "react-icons/md";

function SideBar({ arbic }) {


  return (
    <>
      <div className="side-bar p-3 w-1/6 bg-white shadow-lg rounded-2xl  md:w-60 fixed"  >
        <h1 className="p-4  flex items-center gap-1 font-bold text-xl text-black border-b-2 rounded-t-2xl "><img src={logo} className="w-1/5 h-1/4" alt="Fay Dashboard Logo" />{arbic == true ? "لوحة القيادة" : "Fay Dashboard"}</h1>
        <ul className="flex flex-col gap-6 list-none pt-10" >

          <li className="w-full " >
            <NavLink to="/main/ " className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition"
               ><MdSpaceDashboard style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Dashboard</h1>
            </NavLink>
          </li>
          <li className="w-full " >
            <NavLink to="categories" className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition"
               ><BiSolidCategory style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Categories</h1>
            </NavLink>
          </li>

          <li className="w-full" >
            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg  p-1 rounded-lg transition"
              to="products" ><FaBookOpen style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Products</h1>
            </NavLink>
          </li>

          <li className="w-full " >
            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition" to="comments" ><FaComments style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Comments</h1>
            </NavLink>
          </li>

          <li className="w-full" >
            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition"
              to="contact" >
              <MdContactMail style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Contact
              </h1>
            </NavLink>
          </li>

          <li className="w-full" >
            <NavLink className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition"
              to="users" >
              <MdContactMail style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Users
              </h1>
            </NavLink>
          </li>

          <li className="w-full cursor-pointer" >
            <NavLink to={"social"} className="w-full flex items-center gap-2 text-black font-bold text-lg p-1 rounded-lg transition"
            >
              <IoLogoFacebook style={{ color: "#071321",  padding: "0.5rem", borderRadius: "0.5rem" }} size={35} />
              <h1>Social Links
              </h1>
            </NavLink>
          </li>

        </ul>

      </div>
    </>

  )
}

export default SideBar

