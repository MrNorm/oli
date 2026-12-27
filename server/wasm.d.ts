// Cloudflare hands an imported .wasm file over as a compiled module
declare module "*.wasm" {
  const module: WebAssembly.Module;
  export default module;
}
