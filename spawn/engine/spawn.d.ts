/* tslint:disable */
/* eslint-disable */

export function draw_batch(id: number, rows: Uint32Array): void;

export function draw_begin(whole: boolean): boolean;

export function draw_boot(canvas: string): void;

export function draw_buffer(id: number, size: number, usage: number): void;

export function draw_copy(is_buffer: boolean, from: number, to: number): void;

export function draw_copy_words(from: number, from_offset: number, to: number, to_offset: number, size: number): void;

export function draw_count(camera: number, own: number, program: number, group: number, x: number, y: number, z: number, counts: number, offset: number): boolean;

export function draw_drop(kind: number, id: number): void;

export function draw_features(): Array<any>;

export function draw_fields(): boolean;

export function draw_form(id: number, reach: Float32Array, levels: Uint32Array, placed: Uint32Array): void;

export function draw_form_drop(id: number): void;

export function draw_give(part: number, row: number, form: number): void;

export function draw_group(id: number, program: number, rows: Uint32Array): boolean;

export function draw_hide(row: number, hidden: boolean): void;

export function draw_image(id: number, layer: number, from: any, x: number, y: number, width: number, height: number): boolean;

export function draw_lag(): number;

export function draw_limits(): Float64Array;

export function draw_open(): number;

export function draw_part(id: number, property: string, flag: number, reach: number, facts: number, single: number): void;

export function draw_part_drop(id: number): void;

export function draw_part_lay(id: number, items: Float64Array): void;

export function draw_part_lods(id: number, lods: Float32Array): void;

export function draw_pass(words: Float64Array): boolean;

export function draw_program(id: number, state: string, words: string): string | undefined;

export function draw_program_fault(id: number): string;

export function draw_program_state(id: number): number;

export function draw_read_buffer(id: number, offset: number, size: number, answer: Function): boolean;

export function draw_read_texture(id: number, mip: number, at_and_size: Uint32Array, bytes_per_row: number, answer: Function): boolean;

export function draw_ready(): boolean;

export function draw_rows(): void;

export function draw_said(): number;

export function draw_see(view: Float64Array, parts: Uint32Array, sorted: boolean, phase: number): number;

export function draw_show(texture: number): void;

export function draw_submit(): number;

export function draw_table(id: number, rows: Uint32Array): void;

export function draw_texture(id: number, size: Uint32Array, mips: number, format: string, solid: boolean, usage: number): boolean;

export function draw_wanted(): Uint32Array;

export function draw_write(id: number, offset: number, bytes: Uint8Array): void;

export function draw_write_texture(id: number, mip: number, at_and_size: Uint32Array, bytes_per_row: number, rows: number, bytes: Uint8Array): void;

export function memory_arena(): number;

export function memory_begin(words: number): void;

export function memory_define(words: Uint32Array, names: string): boolean;

export function memory_dirty(): number;

export function memory_find(shape: number, with_names: number, without_names: number): number;

export function memory_grow(words: number): void;

export function memory_side(): number;

export function memory_tell(): number;

export function memory_words(): number;

export function physics_room(numbers: number): number;

export function physics_solve(): boolean;

export function yard_body(yard: number, kind: number): number;

export function yard_body_drop(yard: number, body: number): void;

export function yard_body_facts(yard: number, body: number, lock: number): void;

export function yard_body_kind(yard: number, body: number, kind: number): void;

export function yard_bytes(count: number): number;

export function yard_drop(yard: number): void;

export function yard_face(yard: number, body: number): void;

export function yard_field(rows: number, columns: number, wide: number, deep: number): number;

export function yard_filter(bodies: number, sensors: boolean, ground: boolean, least: number): void;

export function yard_force(yard: number, body: number): void;

export function yard_gravity(yard: number, x: number, y: number, z: number): void;

export function yard_hull(count: number): number;

export function yard_layers(yard: number): void;

export function yard_mesh(vertices: number, triangles: number): number;

export function yard_new(x: number, y: number, z: number): number;

export function yard_numbers(count: number): number;

export function yard_overlap(yard: number, shape: number): number;

export function yard_part(yard: number, body: number, shape: number, layer: number, sensor: boolean): number;

export function yard_part_drop(yard: number, part: number): void;

export function yard_place(yard: number, body: number): void;

export function yard_push(yard: number, body: number, at_place: boolean): void;

export function yard_ray(yard: number, shape: number, most: number, all: boolean): number;

export function yard_read(yard: number, body: number): boolean;

export function yard_restore(yard: number, count: number): boolean;

export function yard_save(yard: number, count: number): number;

export function yard_send(yard: number, body: number): void;

export function yard_shape(kind: number, a: number, b: number, c: number): number;

export function yard_shape_drop(shape: number): void;

export function yard_skip(yard: number, count: number): void;

export function yard_sleep(yard: number, body: number): void;

export function yard_speed(yard: number, body: number): void;

export function yard_step(yard: number, dt: number, slices: number): number;

export function yard_strangers(yard: number, body: number, count: number): void;

export function yard_tie(yard: number, a: number, b: number, kind: number, contacts: boolean): number;

export function yard_tie_angle(yard: number, tie: number): number;

export function yard_tie_drive(yard: number, tie: number, how: number, strength: number, speed: number, force: number): void;

export function yard_tie_drop(yard: number, tie: number): void;

export function yard_wake(yard: number, body: number): void;

export function yard_walk(yard: number, body: number): void;

