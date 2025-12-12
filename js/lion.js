class Lion {
    constructor(scene) {
        this.scene = scene;
        this.group = new THREE.Group();
        this.scene.add(this.group);
        
        this.animationState = 'idle';
        this.mouthOpen = 0;
        this.rotationY = 0;
        this.jumpHeight = 0;
        this.walkOffset = 0;
        this.roarIntensity = 0;
        
        this.createLion();
    }

    createLion() {
        // Head
        const headGeometry = new THREE.SphereGeometry(1.2, 32, 32);
        const headMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xd4a574,
            shininess: 30
        });
        this.head = new THREE.Mesh(headGeometry, headMaterial);
        this.head.position.y = 1.2;
        this.group.add(this.head);

        // Mane (around head)
        const maneGeometry = new THREE.SphereGeometry(1.5, 32, 32);
        const maneMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8b6f47,
            shininess: 20
        });
        this.mane = new THREE.Mesh(maneGeometry, maneMaterial);
        this.mane.position.y = 1.2;
        this.mane.scale.set(1, 0.9, 1);
        this.group.add(this.mane);

        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.3, 16, 16);
        const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0xffd700 });
        const pupilMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });

        // Left eye
        this.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.leftEye.position.set(-0.5, 1.5, 1.0);
        this.group.add(this.leftEye);

        const leftPupil = new THREE.Mesh(
            new THREE.SphereGeometry(0.15, 16, 16),
            pupilMaterial
        );
        leftPupil.position.set(-0.5, 1.5, 1.2);
        this.group.add(leftPupil);
        this.leftPupil = leftPupil;

        // Right eye
        this.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.rightEye.position.set(0.5, 1.5, 1.0);
        this.group.add(this.rightEye);

        const rightPupil = new THREE.Mesh(
            new THREE.SphereGeometry(0.15, 16, 16),
            pupilMaterial
        );
        rightPupil.position.set(0.5, 1.5, 1.2);
        this.group.add(rightPupil);
        this.rightPupil = rightPupil;

        // Nose
        const noseGeometry = new THREE.SphereGeometry(0.25, 16, 16);
        const noseMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
        const nose = new THREE.Mesh(noseGeometry, noseMaterial);
        nose.position.set(0, 1.0, 1.2);
        this.group.add(nose);

        // Mouth (lower jaw)
        const mouthGeometry = new THREE.BoxGeometry(0.8, 0.4, 0.6);
        const mouthMaterial = new THREE.MeshPhongMaterial({ color: 0xa0522d });
        this.lowerJaw = new THREE.Mesh(mouthGeometry, mouthMaterial);
        this.lowerJaw.position.set(0, 0.5, 1.0);
        this.group.add(this.lowerJaw);

        // Body
        const bodyGeometry = new THREE.CapsuleGeometry(0.8, 2.5, 8, 32);
        const bodyMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xd4a574,
            shininess: 25
        });
        this.body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        this.body.position.y = -0.5;
        this.group.add(this.body);

        // Legs
        const legGeometry = new THREE.CapsuleGeometry(0.35, 1.8, 8, 16);
        const legMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xd4a574,
            shininess: 25
        });

        // Front left leg
        this.frontLeftLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.frontLeftLeg.position.set(-0.6, -1.5, 0.5);
        this.group.add(this.frontLeftLeg);

        // Front right leg
        this.frontRightLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.frontRightLeg.position.set(0.6, -1.5, 0.5);
        this.group.add(this.frontRightLeg);

        // Back left leg
        this.backLeftLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.backLeftLeg.position.set(-0.6, -1.5, -1.0);
        this.group.add(this.backLeftLeg);

        // Back right leg
        this.backRightLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.backRightLeg.position.set(0.6, -1.5, -1.0);
        this.group.add(this.backRightLeg);

        // Tail
        const tailGeometry = new THREE.ConeGeometry(0.25, 2, 8);
        const tailMaterial = new THREE.MeshPhongMaterial({ color: 0x8b6f47 });
        this.tail = new THREE.Mesh(tailGeometry, tailMaterial);
        this.tail.position.set(0, 0, -1.5);
        this.tail.rotation.z = Math.PI / 6;
        this.group.add(this.tail);

        // Ears
        const earGeometry = new THREE.ConeGeometry(0.4, 0.8, 8);
        const earMaterial = new THREE.MeshPhongMaterial({ color: 0x8b6f47 });

        const leftEar = new THREE.Mesh(earGeometry, earMaterial);
        leftEar.position.set(-0.8, 1.8, 0.3);
        leftEar.rotation.z = 0.3;
        this.group.add(leftEar);

        const rightEar = new THREE.Mesh(earGeometry, earMaterial);
        rightEar.position.set(0.8, 1.8, 0.3);
        rightEar.rotation.z = -0.3;
        this.group.add(rightEar);
    }

    update(deltaTime = 0.016) {
        // Animate mouth based on mouthOpen value
        if (this.mouthOpen > 0) {
            this.lowerJaw.position.y = 0.5 - (this.mouthOpen * 0.3);
            this.mouthOpen = Math.max(0, this.mouthOpen - 0.08);
        }

        // Roar animation
        if (this.animationState === 'roar') {
            this.roarIntensity = Math.min(1, this.roarIntensity + 0.1);
            this.mouthOpen = this.roarIntensity * 0.8;
            
            // Head movement during roar
            this.head.rotation.x = Math.sin(Date.now() * 0.01) * this.roarIntensity * 0.2;
            this.mane.rotation.x = this.head.rotation.x;
        } else {
            this.roarIntensity = Math.max(0, this.roarIntensity - 0.05);
        }

        // Jump animation
        if (this.animationState === 'jump') {
            this.jumpHeight += 0.3;
            if (this.jumpHeight > 2) {
                this.jumpHeight = -0.3;
            }
            if (this.jumpHeight < 0) {
                this.jumpHeight = 0;
                this.animationState = 'idle';
            }
            this.group.position.y = this.jumpHeight * 0.3;
        } else {
            this.group.position.y = 0;
        }

        // Rotate animation
        if (this.animationState === 'rotate') {
            this.rotationY += 0.08;
            this.group.rotation.y = this.rotationY;
            if (this.rotationY >= Math.PI * 2) {
                this.rotationY = 0;
                this.animationState = 'idle';
            }
        } else {
            this.group.rotation.y = 0;
        }

        // Walk animation
        if (this.animationState === 'walk') {
            this.walkOffset += 0.05;
            this.group.position.z = Math.sin(this.walkOffset) * 0.5;
            
            // Leg animation for walking
            this.frontLeftLeg.rotation.x = Math.sin(this.walkOffset) * 0.4;
            this.frontRightLeg.rotation.x = -Math.sin(this.walkOffset) * 0.4;
            this.backLeftLeg.rotation.x = -Math.sin(this.walkOffset) * 0.4;
            this.backRightLeg.rotation.x = Math.sin(this.walkOffset) * 0.4;

            // Tail wag
            this.tail.rotation.z = Math.PI / 6 + Math.sin(this.walkOffset) * 0.3;

            if (this.walkOffset > Math.PI * 2) {
                this.walkOffset = 0;
                this.animationState = 'idle';
                this.frontLeftLeg.rotation.x = 0;
                this.frontRightLeg.rotation.x = 0;
                this.backLeftLeg.rotation.x = 0;
                this.backRightLeg.rotation.x = 0;
                this.tail.rotation.z = Math.PI / 6;
            }
        } else {
            this.group.position.z = 0;
        }

        // Idle animation - subtle breathing and tail sway
        if (this.animationState === 'idle') {
            const time = Date.now() * 0.001;
            this.body.scale.y = 1 + Math.sin(time) * 0.02;
            this.tail.rotation.z = Math.PI / 6 + Math.sin(time * 0.7) * 0.15;
            this.head.rotation.x = Math.sin(time * 0.5) * 0.05;
        }
    }

    speak(text) {
        this.animationState = 'idle';
        // Simulate speech with mouth animation
        const words = text.split(' ');
        const duration = words.length * 0.15;
        
        for (let i = 0; i < words.length; i++) {
            setTimeout(() => {
                this.mouthOpen = 0.6 + Math.random() * 0.4;
            }, i * 150);
        }

        // Subtle head movement while speaking
        const startTime = Date.now();
        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            if (elapsed < duration) {
                this.head.rotation.x = Math.sin(elapsed * 6) * 0.08;
                requestAnimationFrame(animate);
            } else {
                this.head.rotation.x = 0;
                this.mouthOpen = 0;
            }
        };
        animate();
    }

    roar() {
        this.animationState = 'roar';
        this.roarIntensity = 0;
        
        setTimeout(() => {
            this.animationState = 'idle';
        }, 1500);
    }

    jump() {
        if (this.animationState === 'idle') {
            this.animationState = 'jump';
            this.jumpHeight = 0;
        }
    }

    rotate() {
        if (this.animationState === 'idle') {
            this.animationState = 'rotate';
            this.rotationY = 0;
        }
    }

    walk() {
        if (this.animationState === 'idle') {
            this.animationState = 'walk';
            this.walkOffset = 0;
        }
    }
}
