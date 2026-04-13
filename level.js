const TILE_SIZE = 50;
const COLS = 12;
const ROWS = 12;

const TILES = {
    EMPTY: 0,
    WALL: 1,
    PLAYER: 2,
    BOX: 3,
    GOAL: 4,
    BOX_ON_GOAL: 5,
    PLAYER_ON_GOAL: 6
};

const LEVELS = [
    {
        map: [
            [1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,1,1,1,1,1,0,0,0,1],
            [1,0,0,1,4,4,1,1,0,0,0,1],
            [1,0,0,1,0,0,1,1,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        player: { x: 2, y: 2 },
        boxes: [
            { x: 4, y: 5 },
            { x: 5, y: 5 },
            { x: 6, y: 5 }
        ]
    },
    {
        map: [
            [1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,1,0,0,0,0,0,1],
            [1,0,2,0,0,1,0,0,0,0,0,1],
            [1,0,0,0,0,1,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,0,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,1,0,0,0,0,1,0,0,1],
            [1,0,0,1,4,4,4,0,1,0,0,1],
            [1,0,0,1,0,0,0,0,1,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        player: { x: 2, y: 2 },
        boxes: [
            { x: 3, y: 4 },
            { x: 4, y: 4 },
            { x: 5, y: 4 }
        ]
    },
    {
        map: [
            [1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,1,0,0,0,0,0,0,1,1,1],
            [1,4,0,0,1,1,1,1,0,0,4,1],
            [1,0,0,0,1,0,0,1,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,0,0,1,0,1,0,1],
            [1,0,0,3,0,3,0,0,3,0,0,1],
            [1,0,1,0,1,0,0,1,0,1,0,1],
            [1,0,0,0,0,2,0,0,0,0,0,1],
            [1,4,0,0,1,0,0,1,0,0,4,1],
            [1,1,1,0,0,0,0,0,0,1,1,1],
            [1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        player: { x: 5, y: 8 },
        boxes: [
            { x: 3, y: 6 },
            { x: 5, y: 6 },
            { x: 7, y: 6 }
        ]
    }
];

class LevelManager {
    constructor() {
        this.currentLevel = 0;
        this.levels = LEVELS;
    }

    loadLevel(levelIndex) {
        if (levelIndex >= this.levels.length) {
            levelIndex = 0;
        }
        this.currentLevel = levelIndex;
        
        const levelData = this.levels[levelIndex];
        const map = levelData.map.map(row => [...row]);
        
        const player = { ...levelData.player };
        const boxes = levelData.boxes.map(box => ({ ...box }));
        
        return { map, player, boxes };
    }

    getCurrentLevelIndex() {
        return this.currentLevel;
    }

    nextLevel() {
        return this.loadLevel(this.currentLevel + 1);
    }

    resetLevel() {
        return this.loadLevel(this.currentLevel);
    }
}