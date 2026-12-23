import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hips.js";$run.rule=3;
import { fy, madeWorn, legSaid, mix, smooth } from "./person.js";
import { laps } from "./laps.js";
import { closedTo, evened, takes, toHip } from "./legs.js";
import { readOf, tableOf } from "./torso.js";

const STEP = 0.0165, TRUNK = [20, 25], LEG = [62, 48], MID = 0.106, middle = (y) => -0.014 * smooth(0.66, 0.46, y), FORMS = [[[0.1747, 0.10139, 0.07337, 0.04513, 0.02677, 0.0224, 0.02932, 0.01279], "nnn7nmljgIWjMKD8ABAtDeF7HZKAMxO_QVReSsTTeTfJdVc0fqlDpmp3pmn-nOh-aYREHyBrABClItQ7Y-eCgggfbt84uveJIUABCSQQfVn1olkUhDfufPfWgff5dwegwvNoU7RNAIABV_k4p7lLl-jpiVfVeqfyivkIjohyhmiflnshxAp8PicspHv1h7J3ABGsNXUuc0l5uIyg123c10x6syn8TiaNbtZCeEmpnrndkDjSgZhYoev1y8wYnWasOWK1OmTlYZWVABiEn9xc8ixAbnWlgmp-qEnklLfIbOcTboWlPlUy__RxABHTWitPwjNUZIQmYUV_cWTCUNYiahdSiemCpRtSsbgJQeH3DvOOX-gHX6PHV3deealQtYu4mVRjABClVYtA4LlKYtqut0g9i6xp6y__5S6l0eiZNsK7RKfJuZ446TzemlaeWBUHGR4y383E1BmAgFiPlWoomrh2acYqWISnb4vc__6RMmU1WjTcsw__9o0Poc1KtzrocIrn3v1wmkaAUjaDlR0V_K5hq1y_RQb2j5r6cnBkdMrdt0qnjZcWZudDj3mChDXGN7ABAB0ElMU8juk71kNBcpNwaFgasZhRamY-ddgfjckwkEfqZtU9j6bMzg__ckNIutffWCSUimsn1F2nwZgWTiPqVUY5K2_YxcU7cUWxx2__Qig_LQMlTgONJjcxsltykDVmR2ebw_6OtsOq"], [[0.61949, 0.18401, 0.11301, 0.12765, 0.15945, 0.06107, 0.05703, 0.05891, 0.05616, 0.02386, 0.03035, 0.00976, 0.00808, 0.00806], "W1PLKfJ8MiPTQQP4OGLCHXD6BQABA_EKIJMUQfTrVsV2TmQiPfP_SLVOXCYva3c2etgDhCh0imjUjkjFiJhHgOhEiKhlgFeGcAafZvZ_a2b8dCeAe0fbf6gRgmg5YfZKZqZ0ZjY-YSXwXNWyWhWYWLVvUyTEQ1OMLlJHGlEJCCAqABASBVCyFGISL1PCRoTnVIWJWpW3W9W8WyWxW1WkWjWwXKXylvwF2O1ruZk8eJbcaBZdZLY0XhVBRvN-LhKzLwPJX6mS0V-s__-B7h5N3s0SvjrUoEkZgJcQaMZ3arcYfBh_lgnLkwdOSmJFC8BBDHHwNQSnXNa5dnfgg0huiZjA_j___C999f888K572XyUucrFojmPjggHb1W9SCNbJRFjC5DVHNMqSqYGcIfhkhoUsBu2xSzY1F295T7l9P8x6c271g2W5d9Ie4iJmZmJdMRBIGFqE5F7JGNkSxXnagc3h2oEsnvTxdzlzxyky0xMwVyC1q2Qx5qmkog1fOf1jCl6lfh5dMYPVBdOoMpwtazQ60___38C2ewnrWnBjthTfneYdaciUYSZSYUVYIdFiRmsq1vbzL2a518j-C_F___e7m2KwkqjjIaUSoL_HwGcHGH_IVN2UscbigmwoSnZk3iAeyfblhp3oBj3eAYAdMsIzU0IzYzxz2xGtboeiYcMW8S7QkQRQTQTSAVpbTjTssyAs1fxTtP6P4PZOwQIS4WKZgdgiAlbnronqHsVrmxS6M__-U3zxSsgpHmGjuh-gzgFfqfffdffflfrzwwBsypDkHd3Y1VdUhVsYwb1fbjBkmlllukQh2gLgXh2kFlvmKkbh7fddQbNVWQpQGNyMnK_IpG5GeJJRbgS1s___m9e6i3XbbpltlrDltiqiDhbgPeccRagZ0ZfZka7dUfVg9imlOpewe231Zl5PmAdABJxWwiIpeslu3xKxNvXqWh8W8MwGtCuAPBlNRYdfGg6irjPjCieh1hOgwgXgEf2fqffw6yqyIvPq8m8kWixiXiukHk6lPllkqjXiNhih7jGkOkpkdjRhHeqcWawZwZHdCiFiDi4gdd8c8dBcWY9RYIuABEmRsdtm-tTaXgIiPhsf8flfsfMe1eredeZfMfxgljGnBrVuxxIxNwAtPnFbqIlABNchFwo3l2JwDpxlwmmqWvTzZ1S3K2qspvwzeoOaAUMTuVaWgZFbodne6frgEgNgNgKgGgCXsgbpBvJxxya0n4b534R0KttnVh0d0a9YeWSWwZuddfLhMlOrDzr2VvXipVJK-ANA3ABFdMjTXZId0joq3shr-b5N5IQJ8QKhwfefFgEiUlUnyoLnvmklUjwhrfye3ekcxZzYLXhYObHdscVVvSzVvhPtvzHy3xrvotmtHtqrUmYeyVLM8EwABQaoWzT42w2ncg5aRXKWyYAZ4b0dje8gAg1hjiLVGYHdQjUqMudu6sSnRiVceVBO8K3JtL9QwXqeJkaqhtlsOqAnekzkGhGXhI7BfP8XvooxF3v6j2bp4YSABALeG173zvnieXrQBYja0bfhCpgwUxmwYtSprlQf5bhYjW7TlOpM5PLUDZofNiAbhVtZdrM4Z0MqQjih8iSjbkamznOksixlKmCgfmvhjGkABQUjDv73n4K0yv1qzmejLg3fWeZdxdPopmhkOjvkeifesZQT0Q2O-MtNOPrT2aXhYqGv-wkwGvbpxjNejcXZuXqWxUWV8U3UATEVOabhco6yF6v__z0bBSGZIhonZp41XkPdndyh_mYnFlXjbhMefcXbkbObcbvc2epgdiQi9jZjKfEb9Z3dbjRmAo8pClPfJZ2YBascpfIiemMo5pqrYWoABRHqsuiqjkJevbJaHawcJdkevfkgGgbgqg0VdShTtZ0jRshySx6s5oKhJbfZKYEZJc7iyplpjlvh3e7ZbV5WPV7X6f8t-8R1ChQTdR-S1ULYIbfhVhvhPXJABfWzezqpgcVi7VkLfOBYgmDtvuGpojEdia6bIbzcMdggOhnjCkomFpHswv8r-hsVzNkVkkqsEtfmGabLUABCxMuUJVFR6UlauZXfRyUdNS8Vtcik0nvnXlojsiHhBgVf-fwfpfifslCnPmsqnvsxpwLqfnjjfZoS9QJPIQYaZlitP2W5kySpHePSQL8L6QBTde7vL9M1tq5elYFUXNkFtHmTYy4__nGSnM5QQYdABVKgXh3frdueYgbg3gdf_g1h5i1idhXgffpf9gUg_iYkvlJideje6gminizg0eicbcwckb1eIgagefXeXfMjVhIXUb7kVmZjmgPf-cjZ7ZDZna-cleKfigshsipawivpAoXh5T3IkN5aUtf9W6bw6jyWbMTFjIGQ4bGlxwd3b66olZtLcABLDvI3DnOX_QbTfcNoKqUp2j6nVndTMq0vTohcxZHq8nLYtJrABANI-Tievorvl0C2QzvsmhzX7PuKEJNOLZIna282KnvXoTEZhgVjmn8nwkwhTg9iNj5l2mfpcvZpecrYFrGpVoWmGiZi1ihhtgsfxfFewete3fLfif8jGtPy4uilxddb7e3V4TdXrWZY9kIm4mhrvp_gMeJjwg4cuaHcAcuYIaJpf__sEMmMpVWjcrKxeurjfUFRsf4ixs3b7MyNEVqmqHcABJxYikbobo5pKpjpdnDi5eLaJW_XWdIkttDyeySvZn1kmsj1ayVirV3UQWfcogblfrGs-uVvBtRlyaTYpefoef0lZiHfLdHXiYub5ezgwhrh3hjg-gRfie0gknppOofikaZfJXWZ0jWdIY5gmfijilup5nSbfjLlPkBXXPtU1jI1om6PzSKpa8My4ZOAIBFYsz8720eTjABki3Il-dqO9QeofjslGnpjRbRVnWZY5dEiPm8ptpmlIckWpVUW-c7oD0q5NofHlABYCoymPbOU2USYZaCaEZPaXc-eddhYxVFb3d-gZeEdhblcCdAeSgbh6ikiliOhrhGgkgEfmfJC3Nwlj7Z__1ajkW8R7PfTScPjIpIrxqWkdeBcvbCaGctjSm6l6i0dAZya1bNhBj1oRnOlZfwY8XebPheomkzbnapojp3dYMY"]];
let trunkAt = null, legAt = null;


