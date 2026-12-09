// Otimização dos SVGs do logotipo: mantém viewBox e <title>, 3 casas decimais.
export default {
  multipass: true,
  floatPrecision: 3,
  plugins: ["preset-default"],
};
