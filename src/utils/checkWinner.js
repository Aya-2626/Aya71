export function checkWinner(board) {
    const ROWS = board.length;
    const COLS = board[0].length;
    const directions = [
        [0,1],[1,0],[1,1],[1,-1]
    ];

    for(let r=0; r<ROWS; r++){
        for(let c=0; c<COLS; c++){
            const player = board[r][c];
            if(!player) continue;

            for(let [dr,dc] of directions){
                const cells = [[r,c]];
                for(let i=1;i<4;i++){
                    const nr = r+dr*i;
                    const nc = c+dc*i;
                    if(nr>=0 && nr<ROWS && nc>=0 && nc<COLS && board[nr][nc]===player){
                        cells.push([nr,nc]);
                    }else break;
                }
                if(cells.length===4) return {player,cells};
            }
        }
    }
    return null;
}
