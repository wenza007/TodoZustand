// Show todo List Component
import { useTodoStore } from '../../store/todoStore'
import { RemoveButton } from './removeButton'

export function ShowTodoList() {
    const { message, todoList } = useTodoStore();

    return (
        <>
            <ul>
                {todoList.map((todo, index) => (
                    <li key={index}>
                        {todo} <RemoveButton index={index} />
                    </li>
                ))}
            </ul>
        </>
    );
}
