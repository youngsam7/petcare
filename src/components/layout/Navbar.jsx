import { useState } from 'react';
import { HiOutlineMenuAlt3 } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';

function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className='sticky top-0 z-50 bg-white border-b border-slate-100'>
			<div className='max-w-[1320px] mx-auto px-5 lg:px-8'>
				<div className='h-24 flex items-center justify-between'>
					{/* Logo */}

					<div className='flex items-center gap-3'>
						<span className='text-3xl'>🐾</span>

						<h2 className='font-extrabold text-xl text-heading'>PetCare</h2>
					</div>

					{/* Desktop Menu */}

					<nav className='hidden lg:flex items-center gap-10'>
						<a href='#'>Home</a>
						<a href='#'>Services</a>
						<a href='#'>Veterinarians</a>
						<a href='#'>Shop</a>
						<a href='#'>Blog</a>
						<a href='#'>Contact</a>
					</nav>

					{/* Desktop Button */}

					<button
						className='
            hidden
            lg:flex
            items-center
            justify-center
            h-12
            px-7
            rounded-full
            bg-primary
            text-white
            font-semibold
            hover:bg-primary-dark
            transition
            '>
						Book Appointment
					</button>

					{/* Mobile Toggle */}

					<button
						onClick={() => setMenuOpen(true)}
						className='lg:hidden text-3xl'>
						<HiOutlineMenuAlt3 />
					</button>
				</div>
			</div>

			{/* Mobile Drawer */}

			<div
				className={`
        fixed
        top-0
        right-0
        w-[320px]
        h-screen
        bg-white
        transition-all
        duration-300
        z-[999]
        shadow-xl

        ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
				<div className='p-6'>
					<div className='flex justify-end'>
						<button onClick={() => setMenuOpen(false)} className='text-3xl'>
							<IoClose />
						</button>
					</div>

					<div className='flex flex-col gap-6 mt-10'>
						<a href='#'>Home</a>
						<a href='#'>Services</a>
						<a href='#'>Veterinarians</a>
						<a href='#'>Shop</a>
						<a href='#'>Blog</a>
						<a href='#'>Contact</a>

						<button
							className='
              mt-4
              h-12
              rounded-full
              bg-primary
              text-white
              font-semibold
              '>
							Book Appointment
						</button>
					</div>
				</div>
			</div>
		</header>
	);
}

export default Navbar;
