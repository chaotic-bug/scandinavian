var MinecraftMove = pc.createScript('movement');

MinecraftMove.attributes.add('speed', {
    type: 'number',
    default: 10
});

MinecraftMove.attributes.add('mouseSensitivity', {
    type: 'number',
    default: 0.2
});

MinecraftMove.attributes.add('camera', {
    type: 'entity'
});

MinecraftMove.prototype.initialize = function () {
    this.pitch = 0;
    this.yaw = 0;
    this.app.mouse.on(
        pc.EVENT_MOUSEMOVE,
        this.onMouseMove,
        this
    );

    this.app.mouse.on(
        pc.EVENT_MOUSEDOWN,
        () => {
            this.app.mouse.enablePointerLock();
        }
    );

    // this.app.mouse.enablePointerLock();
    // this.app.mouse.on(pc.EVENT_MOUSEMOVE, this.onMouseMove, this);
};

MinecraftMove.prototype.onMouseMove = function (e) {

     if (!document.pointerLockElement) return;

    this.yaw -= e.dx * this.mouseSensitivity;
    this.pitch -= e.dy * this.mouseSensitivity;

    this.pitch = pc.math.clamp(this.pitch, -80, 80);

    this.entity.setEulerAngles(this.pitch, this.yaw, 0);

    if (this.camera) {
        this.camera.setEulerAngles(this.pitch, this.yaw, 0);
    }
};

MinecraftMove.prototype.update = function (dt) {
    var move = new pc.Vec3();
    var forward = this.entity.forward.clone();

    // keep movement on ground only
    forward.y = 0;
    forward.normalize();

    if (this.app.keyboard.isPressed(pc.KEY_W)) {
        move.add(forward);
    }

    if (this.app.keyboard.isPressed(pc.KEY_S)) {
        move.sub(forward);
    }

    var right = this.entity.right.clone();
    right.y = 0;
    right.normalize();

    if (this.app.keyboard.isPressed(pc.KEY_D)) {
        move.add(right);
    }

    if (this.app.keyboard.isPressed(pc.KEY_A)) {
        move.sub(right);
    }

    if (move.length() > 0) {
        move.normalize().scale(this.speed*dt*10);
        this.entity.translate(move);
    }
};