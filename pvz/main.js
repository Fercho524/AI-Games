function checkCollision(rect1, rect2) {
    // Rectángulo 1
    const rect1Left = rect1.x;
    const rect1Right = rect1.x + rect1.w;
    const rect1Top = rect1.y;
    const rect1Bottom = rect1.y + rect1.h;

    // Rectángulo 2
    const rect2Left = rect2.x;
    const rect2Right = rect2.x + rect2.w;
    const rect2Top = rect2.y;
    const rect2Bottom = rect2.y + rect2.h;

    // Comprobar colisión
    if (
        rect1Left < rect2Right &&
        rect1Right > rect2Left &&
        rect1Top < rect2Bottom &&
        rect1Bottom > rect2Top
    ) {
        return true; // Hay colisión
    } else {
        return false; // No hay colisión
    }
}



class Defender {
    constructor(x, y, w, h, color,health) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.maxhealt = health;
        this.health = health;
        this.color = color;
        this.lastAtackTime = new Date();
        this.intervalAtack = 1
    }

    draw(ctx) {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.w, this.h)
    }

    update(projectiles) {
        let currtime = new Date();
        let seconds = (currtime - this.lastAtackTime) / 1000

        if (seconds >= this.intervalAtack) {
            this.lastAtackTime = new Date()
            this.atack(projectiles)
        }
    }

    atack(projectiles) {
        projectiles.push(new Projectile(this.x, this.y + this.h / 3, 10, 10, 5, 0))
    }
}


class Projectile {
    constructor(x, y, w, h, dx, dy) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.direction = [dx, dy]
    }

    draw(ctx) {
        ctx.fillStyle = "black"
        ctx.fillRect(this.x, this.y, this.w, this.h)
    }

    update() {
        this.x += this.direction[0]
        this.y += this.direction[1]
    }
}

class Enemy {
    constructor(x, y, w, h, dx, dy) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.direction = [dx, dy]
    }

    draw(ctx) {
        ctx.fillStyle = "#999966"
        ctx.fillRect(this.x, this.y, this.w, this.h)
    }

    update() {
        this.x += this.direction[0]
        this.y += this.direction[1]
    }
}


class GameBoard {
    constructor() {
        this.canvas = document.getElementById("myCanvas")
        this.ctx = this.canvas.getContext("2d")

        this.gridColumns = 9;
        this.gridRows = 6;
        this.projectiles = []
        this.enemys = []
        this.mouse = {
            x: 10,
            y: 10,
            width: 0.1,
            height: 0.1
        }
        this.canvasPosition = this.canvas.getBoundingClientRect()
        this.canvas.width = window.innerWidth
        this.canvas.height = window.innerHeight
        this.defenders = []

        this.canvas.addEventListener('mousemove', (event) => {
            this.mouse.x = event.x - this.canvasPosition.left
            this.mouse.y = event.y - this.canvasPosition.top
        })

        this.virtualBoard = []

        this.cellWidth = parseInt(this.canvas.height / (this.gridRows + 2))
        this.dy = 1.5 * this.cellWidth
        this.dx = (this.canvas.width - this.gridColumns * this.cellWidth) / 2

        for (let i = 0; i < this.gridRows; i++) {
            this.virtualBoard.push([])
            
            for (let j = 0; j < this.gridColumns; j++) {
                this.virtualBoard[i].push([])
            }
        }

        console.log(this.virtualBoard)

        this.canvas.addEventListener("mousedown", (event) => {
            let i = Math.round((this.mouse.y - this.dy) / this.cellWidth)
            let j = Math.round((this.mouse.x - this.dx) / this.cellWidth)

            console.log(`(${i}, ${j})`)
            

            if (this.virtualBoard[i][j].length < 1) {

                let defw = 50;
                let defh = 50;
                let defx = this.cellWidth * j + this.dx + (this.cellWidth - defw) / 2
                let defy = this.cellWidth * i + this.dy + (this.cellWidth - defh) / 2

                let defender = new Defender(defx, defy, defw, defh, "#2345f2",100)

                this.defenders.push(defender)

                this.virtualBoard[i][j].push(1)
                console.log(this.virtualBoard[i][j])
            }


        })

        this.run = this.run.bind(this);


    }

    handleEnemys(){
        if (Math.random()<=0.009){
            let ew = 20
            let eh = 50
            let ej = 9
            let ei = Math.floor(Math.random()*this.gridRows)
            let ex = this.cellWidth * ej + this.dx + (this.cellWidth - ew) / 2
            let ey = this.cellWidth * ei + this.dy + (this.cellWidth - eh) / 2

            let enemy = new Enemy(ex,ey,ew,eh,-1,0)
            this.enemys.push(enemy)
        }
    }

    handleProjectiles(){
        for (let i=0; i<this.projectiles.length; i++){
            if (this.projectiles[i].x >= this.canvas.width-this.cellWidth){
                this.projectiles.splice(i, 1)
                i--
            }
        }
    }

    handleColisions(){
        for (let i=0; i<this.projectiles.length; i++){
            for (let j=0; j<this.enemys.length;j++){
                if (checkCollision(this.projectiles[i],this.enemys[j])){
                    this.projectiles.splice(i, 1)
                    i--

                    this.enemys.splice(j,1)
                    j--
                }
            }
        }
    }


    drawGrid() {
        for (let i = 0; i < this.gridRows; i++) {

            for (let j = 0; j < this.gridColumns; j++) {

                if ((i % 2 == 0 && j % 2 == 0) || (i % 2 != 0 && j % 2 != 0)) {
                    this.ctx.fillStyle = "#99ff66"
                } else {
                    this.ctx.fillStyle = "#33cc33"
                }

                if (this.gridRows == 6 && (i == 2 || i == 3)) {
                    this.ctx.fillStyle = "#819ae4"
                }

                this.ctx.fillRect(
                    this.cellWidth * j + this.dx,
                    this.cellWidth * i + this.dy, 
                    this.cellWidth, 
                    this.cellWidth
                )
            }
        }
    }

    drawDefenders() {
        for (let i = 0; i < this.defenders.length; i++) {
            this.defenders[i].draw(this.ctx)
            this.defenders[i].update(this.projectiles)
        }
    }

    drawProjectiles() {
        for (let i = 0; i < this.projectiles.length; i++) {
            this.projectiles[i].draw(this.ctx)
            this.projectiles[i].update()
        }
    }

    drawEnemys() {
        for (let i = 0; i < this.enemys.length; i++) {
            this.enemys[i].draw(this.ctx)
            this.enemys[i].update()
        }
    }



    run() {
        // CLEAR
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // DRAWING
        this.drawGrid()

        this.drawDefenders()

        this.drawProjectiles()

        this.handleEnemys()

        this.drawEnemys()

        this.handleProjectiles()

        this.handleColisions()

        // UPDATE
        requestAnimationFrame(this.run);
    }
}

const tablero = new GameBoard()
tablero.run()