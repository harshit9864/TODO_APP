import { PRIORITIES, PRIORITY_DEFAULT } from "../../constants/priority";
import { Todoformfields } from "../todoformfields/todoformfields";
import styles from "./todolistitem.module.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Gettodoschema } from "../../schemas/todo";

export function Todolistitem({ todo, onupdate, ondelete }) {
  const [isediting, setisediting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(Gettodoschema()), defaultValues: todo });

  function handlecompleted(event) {
    onupdate(todo.id, { ...todo, completed: event.target.checked });
  }

  function handledit(data) {
    onupdate(todo.id, data);

    setisediting(false);
  }

  const viewingtemplate = (
    <div className={styles.Content}>
      <input
        type="checkbox"
        name="completed"
        checked={todo.completed}
        className={styles.Status}
        onChange={handlecompleted}
      />
      <div className={styles.Info}>
        {todo.name}
        {todo.description && (
          <span className={styles.Description}>{todo.description}</span>
        )}
        <div className={styles.AdditionalInfo}>
          {todo.deadline}{" "}
          {todo.priority !== PRIORITY_DEFAULT && (
            <span style={{ color: PRIORITIES[todo.priority].color }}>
              {PRIORITIES[todo.priority].label}
            </span>
          )}
        </div>
      </div>
      <div className={styles.Controls}>
        <button onClick={() => setisediting(true)}>📝</button>
        <button onClick={() => ondelete(todo.id)}>🗑️</button>
      </div>
    </div>
  );

  const editingtemplate = (
    <form
      className={styles.Content}
      onReset={() => setisediting(false)}
      onSubmit={handleSubmit(handledit)}
    >
      <Todoformfields todo={todo} register={register} errors={errors} />

      <div className={styles.Controls}>
        <input type="submit" value="💾"></input>
        <input type="reset" value="❌"></input>
      </div>
    </form>
  );

  return (
    <li className={styles.TodoListItem} data-completed={todo.completed}>
      {isediting ? editingtemplate : viewingtemplate}
    </li>
  );
}
