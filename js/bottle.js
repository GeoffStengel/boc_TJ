import * as THREE from "../vendor/three.module.min.js";

/* === BOTTLE GEOMETRY START === */
// Radius and row in the 600 × 900 product photographs, from cap to base.
// Revolving the outline keeps the shoulders, neck and cap distinct in profile.
const outlines = {
  Original: [
    [0,10],[128,13],[146,23],[149,32],[149,182],[142,194],
    [126,200],[122,209],[122,233],[143,242],[164,254],[181,274],
    [188,295],[189,315],[189,830],[186,849],[177,863],[158,874],[0,875]
  ],
  Grape: [
    [0,6],[108,7],[122,15],[124,24],[124,168],[119,178],
    [102,188],[102,221],[126,233],[151,253],[163,275],[166,300],
    [166,840],[160,862],[145,877],[0,882]
  ],
  "Blue Raspberry": [
    [0,5],[114,6],[128,13],[129,27],[129,170],[123,182],
    [108,188],[108,222],[136,234],[154,254],[168,281],[169,305],
    [169,845],[163,866],[151,878],[0,881]
  ],
  "Signature Splash": [
    [0,16],[114,18],[132,29],[134,41],[134,179],[126,191],
    [113,200],[112,235],[136,248],[158,271],[173,302],[175,323],
    [175,790],[164,813],[148,826],[0,830]
  ]
};

function createBottleGeometry(edition) {
  const points = outlines[edition].map(([radius, row]) =>
    new THREE.Vector2(radius / 450, 1 - row / 450)
  );
  return new THREE.LatheGeometry(points.reverse(), 96);
}

// The reverse is a presentation graphic, not a reproduction of the regulatory label.
function createReverseArtwork() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const context = canvas.getContext("2d");
  context.fillStyle = "#101016";
  context.fillRect(0, 0, 512, 768);
  context.translate(256, 384);
  context.rotate(-Math.PI / 2);
  context.transform(1, 0, -0.14, 1, 0, 0);
  context.fillStyle = "#f5f5f5";
  context.font = "900 132px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("007•NRG", 0, 0, 660);
  context.fillRect(-310, -103, 620, 5);
  context.fillRect(-310, 92, 620, 5);
  return new THREE.CanvasTexture(canvas);
}
/* === BOTTLE GEOMETRY END === */

/* === STUDIO LIGHTING START === */
// The front texture already includes photographic lighting. Project it onto
// the curved surface and layer moving rim lights in view space.
export function createBottle() {
  const front = new THREE.Texture();
  const reverse = createReverseArtwork();
  const material = new THREE.ShaderMaterial({
    uniforms: {
      front: { value: front },
      reverse: { value: reverse },
      accent: { value: new THREE.Vector3() },
      lightOffset: { value: 0 }
    },
    vertexShader: `
      varying vec3 localPoint;
      varying vec3 surface;
      void main() {
        localPoint = position;
        surface = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D front;
      uniform sampler2D reverse;
      uniform vec3 accent;
      uniform float lightOffset;
      varying vec3 localPoint;
      varying vec3 surface;
      void main() {
        vec3 n = normalize(surface);
        vec2 uv = vec2(.5 + .742 * localPoint.x, .5 + .5 * localPoint.y);
        vec4 photo = texture2D(front, uv);
        float y = localPoint.y;
        float angle = atan(localPoint.x,localPoint.z);
        float grooves = pow(.5 + .5*cos(angle*88.),3.);
        float edge = pow(1.-max(0.,n.z),3.);
        float reflection = pow(max(0.,1.-abs(n.x-.64-lightOffset)),14.);
        float side = smoothstep(1.40,1.69,abs(angle));
        vec3 glass = accent*(.22 + .25*n.z) + vec3(.025);
        vec3 cap = vec3(.045 + .09*grooves);
        vec3 finish = y > .60 ? cap : glass;
        if (y < .30 && y > -.68) {
          vec2 wrap = vec2(.5 - sign(angle)*(3.14159-abs(angle))/3.15, (y+.68)/.98);
          finish = texture2D(reverse, wrap).rgb;
        }
        vec3 color = mix(finish,photo.rgb,(1.-side)*photo.a);
        color *= .73+.27*max(n.z,0.);
        color += edge*(accent*.66+vec3(.22));
        color += reflection*(y > .60 ? .14 + .35*grooves : .17);
        color += vec3(.16)*pow(max(0.,dot(n,normalize(vec3(-.68,.4,.8)))),24.);
        gl_FragColor = vec4(color,1.);
      }
    `
  });
  const mesh = new THREE.Mesh(createBottleGeometry("Original"), material);

  return {
    mesh,
    change(edition, image, accent) {
      mesh.geometry.dispose();
      mesh.geometry = createBottleGeometry(edition);
      // The texture size stays fixed across the supplied 600 × 900 editions.
      front.image = image;
      front.needsUpdate = true;
      material.uniforms.accent.value.fromArray(accent);
    },
    light(value) {
      material.uniforms.lightOffset.value = value;
    },
    dispose() {
      mesh.geometry.dispose();
      material.dispose();
      front.dispose();
      reverse.dispose();
    }
  };
}
/* === STUDIO LIGHTING END === */

