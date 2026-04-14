const config = {
    type: Phaser.AUTO,
    width: 1000, // 画面の幅
    height: 1000, // 画面の高さ
    backgroundColor: '#1a1a1a', // ゲーム画面の背景色
    parent: 'container',
    scale: {
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: {
        preload: preload,
        create: create
    }
};

const game = new Phaser.Game(config);

function preload() {
    this.load.image('taro', 'donmomotaro.png');
}

function create() {
    // 画面の中心座標を直接計算する（configで指定した 800 と 600 の半分）
    const centerX = 1000 / 2;
    const centerY = 1000 / 2;

    // 1. 画像を配置（64pxを10倍のサイズに！）
    const chaosImage = this.add.image(centerX, centerY, 'taro').setScale(1);

    // 2. カオスな動きを追加（ここはそのまま）
    this.tweens.add({
        targets: chaosImage,
        angle: 360,
        scaleX: 15,
        scaleY: 15,
        duration: 2000,
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });

    // 3. カメラの背景色チカチカ（ここも確実に動く書き方に）
    this.tweens.add({
        targets: this.cameras.main,
        duration: 500,
        yoyo: true,
        repeat: -1
    });

    this.add.text(50, 50, "今俺を見たな？", {
        fontSize: '60px',
        fontStyle: 'bold',
        fill: '#ffffff',
        padding: {x: 5, y: 5}
    });
    this.add.text(50, 900, "これでお前とも縁ができた！", {
        fontSize: '60px',
        fontStyle: 'bold',
        fill: '#ffffff',
        padding: {x: 5, y: 5}
    });

}