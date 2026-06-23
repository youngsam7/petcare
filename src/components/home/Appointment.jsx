import { FaCheckCircle } from 'react-icons/fa';
import appointmentDog from '../../assets/images/appointment-dog.png';

const features = [
	'Professional veterinarians',
	'Modern equipment',
	'24/7 emergency support',
	'Affordable pet healthcare',
];

function Appointment() {
	return (
		<section className='py-24'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div
					className='
          grid
          lg:grid-cols-[1.2fr_.8fr]
          gap-10
          items-center
          '>
					{/* Left Side */}

					<div className='md:flex md:items-end gap-3'>
						<div className='img hidden h-auto max-w-[40%] md:inline-block'>
							<img src={appointmentDog} alt='Dog' className='w-full' />
						</div>
						<div>
							<p className='text-accent font-semibold'>Appointment</p>

							<h2
								className='
              mt-4
              text-[clamp(2rem,5vw,3.5rem)]
              font-extrabold
              text-heading
              '>
								Book An Appointment Online
							</h2>

							<p className='mt-6 text-body leading-relaxed'>
								Easily book appointments with our veterinary specialists and
								ensure your pet receives exceptional care.
							</p>

							<div className='mt-8 space-y-4'>
								{features.map((feature) => (
									<div key={feature} className='flex items-center gap-3'>
										<FaCheckCircle className='text-primary' />
										<span>{feature}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* Right Side */}

					<div
						className='
            bg-white
            p-6
            md:p-8
            rounded-[30px]
            shadow-card
            '>
						<h3
							className='
              text-2xl
              font-bold
              text-heading
              '>
							Book Appointment
						</h3>

						<form className='mt-6 space-y-5'>
							<input
								type='text'
								placeholder='Pet Name'
								className='
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-border
                outline-none
                '
							/>

							<input
								type='text'
								placeholder='Owner Name'
								className='
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-border
                outline-none
                '
							/>

							<input
								type='email'
								placeholder='Email Address'
								className='
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-border
                outline-none
                '
							/>

							<input
								type='date'
								className='
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-border
                outline-none
                '
							/>

							<button
								className='
                w-full
                h-14
                bg-primary
                text-white
                rounded-xl
                font-semibold
                '>
								Confirm Appointment
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Appointment;
