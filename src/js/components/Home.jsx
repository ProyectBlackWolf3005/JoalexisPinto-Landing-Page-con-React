import React from "react";

import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
	return (
		<>
			<Navbar />

			<Jumbotron />

			<div className="container mt-4">
				<div className="row">
					<Card
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
						button="Find Out More!"
					/>

					<Card
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
						button="Find Out More!"
					/>

					<Card
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
						button="Find Out More!"
					/>

					<Card
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
						button="Find Out More!"
					/>
				</div>
			</div>

			<Footer />
		</>
	);
};

export default Home;