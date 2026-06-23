import healthyTipsDogIMG from '../../assets/images/health-tips-dog.png';

function HealthTips() {
	return (
		<section className='py-20'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div
					className='
          bg-primary
          rounded-[32px]
          overflow-hidden
          '>
					<div
						className='
            grid
            lg:grid-cols-[1fr_350px]
            items-center
            '>
						<div className='p-8 md:p-12'>
							<span className='text-white/70 font-medium'>Pet Health Tips</span>

							<h2
								className='
                mt-3
                text-3xl
                md:text-4xl
                font-bold
                text-white
                '>
								Keep Your Pets Healthy & Happy
							</h2>

							<p
								className='
                mt-4
                text-white/80
                max-w-lg
                '>
								Discover expert tips, wellness advice and preventive care
								strategies for your pets.
							</p>

							<button
								className='
                mt-6
                bg-white
                text-primary
                h-12
                px-6
                rounded-full
                font-semibold
                '>
								Learn More
							</button>
						</div>

						<div>
							<img
								src={healthyTipsDogIMG}
								alt='Pet'
								className='
                w-full
                max-w-[320px]
                mx-auto
                '
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default HealthTips;
