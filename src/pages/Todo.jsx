import React, { useEffect, useState } from "react";
import { createTodo, deleteTodo, editTodo, getTodo } from "../services/AllApi";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const Todo = () => {
  const [inputVal, setInputVal] = useState("");
  const [todoData, setTodoData] = useState([]);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editData, setEditData] = useState({});

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    let apiResponse = await getTodo();
    console.log(apiResponse.data);
    setTodoData(apiResponse.data);
  };

  const createClick = async () => {
    let reqBody = {
      todo: inputVal,
    };

    let apiResponse = await createTodo(reqBody);

    console.log(apiResponse);
    loadTodos();
  };

  const onDeleteClick = async (id) => {
    let apiResponse = await deleteTodo(id);
    loadTodos();
    console.log(apiResponse);
  };

  const onEditShowClick = (data) => {
    console.log(data);
    setShow(true);
    setEditData(data);
  };
  const onEditSaveClick = async () => {
    let reqBody = {
      todo: editData.todo,
    };

    let apiResponse = await editTodo(editData.id,reqBody);
    console.log(apiResponse);
    loadTodos();
    setShow(false);
  };

  return (
    <>
      <div className="container mt-5 text-center ">
        <input
          onChange={(e) => setInputVal(e.target.value)}
          type="text"
          placeholder="Enter your text here"
        />
        <button onClick={createClick} className="btn btn-primary">
          Create
        </button>
      </div>

      {todoData.map((eachtodo) => (
        <div
          className="d-flex justify-content-between "
          style={{
            height: "50px",
            width: "400px",
            marginLeft: "600px",
            marginTop: "10px",
          }}
        >
          <h1>{eachtodo.todo}</h1>;
          <button
            onClick={() => onEditShowClick(eachtodo)}
            className="btn btn-success "
          >
            {" "}
            edit
          </button>
          <button
            onClick={() => onDeleteClick(eachtodo.id)}
            className="btn btn-danger"
          >
            {" "}
            delete
          </button>
        </div>
      ))}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            onChange={(e) => setEditData({ ...editData, todo: e.target.value })}
            value={editData.todo}
            placeholder="click here to edit"
            type="text"
            className="form-control"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={onEditSaveClick}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Todo;