export function yard_weigh(yard: number, body: number, mass: number, density: number, middle: boolean): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly draw_batch: (a: number, b: number, c: number) => void;
    readonly draw_begin: (a: number) => number;
    readonly draw_boot: (a: number, b: number) => void;
    readonly draw_buffer: (a: number, b: number, c: number) => void;
    readonly draw_copy: (a: number, b: number, c: number) => void;
    readonly draw_copy_words: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly draw_count: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => number;
    readonly draw_drop: (a: number, b: number) => void;
    readonly draw_features: () => any;
    readonly draw_fields: () => number;
    readonly draw_form: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void;
    readonly draw_form_drop: (a: number) => void;
    readonly draw_give: (a: number, b: number, c: number) => void;
    readonly draw_group: (a: number, b: number, c: number, d: number) => number;
    readonly draw_hide: (a: number, b: number) => void;
    readonly draw_image: (a: number, b: number, c: any, d: number, e: number, f: number, g: number) => number;
    readonly draw_lag: () => number;
    readonly draw_limits: () => [number, number];
    readonly draw_open: () => number;
    readonly draw_part: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void;
    readonly draw_part_drop: (a: number) => void;
    readonly draw_part_lay: (a: number, b: number, c: number) => void;
    readonly draw_part_lods: (a: number, b: number, c: number) => void;
    readonly draw_pass: (a: number, b: number) => number;
    readonly draw_program: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly draw_program_fault: (a: number) => [number, number];
    readonly draw_program_state: (a: number) => number;
    readonly draw_read_buffer: (a: number, b: number, c: number, d: any) => number;
    readonly draw_read_texture: (a: number, b: number, c: number, d: number, e: number, f: any) => number;
    readonly draw_ready: () => number;
    readonly draw_rows: () => void;
    readonly draw_said: () => number;
    readonly draw_see: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly draw_show: (a: number) => void;
    readonly draw_submit: () => number;
    readonly draw_table: (a: number, b: number, c: number) => void;
    readonly draw_texture: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => number;
    readonly draw_wanted: () => [number, number];
    readonly draw_write: (a: number, b: number, c: number, d: number) => void;
    readonly draw_write_texture: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => void;
    readonly memory_arena: () => number;
    readonly memory_begin: (a: number) => void;
    readonly memory_define: (a: number, b: number, c: number, d: number) => number;
    readonly memory_dirty: () => number;
    readonly memory_find: (a: number, b: number, c: number) => number;
    readonly memory_grow: (a: number) => void;
    readonly memory_side: () => number;
    readonly memory_tell: () => number;
    readonly memory_words: () => number;
    readonly physics_room: (a: number) => number;
    readonly physics_solve: () => number;
    readonly yard_body: (a: number, b: number) => number;
    readonly yard_body_drop: (a: number, b: number) => void;
    readonly yard_body_facts: (a: number, b: number, c: number) => void;
    readonly yard_body_kind: (a: number, b: number, c: number) => void;
    readonly yard_bytes: (a: number) => number;
    readonly yard_drop: (a: number) => void;
    readonly yard_face: (a: number, b: number) => void;
    readonly yard_field: (a: number, b: number, c: number, d: number) => number;
    readonly yard_filter: (a: number, b: number, c: number, d: number) => void;
    readonly yard_force: (a: number, b: number) => void;
    readonly yard_gravity: (a: number, b: number, c: number, d: number) => void;
    readonly yard_hull: (a: number) => number;
    readonly yard_layers: (a: number) => void;
    readonly yard_mesh: (a: number, b: number) => number;
    readonly yard_new: (a: number, b: number, c: number) => number;
    readonly yard_numbers: (a: number) => number;
    readonly yard_overlap: (a: number, b: number) => number;
    readonly yard_part: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly yard_part_drop: (a: number, b: number) => void;
    readonly yard_place: (a: number, b: number) => void;
    readonly yard_push: (a: number, b: number, c: number) => void;
    readonly yard_ray: (a: number, b: number, c: number, d: number) => number;
    readonly yard_read: (a: number, b: number) => number;
    readonly yard_restore: (a: number, b: number) => number;
    readonly yard_save: (a: number, b: number) => number;
    readonly yard_send: (a: number, b: number) => void;
    readonly yard_shape: (a: number, b: number, c: number, d: number) => number;
    readonly yard_shape_drop: (a: number) => void;
    readonly yard_skip: (a: number, b: number) => void;
    readonly yard_sleep: (a: number, b: number) => void;
    readonly yard_speed: (a: number, b: number) => void;
    readonly yard_step: (a: number, b: number, c: number) => number;
    readonly yard_strangers: (a: number, b: number, c: number) => void;
    readonly yard_tie: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly yard_tie_angle: (a: number, b: number) => number;
    readonly yard_tie_drive: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly yard_tie_drop: (a: number, b: number) => void;
    readonly yard_wake: (a: number, b: number) => void;
    readonly yard_walk: (a: number, b: number) => void;
    readonly yard_weigh: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___js_sys_9b4da56e13596408___Array__web_sys_13afcfb45d4082b7___features__gen_ResizeObserver__ResizeObserver______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true__100: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true__102: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true__108: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true__109: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___sys__JsNullable_wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d70a61307abf762d___JsError___true__99: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__104: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__105: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__106: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__107: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__1_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__95: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__96: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wasm_bindgen_d70a61307abf762d___JsValue______true__97: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuDeviceLostInfo__GpuDeviceLostInfo______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke___wgpu_6a408782ba807644___backend__webgpu__webgpu_sys__gen_GpuDeviceLostInfo__GpuDeviceLostInfo______true__103: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d70a61307abf762d___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
