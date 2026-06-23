import {
	FaFacebookF,
	FaInstagram,
	FaTwitter,
	FaLinkedinIn,
} from 'react-icons/fa';

function Footer() {
	return (
		<footer className='bg-primary mt-20'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div
					className='
          py-16
          grid
          md:grid-cols-2
          lg:grid-cols-5
          gap-10
          '>
					{/* Brand */}

					<div>
						<h2 className='text-white font-bold text-2xl'>PetCare</h2>

						<p className='mt-4 text-white/70'>
							Professional veterinary care and wellness services for your
							beloved pets.
						</p>

						<div className='flex gap-4 mt-6'>
							<a href='#' className='text-white'>
								<FaFacebookF />
							</a>

							<a href='#' className='text-white'>
								<FaInstagram />
							</a>

							<a href='#' className='text-white'>
								<FaTwitter />
							</a>

							<a href='#' className='text-white'>
								<FaLinkedinIn />
							</a>
						</div>
					</div>

					{/* Links */}

					<div>
						<h3 className='text-white font-semibold'>Quick Links</h3>

						<ul className='mt-4 space-y-3 text-white/70'>
							<li>Home</li>
							<li>Services</li>
							<li>About</li>
							<li>Contact</li>
						</ul>
					</div>

					<div>
						<h3 className='text-white font-semibold'>Services</h3>

						<ul className='mt-4 space-y-3 text-white/70'>
							<li>Wellness Exams</li>
							<li>Vaccinations</li>
							<li>Surgery</li>
							<li>Emergency Care</li>
						</ul>
					</div>

					<div>
						<h3 className='text-white font-semibold'>Products</h3>

						<ul className='mt-4 space-y-3 text-white/70'>
							<li>Pet Food</li>
							<li>Toys</li>
							<li>Supplements</li>
							<li>Accessories</li>
						</ul>
					</div>

					<div>
						<h3 className='text-white font-semibold'>Contact</h3>

						<ul className='mt-4 space-y-3 text-white/70'>
							<li>hello@petcare.com</li>
							<li>+1 (555) 123-4567</li>
							<li>123 Pet Street</li>
						</ul>
					</div>
				</div>

				<div
					className='
          py-6
          border-t
          border-white/10
          flex
          flex-col
          md:flex-row
          justify-between
          gap-4
          '>
					<p className='text-white/60'>© 2025 PetCare. All rights reserved.</p>

					<div className='flex gap-6 text-white/60'>
						<a href='#'>Privacy Policy</a>

						<a href='#'>Terms of Service</a>
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
