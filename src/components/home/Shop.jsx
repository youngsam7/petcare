import productOneIMG from '../../assets/images/product1.png';
import productTwoIMG from '../../assets/images/product2.png';
import productThreeIMG from '../../assets/images/product3.png';
import productFourIMG from '../../assets/images/product4.png';

const products = [
	{
		name: 'Pet Food',
		price: '$20',
		image: productOneIMG,
	},
	{
		name: 'Pet Shampoo',
		price: '$15',
		image: productTwoIMG,
	},
	{
		name: 'Pet Collar',
		price: '$10',
		image: productThreeIMG,
	},
	{
		name: 'Pet Toy',
		price: '$12',
		image: productFourIMG,
	},
];

function Shop() {
	return (
		<section className='py-24'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center'>
					<p className='text-accent font-semibold'>Pet Essentials</p>

					<h2
						className='
            mt-4
            text-[clamp(2rem,5vw,3.5rem)]
            font-extrabold
            text-heading
            '>
						Shop For Your Pets
					</h2>
				</div>

				<div
					className='
          mt-16
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-6
          '>
					{products.map((product) => (
						<div
							key={product.name}
							className='
              bg-white
              rounded-[24px]
              p-5
              shadow-card
              '>
							<img
								src={product.image}
								alt={product.name}
								className='
                w-full
                aspect-square
                object-cover
                rounded-xl
                '
							/>

							<h3
								className='
                mt-4
                font-semibold
                text-heading, text-center
                '>
								{product.name}
							</h3>

							<p
								className='
                mt-2
                text-primary
                font-bold
                text-center
                '>
								{product.price}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default Shop;
