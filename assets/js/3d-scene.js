/* ============================================================
   Real 3D Scene Engine — Three.js WebGL Integration
   Dr. Saikat Das | Premium Pediatric Healthcare Website
   ============================================================
   Loads Three.js dynamically, creates real 3D scenes with
   procedural geometry, professional lighting, and interaction.
   Falls back to CSS animations if WebGL is unavailable.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Configuration ---------- */
  var CONFIG = {
    threeCDN: 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js',
    colors: {
      navy: 0x123b49,
      blue: 0x1b5f84,
      blueDark: 0x195674,
      teal: 0x0e6f69,
      softBlue: 0x4da8d8,
      lightBlue: 0x8ecae6,
      mint: 0x7ec8b8,
      mintLight: 0xa8e0d4,
      white: 0xffffff,
      offWhite: 0xf0f7f9,
      pink: 0xe8737a,
      pinkSoft: 0xf4a0a5,
      sand: 0xd99a42,
      bg: 0xfbfdfe,
    },
    hero: {
      objectCount: 14,
      lightIntensity: 1.2,
      enableShadows: true,
      parallaxStrength: 0.08,
    },
    card: {
      size: 90,
      lightIntensity: 0.8,
      enableShadows: false,
    },
    mobile: {
      maxPixelRatio: 1.5,
      reduceObjects: true,
    },
    isMobile: window.innerWidth < 768,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  /* ---------- WebGL Detection ---------- */
  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
      );
    } catch (e) {
      return false;
    }
  }

  if (!hasWebGL()) {
    console.log('[3D] WebGL not available — CSS fallback active');
    return;
  }

  /* ---------- Dynamic Three.js Loader ---------- */
  function loadThreeJS() {
    return new Promise(function (resolve, reject) {
      if (window.THREE) { resolve(); return; }
      var s = document.createElement('script');
      s.src = CONFIG.threeCDN;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  /* ---------- 3D Object Factories ---------- */

  /** Medical Cross — two intersecting capsule-like bars */
  function createCross(color, scale) {
    color = color || CONFIG.colors.softBlue;
    scale = scale || 1;
    var group = new THREE.Group();
    var mat = new THREE.MeshStandardMaterial({
      color: color, roughness: 0.25, metalness: 0.35,
    });
    var thick = 0.22 * scale;
    var len = 1 * scale;

    // Use box + spheres for rounded cross
    var boxGeo = new THREE.BoxGeometry(thick, len, thick, 1, 4, 1);
    var vMesh = new THREE.Mesh(boxGeo, mat);
    group.add(vMesh);

    var hGeo = new THREE.BoxGeometry(len, thick, thick, 4, 1, 1);
    var hMesh = new THREE.Mesh(hGeo, mat);
    group.add(hMesh);

    // Rounded end caps
    var capGeo = new THREE.SphereGeometry(thick / 2, 12, 12);
    var caps = [
      [0, len / 2, 0], [0, -len / 2, 0],
      [len / 2, 0, 0], [-len / 2, 0, 0]
    ];
    caps.forEach(function (p) {
      var cap = new THREE.Mesh(capGeo, mat);
      cap.position.set(p[0], p[1], p[2]);
      group.add(cap);
    });

    // Center highlight sphere
    var centerGeo = new THREE.SphereGeometry(thick * 0.7, 12, 12);
    var centerMat = new THREE.MeshStandardMaterial({
      color: CONFIG.colors.white, roughness: 0.15, metalness: 0.2,
    });
    var center = new THREE.Mesh(centerGeo, centerMat);
    group.add(center);

    group.userData = { type: 'cross', baseY: 0 };
    return group;
  }

  /** Anatomical Heart — extruded heart shape */
  function createHeart(color, scale) {
    color = color || CONFIG.colors.pink;
    scale = scale || 1;
    var shape = new THREE.Shape();
    var x = 0, y = 0;
    shape.moveTo(x, y - 0.3);
    shape.bezierCurveTo(x, y - 0.5, x - 0.4, y - 0.5, x - 0.5, y - 0.3);
    shape.bezierCurveTo(x - 0.7, y, x - 0.7, y + 0.3, x, y + 0.6);
    shape.bezierCurveTo(x + 0.7, y + 0.3, x + 0.7, y, x + 0.5, y - 0.3);
    shape.bezierCurveTo(x + 0.4, y - 0.5, x, y - 0.5, x, y - 0.3);

    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.35 * scale,
      bevelEnabled: true,
      bevelThickness: 0.08 * scale,
      bevelSize: 0.06 * scale,
      bevelSegments: 5,
    });
    geo.center();
    geo.computeVertexNormals();

    var mat = new THREE.MeshStandardMaterial({
      color: color, roughness: 0.35, metalness: 0.05,
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(scale, scale, scale);

    // Add aorta (small cylinder on top)
    var aortaGeo = new THREE.CylinderGeometry(0.08 * scale, 0.1 * scale, 0.35 * scale, 12);
    var aortaMat = new THREE.MeshStandardMaterial({
      color: CONFIG.colors.blue, roughness: 0.3, metalness: 0.1,
    });
    var aorta = new THREE.Mesh(aortaGeo, aortaMat);
    aorta.position.set(0.1 * scale, 0.5 * scale, 0);
    mesh.add(aorta);

    mesh.userData = { type: 'heart', baseY: 0 };
    return mesh;
  }

  /** Medical Shield — extruded shield shape */
  function createShield(color, scale) {
    color = color || CONFIG.colors.softBlue;
    scale = scale || 1;
    var shape = new THREE.Shape();
    var w = 0.5 * scale, h = 0.6 * scale;
    shape.moveTo(0, h);
    shape.lineTo(w, h * 0.6);
    shape.lineTo(w, -h * 0.1);
    shape.quadraticCurveTo(w, -h * 0.7, 0, -h * 0.85);
    shape.quadraticCurveTo(-w, -h * 0.7, -w, -h * 0.1);
    shape.lineTo(-w, h * 0.6);
    shape.lineTo(0, h);

    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12 * scale,
      bevelEnabled: true,
      bevelThickness: 0.03 * scale,
      bevelSize: 0.03 * scale,
      bevelSegments: 4,
    });
    geo.center();
    geo.computeVertexNormals();

    var mat = new THREE.MeshStandardMaterial({
      color: color, roughness: 0.2, metalness: 0.4,
    });
    var mesh = new THREE.Mesh(geo, mat);

    // Small cross detail on shield
    var crossMat = new THREE.MeshStandardMaterial({
      color: CONFIG.colors.white, roughness: 0.15, metalness: 0.2,
    });
    var cvGeo = new THREE.BoxGeometry(0.08 * scale, 0.25 * scale, 0.05 * scale);
    var cv = new THREE.Mesh(cvGeo, crossMat);
    cv.position.z = 0.12 * scale;
    mesh.add(cv);
    var chGeo = new THREE.BoxGeometry(0.25 * scale, 0.08 * scale, 0.05 * scale);
    var ch = new THREE.Mesh(chGeo, crossMat);
    ch.position.z = 0.12 * scale;
    mesh.add(ch);

    mesh.userData = { type: 'shield', baseY: 0 };
    return mesh;
  }

  /** Smooth Sphere */
  function createSphere(color, scale) {
    color = color || CONFIG.colors.softBlue;
    scale = scale || 1;
    var geo = new THREE.SphereGeometry(0.4 * scale, 32, 32);
    var mat = new THREE.MeshStandardMaterial({
      color: color, roughness: 0.15, metalness: 0.25,
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { type: 'sphere', baseY: 0 };
    return mesh;
  }

  /** Two-tone Medical Capsule */
  function createCapsule(color1, color2, scale) {
    color1 = color1 || CONFIG.colors.white;
    color2 = color2 || CONFIG.colors.softBlue;
    scale = scale || 1;
    var group = new THREE.Group();
    var r = 0.18 * scale;
    var len = 0.5 * scale;

    var cylGeo = new THREE.CylinderGeometry(r, r, len, 32);
    var cylMat = new THREE.MeshStandardMaterial({ color: color1, roughness: 0.2, metalness: 0.15 });
    var cyl = new THREE.Mesh(cylGeo, cylMat);
    cyl.rotation.x = Math.PI / 2;
    group.add(cyl);

    var hemiGeo = new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    var hemiMat = new THREE.MeshStandardMaterial({ color: color2, roughness: 0.2, metalness: 0.15 });

    var top = new THREE.Mesh(hemiGeo, hemiMat);
    top.position.z = len / 2;
    top.rotation.x = -Math.PI / 2;
    group.add(top);

    var bot = new THREE.Mesh(hemiGeo, hemiMat);
    bot.position.z = -len / 2;
    bot.rotation.x = Math.PI / 2;
    group.add(bot);

    group.userData = { type: 'capsule', baseY: 0 };
    return group;
  }

  /** Torus Ring — abstract decorative shape */
  function createTorus(color, scale) {
    color = color || CONFIG.colors.mint;
    scale = scale || 1;
    var geo = new THREE.TorusGeometry(0.35 * scale, 0.1 * scale, 16, 64);
    var mat = new THREE.MeshStandardMaterial({
      color: color, roughness: 0.2, metalness: 0.3,
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { type: 'torus', baseY: 0 };
    return mesh;
  }

  /** Textured Plane — PNG image as a flat 3D sprite */
  function createTexturedPlane(imagePath, scale) {
    scale = scale || 1;
    var loader = new THREE.TextureLoader();
    var texture = loader.load(imagePath);
    texture.colorSpace = THREE.SRGBColorSpace || 'srgb';

    var mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    var geo = new THREE.PlaneGeometry(1, 1);
    var mesh = new THREE.Mesh(geo, mat);

    texture.onload = function () {
      var aspect = texture.image.width / texture.image.height;
      mesh.scale.set(scale * aspect, scale, 1);
    };

    mesh.scale.set(scale, scale, 1);
    mesh.userData = { type: 'sprite', baseY: 0 };
    return mesh;
  }

  /* ============================================================
     Scene3D — Reusable 3D Scene Manager
     ============================================================ */
  function Scene3D(container, options) {
    this.container = container;
    this.options = Object.assign({
      bg: CONFIG.colors.bg,
      objects: [],
      cameraZ: 5,
      enableShadows: false,
      interaction: true,
    }, options);

    this.objects = [];
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.clock = new THREE.Clock();
    this.visible = true;
    this.disposed = false;

    this._init();
    this._createObjects();
    this._setupInteraction();
  }

  Scene3D.prototype._init = function () {
    var w = this.container.clientWidth || 300;
    var h = this.container.clientHeight || 300;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.options.bg);
    // Transparent background option
    if (this.options.transparent) {
      this.scene.background = null;
    }

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    this.camera.position.z = this.options.cameraZ;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: this.options.transparent || false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, CONFIG.isMobile ? CONFIG.mobile.maxPixelRatio : 2));
    if (this.options.enableShadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    this.renderer.outputColorSpace = THREE.SRGBColorSpace || 'srgb';
    this.container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';

    // Lighting — 3-point studio setup
    var ambient = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambient);

    var hemi = new THREE.HemisphereLight(0xddeeff, 0xf0f0f0, 0.4);
    this.scene.add(hemi);

    var key = new THREE.DirectionalLight(0xffffff, CONFIG.hero.lightIntensity);
    key.position.set(3, 5, 4);
    if (this.options.enableShadows) {
      key.castShadow = true;
      key.shadow.mapSize.width = 1024;
      key.shadow.mapSize.height = 1024;
      key.shadow.camera.near = 0.5;
      key.shadow.camera.far = 20;
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 5;
      key.shadow.camera.bottom = -5;
    }
    this.scene.add(key);

    var fill = new THREE.DirectionalLight(0xddeeff, 0.3);
    fill.position.set(-3, 2, -2);
    this.scene.add(fill);

    // Subtle rim light
    var rim = new THREE.PointLight(0xaaddff, 0.3, 15);
    rim.position.set(0, 3, -5);
    this.scene.add(rim);
  };

  Scene3D.prototype._createObjects = function () {
    var self = this;
    this.options.objects.forEach(function (obj) {
      var mesh = obj.mesh;
      mesh.position.set(
        obj.position ? obj.position[0] : 0,
        obj.position ? obj.position[1] : 0,
        obj.position ? obj.position[2] : 0
      );
      if (obj.rotation) {
        mesh.rotation.set(
          obj.rotation[0] || 0,
          obj.rotation[1] || 0,
          obj.rotation[2] || 0
        );
      }
      if (obj.castShadow) mesh.castShadow = true;
      if (obj.receiveShadow) mesh.receiveShadow = true;

      // Animation config
      mesh.userData.anim = {
        floatSpeed: obj.floatSpeed || (0.5 + Math.random() * 0.5),
        floatAmp: obj.floatAmp || 0.15,
        floatPhase: Math.random() * Math.PI * 2,
        rotSpeed: obj.rotSpeed || { x: 0, y: 0.1 + Math.random() * 0.2, z: 0 },
        pulse: obj.pulse || false,
        pulseSpeed: obj.pulseSpeed || 2,
        parallaxDepth: obj.parallaxDepth || 1,
      };

      self.scene.add(mesh);
      self.objects.push(mesh);
    });
  };

  Scene3D.prototype._setupInteraction = function () {
    if (!this.options.interaction) return;
    var self = this;
    this.container.addEventListener('mousemove', function (e) {
      var rect = self.container.getBoundingClientRect();
      self.mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      self.mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    this.container.addEventListener('mouseleave', function () {
      self.mouse.targetX = 0;
      self.mouse.targetY = 0;
    });
  };

  Scene3D.prototype.update = function (time) {
    if (this.disposed || !this.visible) return;

    // Smooth mouse interpolation
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    var self = this;
    this.objects.forEach(function (mesh) {
      var a = mesh.userData.anim;
      if (!a) return;

      // Floating
      mesh.position.y = (a.baseY || 0) + Math.sin(time * a.floatSpeed + a.floatPhase) * a.floatAmp;

      // Rotation
      mesh.rotation.y += a.rotSpeed.y * 0.016;
      mesh.rotation.x += a.rotSpeed.x * 0.016;

      // Pulse
      if (a.pulse) {
        var s = 1 + Math.sin(time * a.pulseSpeed) * 0.04;
        mesh.scale.set(s, s, s);
      }

      // Parallax
      if (self.options.interaction && a.parallaxDepth) {
        var px = self.mouse.x * CONFIG.hero.parallaxStrength * a.parallaxDepth;
        var py = self.mouse.y * CONFIG.hero.parallaxStrength * a.parallaxDepth * 0.5;
        mesh.position.x += (px - mesh.position.x + (mesh.userData.origX || mesh.position.x)) * 0.02;
      }

      // Store original X
      if (mesh.userData.origX === undefined) {
        mesh.userData.origX = mesh.position.x;
      }
    });

    // Render
    this.renderer.render(this.scene, this.camera);
  };

  Scene3D.prototype.resize = function () {
    var w = this.container.clientWidth;
    var h = this.container.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  Scene3D.prototype.dispose = function () {
    this.disposed = true;
    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.renderer && this.renderer.domElement && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  };

  /* ============================================================
     Hero Scene Setup
     ============================================================ */
  function createHeroScene(THREE) {
    var container = document.querySelector('.sd-hero-3d-canvas');
    if (!container) return null;

    // Make parent relative for absolute positioning
    var hero = document.querySelector('.sd-hero');
    if (hero) hero.style.position = 'relative';

    var scene = new Scene3D(container, {
      bg: CONFIG.colors.bg,
      transparent: true,
      cameraZ: 6,
      enableShadows: false,
      interaction: !CONFIG.isMobile,
      objects: [
        // Large rotating cross — background anchor
        {
          mesh: createCross(CONFIG.colors.softBlue, 1.2),
          position: [1.5, 1.2, -2],
          rotation: [0.1, 0, 0.05],
          floatSpeed: 0.3, floatAmp: 0.1,
          rotSpeed: { x: 0.02, y: 0.08, z: 0 },
          parallaxDepth: 0.5,
        },
        // Stethoscope — prominent hero element
        {
          mesh: createTexturedPlane('assets/images/3d/medical/stethoscope.png', 1.5),
          position: [1.8, -0.5, -0.5],
          floatSpeed: 0.4, floatAmp: 0.12,
          rotSpeed: { x: 0, y: 0.05, z: 0.02 },
          parallaxDepth: 1.5,
        },
        // Heart — pediatric warmth
        {
          mesh: createHeart(CONFIG.colors.pink, 0.9),
          position: [-1.2, -1, 0.5],
          floatSpeed: 0.6, floatAmp: 0.08,
          rotSpeed: { x: 0.03, y: 0.1, z: 0 },
          pulse: true, pulseSpeed: 1.5,
          parallaxDepth: 1.2,
        },
        // Shield — protection theme
        {
          mesh: createShield(CONFIG.colors.softBlue, 0.8),
          position: [2, 0.5, -1],
          floatSpeed: 0.45, floatAmp: 0.1,
          rotSpeed: { x: 0.02, y: 0.06, z: 0.01 },
          parallaxDepth: 0.8,
        },
        // Capsules
        {
          mesh: createCapsule(CONFIG.colors.white, CONFIG.colors.softBlue, 0.7),
          position: [-1.5, 0.8, -0.5],
          floatSpeed: 0.5, floatAmp: 0.1,
          rotSpeed: { x: 0.05, y: 0.15, z: 0.03 },
          parallaxDepth: 1,
        },
        {
          mesh: createCapsule(CONFIG.colors.mint, CONFIG.colors.white, 0.5),
          position: [0.5, -1.5, -1.5],
          floatSpeed: 0.55, floatAmp: 0.08,
          rotSpeed: { x: 0.04, y: 0.12, z: 0.02 },
          parallaxDepth: 0.6,
        },
        // Torus rings — abstract depth
        {
          mesh: createTorus(CONFIG.colors.mint, 0.8),
          position: [-1.8, -0.3, -1],
          floatSpeed: 0.35, floatAmp: 0.06,
          rotSpeed: { x: 0.08, y: 0.05, z: 0.04 },
          parallaxDepth: 0.7,
        },
        {
          mesh: createTorus(CONFIG.colors.lightBlue, 0.6),
          position: [0.8, 1.5, -2],
          floatSpeed: 0.4, floatAmp: 0.07,
          rotSpeed: { x: 0.06, y: 0.04, z: 0.03 },
          parallaxDepth: 0.5,
        },
        // Spheres — depth and atmosphere
        {
          mesh: createSphere(CONFIG.colors.lightBlue, 0.5),
          position: [-0.5, 1.8, -2.5],
          floatSpeed: 0.5, floatAmp: 0.1,
          rotSpeed: { x: 0.02, y: 0.05, z: 0 },
          parallaxDepth: 0.4,
        },
        {
          mesh: createSphere(CONFIG.colors.mintLight, 0.35),
          position: [2.5, -1.2, -1.5],
          floatSpeed: 0.55, floatAmp: 0.08,
          rotSpeed: { x: 0.03, y: 0.06, z: 0.01 },
          parallaxDepth: 0.6,
        },
        {
          mesh: createSphere(CONFIG.colors.white, 0.3),
          position: [-2, 0.2, -3],
          floatSpeed: 0.45, floatAmp: 0.06,
          rotSpeed: { x: 0.02, y: 0.04, z: 0 },
          parallaxDepth: 0.3,
        },
        {
          mesh: createSphere(CONFIG.colors.softBlue, 0.25),
          position: [0, 2, -3],
          floatSpeed: 0.6, floatAmp: 0.05,
          rotSpeed: { x: 0.03, y: 0.07, z: 0.02 },
          parallaxDepth: 0.3,
        },
        // Small cross accent
        {
          mesh: createCross(CONFIG.colors.mint, 0.5),
          position: [-0.8, 1.2, -1],
          floatSpeed: 0.5, floatAmp: 0.07,
          rotSpeed: { x: 0.04, y: 0.1, z: 0.02 },
          parallaxDepth: 0.9,
        },
        // Baby care illustration as sprite
        {
          mesh: createTexturedPlane('assets/images/3d/babies/baby-care.png', 1.2),
          position: [-2.2, -1, -0.8],
          floatSpeed: 0.35, floatAmp: 0.06,
          rotSpeed: { x: 0, y: 0.03, z: 0 },
          parallaxDepth: 1.1,
        },
      ],
    });

    return scene;
  }

  /* ============================================================
     Service Card Scene Setup
     ============================================================ */
  function createCardScene(container, objectType, color1, color2) {
    if (!container) return null;

    var mesh;
    switch (objectType) {
      case 'heart':
        mesh = createHeart(color1 || CONFIG.colors.pink, 1.2);
        break;
      case 'shield':
        mesh = createShield(color1 || CONFIG.colors.softBlue, 1);
        break;
      case 'capsule':
        mesh = createCapsule(color1 || CONFIG.colors.white, color2 || CONFIG.colors.softBlue, 1);
        break;
      case 'cross':
        mesh = createCross(color1 || CONFIG.colors.softBlue, 0.8);
        break;
      case 'torus':
        mesh = createTorus(color1 || CONFIG.colors.mint, 0.9);
        break;
      case 'sphere':
        mesh = createSphere(color1 || CONFIG.colors.softBlue, 1);
        break;
      case 'baby':
        mesh = createTexturedPlane('assets/images/3d/babies/newborn-baby.png', 1.5);
        break;
      case 'food':
        mesh = createTexturedPlane('assets/images/3d/nutrition/healthy-food.png', 1.4);
        break;
      case 'vaccine':
        mesh = createTexturedPlane('assets/images/3d/babies/vaccination.png', 1.3);
        break;
      case 'dev':
        mesh = createTexturedPlane('assets/images/3d/babies/child-development.png', 1.3);
        break;
      case 'thermo':
        // Thermometer = cylinder + cone
        var group = new THREE.Group();
        var bodyGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.8, 16);
        var bodyMat = new THREE.MeshStandardMaterial({ color: CONFIG.colors.white, roughness: 0.2, metalness: 0.3 });
        var body = new THREE.Mesh(bodyGeo, bodyMat);
        group.add(body);
        var tipGeo = new THREE.ConeGeometry(0.12, 0.2, 16);
        var tipMat = new THREE.MeshStandardMaterial({ color: CONFIG.colors.softBlue, roughness: 0.2, metalness: 0.3 });
        var tip = new THREE.Mesh(tipGeo, tipMat);
        tip.position.y = -0.5;
        group.add(tip);
        var bulbGeo = new THREE.SphereGeometry(0.14, 16, 16);
        var bulb = new THREE.Mesh(bulbGeo, tipMat);
        bulb.position.y = -0.55;
        group.add(bulb);
        mesh = group;
        mesh.userData = { type: 'thermo', baseY: 0 };
        break;
      default:
        mesh = createSphere(CONFIG.colors.softBlue, 1);
    }

    return new Scene3D(container, {
      bg: null,
      transparent: true,
      cameraZ: 3,
      enableShadows: false,
      interaction: false,
      objects: [{
        mesh: mesh,
        position: [0, 0, 0],
        floatSpeed: 0.4,
        floatAmp: 0.05,
        rotSpeed: { x: 0.05, y: 0.15, z: 0.02 },
        parallaxDepth: 0,
      }],
    });
  }

  function createCardScenes(THREE) {
    var cardMap = {
      0: { type: 'baby' },
      1: { type: 'thermo', color1: CONFIG.colors.softBlue },
      2: { type: 'capsule', color1: CONFIG.colors.white, color2: CONFIG.colors.softBlue },
      3: { type: 'cross', color1: CONFIG.colors.mint },
      4: { type: 'food' },
      5: { type: 'vaccine' },
    };

    var scenes = [];
    var cards = document.querySelectorAll('.sd-service-card');
    cards.forEach(function (card, i) {
      var canvas = document.createElement('div');
      canvas.className = 'sd-card-3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      card.appendChild(canvas);

      var config = cardMap[i] || { type: 'sphere' };
      var scene = createCardScene(canvas, config.type, config.color1, config.color2);
      if (scene) scenes.push(scene);
    });

    return scenes;
  }

  /* ============================================================
     Global Animation Loop
     ============================================================ */
  var allScenes = [];
  var animationId = null;

  function globalAnimate() {
    animationId = requestAnimationFrame(globalAnimate);
    var time = performance.now() * 0.001;
    allScenes.forEach(function (s) {
      if (s && !s.disposed && s.visible) {
        s.update(time);
      }
    });
  }

  /* ============================================================
     Visibility Observer — Pause off-screen scenes
     ============================================================ */
  function setupVisibilityObserver() {
    if (!('IntersectionObserver' in window)) {
      allScenes.forEach(function (s) { if (s) s.visible = true; });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var scene = entry.target._scene3d;
        if (scene) {
          scene.visible = entry.isIntersecting;
        }
      });
    }, { threshold: 0 });

    allScenes.forEach(function (s) {
      if (s && s.container) {
        s.container._scene3d = s;
        observer.observe(s.container);
      }
    });
  }

  /* ============================================================
     Resize Handler
     ============================================================ */
  var resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      CONFIG.isMobile = window.innerWidth < 768;
      allScenes.forEach(function (s) { if (s) s.resize(); });
    }, 150);
  });

  /* ============================================================
     Tab Visibility — Pause when hidden
     ============================================================ */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = null;
    } else {
      if (!animationId) globalAnimate();
    }
  });

  /* ============================================================
     Initialize
     ============================================================ */
  function init() {
    loadThreeJS().then(function () {
      var THREE = window.THREE;
      if (!THREE) return;

      // Add active class to body
      document.body.classList.add('sd-3d-active');

      // Create hero scene
      var heroScene = createHeroScene(THREE);
      if (heroScene) allScenes.push(heroScene);

      // Create service card scenes
      var cardScenes = createCardScenes(THREE);
      cardScenes.forEach(function (s) { allScenes.push(s); });

      // Setup visibility
      setupVisibilityObserver();

      // Start animation loop
      if (!animationId) globalAnimate();

      console.log('[3D] Three.js scenes initialized:', allScenes.length, 'scenes');
    }).catch(function () {
      console.log('[3D] Three.js failed to load — CSS fallback active');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
