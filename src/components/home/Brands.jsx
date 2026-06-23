const brands = [
	'/brand1.png',
	'/brand2.png',
	'/brand3.png',
	'/brand4.png',
	'/brand5.png',
];

function Brands() {
	return (
		<section className='py-12'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center'>
					<h3 className='font-semibold text-heading'>Trusted by Pet Parents</h3>
				</div>

				<div
					className='
          mt-10
          flex
          flex-wrap
          justify-center
          gap-10
          '>
					{brands.map((brand, index) => (
						<img
							key={index}
							src={brand}
							alt=''
							className='
              h-10
              object-contain
              opacity-70
              hover:opacity-100
              transition
              '
						/>
					))}
				</div>
			</div>
		</section>
	);
}

export default Brands;
