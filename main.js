class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.levelManager = new LevelManager();
        this.map = [];
        this.player = null;
        this.boxes = [];
        
        this.keys = {};
        
        this.setupControls();
        this.loadCurrentLevel();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            if (this.keys[e.key]) return;
            this.keys[e.key] = true;
            
            switch(e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    this.handleMove(0, -1);
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    this.handleMove(0, 1);
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    this.handleMove(-1, 0);
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    this.handleMove(1, 0);
                    break;
                case 'r':
                case 'R':
                    this.resetLevel();
                    break;
                case 'n':
                case 'N':
                    this.nextLevel();
                    break;
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    loadCurrentLevel() {
        const levelData = this.levelManager.loadLevel(this.levelManager.getCurrentLevelIndex());
        this.map = levelData.map;
        this.player = new Player(levelData.player.x, levelData.player.y);
        this.boxes = levelData.boxes;
        
        this.updateUI();
        this.draw();
    }

    handleMove(dx, dy) {
        const moved = this.player.move(dx, dy, this.map, this.boxes);
        
        if (moved) {
            this.updateUI();
            this.draw();
            
            if (this.player.checkWin(this.boxes, this.map)) {
                setTimeout(() => {
                    alert('恭喜过关！');
                    this.nextLevel();
                }, 100);
            }
        }
    }

    resetLevel() {
        const levelData = this.levelManager.resetLevel();
        this.map = levelData.map;
        this.player.reset(levelData.player.x, levelData.player.y);
        this.boxes = levelData.boxes;
        
        this.updateUI();
        this.draw();
    }

    nextLevel() {
        const levelData = this.levelManager.nextLevel();
        this.map = levelData.map;
        this.player = new Player(levelData.player.x, levelData.player.y);
        this.boxes = levelData.boxes;
        
        this.updateUI();
        this.draw();
    }

    updateUI() {
        document.getElementById('level').textContent = this.levelManager.getCurrentLevelIndex() + 1;
        document.getElementById('moves').textContent = this.player.moves;
        document.getElementById('pushes').textContent = this.player.pushes;
    }

    draw() {
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.drawMap();
        this.drawBoxes();
        this.player.draw(this.ctx);
    }

    drawMap() {
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                const tile = this.map[y][x];
                const posX = x * TILE_SIZE;
                const posY = y * TILE_SIZE;
                
                if (tile === TILES.WALL) {
                    this.ctx.fillStyle = '#34495e';
                    this.ctx.fillRect(posX, posY, TILE_SIZE, TILE_SIZE);
                    
                    this.ctx.fillStyle = '#2c3e50';
                    this.ctx.fillRect(posX + 3, posY + 3, TILE_SIZE - 6, TILE_SIZE - 6);
                } else if (tile === TILES.GOAL) {
                    this.ctx.fillStyle = '#e74c3c';
                    this.ctx.beginPath();
                    this.ctx.arc(posX + TILE_SIZE / 2, posY + TILE_SIZE / 2, 10, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                    this.ctx.strokeStyle = '#c0392b';
                    this.ctx.lineWidth = 2;
                    this.ctx.stroke();
                }
            }
        }
    }

    drawBoxes() {
        for (const box of this.boxes) {
            const x = box.x * TILE_SIZE;
            const y = box.y * TILE_SIZE;
            
            const onGoal = this.map[box.y][box.x] === TILES.GOAL;
            
            if (onGoal) {
                this.ctx.fillStyle = '#2ecc71';
            } else {
                this.ctx.fillStyle = '#f39c12';
            }
            
            this.ctx.fillRect(x + 5, y + 5, TILE_SIZE - 10, TILE_SIZE - 10);
            
            this.ctx.strokeStyle = onGoal ? '#27ae60' : '#d68910';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(x + 5, y + 5, TILE_SIZE - 10, TILE_SIZE - 10);
            
            this.ctx.fillStyle = onGoal ? '#27ae60' : '#d68910';
            this.ctx.beginPath();
            this.ctx.moveTo(x + 15, y + 15);
            this.ctx.lineTo(x + TILE_SIZE - 15, y + TILE_SIZE - 15);
            this.ctx.moveTo(x + TILE_SIZE - 15, y + 15);
            this.ctx.lineTo(x + 15, y + TILE_SIZE - 15);
            this.ctx.stroke();
        }
    }
}

const game = new Game();