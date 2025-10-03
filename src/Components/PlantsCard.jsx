import React from 'react';
import { Link } from 'react-router';

const PlantsCard = ({ plant }) => {
    const { id, image, name, category }= plant;
    // console.log(image)
    return (
        <div className="card bg-base-100  shadow-sm w-full">
            <figure className='h-48'>
                <img
                className='w-full h-full object-cover'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{category}</p>
                <div className="card-actions justify-end">
                    <Link to={`/plantDetails/${id}`} className="btn btn-primary">Viw Details</Link  >
                </div>
            </div>
        </div>
    );
};

export default PlantsCard;