import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'


const cardList = () => {

    const cards = useSelector(state => state.card.items)


  return (
    <div className='container mt-4'>
        <div className="row">
            {cards?.map(p => (
                <div className="col-md-4 mb-4" key={p.id}>
                    <div className="card shadow-sm h-100">
                        <img src={p.image} alt={p.name} className='card-img-top' />
                        <div className="card-body">
                            <h5 className='card-title'>{p.name}</h5>
                            <p>{p.nationality} </p>
                            <p>{p.jerseyNumber} </p>
                            <Link to={`/card/${p.id}`}>
                            <button className='btn btn-primary'>See More</button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default cardList