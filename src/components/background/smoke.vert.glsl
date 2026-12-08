// O ScreenQuad do drei já entrega vértices em espaço de clip [-1, 1].
// Não há projeção nem câmera envolvida: é literalmente um triângulo que
// cobre a tela inteira. Todo o desenho acontece no fragment shader.
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
