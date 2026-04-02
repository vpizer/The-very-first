// game.js

// Circle-based Geometry Dash Game Mechanics

class CircleGame {
    constructor(radius) {
        this.radius = radius;
        this.playerPosition = { x: 0, y: 0 }; // Player's position on the circle
        this.score = 0;
    }

    // Method to start the game
    startGame() {
        console.log('Game Started!');
        this.resetGame();
    }

    // Reset the game
    resetGame() {
        this.playerPosition = { x: 0, y: 0 };
        this.score = 0;
        console.log('Game Reset!');
    }

    // Method to move the player
    movePlayer(angle) {
        this.playerPosition.x = this.radius * Math.cos(angle);
        this.playerPosition.y = this.radius * Math.sin(angle);
        console.log(`Player moved to position: (${this.playerPosition.x}, ${this.playerPosition.y})`);
    }

    // Method to collect points
    collectPoints(points) {
        this.score += points;
        console.log(`Points collected: ${points}. Total Score: ${this.score}`);
    }
}

// Example usage
const game = new CircleGame(100);
game.startGame();
game.movePlayer(Math.PI / 4); // Move player 45 degrees
// game.collectPoints(10); // Collect points