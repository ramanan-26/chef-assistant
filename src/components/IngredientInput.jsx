import React from "react"
import IngredientsList from "./IngredientList"

export default function IngredientInput(){

    const[ingredientList, setIngredientList] = React.useState([])
    const[id, setId] = React.useState(1)

    function handleSumbit(formData){
        const newIngredient = formData.get("ingredient").trim()
        if(!newIngredient) return

        const exists = ingredientList.some(
        item => item.ingredient.toLowerCase() === newIngredient.toLowerCase()
        )

        if (exists) return

        setIngredientList(prev => [...prev, {
            id: id,
            ingredient: newIngredient
        }])

        setId(prev => prev + 1)
    }

    function handleDelete(id){
        setIngredientList(prev => 
            prev.filter(item => item.id !== id)
        )
    }

    return (
        <>
            <form action={handleSumbit}>
                <input 
                type="text" 
                placeholder="Enter Ingredient..."
                name="ingredient"/>
                <button>Add</button>
            </form>
            {ingredientList.length > 0 ? 
                <IngredientsList 
                    list={ingredientList}
                    onDelete={handleDelete}
                    />
                : null
            }
        </>
    )
}