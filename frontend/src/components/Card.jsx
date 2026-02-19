import React from 'react'

const Card = ({ item }) => {
    return (
        <>
            <div className="mt-5 my-4 px-3">
                <div className="card bg-base-100 shadow-xl transition duration-300 hover:scale-[1.03]">

                    <figure className="h-[280px] w-full bg-base-200 flex items-center justify-center p-4">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-auto object-contain rounded-md"
                        />
                    </figure>

                    <div className="card-body p-4">
                        <h2 className="card-title text-base md:text-lg">
                            {item.name}
                            <div className="badge badge-secondary text-xs">
                                {item.category}
                            </div>
                        </h2>

                        <p className="text-sm text-gray-500 line-clamp-2">
                            {item.title}
                        </p>

                        <div className="card-actions justify-between items-center mt-3">
                            <div className="badge badge-outline">
                                ${item.price}
                            </div>

                            <div className="cursor-pointer rounded-full border-[2px] border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-3 py-1 text-sm duration-200">
                                Buy Now
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Card
