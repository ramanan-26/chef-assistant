export default function IngredientsList(props){
    return (
        <ul>
            {
            props.list.map(item => <li 
            key={item.id}>{item.ingredient}
            <button onClick={() => props.onDelete(item.id)}>Delete</button>
            </li>
            )
            }
        </ul>
    )
}