/* === ENERGY TRAILS START === */
export function createTrails(compact) {
  const group = new THREE.Group();
  const color = new THREE.Color();
  const time = { value: 0 };

  // A tilted elliptical orbit passes in front of and behind the solid model.
  const ribbon = new THREE.Mesh(
    new THREE.RingGeometry(.64, 1.15, 160),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { tint: { value: color }, time },
      vertexShader: `
        varying vec2 coord;
        void main(){
          coord = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }
      `,
      fragmentShader: `
        uniform vec3 tint;
        uniform float time;
        varying vec2 coord;
        void main(){
          float radius = length(coord);
          float a = atan(coord.y,coord.x);
          float hot = pow(.5+.5*cos(a*2.-time*1.6),6.);
          float d = abs(radius-.90-.025*sin(3.*a+time));
          float glow = exp(-d*28.);
          float core = exp(-d*175.);
          float filament = exp(-abs(radius-.97-.04*sin(2.*a+time))*220.);
          vec3 light = tint*(glow*.54+filament*.85)+vec3(core);
          float intensity = max(max(light.r,light.g),light.b);
          gl_FragColor = vec4(light/max(.001,intensity),min(1.,intensity)*(.55+hot*.45));
        }
      `
    })
  );
  ribbon.rotation.x = Math.PI / 2 - .19;
  group.add(ribbon);
  const positions = [];
  for (let i = 0; i < (compact ? 95 : 210); i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = .58 + Math.random() * 1.25;
    positions.push(radius * Math.cos(angle), radius * Math.sin(angle), Math.random() - .5);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const sparks = new THREE.Points(geometry, new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: { tint: { value: color }, time },
    vertexShader: `
      uniform float time;
      varying float intensity;
      void main(){
        intensity = .55 + .45*sin(time*1.6+position.y*32.);
        vec3 p = position * (1.+.07*sin(time*.75+position.x*6.));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        gl_PointSize = (3.+position.z*4.)*(1.+intensity);
      }
    `,
    fragmentShader: `
      varying float intensity;
      uniform vec3 tint;
      void main(){
        float f = max(0.,1.-length(gl_PointCoord-.5)*2.);
        gl_FragColor = vec4(tint + vec3(f*f),f*f*intensity);
      }
    `
  }));
  group.add(sparks);
  return {
    group,
    change(rgb) { color.fromArray(rgb); },
    update(seconds) {
      time.value = seconds;
      ribbon.rotation.z = seconds * .25;
      sparks.rotation.z = seconds * .045;
    },
    dispose() {
      for (const object of group.children) {
        object.geometry.dispose();
        object.material.dispose();
      }
    }
  };
}
/* === ENERGY TRAILS END === */
