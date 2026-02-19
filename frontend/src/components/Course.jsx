import React, { useEffect, useState } from 'react'
import Card from './Card'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Course = () => {

    const [book, setBook] = useState([])

    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get("http://localhost:4001/book")
                setBook(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        getBook()
    }, [])

    return (
        <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
            <div className='mt-28 text-center'>
                <h1 className='text-2xl md:text-4xl'>
                    Explore Books for <span className='text-pink-500'>Smarter Learning</span>
                </h1>

                <p className='mt-10'>
                   Discover a curated collection of free and premium books designed to enhance your skills, mindset, and career growth.
                </p>

                <Link to='/'>
                    <button className="btn btn-secondary mt-4">Back to Home</button>
                </Link>
            </div>

            <div className='mt-10 grid grid-cols-1 md:grid-cols-3 gap-4'>
                {
                    book.map((item) => (
                        <Card key={item._id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Course