function stockingTop(P, w, i) {
  if (w.kind !== "socks" || w.under || w.matter === "metal" || (P.told?.[i]?.fit ?? 0) > 0 || (w.ends == null && madeWorn(P, i))) return 0;
  const y = fy(w.ends ?? w.top);
  return y > 0.515 && y < 0.8 ? y : 0;
}


export const stockingRise = (x, z) => 0.066 * (MID - Math.abs(x)) + 0.055 * z;

export function hipped(P, std, n, q, nq, sees) {
  const hem = closedTo(P), fuller = legSaid(P);
  let cuff = 0, stocking = null;
  P.wear.forEach((w, i) => {
    const height = stockingTop(P, w, i);
    if (height > cuff) { cuff = height; stocking = w; }
  });
  trunkAt ??= readOf(tableOf(FORMS[0], ...TRUNK), ...TRUNK, 0.775, STEP); legAt ??= readOf(tableOf(FORMS[1], ...LEG), ...LEG, 0.1, STEP, true);
  laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) {
    const s = std[o] < 0 ? -1 : 1, x = std[o] * s, z = std[o + 2], y = std[o + 1]; if (y < 0.1 || y > 1.16 || x > 0.3) continue;
    const all = smooth(0.1, 0.13, y) * smooth(1.16, 1.08, y), leg = Math.max(smooth(0.83, 0.79, y), smooth(0.92, 0.8, y) * smooth(0, 0.05, x)), a = leg < 1 ? all * (1 - leg) * trunkAt(y, Math.atan2(x, z)) : 0, dx = x - MID, dz = z - middle(y), b = (leg > 0 ? all * leg * legAt(y, Math.atan2(dx, dz)) : 0) +  (fuller ? all * fuller * takes(y) * mix(mix(smooth(0.92, 0.66, y), smooth(0.84, 0.62, y), smooth(-0.5, 0.5, dz / Math.hypot(dx, dz))), fuller > 0 ? toHip(y) : 0, dx > 0 ? (dx * dx) / (dx * dx + dz * dz) : 0) * (dx > 0 ? 1 : 1 - ((1 - 0.5 * smooth(0.838, 0.8, y)) * dx * dx) / (dx * dx + dz * dz)) : 0);
    let x1 = x + x * a + dx * b;
    if (leg > 0 && x1 < 0.04) {
      
      
      const seat = smooth(0.797, 0.815, y) * smooth(0.848, 0.821, y);
      x1 = mix(x1, x, 0.67 * seat * smooth(0.043, 0.017, x));
      x1 = Math.max(x1, Math.min(x * mix(1, 0.88, seat), 0.003 + 0.009 * seat));
      const d = 0.0025, m = 0.003 + 0.0185 * smooth(hem - 0.02, hem + 0.06, y);
      x1 = mix(x1, m + d * Math.log(1 + Math.exp((x1 - m) / d)), smooth(0.82, 0.796, y) * smooth(0, 0.009, x));
    }
    
    
    const root = smooth(0.54, 0.731, y) * smooth(hem + 0.05, hem - 0.02, y) * smooth(0.83, 0.805, y) * smooth(0.094, 0.018, x1);
    x1 = mix(x1, Math.max(x1 * 0.23, x1 - 0.01), root);
    let rear = z + z * a + dz * b, roll = 0;
    if (rear < -0.04 && y > 0.69 && y < 1.04) {
      const seat = smooth(-0.04, -0.128, rear) * smooth(0.171, 0.064, x1), dx = x1 - 0.064;
      const crease = (y - 0.772 - 3.6 * dx * dx) / 0.021;
      
      
      
      const fold = Math.exp(-crease * crease);
      roll = -seat * crease * 0.009 * Math.exp(-0.53 * crease * crease);
      if (sees) sees[i] = 1 - 0.8 * seat * fold;
      const top = (y - 0.861) / 0.086;
      rear += seat * (0.014 * fold + (0.001 + 0.029 * smooth(0.061, 0, x1)) * Math.exp(-top * top));
    }
    
    
    if (cuff) {
      const d = y - cuff - stockingRise(x1, rear);
      if (Math.abs(d) < 0.065) {
        const pressure = smooth(0.515, 0.59, cuff) * smooth(0.805, 0.77, y);
        const edge = Math.exp(-((d / (d > 0 ? 0.026 : 0.033)) ** 2));
        const k = pressure * (0.007 * smooth(0.065, 0, Math.abs(d)) - 0.078 * edge);
        x1 += (x1 - MID) * k * (k > 0 ? smooth(0, 0.018, x1) : 1);
        rear += (rear - middle(y)) * k;
        if (sees) sees[i] *= 1 - 0.24 * pressure * edge;
      }
    }
    std[o] = s * x1; std[o + 1] = y + roll; std[o + 2] = rear;
  } });
  
  laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) {
    const z = std[o + 2], y = std[o + 1], x = Math.abs(std[o]); if (y < 0.75 || y > 0.93 || x > 0.09) continue;
    const down = smooth(0.8, 0.82, y);
    if (z > 0) std[o + 2] = mix(z, Math.max(z, 0.093 + 0.017 * smooth(0.8, 0.87, y) + 0.007 * smooth(0.87, 0.93, y) - 1.2 * x * x), smooth(0, 0.108, z) * down * smooth(0.91, 0.865, y) * smooth(0.085, 0.05, x));
    else if (z < -0.07) std[o + 2] = mix(z, Math.min(z, -0.13 - 0.01 * smooth(0.81, 0.85, y)), down * smooth(0.93, 0.89, y) * smooth(0.03, 0.01, x));
  } });
  
  evened(std, n, q, nq, (x, y) => 0.95 * smooth(0.06, 0.02, x) * smooth(0.82, 0.85, y) * smooth(1.1, 1.07, y));
  return stocking;
}


