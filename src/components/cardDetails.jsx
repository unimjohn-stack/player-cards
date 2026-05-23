import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify';

const CardDetails = () => {
    const {id} = useParams();
    // const dispatch = useDispatch()

    const card = useSelector(state => state.card.items.find(p => p.id === Number(id)));

    if (!card) {
        return <h2>Card not found</h2>
    }

    const handleFavourite = () => {
        toast.success(`This has been added to your favourites`)
    }

  return (
     <div className="container">
        <img src={card.image} alt={card.name} width={400} />
        <h2>{card.name}</h2>
        <h3>{card.jerseyNumber}</h3>
        <p>{card.nationality}</p>
        <p>{card.dob}</p>
        <p className='details'>{card.details}</p>
        <button className="btn detail-btn" onClick={handleFavourite}>Favourite</button>
     </div>
  )
}

export default CardDetails