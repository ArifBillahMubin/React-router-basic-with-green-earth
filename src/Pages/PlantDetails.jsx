import React from 'react';
import { useLoaderData } from 'react-router';

const PlantDetails = () => {
    const { plants } = useLoaderData();
    const { image, name, description, category , price} = plants
    return (
        <div>
            <div className="card card-side max-w-5xl mx-auto shadow-sm my-10 grid grid-cols-4">
                <figure className='col-span-1'>
                    <img
                    className='w-[300px] h-[400px]'
                        src={image}
                        alt="Movie" />
                </figure>
                <div className="card-body col-span-3">
                    <h2 className="card-title text-2xl">{name}</h2>
                    <p>{description}</p>
                    <p className='text-lg font-semibold'>Category:{category}</p>
                    <p className='text-lg font-semibold'>Price:{price}</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;