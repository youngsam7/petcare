import vet1 from '../../assets/images/vet1.jpg';
import vet2 from '../../assets/images/vet2.jpg';
import vet3 from '../../assets/images/vet3.jpg';

const vets = [
	{
		name: 'Dr. Sarah Wilson',
		role: 'Senior Veterinarian',
		image: vet1,
	},
	{
		name: 'Dr. James Cooper',
		role: 'Pet Surgeon',
		image: vet2,
	},
	{
		name: 'Dr. Emma Johnson',
		role: 'Animal Specialist',
		image: vet3,
	},
];

function Veterinarians() {
	return (
		<section className='py-24'>
			<div className='max-w-[1320px] mx-auto px-5 lg:px-8'>
				<div className='text-center max-w-3xl mx-auto'>
					<p className='text-accent font-semibold'>Meet Our Team</p>

					<h2
						className='
            mt-4
            text-4xl
            md:text-5xl
            font-extrabold
            text-heading
            '>
						Experienced Veterinarians
					</h2>

					<p className='mt-5'>
						Dedicated professionals committed to your pet's health and
						happiness.
					</p>
				</div>

				{/* Vet Cards */}

				<div
					className='
          mt-16
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          '>
					{vets.map((vet, index) => (
						<article
							key={index}
							className='
              bg-white
              rounded-[30px]
              overflow-hidden
              shadow-card
              '>
							<img
								src={vet.image}
								alt={vet.name}
								className='
                w-full
                h-[350px]
                object-cover
                '
							/>

							<div className='p-7'>
								<h3
									className='
                  text-xl
                  font-bold
                  text-heading
                  '>
									{vet.name}
								</h3>

								<p className='mt-2 text-primary'>{vet.role}</p>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default Veterinarians;
