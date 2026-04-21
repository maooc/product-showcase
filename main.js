import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 15);

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 20, 10);
directionalLight.castShadow = true;
scene.add(directionalLight);

const productGroup = new THREE.Group();
scene.add(productGroup);

// 产品模型
const products = {
    watch: () => {
        productGroup.clear();
        
        // 表盘
        const faceGeo = new THREE.CylinderGeometry(3, 3, 0.5, 32);
        const faceMat = new THREE.MeshPhongMaterial({ color: 0x333333, shininess: 100 });
        const face = new THREE.Mesh(faceGeo, faceMat);
        face.position.y = 0;
        productGroup.add(face);
        
        // 屏幕
        const screenGeo = new THREE.CylinderGeometry(2.8, 2.8, 0.1, 32);
        const screenMat = new THREE.MeshPhongMaterial({ color: 0x000000, shininess: 200 });
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.y = 0.3;
        productGroup.add(screen);
        
        // 表带
        const bandGeo = new THREE.BoxGeometry(2, 6, 0.5);
        const bandMat = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
        const band1 = new THREE.Mesh(bandGeo, bandMat);
        band1.position.set(0, 4.5, 0);
        productGroup.add(band1);
        
        const band2 = new THREE.Mesh(bandGeo, bandMat);
        band2.position.set(0, -4.5, 0);
        productGroup.add(band2);
        
        updateFeatures(['健康监测', 'GPS定位', '防水设计', '长续航']);
    },
    phone: () => {
        productGroup.clear();
        
        // 机身
        const bodyGeo = new THREE.BoxGeometry(4, 8, 0.5);
        const bodyMat = new THREE.MeshPhongMaterial({ color: 0x444444, shininess: 150 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        productGroup.add(body);
        
        // 屏幕
        const screenGeo = new THREE.BoxGeometry(3.6, 7.2, 0.1);
        const screenMat = new THREE.MeshPhongMaterial({ color: 0x111111, shininess: 200 });
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.z = 0.3;
        productGroup.add(screen);
        
        // 摄像头
        const camGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
        const camMat = new THREE.MeshPhongMaterial({ color: 0x111111 });
        const cam1 = new THREE.Mesh(camGeo, camMat);
        cam1.rotation.x = Math.PI / 2;
        cam1.position.set(-1, 3, -0.35);
        productGroup.add(cam1);
        
        const cam2 = new THREE.Mesh(camGeo, camMat);
        cam2.rotation.x = Math.PI / 2;
        cam2.position.set(1, 3, -0.35);
        productGroup.add(cam2);
        
        updateFeatures(['5G网络', '高清摄像', 'AI芯片', '快充技术']);
    },
    headphone: () => {
        productGroup.clear();
        
        // 头带
        const bandGeo = new THREE.TorusGeometry(4, 0.5, 16, 50, Math.PI);
        const bandMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
        const band = new THREE.Mesh(bandGeo, bandMat);
        band.rotation.z = Math.PI / 2;
        productGroup.add(band);
        
        // 耳罩
        const earGeo = new THREE.CylinderGeometry(2, 2, 1, 32);
        const earMat = new THREE.MeshPhongMaterial({ color: 0x222222 });
        const ear1 = new THREE.Mesh(earGeo, earMat);
        ear1.rotation.x = Math.PI / 2;
        ear1.position.set(0, -4, 3.5);
        productGroup.add(ear1);
        
        const ear2 = new THREE.Mesh(earGeo, earMat);
        ear2.rotation.x = Math.PI / 2;
        ear2.position.set(0, -4, -3.5);
        productGroup.add(ear2);
        
        updateFeatures(['降噪技术', '高音质', '蓝牙5.0', '30小时续航']);
    },
    laptop: () => {
        productGroup.clear();
        
        // 底座
        const baseGeo = new THREE.BoxGeometry(12, 0.8, 8);
        const baseMat = new THREE.MeshPhongMaterial({ color: 0x555555, shininess: 100 });
        const base = new THREE.Mesh(baseGeo, baseMat);
        productGroup.add(base);
        
        // 键盘区域
        const kbGeo = new THREE.BoxGeometry(10, 0.1, 3);
        const kbMat = new THREE.MeshPhongMaterial({ color: 0x222222 });
        const kb = new THREE.Mesh(kbGeo, kbMat);
        kb.position.set(0, 0.45, 1.5);
        productGroup.add(kb);
        
        // 屏幕
        const screenGeo = new THREE.BoxGeometry(12, 0.3, 8);
        const screenMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.set(0, 5, -4);
        screen.rotation.x = -0.2;
        productGroup.add(screen);
        
        // 显示屏
        const displayGeo = new THREE.PlaneGeometry(11, 7);
        const displayMat = new THREE.MeshPhongMaterial({ color: 0x111111, shininess: 200 });
        const display = new THREE.Mesh(displayGeo, displayMat);
        display.position.set(0, 5, -3.85);
        display.rotation.x = -0.2;
        productGroup.add(display);
        
        updateFeatures(['高性能处理器', '4K显示屏', '轻薄设计', '全天续航']);
    }
};

function updateFeatures(features) {
    const list = document.getElementById('featureList');
    list.innerHTML = features.map(f => `<li>${f}</li>`).join('');
    document.getElementById('hotspots').style.display = 'block';
}

products.watch();

let autoRotate = false;
function animate() {
    requestAnimationFrame(animate);
    
    if (autoRotate) {
        productGroup.rotation.y += 0.01;
    }
    
    controls.update();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

document.getElementById('productSelect').addEventListener('change', (e) => {
    products[e.target.value]();
});

document.getElementById('rotateBtn').addEventListener('click', () => {
    autoRotate = !autoRotate;
});

document.getElementById('shareBtn').addEventListener('click', () => {
    alert('分享链接已复制到剪贴板!');
});
