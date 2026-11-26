function createGalleryScene(canvas, invalidate, onContextLost) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return null;

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec2 aUv;
    attribute float aFace;
    uniform vec3 uCenter, uSize, uEye, uRight, uUp, uForward;
    uniform vec2 uRotation, uProjection;
    uniform float uPointSize;
    varying vec2 vUv;
    varying float vFace, vDepth;
    varying vec3 vWorld;
    void main() {
      vec3 local = aPosition * uSize;
      vWorld = uCenter + vec3(
        local.x * uRotation.x + local.z * uRotation.y,
        local.y,
        -local.x * uRotation.y + local.z * uRotation.x
      );
      vec3 relative = vWorld - uEye;
      vDepth = dot(relative, uForward);
      gl_Position = vec4(dot(relative, uRight) * uProjection.x,
        dot(relative, uUp) * uProjection.y, vDepth * 1.002 - .201, vDepth);
      gl_PointSize = uPointSize;
      vUv = aUv;
      vFace = aFace;
    }`;

  const fragmentSource = `
    precision mediump float;
    uniform sampler2D uImage;
    uniform vec3 uAccent;
    uniform vec2 uFit;
    uniform float uMode, uHasTexture, uFocus;
    varying vec2 vUv;
    varying float vFace, vDepth;
    varying vec3 vWorld;
    void main() {
      float fog = smoothstep(20.0, 58.0, vDepth);
      vec3 space = vec3(.056,.062,.127);
      if (uMode > 1.5) {
        float glow = max(0.0,1.0-length(gl_PointCoord-.5)*2.0);
        gl_FragColor = vec4(uAccent,glow*glow*.72);
        return;
      }
      if (uMode > .5) {
        gl_FragColor = vec4(uAccent, .17);
        return;
      }
      if (vFace > 1.5) discard;
      vec2 uv = (vUv - .5) / uFit + .5;
      if (uv.x<0.0 || uv.y<0.0 || uv.x>1.0 || uv.y>1.0) discard;
      vec4 art = texture2D(uImage, uv);
      if (art.a < .04 || uHasTexture < .5) discard;
      gl_FragColor = vec4(art.rgb + uAccent * uFocus * .12, art.a);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const names = ['Center','Size','Eye','Right','Up','Forward','Rotation','Projection','Image','Accent','Fit','Mode','HasTexture','Focus','PointSize'];
  const uniforms = Object.fromEntries(names.map(name => [name, gl.getUniformLocation(program, 'u' + name)]));
  const vertices = [];
  const faceUvs = [[0,0],[1,0],[1,1],[0,1]];
  function face(points, id) {
    for (const index of [0,1,2,0,2,3]) vertices.push(...points[index], ...faceUvs[index], id);
  }
  const l = -.5, h = .5;
  face([[l,l,h],[h,l,h],[h,h,h],[l,h,h]], 0);
  face([[h,l,l],[l,l,l],[l,h,l],[h,h,l]], 1);
  face([[h,l,h],[h,l,l],[h,h,l],[h,h,h]], 2);
  face([[l,l,l],[l,l,h],[l,h,h],[l,h,l]], 3);
  face([[l,h,h],[h,h,h],[h,h,l],[l,h,l]], 4);
  face([[l,l,l],[h,l,l],[h,l,h],[l,l,h]], 5);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  for (const [name, count, offset] of [['aPosition',3,0],['aUv',2,3],['aFace',1,5]]) {
    const attribute = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, count, gl.FLOAT, false, 24, offset * 4);
  }
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);

  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(uniforms.Image, 0);

  function initTexture(texture) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  const placeholder = gl.createTexture();
  initTexture(placeholder);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));
  const textures = new Map();
  let lost = false;
  let renderCount = 0;

  function getTexture(source) {
    const existing = textures.get(source);
    if (existing) {
      existing.lastUsed = renderCount;
      return existing;
    }
    const image = new Image();
    const resource = { texture: null, aspect: 1, lastUsed: renderCount };
    textures.set(source, resource);
    image.onload = () => {
      if (lost || textures.get(source) !== resource) return;
      resource.texture = gl.createTexture();
      resource.aspect = image.naturalWidth / image.naturalHeight;
      initTexture(resource.texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      const mip = document.createElement('canvas');
      mip.width = Math.min(1024,2**Math.ceil(Math.log2(image.naturalWidth)));
      mip.height = Math.min(1024,2**Math.ceil(Math.log2(image.naturalHeight)));
      mip.getContext('2d').drawImage(image,0,0,mip.width,mip.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mip);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      invalidate();
    };
    image.src = source;
    return resource;
  }

  function trimTextures() {
    if (textures.size <= 76) return;
    const unused = [...textures].filter(([, texture]) => texture.lastUsed < renderCount)
      .sort((a, b) => a[1].lastUsed - b[1].lastUsed);
    for (const [source, resource] of unused.slice(0, textures.size - 76)) {
      if (resource.texture) gl.deleteTexture(resource.texture);
      textures.delete(source);
    }
  }

  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const subtract = (a,b) => a.map((value,index) => value-b[index]);
  const unit = v => v.map(n => n / Math.hypot(...v));
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const sparkVertices = new Float32Array(420 * 6);
  for (let i = 0; i < 420; i++) {
    const y = 1 - 2*(i+.5)/420;
    const phi = i*2.39996;
    const radius = 1.3+(i%23)*.49;
    const radial = Math.sqrt(1-y*y);
    sparkVertices.set([Math.cos(phi)*radial*radius,y*radius,Math.sin(phi)*radial*radius,0,0,0],i*6);
  }
  const sparkBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuffer);
  gl.bufferData(gl.ARRAY_BUFFER,sparkVertices,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  let appeared = 0;
  let collection = null;
  let camera = null;
  let models = [];

  function drawBox(center, size, yaw, mode, texture = null, focused = false) {
    gl.uniform3fv(uniforms.Center, center);
    gl.uniform3fv(uniforms.Size, size);
    gl.uniform2f(uniforms.Rotation, Math.cos(yaw), Math.sin(yaw));
    gl.uniform1f(uniforms.Mode, mode);
    gl.uniform1f(uniforms.Focus, Number(focused));
    const material = texture?.texture ? texture : null;
    gl.bindTexture(gl.TEXTURE_2D, material?.texture ?? placeholder);
    gl.uniform1f(uniforms.HasTexture, Number(Boolean(material)));
    const ratio = material ? material.aspect / (size[0] / size[1]) : 1;
    gl.uniform2f(uniforms.Fit, Math.min(ratio,1), Math.min(1/ratio,1));
    gl.drawArrays(gl.TRIANGLES, 0, 36);
  }

  function project(point) {
    const relative = subtract(point,camera.eye);
    const depth = dot(relative,camera.forward);
    if (depth < .15) return null;
    const x = dot(relative,camera.right) * camera.xScale / depth;
    const y = dot(relative,camera.up) * camera.yScale / depth;
    if (Math.abs(x) > .96 || Math.abs(y) > .94) return null;
    return { x: 50 + x * 50, y: 50 - y * 50 };
  }

  function artworkCenter(index, count, spread) {
    const y = 1 - 2 * (index + .5) / count;
    const radial = Math.sqrt(1 - y * y);
    const phase = index * Math.PI * (3 - Math.sqrt(5));
    const radius = (5.0 + (index % 3) * 1.4) * spread;
    return [Math.cos(phase) * radial * radius, y * radius, Math.sin(phase) * radial * radius];
  }

  function render(items, view) {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (lost || !width || !height) return new Map();
    const pixelRatio = Math.min(devicePixelRatio, 1.6);
    const w = Math.round(width * pixelRatio), h = Math.round(height * pixelRatio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    renderCount++;
    if (collection !== items) { collection = items; appeared = performance.now(); }
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const age = reduceMotion ? 1 : Math.min(1,(performance.now()-appeared)/900);
    const spread = .2+.8*(1-Math.pow(1-age,3));
    if (age < 1) requestAnimationFrame(invalidate);
    const compact = view.lanes === 2;
    const yaw = -.18 + view.yaw * Math.PI / 180;
    const pitch = .16 + view.pitch * Math.PI / 180;
    // Stay outside the artwork sphere; keep magnifying with the lens after approaching it.
    const range = (compact ? 31 : 23) * Math.exp((.5 - Math.min(view.zoom, 1)) * 1.8);
    const magnification = Math.exp(Math.min(24, Math.max(0, view.zoom - 1) * 1.8));
    const target = Number.isInteger(view.zoomFocus) && view.zoomFocus < items.length
      ? artworkCenter(view.zoomFocus, items.length, spread).map(value => value * (1 - 1 / magnification))
      : [0, 0, 0];
    const eye = [Math.sin(yaw)*Math.cos(pitch)*range, Math.sin(pitch)*range, Math.cos(yaw)*Math.cos(pitch)*range];
    const forward = unit(subtract(target,eye));
    const right = unit(cross(forward,[0,1,0]));
    const up = cross(right,forward);
    const yScale = magnification / Math.tan(1.0 / 2);
    const xScale = yScale * height / width;
    camera = {eye, forward, right, up, xScale, yScale};
    gl.viewport(0,0,w,h);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3fv(uniforms.Eye,eye);
    gl.uniform3fv(uniforms.Right,right);
    gl.uniform3fv(uniforms.Up,up);
    gl.uniform3fv(uniforms.Forward,forward);
    gl.uniform2f(uniforms.Projection,xScale,yScale);
    gl.uniform3fv(uniforms.Accent,view.outfits ? [.30,.83,.86] : [.74,.49,1]);

    gl.uniform3f(uniforms.Center,0,0,0);
    gl.uniform3f(uniforms.Size,1,1,1);
    gl.uniform2f(uniforms.Rotation,1,0);
    gl.uniform1f(uniforms.Mode,2);
    gl.uniform1f(uniforms.PointSize,3.3*pixelRatio);
    gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuffer);
    for (const [name, count, offset] of [['aPosition',3,0],['aUv',2,3],['aFace',1,5]]) {
      const attribute = gl.getAttribLocation(program,name);
      gl.vertexAttribPointer(attribute,count,gl.FLOAT,false,24,offset*4);
    }
    gl.depthMask(false);
    gl.drawArrays(gl.POINTS,0,420);
    gl.depthMask(true);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    for (const [name, count, offset] of [['aPosition',3,0],['aUv',2,3],['aFace',1,5]]) {
      const attribute = gl.getAttribLocation(program,name);
      gl.vertexAttribPointer(attribute,count,gl.FLOAT,false,24,offset*4);
    }
    models = [];
    const projected = new Map();
    const ordered = items.map((work,index) => ({work,index,center:artworkCenter(index,items.length,spread)}))
      .sort((a,b) => Math.hypot(...subtract(b.center,eye))-Math.hypot(...subtract(a.center,eye)));
    for (const {work,index,center} of ordered) {
      const angle = Math.atan2(center[0], center[2]);
      const panelWidth = view.outfits ? 2.05 : 3.7;
      const size = [panelWidth, view.outfits ? 2.25 : panelWidth / 4.12, .012];
      const texture = getTexture(work.cover);
      drawBox(center,size,angle,0,texture,index===view.focused);
      models.push({index,center,size,angle});
      const point = project(center);
      if (point) projected.set(index,point);
    }
    trimTextures();
    return projected;
  }

  function pick(x,y) {
    if (!camera || lost) return null;
    const ndcX = (x / canvas.clientWidth * 2 - 1) / camera.xScale;
    const ndcY = (1 - y / canvas.clientHeight * 2) / camera.yScale;
    const direction = camera.forward.map((component,axis) =>
      component + ndcX * camera.right[axis] + ndcY * camera.up[axis]);
    let nearest = Infinity;
    let result = null;

    for (const model of models) {
      const cosine = Math.cos(model.angle), sine = Math.sin(model.angle);
      const local = v => [v[0]*cosine-v[2]*sine,v[1],v[0]*sine+v[2]*cosine];
      const origin = local(subtract(camera.eye,model.center));
      const ray = local(direction);
      let enter = .1, leave = nearest;
      for (let axis=0; axis<3; axis++) {
        const half = model.size[axis] / 2;
        if (Math.abs(ray[axis]) < .00001) {
          if (Math.abs(origin[axis]) > half) { enter = Infinity; break; }
          continue;
        }
        const a = (-half-origin[axis])/ray[axis];
        const b = (half-origin[axis])/ray[axis];
        enter = Math.max(enter,Math.min(a,b));
        leave = Math.min(leave,Math.max(a,b));
        if (enter > leave) break;
      }
      if (enter <= leave && enter < nearest) {
        nearest = enter;
        result = model.index;
      }
    }
    return result;
  }

  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    onContextLost();
  });
  function zoomTarget(x, y) {
    const hit = pick(x, y);
    if (hit !== null) return hit;
    let closest = null, distance = Infinity;
    for (const model of models) {
      const point = project(model.center);
      if (!point) continue;
      const gap = Math.hypot(point.x * canvas.clientWidth / 100 - x, point.y * canvas.clientHeight / 100 - y);
      if (gap < distance) { distance = gap; closest = model.index; }
    }
    return closest;
  }

  return { render, pick, zoomTarget };
}
