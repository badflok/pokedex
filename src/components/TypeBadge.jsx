import { getTypeColor } from '../store/typeColors';

const TypeBadge = ({type})=>{
    return(
        <span className="type-badge" style={{background:getTypeColor(type)}}>
            {type}
        </span>
    )
}

export default TypeBadge;