export function pelvis(std, n) {
  laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) {
    const x = std[o], y = std[o + 1], z = std[o + 2];
    if (z <= 0.01 || y < 0.756 || y > 0.968 || Math.abs(x) > 0.097) continue;
    
    
    const v = (y - 0.862) / 0.106, u = x / (0.083 + 0.014 * v);
    const r = Math.max(0, 1 - u * u - v * v);
    std[o + 2] += 0.037 * r * r * r * smooth(0.01, 0.092, z);
  } });
}

export function navelled(std, n) {
  const side = [], on = [], other = []; for (let i = 0, o = 0; i < n; i++, o += 3) { const x = std[o], y = std[o + 1]; if (std[o + 2] < 0.05 || x * x > 1.5e-4 || y < 1.02 || y > 1.08) continue; if (x > 0.0065) side.push(i); else if (x < -0.0065) other.push(i); else if (x * x < 4.3e-5 && y > 1.035 && y < 1.064) on.push(i); }
  const y = (i) => std[i * 3 + 1]; side.sort((a, b) => y(a) - y(b)); return on.map((i) => { const b = side.find((p) => y(p) > y(i)), a = side.findLast((p) => y(p) <= y(i)), t = (y(i) - y(a)) / (y(b) - y(a)), [c, e] = [a, b].map((p) => other.find((q) => Math.abs(std[q * 3] + std[p * 3]) + Math.abs(y(q) - y(p)) < 0.002)); return [i, a, b, t, c, e, 0.5 + std[i * 3] / (2 * (std[a * 3] * (1 - t) + std[b * 3] * t))]; }).filter((l) => l[3] >= 0 && l[4] >= 0 && l[5] >= 0);
}

;$run.rule=2;$module("avatar/hips.js",$m,{});
