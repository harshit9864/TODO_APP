import styles from "./Todoform.module.css";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { PRIORITY_DEFAULT } from "../../constants/priority";
import { Todoformfields } from "../todoformfields/todoformfields";
import { yupResolver } from "@hookform/resolvers/yup";
import { Gettodoschema } from "../../schemas/todo";

export function Todoform({ oncreate }) {
  const [showallfields, setshowallfields] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(Gettodoschema(({isNew : true}))),
    defaultValues: {
      description: "",
      deadline: "",
      priority: PRIORITY_DEFAULT,
      completed: false,
    },
  });

  function handlecreate(data) {
    oncreate(data);
    reset();
  }

  return (
    <section>
      <h3 className={styles.Title}>
        New To-Do
        <button onClick={() => setshowallfields(!showallfields)}>
          {showallfields ? "Hide" : "Show"} all fields
        </button>
      </h3>

      <form className={styles.Form} onSubmit={handleSubmit(handlecreate)}>
        <Todoformfields
          showallfields={showallfields}
          register={register}
          errors={errors}
        />

        <button type="submit">Add</button>
      </form>
    </section>
  );
}
