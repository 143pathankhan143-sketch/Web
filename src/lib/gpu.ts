/**
 * WebGL tier probe — zero dependencies so App can gate the lazy mascot
 * chunk BEFORE it is downloaded.
 *
 * Returns false when WebGL is unavailable or the renderer is a software
 * rasteriser (SwiftShader / llvmpipe / "basic render" — CI, headless audits,
 * VMs without a GPU). Software rendering a 44k-tri companion pins the main
 * thread for seconds per frame, so those environments get the static CSS
 * fallbacks instead. Real GPUs (all normal phones/laptops) are unaffected.
 *
 * `?force-mascot` bypasses the software check (dev screenshots/tests).
 */
export function isHardwareWebGL(): boolean {
  const force =
    typeof location !== "undefined" &&
    location.search.includes("force-mascot");
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ||
      c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    if (!force) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const rs = String(
        ext
          ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
          : gl.getParameter(gl.RENDERER),
      );
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (/swiftshader|software|llvmpipe|basic render/i.test(rs)) return false;
    }
    return true;
  } catch {
    return false;
  }
}
