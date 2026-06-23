import placeholderDog from '../../assets/images/placeholder-dog.png';

function Hero() {
	return (
		<section className='pt-20 pb-24'>
			<div className='max-w-[1320px] mx-auto px-5 lg:px-8'>
				<div
					className='
          grid
          lg:grid-cols-2
          gap-12
          lg:gap-20
          items-center
          '>
					{/* LEFT CONTENT */}
					<div>
						<p
							className='
              text-accent
              font-semibold
              mb-5
              '>
							♥ Trusted Pet Care
						</p>

						<h1
							className='
              text-5xl
              md:text-6xl
              xl:text-7xl
              font-extrabold
              leading-[1.05]
              tracking-[-0.04em]
              text-heading
              '>
							Because Your Pet Deserves the
							<span className='text-accent'> Best Care</span>
						</h1>

						<p
							className='
              mt-8
              max-w-xl
              text-lg
              leading-relaxed
              text-body
              '>
							We provide compassionate veterinary care, wellness services and
							emergency support for every pet.
						</p>

						{/* Buttons */}

						<div
							className='
              mt-10
              flex
              flex-wrap
              gap-4
              '>
							<button
								className='
                bg-primary
                text-white
                px-8
                h-14
                rounded-full
                font-semibold
                cursor-pointer'>
								Book Appointment
							</button>

							<button
								className='
                bg-white
                border
                border-border
                px-8
                h-14
                rounded-full
                font-semibold
                cursor-pointer'>
								Explore Services
							</button>
						</div>

						{/* Stats */}

						<div
							className='
              mt-14
              grid
              grid-cols-3
              gap-5
              '>
							<div>
								<h3
									className='
                  text-3xl
                  font-bold
                  text-heading
                  '>
									12+
								</h3>

								<p className='text-sm'>Years Experience</p>
							</div>

							<div>
								<h3
									className='
                  text-3xl
                  font-bold
                  text-heading
                  '>
									24/7
								</h3>

								<p className='text-sm'>Emergency Care</p>
							</div>

							<div>
								<h3
									className='
                  text-3xl
                  font-bold
                  text-heading
                  '>
									5K+
								</h3>

								<p className='text-sm'>Happy Pets</p>
							</div>
						</div>
					</div>
					{/* HERO IMAGE AREA */}
					{/* <div className='relative'>
						<div
							className='
              absolute
              w-[600px]
              h-[600px]
              bg-teal-100
              rounded-full
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              '
						/>

						{/* Replace with actual dog & cat assets /}

						<img
							src={placeholderDog}
							alt='Dog'
							className='relative z-10 w-full max-w-[600px] mx-auto rounded-full'
						/>
					</div> */}
					<div className='lg:w-[80] max-w-[600px] max-h-[600px] mx-auto bg-teal-100 rounded-full overflow-hidden'>
						<img
							src={placeholderDog}
							alt='Dog'
							className='relative z-10 w-full max-w-[600px]'
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Hero;
