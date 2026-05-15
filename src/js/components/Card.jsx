import React from "react";

const Card = (props) => {
	return (
		<div className="col-md-6 col-lg-3 mb-4">
			<div className="card h-100 text-center">
				<img
					src="https://placehold.co/500x325"
					className="card-img-top"
					alt="Card image"
				/>

				<div className="card-body">
					<h5 className="card-title">{props.title}</h5>

					<p className="card-text">{props.text}</p>
				</div>

				<div className="card-footer">
					<a href="#" className="btn btn-primary">
						{props.button}
					</a>
				</div>
			</div>
		</div>
	);
};

export default Card;