precision highp float;

uniform vec2  uResolution;
uniform float uTime;
uniform vec2  uMouse;      // 0..1, já suavizado por lerp na CPU
uniform float uIntensity;  // 0..1, permite atenuar em mobile
uniform float uOctaves;    // 4 no mobile, 5 no desktop

varying vec2 vUv;

/* ------------------------------------------------------------------
   1) RUÍDO SIMPLEX 3D  (Ashima Arts / Stefan Gustavson — MIT)
   É a base de tudo. Devolve um valor pseudo-aleatório MAS contínuo:
   pontos vizinhos no espaço 3D recebem valores parecidos. É essa
   continuidade que faz parecer fumaça em vez de chuvisco de TV.
   A terceira dimensão (z) é o TEMPO — é por isso que a fumaça se
   deforma organicamente em vez de só deslizar para o lado.
------------------------------------------------------------------ */
vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

/* ------------------------------------------------------------------
   2) fBm — fractal Brownian motion
   Soma várias camadas ("oitavas") do mesmo ruído. A cada oitava a
   FREQUÊNCIA dobra (detalhe menor) e a AMPLITUDE cai pela metade
   (contribuição menor). Resultado: formas grandes com detalhe fino
   em cima — exatamente como nuvem/fumaça real se comporta.
   1 oitava = borrão. 6 oitavas = vapor denso.
------------------------------------------------------------------ */
#define SCALE    0.82   // massas maiores, com leitura mais proxima de fumaca

float fbm(vec3 p){
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * snoise(p);
    p *= 2.02;          // 2.02 e não 2.0: evita alinhamento visível das oitavas
    amplitude *= 0.5;
  }
  if (uOctaves > 4.5) value += amplitude * snoise(p);
  return value;
}

void main(){
  /* coordenada centrada e corrigida por aspecto: (0,0) no meio da tela */
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;

  float t = uTime;

  /* ----------------------------------------------------------------
     3) INTERAÇÃO COM O MOUSE
     Empurra levemente as coordenadas na direção do cursor. O
     exp(-dist) faz o efeito morrer rápido longe do ponteiro, então
     só a região próxima "reage".
  ---------------------------------------------------------------- */
  vec2 m = (uMouse - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  float dist = length(uv - m);
  vec2 warpMouse = (uv - m) * 0.18 * exp(-dist * 2.2);

  /* ----------------------------------------------------------------
     4) DOMAIN WARPING — o truque que separa "gradiente animado" de
     "fumaça de verdade". Em vez de amostrar o ruído direto, você
     amostra o ruído em coordenadas que foram DESLOCADAS por outro
     ruído. Duas passadas já dão o aspecto de tinta na água.
  ---------------------------------------------------------------- */
  /* A subida lenta e a deriva lateral fazem a massa "respirar" como vapor. */
  vec2 drift = vec2(sin(t * 0.12) * 0.07, -t * 0.055);
  vec2 smokeUv = uv * SCALE + drift + warpMouse;

  float q1 = fbm(vec3(smokeUv, t * 0.075));
  float q2 = fbm(vec3(
    smokeUv + vec2(q1 * 0.72, q1 * 0.48),
    t * 0.058 + 3.1
  ));

  /* Duas massas em escalas diferentes criam veios e bolsões translúcidos. */
  float broad = fbm(vec3(
    smokeUv * 0.88 + vec2(q2 * 0.92, q1 * 0.54),
    t * 0.045
  ));
  float wisps = fbm(vec3(
    smokeUv * 1.7 + vec2(q1 * 0.46, q2 * 0.78),
    -t * 0.038 + 8.4
  ));

  broad = broad * 0.5 + 0.5;
  wisps = wisps * 0.5 + 0.5;

  /* Curva de densidade: grandes areas rarefeitas e filetes suaves mais densos. */
  float density = broad * 0.78 + wisps * 0.22;
  float veil = smoothstep(0.30, 0.78, density);
  float filament = smoothstep(0.48, 0.82, density + (wisps - 0.5) * 0.22);
  float f = mix(0.34, 0.48 + veil * 0.34 + filament * 0.16, uIntensity);

  /* ----------------------------------------------------------------
     5) PALETA — mapeia a densidade f para as três cores da marca
  ---------------------------------------------------------------- */
  vec3 shadow = vec3(0.024, 0.071, 0.098);  // #061219
  vec3 mid    = vec3(0.051, 0.231, 0.290);  // #0d3b4a
  vec3 hi     = vec3(0.102, 0.498, 0.588);  // #1a7f96

  vec3 col = mix(shadow, mid, smoothstep(0.20, 0.78, f));
  col = mix(col, hi, smoothstep(0.62, 1.00, f) * 0.55);

  /* 6) vinheta radial: escurece as bordas, foca o centro */
  float vig = 1.0 - smoothstep(0.35, 1.15, length(uv * vec2(0.82, 1.0)));
  col *= mix(0.30, 1.0, vig);

  /* 7) brilho sutil seguindo o cursor */
  col += hi * 0.05 * exp(-dist * 3.0);

  gl_FragColor = vec4(col, 1.0);
}
