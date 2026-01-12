import react, { useState } from 'react'

const Game = ()=>{
    const [board , setBoard] = useState(Array(9).fill(""))
    const [player , setPlayer] = useState(false)

    const boardHandler = (index)=>{
        
        if(board[index] !== "") return;
        const BoardPlayer = player ? "X" : "Y"
        setPlayer((p)=>{setPlayer(!p)})
        const newBoard = [...board]
        newBoard[index] = BoardPlayer
        setBoard(newBoard)
       }

    return(
        <>
           <div className="board"   
           style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 100px)",
            gridTemplateRows: "repeat(3, 100px)",
            margin: "20px auto",
            width: "fit-content"
             }}>
             {board.map((cell, index) => (
              <div 
                key={index} 
                className="cell"
                style={{
                    width: "100px",
                    height: "100px",
                    border: "2px solid black",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "32px",
                    cursor: "pointer",
                    backgroundColor: "#f0f0f0"
                }}
                onClick={() => boardHandler(index)}
            >
            {cell}
            </div>
                ))}
            </div>

        </>
    )
}
export default Game;