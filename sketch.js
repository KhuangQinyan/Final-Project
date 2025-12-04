let stars = [];
let NUM_STARS = 150; 

function setup() {
    createCanvas(windowWidth, windowHeight);
    colorMode(HSB, 360, 100, 100, 100);
    for (let i = 0; i < NUM_STARS; i++) {
        stars.push(new Star());
    }
}




function draw() {
    background(0, 0, 0, 8); 
    
    //forming new stars
    if (frameCount % 5 === 0 && stars.length < NUM_STARS * 2) { 
        stars.push(new Star());
    }

    for (let i = stars.length - 1; i >= 0; i--) { 
        let s = stars[i];
        s.update();
        s.display();
        if (s.isDead()) {
            stars.splice(i, 1);
        }
    }
}

// functions for bow and heart

// bow
function drawBow(x, y, s, hue, sat, bright, alpha) {
    // edge of heart is darker
    stroke(hue, sat + 10, bright - 20, alpha); 
    strokeWeight(1.5);
    fill(hue, sat, bright, alpha);
    
    push();
  
  // drawing bow
    translate(x, y);

    arc(-s * 0.7, 0, s * 1.5, s, HALF_PI, PI + HALF_PI);
    arc(s * 0.7, 0, s * 1.5, s, PI + HALF_PI, HALF_PI);
    // middle 
    ellipse(0, 0, s * 0.4, s * 0.4);
    pop();
}

// drawing heart
function drawHeartShape(x, y, s, hue, sat, bright, alpha) {
    // draw edge
    stroke(hue, sat + 10, bright - 20, alpha); 
    strokeWeight(1.5);
    fill(hue, sat, bright, alpha);

    push();
    translate(x, y);
    scale(s / 10 * 1.2); // scaling up the heart
    beginShape();
    vertex(0, 0);
    // Bezier
    bezierVertex(-10, -10, -20, 10, 0, 20);
    bezierVertex(20, 10, 10, -10, 0, 0);
    endShape(CLOSE);
    pop();
}

//class for meteor

class Star {
    constructor() {
        this.x = random(width);
        this.y = random(-height * 0.8, 0); 
        this.size = random(2.5, 4.5); // random shape
        this.baseSpeed = random(0.5, 1.5); 
        this.rotationSpeed = random(-0.02, 0.02); 
        this.angle = random(TWO_PI); 
        this.noiseOffset = random(1000); 

        this.tailLength = floor(random(20, 40)); 
        this.tail = []; 
        this.initialX = this.x; 

        // randomize stars, bows and hearts
        let typeChance = random(1);
        if (typeChance < 0.03) { 
            this.type = 'bow';
            this.hue = random(330, 350); 
            this.saturation = random(60, 80);
            this.brightness = random(80, 100);
        } else if (typeChance < 0.06) { 
            this.type = 'heart';
            this.hue = random(330, 350); 
            this.saturation = random(60, 80);
            this.brightness = random(80, 100);
        } else { 
            this.type = 'normal';
            this.hue = 50; 
            this.saturation = random(70, 90);
            this.brightness = random(60, 95);
        }
    }

    update() {
        this.noiseOffset += 0.01;
        let verticalWiggle = map(noise(this.noiseOffset + 100), 0, 1, -0.5, 0.5);
        this.y += this.baseSpeed + verticalWiggle;
        let horizontalDrift = map(noise(this.noiseOffset), 0, 1, -1, 1);
        this.x += horizontalDrift * 0.5; 
        this.angle += this.rotationSpeed; 

        this.tail.push({ x: this.x, y: this.y, size: this.size });
        if (this.tail.length > this.tailLength) {
            this.tail.shift(); 
        }

        if (this.y > height + this.size * this.tailLength) {
            this.reset();
        }
    }

    display() {
        let alpha_base = 60; 
        let current_hue = this.hue;
        let current_saturation = this.saturation;
        let current_brightness = this.brightness;
        let body_brightness = current_brightness + 15; 
        if (body_brightness > 100) body_brightness = 100;

        // tail
        for (let i = 0; i < this.tail.length; i++) {
            let p = this.tail[i];
            let alpha = map(i, 0, this.tail.length - 1, 0, alpha_base); 
            let tail_size = map(i, 0, this.tail.length - 1, p.size * 0.2, p.size * 0.8); 

            fill(current_hue, current_saturation, current_brightness, alpha); 
            noStroke(); 
            ellipse(p.x, p.y, tail_size * 0.8, tail_size * 0.8); 
        }

        push();
        translate(this.x, this.y);
        rotate(this.angle); 

        if (this.type === 'bow') {
          
            drawBow(0, 0, this.size * 2, current_hue, current_saturation, body_brightness, 100);
        } else if (this.type === 'heart') {
            
            drawHeartShape(0, 0, this.size * 2, current_hue, current_saturation, body_brightness, 100);
        } else { 
            fill(current_hue, current_saturation, body_brightness, 100);
            noStroke();
            ellipse(0, 0, this.size * 1.5, this.size * 1.5); 
        }

        pop();
    }
    
    // ... (reset() 和 isDead() 
    reset() {
        this.x = random(width);
        this.y = random(-height * 0.8, 0);
        this.size = random(2.5, 4.5); 
        this.baseSpeed = random(0.5, 1.5);
        this.rotationSpeed = random(-0.02, 0.02);
        this.angle = random(TWO_PI);
        this.noiseOffset = random(1000);
        this.tail = [];
        this.tailLength = floor(random(20, 40));

        let typeChance = random(1);
        if (typeChance < 0.03) { 
            this.type = 'bow';
            this.hue = random(330, 350); 
            this.saturation = random(60, 80);
            this.brightness = random(80, 100);
        } else if (typeChance < 0.06) { 
            this.type = 'heart';
            this.hue = random(330, 350); 
            this.saturation = random(60, 80);
            this.brightness = random(80, 100);
        } else { 
            this.type = 'normal';
            this.hue = 50; 
            this.saturation = random(70, 90);
            this.brightness = random(60, 95);
        }
    }

    isDead() {
        return this.y > height + this.size * this.tailLength * 2;
    }
}