// node test-particles.js — evals the GL CORE range out of particles.js, as shipped.
const assert = require("assert")
const src = require("fs").readFileSync(__dirname + "/particles.js", "utf8")
const end = src.indexOf("GL CORE END")
const core = src.slice(src.indexOf("GL CORE START */") + 16, src.lastIndexOf("/*", end))
const core_ = eval(core + "\n;({ makeBuilder, overlapCount })")

// 4x2 image, right half transparent -> only opaque pixels become particles.
const w = 4, h = 2
const data = new Uint8ClampedArray(w * h * 4)
for (let i = 0; i < w * h; i++) {
    data[i * 4] = 255
    data[i * 4 + 3] = i % 4 < 2 ? 255 : 0
}
const b = core_.makeBuilder(data, w, h, w / h, 8)
while (!b.step(0)) {}
const r = b.result()
assert.strictEqual(r.count, 4, "skips pixels under the alpha floor")
assert.ok(r.home[0] === -2 && r.home[1] === 1, "top-left maps to (-aspect, +1)")
assert.ok(r.count <= r.texSize * r.texSize, "count fits the state texture")

// Denser dots than grid spacing overlap; sparser ones don't.
assert.ok(core_.overlapCount(1, 100, 1, 100, 10) > 1)
assert.strictEqual(core_.overlapCount(1, 100, 1, 100, 0), 1)
assert.strictEqual(core_.overlapCount(10, 100, 1, 100, 1), 1)

console.log("ok")
