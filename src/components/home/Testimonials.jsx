import testimonialIMG from '../../assets/images/testimonial.jpg';

function Testimonials() {
	return (
		<section className='py-20'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div
					className='
          grid
          lg:grid-cols-[1fr_420px]
          gap-12
          items-center
          '>
					<div>
						<span className='text-accent font-semibold'>Testimonials</span>

						<h2 className='mt-3 text-4xl font-bold text-heading'>
							What Pet Parents Say About Us
						</h2>

						<blockquote className='mt-6 text-lg leading-relaxed'>
							"The team at PetCare is amazing. They treated my dog like family
							and the care was exceptional."
						</blockquote>

						<div className='mt-6'>
							<h4 className='font-bold text-heading'>Sarah Johnson</h4>

							<p className='text-body'>Happy Pet Owner</p>
						</div>
					</div>

					<div className='max-w-[600px] max-h-[600px] mx-auto rounded-l-full rounded-tr-full overflow-hidden'>
						<img
							src={testimonialIMG}
							alt='Pet owner'
							className='
              w-full
              aspect-square
              object-cover
              '
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Testimonials;
