import { NavLink } from 'react-router'

export default function Nav() {
    return (
        <nav className='fixed top-0 left-0 flex items-center justify-between px-14 py-4 bg-black text-white w-full'>
            <NavLink to={"/"} className="font-bold text-xl uppercase" >Logo</NavLink>

            <div className='flex gap-6 items-center'>
                <NavLink to="/" className={({ isActive }) => isActive ? "text-green-600 font-semibold border-b-2 border-green-600" : ""}>
                    Home
                </NavLink>
                <NavLink to="/articles" className={({ isActive }) => isActive ? "text-green-600 font-semibold border-b-2 border-green-600" : ""}>
                    Articles
                </NavLink>
                <NavLink to="/categories" className={({ isActive }) => isActive ? "text-green-600 font-semibold border-b-2 border-green-600" : ""}>
                    Categories
                </NavLink>
            </div>

            <div className='flex gap-4 items-center'>
                <NavLink to="/login">
                    Login
                </NavLink>
                <NavLink to="/register" className="bg-green-600 border-none px-4 py-2 font-semibold rounded-md">
                    Register
                </NavLink>
            </div>
        </nav>
    )
}
