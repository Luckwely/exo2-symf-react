import { NavLink } from 'react-router'
import type { Category } from '../../../types/Category'

interface Props {
    category: Category,
}

export default function CategoryItem({category}: Props) {
    return (
        <div>
            <NavLink to="/" key={category.id}  >
                <h2 className="text-xl font-bold">{category.title}</h2>
                <p className="mt-1 text-sm text-gray-600">{category.description}</p>
            </NavLink>
        </div>
    )
}
