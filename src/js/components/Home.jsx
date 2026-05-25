import React, { useState, useEffect } from "react";

import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [nuevoTodo, setNuevoTodo] = useState("");
	const [todos, setTodos] = useState([]);

	
	const username = "emanueli14";

	
	const createUser = async () => {

		try {

			await fetch(
				`https://playground.4geeks.com/todo/users/${username}`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json"
					}
				}
			);

			getTodos();

		} catch (error) {
			console.log(error);
		}
	};

	
	const getTodos = async () => {

		try {

			const response = await fetch(
				`https://playground.4geeks.com/todo/users/${username}`
			);

			const data = await response.json();

			setTodos(data.todos);

		} catch (error) {
			console.log(error);
		}
	};

	
	const handleClick = async () => {

		if (nuevoTodo.trim() === "") return;

		try {

			await fetch(
				`https://playground.4geeks.com/todo/todos/${username}`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json"
					},
					body: JSON.stringify({
						label: nuevoTodo,
						is_done: false
					})
				}
			);

			getTodos();
			setNuevoTodo("");

		} catch (error) {
			console.log(error);
		}
	};

	
	const deleteTodo = async (id) => {

		try {

			await fetch(
				`https://playground.4geeks.com/todo/todos/${id}`,
				{
					method: "DELETE"
				}
			);

			getTodos();

		} catch (error) {
			console.log(error);
		}
	};

	
	const handleChange = (event) => {
		setNuevoTodo(event.target.value);
	};

	
	const handleKeyDown = (event) => {

		if (event.key === "Enter") {
			handleClick();
		}
	};

	
	useEffect(() => {
		createUser();
	}, []);

	return (

		<div className="text-center">

			<h1 className="text-center mt-5">
				ToDo List
			</h1>

			<div className="container">

				<div className="d-flex gap-2">

					<input
						type="text"
						className="form-control"
						value={nuevoTodo}
						onChange={handleChange}
						onKeyDown={handleKeyDown}
					/>

					<button
						onClick={handleClick}
						className="btn btn-primary"
					>
						Agregar Tarea
					</button>

				</div>

				<p className="mt-3">
					Nueva Tarea: {nuevoTodo}
				</p>

				<ul className="list-group mt-3">

					{todos.map((todo) => {

						return (

							<li
								className="list-group-item d-flex justify-content-between align-items-center"
								key={todo.id}
							>

								{todo.label}

								<button
									className="btn btn-danger"
									onClick={() => deleteTodo(todo.id)}
								>
									Borrar
								</button>

							</li>

						)
					})}

				</ul>

			</div>

		</div>
	);
};

export default Home;