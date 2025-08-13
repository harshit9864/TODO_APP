import styles from "./todolist.module.css";
import { Todolistitem } from "../todolistitem/todolistitem";

export function Todolist({ todos, onupdate, ondelete }) {
  return (
    <section>
      <h3>To-Do's</h3>
      {!todos.length && <p>Sorry, you don't have any To-Do's</p>}

      <ul className={styles.TodoList}>
        {todos.map((todo) => (
          <Todolistitem
            key={todo.id}
            todo={todo}
            onupdate={onupdate}
            ondelete={ondelete}
          />
        ))}
      </ul>
    </section>
  );
}
