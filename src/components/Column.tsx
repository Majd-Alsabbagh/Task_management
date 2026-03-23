import { useState } from "react"
import type { Column as ColumnType } from "../types/board"
import Card from "./Card"

interface ColumnProps {
  column: ColumnType
  onAddCard: (columnId: string, title: string) => void
  onDeleteColumn: (columnId: string) => void
  onDeleteCard: (columnId: string, cardId: string) => void
  onUpdateCard?: (
    columnId: string,
    cardId: string,
    title: string,
    description: string
  ) => void
}

function Column({
  column,
  onAddCard,
  onDeleteColumn,
  onDeleteCard,
  onUpdateCard,
}: ColumnProps) {
  const [newCardTitle, setNewCardTitle] = useState("")
  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "250px" }}>
      <h2>{column.title}</h2>
      <button onClick={() => onDeleteColumn(column.id)}>Delete Column</button>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onDelete={() => onDeleteCard(column.id, card.id)}
          onUpdate={(title, description) =>
            onUpdateCard?.(column.id, card.id, title, description)
          }
        />
      ))}

      <input
        type="text"
        placeholder="New task"
        value={newCardTitle}
        onChange={(e) => setNewCardTitle(e.target.value)}
      />

      <button
        onClick={() => {
          onAddCard(column.id, newCardTitle)
          setNewCardTitle("")
        }}
      >
        Add Task
      </button>
    </div>
  )
}

export default Column
