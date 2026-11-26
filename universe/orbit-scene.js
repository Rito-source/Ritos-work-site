(() => {
  const universe = document.querySelector('.universe');
  const canvas = universe.querySelector('canvas');
  let gl;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' }); }
  catch { return; }
  if (!gl) return;

  const vertexShader = `
    attribute vec3 position;
    uniform vec3 center;
    uniform float radius;
    uniform vec2 projection;
    uniform vec2 viewOffset;
    uniform float pointSize;
    uniform vec4 diskTransform;
    varying vec2 diskUv;
    varying vec3 normal;
    void main() {
      vec3 point = center + position * radius;
      if (diskTransform.w > -1.5) {
        float x = position.x * diskTransform.x - position.z * diskTransform.y;
        float z = position.x * diskTransform.y + position.z * diskTransform.x;
        point = center + vec3(x,z*diskTransform.z,z*diskTransform.w) * radius;
      }
      diskUv = position.xz * .5 + .5;
      float depth = 9.0 - point.z;
      gl_Position = vec4(point.xy * projection + viewOffset * depth, 1.069 * depth - 2.069, depth);
      gl_PointSize = pointSize;
      normal = position;
    }`;

  const fragmentShader = `
    precision mediump float;
    uniform vec3 darkColor;
    uniform vec3 lightColor;
    uniform vec2 rotation;
    uniform int mode;
    uniform float lineOpacity;
    uniform float bands;
    uniform sampler2D diskImage;
    uniform vec3 diskTint;
    varying vec2 diskUv;
    varying vec3 normal;

    float hash(vec3 p) {
      p = fract(p * 0.319 + vec3(.1, .3, .8));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),
                     mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                     mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
    void main() {
      if (mode == 3) {
        vec4 galaxy = texture2D(diskImage, diskUv);
        float light = dot(galaxy.rgb,vec3(.299,.587,.114));
        float tinted = step(.001,length(diskTint-vec3(1.0)));
        vec3 color = mix(galaxy.rgb,light*diskTint,tinted*.87);
        gl_FragColor = vec4(color, galaxy.a * lineOpacity);
        return;
      }
      if (mode == 2) {
        float falloff = max(0.0, 1.0 - length(gl_PointCoord - .5) * 2.0);
        gl_FragColor = vec4(darkColor, falloff * lineOpacity);
        return;
      }
      if (mode == 1) {
        gl_FragColor = vec4(darkColor, lineOpacity);
        return;
      }
      vec3 n = normalize(normal);
      vec3 p = vec3(n.x * rotation.x + n.z * rotation.y, n.y,
                    n.z * rotation.x - n.x * rotation.y);
      float regions = noise(p * 4.4);
      float detail = noise(p * 14.0 + regions * 0.7);
      float fine = noise(p * 55.0);
      float texture = .55*regions + .32*detail + .13*fine;
      float stripes = .5 + .5 * sin(18.0 * p.y + regions * 1.8);
      texture = mix(texture, texture * .53 + stripes * .47, bands);
      vec3 base = mix(darkColor, lightColor, smoothstep(.2, .8, texture));
      float lit = max(dot(n, normalize(vec3(-.58,.71,.55))), 0.0);
      float rim = pow(max(1.0 - n.z, 0.0), 3.2);
      vec3 warm = mix(vec3(1.0,.70,.48), lightColor + .23, .32);
      vec3 color = base * (.18 + .84 * lit) + warm * (.095 * rim + .14 * rim * lit);
      gl_FragColor = vec4(color, 1.0);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }

  const vertex = compile(gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
  if (!vertex || !fragment) return;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const position = gl.getAttribLocation(program, 'position');
  const uniforms = Object.fromEntries(
    ['center', 'radius', 'projection', 'viewOffset', 'pointSize', 'darkColor', 'lightColor', 'rotation', 'mode', 'lineOpacity', 'bands', 'diskTransform', 'diskImage', 'diskTint']
      .map(name => [name, gl.getUniformLocation(program, name)])
  );
  const orbitSegments = 96;
  const orbitPoints = new Float32Array(orbitSegments * 3);
  const orbitBuffer = gl.createBuffer();
  const sphereBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  const sphere = [];
  const triangles = [];
  const latitudes = 30;
  const longitudes = 48;

  for (let row = 0; row <= latitudes; row++) {
    const latitude = Math.PI * row / latitudes;
    for (let col = 0; col <= longitudes; col++) {
      const longitude = Math.PI * 2 * col / longitudes;
      sphere.push(Math.sin(latitude) * Math.cos(longitude), Math.cos(latitude),
        Math.sin(latitude) * Math.sin(longitude));
      if (row === latitudes || col === longitudes) continue;
      const index = row * (longitudes + 1) + col;
      const next = index + longitudes + 1;
      triangles.push(index, next, index + 1, next, next + 1, index + 1);
    }
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, sphereBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sphere), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(position);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const planets = planetCatalog;
  const orbitDistances = [...new Set(planets.map(planet => planet.distance))];
  const starColors = [[.39,.13,.18],[1,.60,.37]];
  for (const planet of planets) planet.link = universe.querySelector('[data-planet="' + planet.key + '"]');

  gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
  const diskBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,diskBuffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),gl.STATIC_DRAW);
  const diskTexture = gl.createTexture();
  let diskReady = false;
  const diskImage = new Image();
  diskImage.onload = () => {
    if (lost) return;
    gl.bindTexture(gl.TEXTURE_2D,diskTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    let textureSource = diskImage;
    const size = diskImage.naturalWidth;
    if ((size & (size - 1)) !== 0) {
      textureSource = document.createElement('canvas');
      textureSource.width = textureSource.height = 2 ** Math.ceil(Math.log2(size));
      textureSource.getContext('2d').drawImage(diskImage,0,0,textureSource.width,textureSource.height);
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,textureSource);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    diskReady = true;
    requestPaint();
  };
  diskImage.src = matchMedia('(max-width: 700px)').matches
    ? 'assets/spiral-galaxy-512.webp' : 'assets/spiral-galaxy-768.webp';
  const clusterBuffer = gl.createBuffer();
  let seed = 137;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const arms = [];
  const nucleus = [];
  for (let i = 0; i < 5400; i++) {
    const core = i >= 4700;
    const radius = core ? Math.pow(random(), 1.48) * 1.26 : .28 + Math.pow(random(), .86) * 4.2;
    const wing = i % 4 * Math.PI / 2;
    const scatter = (random() + random() - 1) * (.81 / (radius + .28) + .23);
    const angle = core ? random() * Math.PI * 2 : wing + radius * 1.14 + scatter;
    (core ? nucleus : arms).push([radius, angle, (random() + random() - 1) * (core ? .54 : .23)]);
  }
  const nebulae = clouds.filter(cloud => cloud.color);
  const cloudLinks = new Map(clouds.map(cloud => [
    cloud.key, universe.querySelector('[data-cloud="' + cloud.key + '"]'),
  ]));
  const starPalettes = {
    aurora: [[.07,.36,.39],[.54,.96,.78]],
    tide: [[.23,.15,.51],[.75,.68,1]],
    dusk: [[.40,.13,.29],[1,.53,.68]],
  };
  for (const cloud of nebulae) {
    cloud.points = Array.from({ length: 260 }, () => {
      const radius = Math.sqrt(random()) * 1.65;
      const angle = cloud.phase + radius * 1.3 + (random() + random() - 1) * 1.4;
      return [radius, angle, (random() + random() - 1) * .59];
    });
  }
  const clusterPoints = new Float32Array(arms.length * 3);

  const initialPitch = .70;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const mix = (start, end, amount) => start + (end - start) * amount;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let yaw = 0;
  let pitch = initialPitch;
  let drag = null;
  let frame = 0;
  let lost = false;
  let lastTime = 0;
  let textureAngle = 0;
  let selectedCloud = document.body.dataset.cloud;
  let focusedCloud = null;
  let cloudShift = [0,0];
  let atGalaxy = document.body.dataset.station === 'galaxy';
  let galaxyAmount = atGalaxy ? 1 : 0;
  let active = planets.find(planet => planet.key === document.body.dataset.station);
  let selectedField = document.querySelector('.station:not([hidden]) .work-field');
  let tracked = active;
  let approach = active ? 1 : 0;
  let focus = [0, 0, 0];
  let flightView = { pan: 0, yaw: 0, pitch: 0 };

  function positionOnOrbit(angle, distance) {
    const phase = angle + yaw;
    const radial = Math.sin(phase) * distance;
    return [Math.cos(phase) * distance, radial * Math.sin(pitch), radial * Math.cos(pitch)];
  }

  if (active) focus = positionOnOrbit(active.angle, active.distance);

  function relativeToFocus(point) {
    return [point[0] - focus[0], point[1] - focus[1], point[2] - focus[2]];
  }

  function drawSphere(center, radius, colors, angle, bands = 0) {
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.uniform3fv(uniforms.center, center);
    gl.uniform3fv(uniforms.darkColor, colors[0]);
    gl.uniform3fv(uniforms.lightColor, colors[1]);
    gl.uniform2f(uniforms.rotation, Math.cos(angle), Math.sin(angle));
    gl.uniform1f(uniforms.radius, radius);
    gl.uniform1f(uniforms.bands, bands);
    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
  }

  function drawOrbit(center, distance, opacity, angleOffset = 0) {
    if (opacity < .005) return;
    gl.uniform3fv(uniforms.center, center);
    gl.uniform1f(uniforms.lineOpacity, opacity);
    for (let i = 0; i < orbitSegments; i++) {
      const angle = 2 * Math.PI * i / orbitSegments + angleOffset;
      orbitPoints.set(positionOnOrbit(angle, distance), 3 * i);
    }
    gl.bufferData(gl.ARRAY_BUFFER, orbitPoints, gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.LINE_LOOP, 0, orbitSegments);
  }

  function drawCluster(points, color, size, opacity, angle) {
    const tilt = clamp(pitch + .04, .30, 1.3);
    const sine = Math.sin(tilt);
    const cosine = Math.cos(tilt);
    for (let i = 0; i < points.length; i++) {
      const [radius, azimuth, thickness] = points[i];
      const phase = azimuth + angle;
      const radial = Math.sin(phase) * radius;
      const offset = i * 3;
      clusterPoints[offset] = Math.cos(phase) * radius;
      clusterPoints[offset + 1] = radial * sine + thickness * cosine;
      clusterPoints[offset + 2] = radial * cosine - thickness * sine;
    }
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.uniform1f(uniforms.pointSize, size);
    gl.uniform1f(uniforms.lineOpacity, opacity);
    gl.uniform3fv(uniforms.darkColor, color);
    gl.bufferData(gl.ARRAY_BUFFER, clusterPoints.subarray(0, points.length * 3), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.POINTS, 0, points.length);
  }

  function drawDisk(center, size, angle, opacity, tint = [1,1,1]) {
    gl.uniform3fv(uniforms.diskTint,tint);
    const tilt = clamp(pitch, .28, 1.3);
    gl.bindBuffer(gl.ARRAY_BUFFER,diskBuffer);
    gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    gl.uniform4f(uniforms.diskTransform,Math.cos(angle),Math.sin(angle),Math.sin(tilt),Math.cos(tilt));
    gl.uniform3fv(uniforms.center,center);
    gl.uniform1f(uniforms.radius,size);
    gl.uniform1i(uniforms.mode,3);
    gl.uniform1f(uniforms.lineOpacity,opacity);
    gl.bindTexture(gl.TEXTURE_2D,diskTexture);
    gl.drawArrays(gl.TRIANGLES,0,6);
  }

  function drawGalaxy(width, height, pixelRatio) {
    const scale = Math.min(width * .067, height * .107) * (1 + (1 - galaxyAmount) * 1.45);
    gl.uniform2f(uniforms.projection, 18 * scale / width, 18 * scale / height);
    gl.uniform2f(uniforms.viewOffset, 0, -.10);
    gl.uniform3f(uniforms.center,0,0,0);
    gl.uniform1f(uniforms.radius,1);
    gl.disable(gl.DEPTH_TEST);
    const spin = yaw + textureAngle * .19;
    const selected = clouds.find(cloud => cloud.key === focusedCloud);
    const targetShift = selected ? [-selected.x*width, selected.y*height] : [0,0];
    const ease = motion.matches ? 1 : .15;
    cloudShift = cloudShift.map((value,index) => mix(value,targetShift[index],ease));
    const pixelRadius = Math.min(width*.17,height*.15);
    for (const cloud of clouds) {
      const parallax = focusedCloud ? 0 : Math.sin(yaw*.54+(cloud.phase ?? 0))*.017;
      const screenX = width*.5+(cloud.x+parallax)*width+cloudShift[0];
      const screenY = height*.5-cloud.y*height+cloudShift[1];
      const perspective = 9/(9-cloud.z);
      const center = [0,0,cloud.z];
      gl.uniform2f(uniforms.viewOffset,2*screenX/width-1,1-2*screenY/height);
      const entry = cloudLinks.get(cloud.key);
      entry.style.setProperty('--px',screenX+'px');
      entry.style.setProperty('--py',screenY+'px');
      const opacity = focusedCloud && focusedCloud!==cloud.key ? .34 : .93;
      if (diskReady) drawDisk(center,pixelRadius/(scale*perspective),spin+(cloud.phase ?? -.36),galaxyAmount*opacity,
        cloud.color ? cloud.color.map(channel=>channel*1.24) : [1,1,1]);
      else {
        gl.bindBuffer(gl.ARRAY_BUFFER,clusterBuffer);
        gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
        gl.uniform3fv(uniforms.center,center);
        gl.uniform1f(uniforms.radius,pixelRadius/(scale*perspective*(cloud.points?1.8:4.5)));
        gl.uniform1i(uniforms.mode,2);
        drawCluster(cloud.points ?? arms,cloud.color ?? [.85,.78,.65],pixelRatio*3,galaxyAmount*.75,spin);

      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,clusterBuffer);
    gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    gl.uniform4f(uniforms.diskTransform,0,0,0,-2);
    gl.enable(gl.DEPTH_TEST);
  }

  function paint(time) {
    frame = 0;
    if (lost || document.hidden || universe.classList.contains('has-gallery-mesh')) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const pixelRatio = Math.min(devicePixelRatio, 1.5);
    const bufferWidth = Math.round(width * pixelRatio);
    const bufferHeight = Math.round(height * pixelRatio);
    if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
      canvas.width = bufferWidth;
      canvas.height = bufferHeight;
    }
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    if (!motion.matches) textureAngle += elapsed * .00017;
    const ease = motion.matches ? 1 : 1 - Math.exp(-elapsed / 155);
    const galaxyTarget = atGalaxy ? 1 : 0;
    galaxyAmount = Math.abs(galaxyAmount - galaxyTarget) < .006 ? galaxyTarget : mix(galaxyAmount, galaxyTarget, ease);
    const target = active ? 1 : 0;
    const difference = Math.abs(target - approach);
    approach = difference < .003 ? target : mix(approach, target, ease);
    const focusPoint = active ? positionOnOrbit(active.angle, active.distance) : [0, 0, 0];
    for (let i = 0; i < 3; i++) {
      focus[i] = Math.abs(focus[i] - focusPoint[i]) < .005 ? focusPoint[i] : mix(focus[i], focusPoint[i], ease);
    }
    if (!approach && !active) tracked = null;
    const compact = width <= 700;
    const anchorX = width * mix(.5, compact ? .54 : .51, approach) + flightView.pan * approach * .48;
    const anchorY = height * mix(.52, compact ? .54 : .50, approach) + flightView.pitch * approach * 1.15;
    const unit = Math.min(width, height) * (compact ? .098 : .119);
    const scale = unit * mix(1, compact ? 3.55 : 3.20, approach);

    gl.viewport(0, 0, bufferWidth, bufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (galaxyAmount > .35) {
      drawGalaxy(width, height, pixelRatio);
      if (!motion.matches) requestPaint();
      return;
    }
    gl.uniform2f(uniforms.projection, 18 * scale / width, 18 * scale / height);
    gl.uniform2f(uniforms.viewOffset, 2 * anchorX / width - 1, 1 - 2 * anchorY / height);

    gl.bindBuffer(gl.ARRAY_BUFFER, sphereBuffer);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1i(uniforms.mode, 0);
    if (approach < .84) {
      drawSphere(relativeToFocus([0, 0, 0]), 1.11, starPalettes[selectedCloud] ?? starColors, textureAngle + yaw);
    }
    for (const planet of planets) {
      const center = relativeToFocus(positionOnOrbit(planet.angle, planet.distance));
      if (planet === tracked || approach < .84) {
        const turn = planet === active ? flightView.yaw * Math.PI / 180 : 0;
        drawSphere(center, planet.size, planet.colors, textureAngle + yaw + planet.angle + turn, planet.bands);

      }
      if (!active) {
        const perspective = 9 * scale / (9 - center[2]);
        planet.link.style.setProperty('--px', clamp(anchorX + center[0] * perspective, 23, width - 23) + 'px');
        planet.link.style.setProperty('--py', clamp(anchorY - center[1] * perspective, 64, height - 68) + 'px');
        planet.link.style.setProperty('--diameter', 2 * planet.size * perspective + 'px');
        planet.link.style.zIndex = String(9 + Math.round(center[2] * 2));
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, orbitBuffer);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1i(uniforms.mode, 1);
    gl.uniform1f(uniforms.radius, 1);
    gl.uniform3f(uniforms.darkColor, .75, .62, .95);
    gl.depthMask(false);
    for (const distance of orbitDistances) {
      drawOrbit(relativeToFocus([0, 0, 0]), distance, (1 - approach) * .32);
    }
    if (tracked) {
      const center = relativeToFocus(positionOnOrbit(tracked.angle, tracked.distance));
      drawOrbit(center, tracked.size * 1.64, approach * .40, .08);
      drawOrbit(center, tracked.size * 2.02, approach * .24, .22);
    }
    gl.depthMask(true);

    if (!motion.matches) requestPaint();
  }

  function requestPaint() {
    if (!frame && !lost && !document.hidden) frame = requestAnimationFrame(paint);
  }

  function applyCardPerspective() {
    if (!selectedField) return;
    selectedField.style.setProperty('--lean-x', (pitch - initialPitch) * 33 + 'deg');
    selectedField.style.setProperty('--lean-y', Math.sin(yaw) * 22 + 'deg');
  }

  canvas.hidden = false;
  canvas.tabIndex = 0;
  canvas.removeAttribute('aria-hidden');
  canvas.setAttribute('role', 'region');
  canvas.setAttribute('aria-label', '3D 宇宙，可用方向键旋转');
  universe.classList.add('has-3d');

  document.addEventListener('universe:flight-view', event => {
    flightView = event.detail;
    requestPaint();
  });
  document.addEventListener('universe:focus-cloud', event => {
    focusedCloud = event.detail;
    requestPaint();
  });
  document.addEventListener('universe:destination', event => {
    focusedCloud = null;
    cloudShift = [0,0];
    atGalaxy = event.detail === 'galaxy';
    selectedCloud = document.body.dataset.cloud;
    active = planets.find(planet => planet.key === event.detail);
    if (!active) flightView = { pan: 0, yaw: 0, pitch: 0 };
    if (active) tracked = active;
    selectedField = document.querySelector('.station:not([hidden]) .work-field');
    applyCardPerspective();
    requestPaint();
  });

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag) return;
    yaw += (event.clientX - drag.x) * .011;
    pitch = clamp(pitch + (event.clientY - drag.y) * .008, .24, 1.22);
    drag = { x: event.clientX, y: event.clientY };
    applyCardPerspective();
    requestPaint();
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(event, () => { drag = null; });
  }

  canvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') yaw -= .17;
    else if (event.key === 'ArrowRight') yaw += .17;
    else if (event.key === 'ArrowUp') pitch = clamp(pitch - .12, .24, 1.22);
    else if (event.key === 'ArrowDown') pitch = clamp(pitch + .12, .24, 1.22);
    else return;
    event.preventDefault();
    applyCardPerspective();
    requestPaint();
  });
  new ResizeObserver(requestPaint).observe(universe);
  document.addEventListener('visibilitychange', () => {
    lastTime = 0;
    requestPaint();
  });
  motion.addEventListener('change', requestPaint);
  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    canvas.hidden = true;
    universe.classList.remove('has-3d');
    for (const entry of cloudLinks.values()) {
      entry.style.removeProperty('--px');
      entry.style.removeProperty('--py');
    }
    for (const planet of planets) {
      for (const property of ['--px', '--py', '--diameter', 'z-index']) {
        planet.link.style.removeProperty(property);
      }
    }
  });
  requestPaint();
})();
