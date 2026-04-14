class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.moves = 0;
        this.pushes = 0;
    }

    move(dx, dy, map, boxes) {
        const newX = this.x + dx;
        const newY = this.y + dy;
        
        if (newX < 0 || newX >= COLS || newY < 0 || newY >= ROWS) {
            return false;
        }
        
        if (map[newY][newX] === TILES.WALL) {
            return false;
        }
        
        const boxIndex = this.findBox(boxes, newX, newY);
        
        if (boxIndex !== -1) {
            const boxNewX = newX + dx;
            const boxNewY = newY + dy;
            
            if (boxNewX < 0 || boxNewX >= COLS || boxNewY < 0 || boxNewY >= ROWS) {
                return false;
            }
            
            if (map[boxNewY][boxNewX] === TILES.WALL) {
                return false;
            }
            
            const anotherBoxIndex = this.findBox(boxes, boxNewX, boxNewY);
            if (anotherBoxIndex !== -1) {
                return false;
            }
            
            boxes[boxIndex].x = boxNewX;
            boxes[boxIndex].y = boxNewY;
            this.pushes++;
            
            this.x = newX;
            this.y = newY;
            this.moves++;
            
            return true;
        }
        
        this.x = newX;
        this.y = newY;
        this.moves++;
        
        return true;
    }

    findBox(boxes, x, y) {
        for (let i = 0; i < boxes.length; i++) {
            if (boxes[i].x === x && boxes[i].y === y) {
                return i;
            }
        }
        return -1;
    }

    checkWin(boxes, map) {
        for (const box of boxes) {
            if (map[box.y][box.x] !== TILES.GOAL && map[box.y][box.x] !== TILES.BOX_ON_GOAL) {
                return false;
            }
        }
        return true;
    }

    draw(ctx) {
        const x = this.x * TILE_SIZE;
        const y = this.y * TILE_SIZE;
        
        ctx.fillStyle = '#3498db';
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2, y + TILE_SIZE / 2, TILE_SIZE / 2 - 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#2980b9';
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2 - 8, y + TILE_SIZE / 2 - 8, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2 + 8, y + TILE_SIZE / 2 - 8, 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2 - 8, y + TILE_SIZE / 2 - 8, 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2 + 8, y + TILE_SIZE / 2 - 8, 2, 0, Math.PI * 2);
        ctx.stroke();
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.moves = 0;
        this.pushes = 0;
    }
}