import emergencyPetIMG from '../../assets/images/emergency-pet.jpg';

function EmergencyBanner() {
	return (
		<section className='pb-24'>
			<div className='max-w-[1320px] mx-auto px-5 lg:px-8'>
				<div
					className='
          rounded-[40px]
          overflow-hidden
          bg-primary
          '>
					<div
						className='
            grid
            lg:grid-cols-2
            items-center
            '>
						{/* Left */}

						<div className='p-10 md:p-16'>
							<p className='text-white/70 font-medium'>Emergency Care</p>

							<h2
								className='
                mt-4
                text-4xl
                md:text-5xl
                font-extrabold
                text-white
                leading-tight
                '>
								24/7 Emergency Veterinary Support
							</h2>

							<p
								className='
                mt-6
                text-white/80
                leading-relaxed
                '>
								Our emergency team is available around the clock to provide
								immediate care whenever your pet needs urgent attention.
							</p>

							<button
								className='
                mt-8
                h-14
                px-8
                rounded-full
                bg-white
                text-primary
                font-semibold
                '>
								Contact Us Now
							</button>
						</div>

						{/* Right */}

						<div className='relative h-full'>
							{/* Replace with emergency pet image */}

							<img
								src={emergencyPetIMG}
								alt='Emergency Care'
								className='
                w-full
                h-full
                object-cover
                '
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default EmergencyBanner;
