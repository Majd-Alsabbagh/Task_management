import  {createSlice} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type {Column} from './types/board';

interface BoardState {
    columns: Column[];
}

const initialState: BoardState = {
    columns: [
            {
      id: "1",
      title: "Todo",
      cards: [
        { id: "c1", title: "Learn React", description: "Study hooks" }
      ]
    }
  ]
}

const boardSlice = createSlice({
    name: 'board',
    initialState,
    reducers: {
        addColumn: (state, action: PayloadAction<string >) => {
            state.columns.push({
                id: Date.now().toString(),
                title: action.payload,
                cards: []
            });
        },
        addCard: (state, action: PayloadAction<{ columnId: string; title: string }>) => {
            const column = state.columns.find(col => col.id === action.payload.columnId);
            if (column) {
                column.cards.push({
                    id: Date.now().toString(),
                    title: action.payload.title,
                    description: ""
                });
            }
        },
        deleteColumn: (state, action: PayloadAction<string>) => {
            state.columns = state.columns.filter(col => col.id !== action.payload);
        },
        deleteCard: (state, action: PayloadAction<{ columnId: string; cardId: string }>) => {
            const column = state.columns.find(col => col.id === action.payload.columnId);
            if (column) {
                column.cards = column.cards.filter(card => card.id !== action.payload.cardId);
            }
        },
        
        updateCard: (state, action: PayloadAction<{ columnId: string; cardId: string; title: string; description: string }>) => {
            const column = state.columns.find(col => col.id === action.payload.columnId);
            if (column) {
                const card = column.cards.find(c => c.id === action.payload.cardId);
                if (card) {
                    card.title = action.payload.title;
                    card.description = action.payload.description;
                }
            }
        }
    }
});

export const { addColumn, addCard, deleteColumn, deleteCard, updateCard } = boardSlice.actions;
export default boardSlice.reducer;
