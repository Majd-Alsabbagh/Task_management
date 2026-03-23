import { useState } from "react"
import type { Card as CardType } from "../types/board"

interface CardProps {
  card: CardType
  onDelete: () => void
  onUpdate: (title: string, description: string) => void
}

function Card({ card, onDelete, onUpdate }: CardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description)

  if (isEditing) {
    return (
      <div style={{ background: "#eee", padding: "8px", marginBottom: "8px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={() => {
            onUpdate(title, description)
            setIsEditing(false)
          }}
        >
          Save
        </button>
      </div>
    )
  }

  return (
    <div style={{ background: "#eee", padding: "8px", marginBottom: "8px" }}>
      <strong>{card.title}</strong>
      <p>{card.description}</p>

      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  )
}

export default Card