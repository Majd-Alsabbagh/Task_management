import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import type { RootState, AppDispatch } from "../store"
import { addColumn, addCard, deleteCard, deleteColumn } from "../boardSlice"
import Column from "./Column"
import {updateCard} from '../boardSlice'

function TaskBoard() {
  // 🔹 Read columns from Redux store
  const columns = useSelector(
    (state: RootState) => state.board.columns
  )

  // 🔹 Get dispatch function
  const dispatch = useDispatch<AppDispatch>()

  // 🔹 Local state only for input
  const [newColumnTitle, setNewColumnTitle] = useState("")

  // 🔹 Add column handler
  function handleAddColumn() {
    if (!newColumnTitle.trim()) return

    dispatch(addColumn(newColumnTitle))
    setNewColumnTitle("")
  }

  // 🔹 Add card handler
  function handleAddCard(columnId: string, title: string) {
    if (!title.trim()) return

    dispatch(addCard({ columnId, title }))
  }

  // 🔹 Delete column handler
  function handleDeleteColumn(columnId: string) {
    dispatch(deleteColumn(columnId))
  }

  // 🔹 Delete card handler
  function handleDeleteCard(columnId: string, cardId: string) {
    dispatch(deleteCard({ columnId, cardId }))
  }

  function handleUpdateCard(columnId: string, cardId: string, title: string, description: string) {
    dispatch(updateCard({ columnId, cardId, title, description }))
  }
  
  return (
    <div>
      {/* Add Column Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="New column title"
          value={newColumnTitle}
          onChange={(e) => setNewColumnTitle(e.target.value)}
        />
        <button onClick={handleAddColumn}>
          Add Column
        </button>
      </div>

      {/* Columns */}
      <div style={{ display: "flex", gap: "20px" }}>
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onAddCard={handleAddCard}
            onDeleteColumn={handleDeleteColumn}
            onDeleteCard={handleDeleteCard}
            onUpdateCard={handleUpdateCard}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskBoard