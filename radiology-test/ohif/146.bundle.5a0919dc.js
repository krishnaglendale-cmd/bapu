"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[146], {
23172(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/**
 * Common utilities
 * @module glMatrix
 */
// Configuration Constants
var EPSILON = 0.000001;
var ARRAY_TYPE = typeof Float32Array !== 'undefined' ? Float32Array : Array;
var RANDOM = (/* unused pure expression or super */ null && (Math.random));
/**
 * Sets the type of array used when creating new vectors and matrices
 *
 * @param {Float32ArrayConstructor | ArrayConstructor} type Array type, such as Float32Array or Array
 */

function setMatrixArrayType(type) {
  ARRAY_TYPE = type;
}
var degree = Math.PI / 180;
/**
 * Convert Degree To Radian
 *
 * @param {Number} a Angle in Degrees
 */

function toRadian(a) {
  return a * degree;
}
/**
 * Tests whether or not the arguments have approximately the same value, within an absolute
 * or relative tolerance of glMatrix.EPSILON (an absolute tolerance is used for values less
 * than or equal to 1.0, and a relative tolerance is used for larger values)
 *
 * @param {Number} a The first number to test.
 * @param {Number} b The second number to test.
 * @returns {Boolean} True if the numbers are approximately equal, false otherwise.
 */

function equals(a, b) {
  return Math.abs(a - b) <= EPSILON * Math.max(1.0, Math.abs(a), Math.abs(b));
}
if (!Math.hypot) Math.hypot = function () {
  var y = 0,
      i = arguments.length;

  while (i--) {
    y += arguments[i] * arguments[i];
  }

  return Math.sqrt(y);
};
__webpack_require__.d(__webpack_exports__, {
  ARRAY_TYPE: () => (ARRAY_TYPE),
  EPSILON: () => (EPSILON),
  equals: () => (equals),
  toRadian: () => (toRadian)
});


},
77806(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function viewportHasCanvasWorldTransform(viewport) {
    return Boolean(viewport &&
        typeof viewport.canvasToWorld === 'function' &&
        typeof viewport.worldToCanvas === 'function');
}
function viewportHasZoom(viewport) {
    return Boolean(viewport &&
        typeof viewport.getZoom === 'function' &&
        typeof viewport.setZoom === 'function');
}
function viewportHasPan(viewport) {
    return Boolean(viewport &&
        typeof viewport.getPan === 'function' &&
        typeof viewport.setPan === 'function');
}
function viewportHasFrameOfReferenceUID(viewport) {
    return Boolean(viewport &&
        typeof viewport.getFrameOfReferenceUID ===
            'function');
}

__webpack_require__.d(__webpack_exports__, {
  IU: () => (viewportHasFrameOfReferenceUID),
  qV: () => (viewportHasZoom),
  sv: () => (viewportHasPan)
});


},
567(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const VIEWPORT_ELEMENT = 'viewport-element';
const CANVAS_CSS_CLASS = 'cornerstone-canvas';
const EPSILON = 1e-4;
let canvasCreator;
function createCanvas(element, width = 512, height = 512) {
    const canvas = canvasCreator
        ? canvasCreator(width, height)
        : document.createElement('canvas');
    if (!element) {
        return canvas;
    }
    canvas.style.position = 'absolute';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.imageRendering = 'pixelated';
    canvas.classList.add(CANVAS_CSS_CLASS);
    element.appendChild(canvas);
    return canvas;
}
function createViewportElement(element) {
    const div = document.createElement('div');
    div.style.position = 'relative';
    div.style.width = '100%';
    div.style.height = '100%';
    div.style.overflow = 'hidden';
    div.classList.add(VIEWPORT_ELEMENT);
    element.appendChild(div);
    return div;
}
function setCanvasCreator(canvasCreatorArg) {
    canvasCreator = canvasCreatorArg;
}
function updateCanvasSizeAndAspectRatio(canvas, extentOrOffscreen) {
    if (extentOrOffscreen === undefined) {
        const devicePixelRatio = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        const w = Math.round(rect.width * devicePixelRatio);
        const h = Math.round(rect.height * devicePixelRatio);
        if (w > 0 && h > 0) {
            canvas.width = w;
            canvas.height = h;
            canvas.style.aspectRatio = `${w} / ${h}`;
        }
        return undefined;
    }
    const { width: targetW, height: targetH } = extentOrOffscreen;
    if (targetW < 1 || targetH < 1) {
        return false;
    }
    const needsUpdate = canvas.width !== targetW || canvas.height !== targetH;
    if (needsUpdate) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.style.aspectRatio = `${targetW} / ${targetH}`;
        return true;
    }
    return false;
}
function getOrCreateCanvas(element) {
    const canvasSelector = `canvas.${CANVAS_CSS_CLASS}`;
    const viewportElement = `div.${VIEWPORT_ELEMENT}`;
    const internalDiv = element.querySelector(viewportElement) || createViewportElement(element);
    const existingCanvas = internalDiv.querySelector(canvasSelector);
    if (existingCanvas) {
        return existingCanvas;
    }
    const canvas = createCanvas(internalDiv);
    const rect = internalDiv.getBoundingClientRect();
    const devicePixelRatio = window.devicePixelRatio || 1;
    const width = Math.ceil(rect.width * devicePixelRatio);
    const height = Math.ceil(rect.height * devicePixelRatio);
    if (width > 0 && height > 0) {
        canvas.width = width;
        canvas.height = height;
        canvas.style.aspectRatio = `${width} / ${height}`;
    }
    return canvas;
}
/* export default */ __webpack_exports__.Ay = (getOrCreateCanvas);

__webpack_require__.d(__webpack_exports__, {
  Nw: () => (createCanvas),
  oI: () => (getOrCreateCanvas),
  zV: () => (updateCanvasSizeAndAspectRatio)
});


},
51897(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _supportsVolumeCompatibilityApi_js__rspack_import_0 = __webpack_require__(84138);

async function setVolumesForViewports(renderingEngine, volumeInputs, viewportIds, immediateRender = false, suppressEvents = false) {
    const compatibleViewports = viewportIds.map((viewportId) => {
        const viewport = renderingEngine.getViewport(viewportId);
        if (!viewport) {
            throw new Error(`Viewport with Id ${viewportId} does not exist`);
        }
        if (!(0,_supportsVolumeCompatibilityApi_js__rspack_import_0/* ["default"] */.A)(viewport)) {
            throw new Error('setVolumesForViewports only supports viewports that implement setVolumes');
        }
        return viewport;
    });
    await Promise.all(compatibleViewports.map((viewport) => viewport.setVolumes(volumeInputs, immediateRender, suppressEvents)));
    return;
}
/* export default */ __webpack_exports__.A = (setVolumesForViewports);


},
84138(__unused_rspack___webpack_module__, __webpack_exports__) {
function isVolumeCompatible(viewport) {
    return Boolean(viewport &&
        typeof viewport.setVolumes ===
            'function' &&
        typeof viewport.addVolumes === 'function');
}
/* export default */ __webpack_exports__.A = (isVolumeCompatible);


},
21077(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Jk: () => (/* binding */ beginVolume3DInteraction),
  pg: () => (/* binding */ endVolume3DInteraction),
  WG: () => (/* binding */ getVolume3DInteractivePresentSize),
  YP: () => (/* binding */ isVolume3DFrameTimed),
  DH: () => (/* binding */ peekVolume3DInteractivePresentSize),
  c5: () => (/* binding */ recordVolume3DPresent),
  cE: () => (/* binding */ unregisterVolume3DTargetFps)
});

// UNUSED EXPORTS: VOLUME_3D_DEFAULT_INTERACTIVE_SAMPLE_DISTANCE_FACTOR, VOLUME_3D_DEFAULT_TARGET_FPS, VOLUME_3D_MAX_TARGET_FPS, VOLUME_3D_MIN_TARGET_FPS, getVolume3DTargetFps, getVolume3DTargetFpsEnabled, getVolume3DTargetFpsSnapshot, resolveFixedSampleDistanceFactor, setVolume3DTargetFps, setVolume3DTargetFpsEnabled

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/getEnabledElement.js
var getEnabledElement = __webpack_require__(22046);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/init.js + 1 modules
var init = __webpack_require__(90934);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/ViewportType.js
var ViewportType = __webpack_require__(32168);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/RenderingEngineModeEnum.js
var RenderingEngineModeEnum = __webpack_require__(21280);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/clamp.js
var clamp = __webpack_require__(20637);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/RenderingEngine/helpers/fpsBudgetController.js

const VOLUME_3D_DEFAULT_TARGET_FPS = 20;
const VOLUME_3D_MIN_TARGET_FPS = 1;
const VOLUME_3D_MAX_TARGET_FPS = 60;
const HARD_MIN_BUDGET_PX = 10_000;
const FPS_EMA_ALPHA = 0.3;
const FPS_DEADBAND = 0.12;
const BUDGET_SHRINK_NEAR = 0.85;
const BUDGET_GROW_NEAR = 1.05;
const BUDGET_SHRINK_FAR = 0.55;
const BUDGET_GROW_FAR = 2;
const BUDGET_SHRINK_AGGRESSIVE = 0.35;
const BIG_SHRINK_RATIO = 0.18;
const MIN_ADAPTIVE_STEPS = 64;
const STEPS_ONLY_UNTIL = 0.55;
const AGGRESSIVE_START_BUDGET_FRAC = 0.4;
function fpsBudgetController_normalizeTargetFps(value) {
    const fps = Number(value);
    if (!Number.isFinite(fps) || fps <= 0) {
        return VOLUME_3D_DEFAULT_TARGET_FPS;
    }
    return (0,clamp/* ["default"] */.A)(Math.round(fps), VOLUME_3D_MIN_TARGET_FPS, VOLUME_3D_MAX_TARGET_FPS);
}
function resolveTargetedLod(profile, nativePixels, pixelBudget) {
    const maxScale = profile.maximumScale ?? 1;
    const minScale = profile.minimumScale;
    const pixelsAtMax = Math.max(1, nativePixels * maxScale * maxScale);
    const budget = Math.max(HARD_MIN_BUDGET_PX, Number(pixelBudget) || 0);
    const fullSteps = profile.steps;
    const q = Math.min(1, budget / pixelsAtMax);
    if (q >= 1) {
        return {
            scale: maxScale,
            steps: fullSteps,
            budgetPx: budget,
        };
    }
    if (q >= STEPS_ONLY_UNTIL) {
        const steps = (0,clamp/* ["default"] */.A)(Math.round(fullSteps * q), Math.max(MIN_ADAPTIVE_STEPS, Math.round(fullSteps * STEPS_ONLY_UNTIL)), fullSteps);
        return { scale: maxScale, steps, budgetPx: budget };
    }
    const t = q / STEPS_ONLY_UNTIL;
    const stepsAtBlend = Math.max(MIN_ADAPTIVE_STEPS, Math.round(fullSteps * STEPS_ONLY_UNTIL));
    const scale = minScale + (maxScale - minScale) * t;
    const steps = (0,clamp/* ["default"] */.A)(Math.round(MIN_ADAPTIVE_STEPS + (stepsAtBlend - MIN_ADAPTIVE_STEPS) * t), MIN_ADAPTIVE_STEPS, stepsAtBlend);
    return {
        scale: (0,clamp/* ["default"] */.A)(scale, minScale, maxScale),
        steps,
        budgetPx: budget,
    };
}
function createFpsBudget({ targetMs, minPx, maxPx, startPx, }) {
    return {
        targetMs: Math.max(4, Number(targetMs) || 33),
        minPx: Math.max(HARD_MIN_BUDGET_PX, Number(minPx) || HARD_MIN_BUDGET_PX),
        maxPx: Math.max(HARD_MIN_BUDGET_PX, Number(maxPx) || HARD_MIN_BUDGET_PX),
        budgetPx: Math.max(HARD_MIN_BUDGET_PX, Number(startPx) || HARD_MIN_BUDGET_PX),
        update(measuredMs, { allowGrow = true, aggressive = false } = {}) {
            const result = {
                changed: false,
                settled: false,
                shrunk: false,
                bigShrink: false,
            };
            if (!(measuredMs > 0) || !Number.isFinite(measuredMs)) {
                return result;
            }
            this.minPx = Math.max(this.minPx, HARD_MIN_BUDGET_PX);
            const adj = this.targetMs / measuredMs;
            if (adj >= 1 - FPS_DEADBAND && adj <= 1 + FPS_DEADBAND) {
                result.settled = true;
                return result;
            }
            if (adj > 1 && !allowGrow) {
                return result;
            }
            const shrinkFar = aggressive
                ? BUDGET_SHRINK_AGGRESSIVE
                : BUDGET_SHRINK_FAR;
            const shrinkNear = aggressive
                ? Math.min(BUDGET_SHRINK_NEAR, 0.7)
                : BUDGET_SHRINK_NEAR;
            const growFar = aggressive ? 1.02 : BUDGET_GROW_FAR;
            const growNear = aggressive ? 1.02 : BUDGET_GROW_NEAR;
            const limited = adj < 0.65 || adj > 1.5
                ? (0,clamp/* ["default"] */.A)(adj, shrinkFar, growFar)
                : (0,clamp/* ["default"] */.A)(adj, shrinkNear, growNear);
            const previous = this.budgetPx;
            const next = (0,clamp/* ["default"] */.A)(previous * limited, this.minPx, this.maxPx);
            if (Math.abs(next - previous) < previous * 0.02) {
                return result;
            }
            this.budgetPx = next;
            result.changed = true;
            result.shrunk = next < previous;
            result.bigShrink =
                result.shrunk && (previous - next) / previous >= BIG_SHRINK_RATIO;
            return result;
        },
    };
}
function updateEmaMs(previousEmaMs, dt) {
    if (!(previousEmaMs > 0)) {
        return dt;
    }
    return (1 - FPS_EMA_ALPHA) * previousEmaMs + FPS_EMA_ALPHA * dt;
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/RenderingEngine/helpers/volume3DTargetFps.js







const VOLUME_3D_DEFAULT_INTERACTIVE_SAMPLE_DISTANCE_FACTOR = 2;
const BUDGET_UPDATE_INTERVAL_MS = 500;
const RESUME_SHRINK_ONLY_FRAMES = 4;
const BUDGET_HOLD_AFTER_SHRINK = 2;
const AGGRESSIVE_WINDOW_MS = 2000;
const INTERACTIVE_FULL_STEPS = 136;
const INTERACTIVE_MIN_SCALE = 0.35;
const entries = new WeakMap();
const interactiveProfile = {
    minimumScale: INTERACTIVE_MIN_SCALE,
    maximumScale: 1,
    steps: INTERACTIVE_FULL_STEPS,
};
function isLegacyVolume3DViewport(viewport) {
    return viewport?.type === ViewportType/* ["default"].VOLUME_3D */.A.VOLUME_3D;
}
function resolveViewport(viewportId, renderingEngineId) {
    const enabledElement = renderingEngineId
        ? getEnabledElementByIds(viewportId, renderingEngineId)
        : getEnabledElementByViewportId(viewportId);
    const viewport = enabledElement?.viewport;
    return isLegacyVolume3DViewport(viewport) ? viewport : undefined;
}
function getConfiguredTargetFps() {
    return fpsBudgetController_normalizeTargetFps((0,init/* .getConfiguration */.D0)().rendering?.volumeRendering?.interactiveTargetFps);
}
function resolveTargetFps(entry) {
    return entry.targetFpsOverride ?? getConfiguredTargetFps();
}
function syncTargetFps(entry) {
    const fps = resolveTargetFps(entry);
    if (fps === entry.appliedTargetFps) {
        return;
    }
    entry.appliedTargetFps = fps;
    entry.fpsBudget.targetMs = 1000 / fps;
    rearmLearning(entry);
}
function nativePixelsOf(viewport) {
    return Math.max(1, (viewport.sWidth || 1) * (viewport.sHeight || 1));
}
function ensureEntry(viewport) {
    if (!isLegacyVolume3DViewport(viewport)) {
        return undefined;
    }
    const existing = entries.get(viewport);
    if (existing) {
        return existing;
    }
    const maxPx = nativePixelsOf(viewport);
    const minPx = (/* inlined export .HARD_MIN_BUDGET_PX */10000);
    const startPx = Math.max(minPx, Math.round(maxPx * (/* inlined export .AGGRESSIVE_START_BUDGET_FRAC */0.4)));
    const targetFps = getConfiguredTargetFps();
    const entry = {
        targetFpsOverride: undefined,
        appliedTargetFps: targetFps,
        enabled: true,
        interacting: false,
        fpsBudget: createFpsBudget({
            targetMs: 1000 / targetFps,
            minPx,
            maxPx,
            startPx,
        }),
        emaMs: 0,
        timedFrame: false,
        lastBudgetUpdateAtMs: 0,
        samplesSinceUpdate: 0,
        dragFrameCount: 0,
        budgetHoldFrames: 0,
        lastGoodBudgetPx: 0,
        aggressiveUntilMs: 0,
        skipNextSample: false,
        lastUpdateSettled: false,
        baselineMappers: [],
        lastLod: {
            scale: 1,
            steps: INTERACTIVE_FULL_STEPS,
            budgetPx: startPx,
        },
        lastPresentSize: null,
    };
    entries.set(viewport, entry);
    return entry;
}
function syncBudgetLimits(entry, viewport) {
    const budget = entry.fpsBudget;
    budget.maxPx = Math.max((/* inlined export .HARD_MIN_BUDGET_PX */10000), nativePixelsOf(viewport));
    budget.minPx = (/* inlined export .HARD_MIN_BUDGET_PX */10000);
    budget.budgetPx = (0,clamp/* ["default"] */.A)(budget.budgetPx, budget.minPx, budget.maxPx);
    if (entry.lastGoodBudgetPx > 0) {
        entry.lastGoodBudgetPx = (0,clamp/* ["default"] */.A)(entry.lastGoodBudgetPx, budget.minPx, budget.maxPx);
    }
}
function getSampleDistanceMappers(viewport) {
    const actors = viewport.getActors?.() ?? [];
    const mappers = [];
    for (const actorEntry of actors) {
        const actor = actorEntry?.actor;
        const mapper = actor?.getMapper?.();
        if (mapper?.getSampleDistance && mapper?.setSampleDistance) {
            mappers.push(mapper);
        }
    }
    return mappers;
}
function resolveSampleDistance(entry, viewport) {
    const mapper = entry.baselineMappers[0]?.mapper ?? getSampleDistanceMappers(viewport)[0];
    const distance = mapper?.getSampleDistance?.();
    return Number.isFinite(distance) && distance > 0 ? distance : 0;
}
function resolveFixedSampleDistanceFactor(sampleDistanceFactor) {
    const factor = Number(sampleDistanceFactor);
    if (Number.isFinite(factor) && factor > 0) {
        return factor;
    }
    return VOLUME_3D_DEFAULT_INTERACTIVE_SAMPLE_DISTANCE_FACTOR;
}
function setSampleDistanceFactor(entry, factor) {
    for (const { mapper, baselineSampleDistance } of entry.baselineMappers) {
        mapper.setSampleDistance?.(baselineSampleDistance * factor);
    }
}
function setShaderReplacements(mapper, update) {
    const properties = mapper.getViewSpecificProperties?.();
    if (!properties) {
        return;
    }
    const openGL = properties.OpenGL ?? {};
    properties.OpenGL = {
        ...openGL,
        ShaderReplacements: update(openGL.ShaderReplacements ?? []),
    };
}
function pinShaderSampleCount(entry, minimumFactor) {
    for (const item of entry.baselineMappers) {
        const bounds = item.mapper.getInputData?.()?.getBounds?.();
        const distance = item.baselineSampleDistance * Math.min(1, minimumFactor);
        if (!bounds || !(distance > 0)) {
            continue;
        }
        const rayLength = Math.hypot(bounds[1] - bounds[0], bounds[3] - bounds[2], bounds[5] - bounds[4]);
        const pin = {
            shaderType: 'Fragment',
            originalValue: '//VTK::MaximumNumberOfSamples',
            replacementValue: String(Math.ceil(rayLength / distance)),
            replaceFirst: true,
            replaceAll: false,
        };
        item.pin = pin;
        setShaderReplacements(item.mapper, (list) => [...list, pin]);
    }
}
function unpinShaderSampleCount(entry) {
    for (const item of entry.baselineMappers) {
        const { pin } = item;
        if (pin) {
            setShaderReplacements(item.mapper, (list) => list.filter((replacement) => replacement !== pin));
            item.pin = null;
        }
    }
}
function applySampleDistanceForLod(entry, lod) {
    setSampleDistanceFactor(entry, lod.steps > 0 ? INTERACTIVE_FULL_STEPS / lod.steps : 1);
}
function computeLod(entry, viewport) {
    syncBudgetLimits(entry, viewport);
    return resolveTargetedLod(interactiveProfile, nativePixelsOf(viewport), entry.fpsBudget.budgetPx);
}
function rearmLearning(entry) {
    entry.emaMs = 0;
    entry.lastBudgetUpdateAtMs = 0;
    entry.samplesSinceUpdate = 0;
    entry.dragFrameCount = 0;
    entry.budgetHoldFrames = 0;
    entry.lastGoodBudgetPx = 0;
    entry.aggressiveUntilMs = performance.now() + AGGRESSIVE_WINDOW_MS;
    entry.skipNextSample = true;
    entry.lastUpdateSettled = false;
}
function isInteractiveLodAllowed() {
    return Boolean((0,init/* .getLossyDownsampling */.GR)().interactive);
}
function isTargetFpsEngine() {
    return ((0,init/* .getConfiguration */.D0)().rendering?.renderingEngineMode !==
        RenderingEngineModeEnum/* ["default"].Tiled */.A.Tiled);
}
function isTargetFpsPolicyActive(entry) {
    return entry.enabled && isInteractiveLodAllowed() && isTargetFpsEngine();
}
function resolvePhase(entry) {
    if (!entry.interacting) {
        return 'idle';
    }
    if (entry.aggressiveUntilMs > 0 &&
        performance.now() < entry.aggressiveUntilMs) {
        return 'learn';
    }
    if (entry.budgetHoldFrames > 0) {
        return 'hold';
    }
    if (entry.lastUpdateSettled) {
        return 'settled';
    }
    return 'steer';
}
function setVolume3DTargetFps(viewportId, fps, renderingEngineId) {
    const viewport = resolveViewport(viewportId, renderingEngineId);
    const entry = ensureEntry(viewport);
    if (!entry) {
        return false;
    }
    entry.targetFpsOverride =
        fps === undefined ? undefined : normalizeTargetFps(fps);
    syncTargetFps(entry);
    syncBudgetLimits(entry, viewport);
    return true;
}
function getVolume3DTargetFps(viewportId, renderingEngineId) {
    const viewport = resolveViewport(viewportId, renderingEngineId);
    if (!viewport) {
        return undefined;
    }
    const entry = entries.get(viewport);
    return entry ? resolveTargetFps(entry) : getConfiguredTargetFps();
}
function setVolume3DTargetFpsEnabled(viewportId, enabled, renderingEngineId) {
    const viewport = resolveViewport(viewportId, renderingEngineId);
    const entry = ensureEntry(viewport);
    if (!entry) {
        return false;
    }
    const next = Boolean(enabled);
    if (next === entry.enabled) {
        return true;
    }
    if (entry.interacting) {
        endVolume3DInteraction(viewport);
    }
    entry.enabled = next;
    if (next) {
        rearmLearning(entry);
    }
    return true;
}
function getVolume3DTargetFpsEnabled(viewportId, renderingEngineId) {
    const viewport = resolveViewport(viewportId, renderingEngineId);
    if (!viewport) {
        return undefined;
    }
    return entries.get(viewport)?.enabled ?? true;
}
function beginVolume3DInteraction(viewport, options) {
    const entry = ensureEntry(viewport);
    if (!entry) {
        return false;
    }
    if (entry.interacting) {
        return true;
    }
    entry.baselineMappers = getSampleDistanceMappers(viewport).map((mapper) => ({
        mapper,
        baselineSampleDistance: mapper.getSampleDistance(),
        pin: null,
    }));
    if (!entry.baselineMappers.length) {
        return false;
    }
    entry.interacting = true;
    entry.lastPresentSize = null;
    entry.timedFrame = false;
    if (isTargetFpsPolicyActive(entry)) {
        syncTargetFps(entry);
        syncBudgetLimits(entry, viewport);
        if (entry.lastGoodBudgetPx > 0) {
            entry.fpsBudget.budgetPx = Math.min(entry.fpsBudget.budgetPx, entry.lastGoodBudgetPx);
        }
        entry.skipNextSample = true;
        entry.dragFrameCount = 0;
        entry.lastBudgetUpdateAtMs = 0;
        entry.samplesSinceUpdate = 0;
        entry.emaMs = 0;
        entry.lastUpdateSettled = false;
        pinShaderSampleCount(entry, 1);
        entry.lastLod = computeLod(entry, viewport);
        applySampleDistanceForLod(entry, entry.lastLod);
    }
    else {
        const factor = isInteractiveLodAllowed()
            ? resolveFixedSampleDistanceFactor(options?.sampleDistanceFactor)
            : 1;
        pinShaderSampleCount(entry, factor);
        setSampleDistanceFactor(entry, factor);
        entry.lastLod = {
            scale: 1,
            steps: INTERACTIVE_FULL_STEPS,
            budgetPx: entry.fpsBudget.budgetPx,
        };
    }
    return true;
}
function endVolume3DInteraction(viewport) {
    const entry = entries.get(viewport);
    if (!entry?.interacting) {
        return false;
    }
    if (isTargetFpsPolicyActive(entry) &&
        entry.emaMs > 0 &&
        entry.samplesSinceUpdate > 0) {
        const result = entry.fpsBudget.update(entry.emaMs, { allowGrow: true });
        entry.lastUpdateSettled = result.settled;
        if (result.settled) {
            entry.lastGoodBudgetPx = entry.fpsBudget.budgetPx;
        }
    }
    setSampleDistanceFactor(entry, 1);
    unpinShaderSampleCount(entry);
    entry.baselineMappers = [];
    entry.interacting = false;
    entry.skipNextSample = false;
    entry.timedFrame = false;
    entry.lastPresentSize = null;
    entry.lastLod = {
        scale: 1,
        steps: INTERACTIVE_FULL_STEPS,
        budgetPx: entry.fpsBudget.budgetPx,
    };
    return true;
}
function getVolume3DInteractivePresentSize(viewport, sWidth, sHeight) {
    const entry = entries.get(viewport);
    if (!entry?.interacting || !isTargetFpsPolicyActive(entry)) {
        return null;
    }
    entry.timedFrame = true;
    const lod = computeLod(entry, viewport);
    entry.lastLod = lod;
    applySampleDistanceForLod(entry, lod);
    if (!(lod.scale < 0.999)) {
        entry.lastPresentSize = null;
        return null;
    }
    const present = {
        renderWidth: Math.max(1, Math.round(sWidth * lod.scale)),
        renderHeight: Math.max(1, Math.round(sHeight * lod.scale)),
        scale: lod.scale,
    };
    entry.lastPresentSize = present;
    return present;
}
function peekVolume3DInteractivePresentSize(viewport) {
    const entry = entries.get(viewport);
    if (!entry || !isTargetFpsPolicyActive(entry)) {
        return null;
    }
    return entry.lastPresentSize ?? null;
}
function isVolume3DFrameTimed(viewport) {
    const entry = entries.get(viewport);
    return Boolean(entry?.timedFrame && entry.interacting && isTargetFpsPolicyActive(entry));
}
function recordVolume3DPresent(viewport, frameMs) {
    const entry = entries.get(viewport);
    if (!entry?.interacting || !isTargetFpsPolicyActive(entry)) {
        return;
    }
    const timed = entry.timedFrame;
    entry.timedFrame = false;
    const renderMs = frameMs;
    if (!timed || !(renderMs > 0) || !Number.isFinite(renderMs)) {
        return;
    }
    const now = performance.now();
    if (entry.skipNextSample) {
        entry.skipNextSample = false;
        return;
    }
    entry.dragFrameCount += 1;
    entry.samplesSinceUpdate += 1;
    entry.emaMs = updateEmaMs(entry.emaMs, renderMs);
    const aggressive = entry.aggressiveUntilMs > 0 && now < entry.aggressiveUntilMs;
    if (!aggressive && entry.aggressiveUntilMs > 0) {
        entry.aggressiveUntilMs = 0;
    }
    if (entry.budgetHoldFrames > 0 && !aggressive) {
        entry.budgetHoldFrames -= 1;
        return;
    }
    if (!entry.lastBudgetUpdateAtMs) {
        entry.lastBudgetUpdateAtMs = now;
        return;
    }
    if (now - entry.lastBudgetUpdateAtMs < BUDGET_UPDATE_INTERVAL_MS) {
        return;
    }
    entry.lastBudgetUpdateAtMs = now;
    entry.samplesSinceUpdate = 0;
    const allowGrow = !aggressive && entry.dragFrameCount > RESUME_SHRINK_ONLY_FRAMES;
    const result = entry.fpsBudget.update(entry.emaMs, {
        allowGrow,
        aggressive,
    });
    entry.lastUpdateSettled = result.settled;
    if (result.settled) {
        entry.lastGoodBudgetPx = entry.fpsBudget.budgetPx;
        if (aggressive) {
            entry.aggressiveUntilMs = 0;
        }
    }
    if (result.bigShrink && !aggressive) {
        entry.budgetHoldFrames = BUDGET_HOLD_AFTER_SHRINK;
    }
}
function getVolume3DTargetFpsSnapshot(viewportId, renderingEngineId) {
    const viewport = resolveViewport(viewportId, renderingEngineId);
    const entry = viewport && entries.get(viewport);
    if (!entry) {
        return undefined;
    }
    const emaMs = entry.emaMs;
    return {
        enabled: entry.enabled,
        policy: isTargetFpsPolicyActive(entry)
            ? 'targetFps'
            : 'fixedSampleDistance',
        interacting: entry.interacting,
        phase: resolvePhase(entry),
        targetFps: entry.appliedTargetFps,
        targetMs: 1000 / entry.appliedTargetFps,
        emaFps: emaMs > 0 ? 1000 / emaMs : 0,
        emaMs,
        budgetPx: entry.fpsBudget.budgetPx,
        minPx: entry.fpsBudget.minPx,
        maxPx: entry.fpsBudget.maxPx,
        lastGoodBudgetPx: entry.lastGoodBudgetPx,
        scale: entry.lastLod.scale,
        steps: entry.lastLod.steps,
        sampleDistance: resolveSampleDistance(entry, viewport),
        dragFrames: entry.dragFrameCount,
        budgetHoldFrames: entry.budgetHoldFrames,
    };
}
function unregisterVolume3DTargetFps(viewport) {
    const entry = entries.get(viewport);
    if (!entry) {
        return;
    }
    if (entry.interacting) {
        setSampleDistanceFactor(entry, 1);
        unpinShaderSampleCount(entry);
    }
    entries.delete(viewport);
}


},
61048(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cache_js__rspack_import_0 = __webpack_require__(73998);
/* import */ var _classes_ImageVolume_js__rspack_import_1 = __webpack_require__(19564);
/* import */ var _classes_Surface_js__rspack_import_2 = __webpack_require__(34136);
/* import */ var _classes_Mesh_js__rspack_import_3 = __webpack_require__(99931);
/* import */ var _classes_StreamingImageVolume_js__rspack_import_4 = __webpack_require__(40676);
/* import */ var _classes_StreamingDynamicImageVolume_js__rspack_import_5 = __webpack_require__(32855);
/* import */ var _volumeTextureStore_js__rspack_import_6 = __webpack_require__(82340);
/* import */ var _classes_VolumeTextureSet_js__rspack_import_7 = __webpack_require__(97896);










__webpack_require__.d(__webpack_exports__, {
  QV: () => (/* reexport safe */ _classes_ImageVolume_js__rspack_import_1.Ay)
});


},
85387(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);

const CalibrationTypes = _cornerstonejs_metadata__rspack_import_0.Enums.CalibrationTypes;
/* export default */ __webpack_exports__.A = (_cornerstonejs_metadata__rspack_import_0.Enums.CalibrationTypes);


},
90934(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  lk: () => (/* binding */ canRenderFloatTextures),
  up: () => (/* binding */ getCanUseNorm16Texture),
  D0: () => (/* binding */ getConfiguration),
  cz: () => (/* binding */ getEffectiveRenderBackend),
  GR: () => (/* binding */ getLossyDownsampling),
  LH: () => (/* binding */ getShouldUseCPURendering),
  xu: () => (/* binding */ getUseGenericViewport),
  G_: () => (/* binding */ getWebWorkerManager),
  Dh: () => (/* binding */ isCornerstoneInitialized),
  a: () => (/* binding */ peerImport)
});

// UNUSED EXPORTS: getRenderBackend, init, resetInitialization, resetUseCPURendering, resolveAutoRenderBackend, setConfiguration, setLossyDownsampling, setPreferSizeOverAccuracy, setRenderBackend, setUseCPURendering

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/RenderingEngine/getRenderingEngine.js
var getRenderingEngine = __webpack_require__(2448);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/deepMerge.js
var utilities_deepMerge = __webpack_require__(23964);
// EXTERNAL MODULE: ../../node_modules/comlink/dist/esm/comlink.mjs
var comlink = __webpack_require__(47695);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/index.js
var enums = __webpack_require__(71088);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/requestPool/requestPoolManager.js
var requestPoolManager = __webpack_require__(64583);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/logger.js
var logger = __webpack_require__(34040);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/webWorkerManager/webWorkerManager.js




const registrationLog = logger.coreLog.getLogger('webWorkerManager', 'webWorkerManager');
class CentralizedWorkerManager {
    constructor() {
        this.workerRegistry = {};
        this.workerPoolManager = new requestPoolManager/* .RequestPoolManager */.R('webworker');
    }
    registerWorker(workerName, workerFn, options = {}) {
        const { maxWorkerInstances = 1, overwrite = false, autoTerminateOnIdle = {
            enabled: false,
            idleTimeThreshold: 3000,
        }, } = options;
        if (this.workerRegistry[workerName] && !overwrite) {
            registrationLog.warn(`Worker type '${workerName}' is already registered...`);
            return;
        }
        if (overwrite && this.workerRegistry[workerName]?.idleCheckIntervalId) {
            clearInterval(this.workerRegistry[workerName].idleCheckIntervalId);
        }
        const workerProperties = {
            workerFn: null,
            instances: [],
            loadCounters: [],
            lastActiveTime: [],
            nativeWorkers: [],
            autoTerminateOnIdle: autoTerminateOnIdle.enabled,
            idleCheckIntervalId: null,
            idleTimeThreshold: autoTerminateOnIdle.idleTimeThreshold,
        };
        workerProperties.loadCounters = Array(maxWorkerInstances).fill(0);
        workerProperties.lastActiveTime = Array(maxWorkerInstances).fill(null);
        for (let i = 0; i < maxWorkerInstances; i++) {
            const worker = workerFn();
            workerProperties.instances.push(comlink/* .wrap */.LV(worker));
            workerProperties.nativeWorkers.push(worker);
            workerProperties.workerFn = workerFn;
        }
        this.workerRegistry[workerName] = workerProperties;
    }
    getNextWorkerAPI(workerName) {
        const workerProperties = this.workerRegistry[workerName];
        if (!workerProperties) {
            registrationLog.error(`Worker type '${workerName}' is not registered.`);
            return null;
        }
        const workerInstances = workerProperties.instances.filter((instance) => instance !== null);
        let minLoadIndex = 0;
        let minLoadValue = workerProperties.loadCounters[0] || 0;
        for (let i = 1; i < workerInstances.length; i++) {
            const currentLoadValue = workerProperties.loadCounters[i] || 0;
            if (currentLoadValue < minLoadValue) {
                minLoadIndex = i;
                minLoadValue = currentLoadValue;
            }
        }
        if (workerProperties.instances[minLoadIndex] === null) {
            const worker = workerProperties.workerFn();
            workerProperties.instances[minLoadIndex] = comlink/* .wrap */.LV(worker);
            workerProperties.nativeWorkers[minLoadIndex] = worker;
        }
        workerProperties.loadCounters[minLoadIndex] += 1;
        return {
            api: workerProperties.instances[minLoadIndex],
            index: minLoadIndex,
        };
    }
    executeTask(workerName, methodName, args = {}, { requestType = enums.RequestType.Compute, priority = 0, options = {}, callbacks = [], } = {}) {
        return new Promise((resolve, reject) => {
            const requestFn = async () => {
                const { api, index } = this.getNextWorkerAPI(workerName);
                if (!api) {
                    const error = new Error(`No available worker instance for '${workerName}'`);
                    registrationLog.error(error);
                    reject(error);
                    return;
                }
                try {
                    let finalCallbacks = [];
                    if (callbacks.length) {
                        finalCallbacks = callbacks.map((cb) => {
                            return comlink/* .proxy */.BX(cb);
                        });
                    }
                    const workerProperties = this.workerRegistry[workerName];
                    workerProperties.processing = true;
                    const results = await api[methodName](args, ...finalCallbacks);
                    workerProperties.processing = false;
                    workerProperties.lastActiveTime[index] = Date.now();
                    if (workerProperties.autoTerminateOnIdle &&
                        !workerProperties.idleCheckIntervalId &&
                        workerProperties.idleTimeThreshold) {
                        workerProperties.idleCheckIntervalId = setInterval(() => {
                            this.terminateIdleWorkers(workerName, workerProperties.idleTimeThreshold);
                        }, workerProperties.idleTimeThreshold);
                    }
                    resolve(results);
                }
                catch (err) {
                    registrationLog.error(`Error executing method '${methodName}' on worker '${workerName}':`, err);
                    reject(err);
                }
                finally {
                    this.workerRegistry[workerName].loadCounters[index]--;
                }
            };
            this.workerPoolManager.addRequest(requestFn, requestType, options, priority);
        });
    }
    terminateIdleWorkers(workerName, idleTimeThreshold) {
        const workerProperties = this.workerRegistry[workerName];
        if (workerProperties.processing) {
            return;
        }
        const now = Date.now();
        workerProperties.instances.forEach((_, index) => {
            const lastActiveTime = workerProperties.lastActiveTime[index];
            const isWorkerActive = lastActiveTime !== null && workerProperties.loadCounters[index] > 0;
            const idleTime = now - lastActiveTime;
            if (!isWorkerActive && idleTime > idleTimeThreshold) {
                this.terminateWorkerInstance(workerName, index);
            }
        });
    }
    terminate(workerName) {
        const workerProperties = this.workerRegistry[workerName];
        if (!workerProperties) {
            registrationLog.error(`Worker type '${workerName}' is not registered.`);
            return;
        }
        workerProperties.instances.forEach((_, index) => {
            this.terminateWorkerInstance(workerName, index);
        });
    }
    terminateWorkerInstance(workerName, index) {
        const workerProperties = this.workerRegistry[workerName];
        const workerInstance = workerProperties.instances[index];
        if (workerInstance !== null) {
            workerInstance[comlink/* .releaseProxy */.A2]();
            workerProperties.nativeWorkers[index].terminate();
            workerProperties.instances[index] = null;
            workerProperties.lastActiveTime[index] = null;
        }
    }
}
/* export default */ var webWorkerManager = (CentralizedWorkerManager);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/renderingCapabilities.js + 1 modules
var renderingCapabilities = __webpack_require__(91302);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/webglAvailability.js
var webglAvailability = __webpack_require__(88856);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/triggerEvent.js
var utilities_triggerEvent = __webpack_require__(84444);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/eventTarget.js
var esm_eventTarget = __webpack_require__(45340);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/RenderingEngine/helpers/renderBackendRegistry.js
var renderBackendRegistry = __webpack_require__(92117);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/init.js

let csRenderInitialized = false;









const log = logger.coreLog.getLogger('init');
const defaultConfig = {
    isMobile: false,
    dangerouslyDisableFidelityIndicator: false,
    rendering: {
        useCPURendering: false,
        preferSizeOverAccuracy: false,
        useLegacyCameraFOV: false,
        strictZSpacingForVolumeViewport: true,
        sliceStepMeasure: 'l2',
        renderingEngineMode: enums.RenderingEngineModeEnum.ContextPool,
        webGlContextCount: 7,
        planar: {
            renderBackend: enums.RenderBackends.Auto,
            cpuVolume: {
                useViewportSamplingForLinear: true,
                volumeModifiedThrottleMs: 5000,
            },
        },
        volumeRendering: {
            sampleDistanceMultiplier: 1,
        },
        lossyDownsampling: {
            final: false,
            interactive: true,
            interleavedLoading: true,
        },
    },
    segmentation: {
        labelmapVoxelRepresentation: enums.VoxelManagerEnum.Volume,
    },
    debug: {
        statsOverlay: false,
        fidelityIndicatorDebug: false,
    },
    peerImport: (moduleId) => null,
};
let config = {
    ...defaultConfig,
    rendering: { ...defaultConfig.rendering },
    segmentation: { ...defaultConfig.segmentation },
};
(0,renderingCapabilities/* .setMaxTextureEdgeReader */.wL)(() => config.rendering?.autoGpuSettings?.maxTextureEdge);
let init_webWorkerManager = null;
function _hasNorm16TextureSupport() {
    const capabilities = (0,renderingCapabilities/* .getRenderingCapabilities */.BV)();
    return capabilities.norm16 && capabilities.norm16Linear;
}
function isIOS() {
    if (/iPad|iPhone|iPod/.test(navigator.platform)) {
        return true;
    }
    else {
        return (navigator.maxTouchPoints &&
            navigator.maxTouchPoints > 2 &&
            navigator.platform.includes('MacIntel'));
    }
}
function init(configuration = config) {
    if (csRenderInitialized) {
        return csRenderInitialized;
    }
    config = deepMerge(defaultConfig, configuration);
    if (config.isMobile) {
        config.rendering.webGlContextCount = 1;
    }
    if (isIOS()) {
        if (configuration.rendering?.preferSizeOverAccuracy) {
            config.rendering.preferSizeOverAccuracy = true;
        }
        else if (!_hasNorm16TextureSupport()) {
            log.info('norm16 texture not supported, you can turn on the preferSizeOverAccuracy flag to use native data type, but be aware of the inaccuracy of the rendering in high bits');
        }
    }
    const capabilities = getRenderingCapabilities();
    if (capabilities.webglBlocked) {
        whenWebGLAvailable().then(() => {
            if (!getRenderingCapabilities().webgl) {
                log.info('CornerstoneRender: no GPU after the wait for WebGL, using CPU rendering');
                setUseCPURendering(true);
            }
        });
    }
    if (!capabilities.webgl) {
        log.info('CornerstoneRender: GPU not detected, using CPU rendering');
        config.rendering.useCPURendering = true;
    }
    else {
        log.info('CornerstoneRender: using GPU rendering');
        if (capabilities.softwareRasterizer) {
            log.info(`CornerstoneRender: software rasterizer detected (${capabilities.renderer}), GPU rendering may be slow`);
        }
    }
    csRenderInitialized = true;
    if (!init_webWorkerManager) {
        init_webWorkerManager = new CentralizedWebWorkerManager();
    }
    return csRenderInitialized;
}
function getCanUseNorm16Texture() {
    return _hasNorm16TextureSupport();
}
function getRenderBackend() {
    return config.rendering.planar?.renderBackend ?? enums.RenderBackends.Auto;
}
function resolveAutoRenderBackend() {
    return config.rendering.useCPURendering
        ? enums.RenderBackends.CPU
        : enums.RenderBackends.GPU;
}
const warnedUnregisteredBackends = new Set();
function getEffectiveRenderBackend(override) {
    const backend = override ?? getRenderBackend();
    if (backend !== enums.RenderBackends.Auto) {
        if ((0,renderBackendRegistry/* .isRegisteredRenderBackend */.FF)(backend)) {
            return backend;
        }
        if (!warnedUnregisteredBackends.has(backend)) {
            warnedUnregisteredBackends.add(backend);
            log.warn(`[getEffectiveRenderBackend] Unregistered render backend "${backend}"; ` +
                `falling back to 'auto'. Register custom backends with registerRenderBackend().`);
        }
    }
    return resolveAutoRenderBackend();
}
function setRenderBackend(backend, reason) {
    if (backend !== RenderBackends.Auto && !isRegisteredRenderBackend(backend)) {
        throw new Error(`[setRenderBackend] Invalid render backend: ${String(backend)}. ` +
            `Register custom backends with registerRenderBackend() before selecting them.`);
    }
    const previous = getRenderBackend();
    if (previous === backend) {
        return;
    }
    config.rendering.planar = {
        ...config.rendering.planar,
        renderBackend: backend,
    };
    _updateRenderingPipelinesForAllViewports();
    triggerEvent(eventTarget, Events.RENDER_BACKEND_CHANGED, {
        previous,
        current: backend,
        effectiveBackend: getEffectiveRenderBackend(),
        reason,
    });
}
function setUseCPURendering(status, updateViewports = true) {
    const previousEffective = getEffectiveRenderBackend();
    config.rendering.useCPURendering = status;
    csRenderInitialized = true;
    if (updateViewports) {
        _updateRenderingPipelinesForAllViewports();
    }
    _notifyEffectiveBackendChange(previousEffective, 'setUseCPURendering');
}
function setPreferSizeOverAccuracy(status) {
    config.rendering.preferSizeOverAccuracy = status;
    csRenderInitialized = true;
    _updateRenderingPipelinesForAllViewports();
}
function canRenderFloatTextures() {
    const capabilities = (0,renderingCapabilities/* .getRenderingCapabilities */.BV)();
    if (capabilities.webgl) {
        return capabilities.floatLinear;
    }
    return !isIOS();
}
function resetUseCPURendering() {
    const previousEffective = getEffectiveRenderBackend();
    config.rendering.useCPURendering = !getRenderingCapabilities().webgl;
    _updateRenderingPipelinesForAllViewports();
    _notifyEffectiveBackendChange(previousEffective, 'resetUseCPURendering');
}
function getShouldUseCPURendering() {
    return config.rendering.useCPURendering;
}
function getUseGenericViewport() {
    return config.rendering.useGenericViewport === true;
}
function isCornerstoneInitialized() {
    return csRenderInitialized;
}
function resetInitialization() {
    csRenderInitialized = false;
}
function getConfiguration() {
    return config;
}
function setConfiguration(c) {
    config = c;
    _updateRenderingPipelinesForAllViewports();
}
function _updateRenderingPipelinesForAllViewports() {
    getRenderingEngines().forEach((engine) => {
        engine.getViewports().forEach((viewport) => {
            viewport.updateRenderingPipeline?.();
        });
    });
}
function _notifyEffectiveBackendChange(previousEffective, reason) {
    const effectiveBackend = getEffectiveRenderBackend();
    if (previousEffective === effectiveBackend) {
        return;
    }
    triggerEvent(eventTarget, Events.RENDER_BACKEND_CHANGED, {
        previous: previousEffective,
        current: effectiveBackend,
        effectiveBackend,
        reason,
    });
}
function getWebWorkerManager() {
    if (!init_webWorkerManager) {
        init_webWorkerManager = new webWorkerManager();
    }
    return init_webWorkerManager;
}
function getLossyDownsampling() {
    return {
        ...defaultConfig.rendering
            .lossyDownsampling,
        ...config.rendering?.lossyDownsampling,
    };
}
function setLossyDownsampling(change) {
    config.rendering = {
        ...config.rendering,
        lossyDownsampling: { ...getLossyDownsampling(), ...change },
    };
    triggerEvent(eventTarget, Events.VOLUME_TEXTURE_LIMITS_CHANGED);
}
async function peerImport(moduleId) {
    return config.peerImport(moduleId);
}



},
52284(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);

const { addProvider, removeProvider, removeAllProviders, getMetaData, getTyped, get, getNormalized, toUpperCamelTag, toLowerCamelTag, } = _cornerstonejs_metadata__rspack_import_0.metaData;

__webpack_require__.d(__webpack_exports__, {
}, {
  addProvider: addProvider,
  get: get,
  getMetaData: getMetaData,
  getNormalized: getNormalized,
  getTyped: getTyped,
  removeAllProviders: removeAllProviders,
  removeProvider: removeProvider,
  toLowerCamelTag: toLowerCamelTag,
  toUpperCamelTag: toUpperCamelTag
});


},
71813(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
function componentToHex(c) {
    const hex = c.toString(16);
    return hex.length == 1 ? '0' + hex : hex;
}
function rgbToHex(r, g, b) {
    return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b);
}
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
        }
        : null;
}


__webpack_require__.d(__webpack_exports__, {
  hexToRgb: () => (hexToRgb),
  rgbToHex: () => (rgbToHex)
});


},
21155(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0 = __webpack_require__(20424);
/* import */ var _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_1 = __webpack_require__(1282);
/* import */ var _kitware_vtk_js_Common_DataModel_PiecewiseFunction_js__rspack_import_2 = __webpack_require__(25837);
/* import */ var _isEqual_js__rspack_import_3 = __webpack_require__(3886);
/* import */ var _actorCheck_js__rspack_import_4 = __webpack_require__(34455);





const opacitySpecByActor = new WeakMap();
function getOpacitySpec(volumeActor) {
    const stored = opacitySpecByActor.get(volumeActor);
    if (stored) {
        return stored;
    }
    return {
        overall: getMaxOpacity(volumeActor),
        threshold: getThresholdValue(volumeActor),
    };
}
const _colormaps = new Map();
function normalizeColormapName(name) {
    return name?.trim().toLowerCase();
}
function registerColormap(colormap) {
    colormap.name = colormap.name || colormap.Name;
    _colormaps.set(colormap.name, colormap);
}
function getColormap(name) {
    return _colormaps.get(name);
}
function getColormapNames() {
    return Array.from(_colormaps.keys());
}
function findRegisteredColormap(name) {
    const exactMatch = getColormap(name);
    if (exactMatch) {
        return exactMatch;
    }
    const normalizedName = normalizeColormapName(name);
    if (!normalizedName) {
        return;
    }
    for (const [registeredName, registeredColormap] of _colormaps.entries()) {
        if (normalizeColormapName(registeredName) === normalizedName ||
            normalizeColormapName(registeredColormap.Name) === normalizedName) {
            return registeredColormap;
        }
    }
}
function findVTKColormap(name) {
    const exactMatch = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].getPresetByName */.A.getPresetByName(name);
    if (exactMatch) {
        return exactMatch;
    }
    const normalizedName = normalizeColormapName(name);
    if (!normalizedName) {
        return;
    }
    const matchedPresetName = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].rgbPresetNames.find */.A.rgbPresetNames.find((presetName) => normalizeColormapName(presetName) === normalizedName);
    return matchedPresetName
        ? _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].getPresetByName */.A.getPresetByName(matchedPresetName)
        : undefined;
}
function resolveColormap(name) {
    if (!name?.trim()) {
        return;
    }
    return findRegisteredColormap(name) || findVTKColormap(name);
}
function findMatchingColormap(rgbPoints, actor) {
    const colormapsVTK = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].rgbPresetNames.map */.A.rgbPresetNames.map((presetName) => _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].getPresetByName */.A.getPresetByName(presetName));
    const colormapsCS3D = getColormapNames().map((colormapName) => getColormap(colormapName));
    const colormaps = colormapsVTK.concat(colormapsCS3D);
    const matchedColormap = colormaps.find((colormap) => {
        const { RGBPoints: presetRGBPoints } = colormap;
        if (presetRGBPoints.length !== rgbPoints.length) {
            return false;
        }
        for (let i = 0; i < presetRGBPoints.length; i += 4) {
            if (!(0,_isEqual_js__rspack_import_3/* ["default"] */.Ay)(presetRGBPoints.slice(i + 1, i + 4), rgbPoints.slice(i + 1, i + 4))) {
                return false;
            }
        }
        return true;
    });
    if (!matchedColormap) {
        return null;
    }
    const opacity = [];
    if ((0,_actorCheck_js__rspack_import_4/* .actorIsA */.N)(actor, 'vtkVolume') || (0,_actorCheck_js__rspack_import_4/* .actorIsA */.N)(actor, 'vtkImageSlice')) {
        const opacityPoints = actor
            .getProperty()
            ?.getScalarOpacity?.(0)
            ?.getDataPointer?.();
        if (!opacityPoints) {
            return {
                name: matchedColormap.Name,
            };
        }
        for (let i = 0; i < opacityPoints.length; i += 2) {
            opacity.push({
                value: opacityPoints[i],
                opacity: opacityPoints[i + 1],
            });
        }
    }
    const result = {
        name: matchedColormap.Name,
        ...(Array.isArray(opacity) && opacity.length > 0 && { opacity }),
        ...(typeof opacity === 'number' && { opacity }),
    };
    return result;
}
function setColorMapTransferFunctionForVolumeActor(volumeInfo) {
    const { volumeActor, preset, opacity = 0.9, threshold = null, colorRange = [0, 5], } = volumeInfo;
    const mapper = volumeActor.getMapper();
    mapper.setSampleDistance(1.0);
    const cfun = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_1/* ["default"].newInstance */.Ay.newInstance();
    const presetToUse = preset || _kitware_vtk_js_Rendering_Core_ColorTransferFunction_ColorMaps_js__rspack_import_0/* ["default"].getPresetByName */.A.getPresetByName('hsv');
    cfun.applyColorMap(presetToUse);
    cfun.setMappingRange(colorRange[0], colorRange[1]);
    volumeActor.getProperty().setRGBTransferFunction(0, cfun);
    updateOpacityWithThreshold(volumeActor, opacity, threshold);
}
function updateOpacity(volumeActor, newOpacity) {
    const spec = getOpacitySpec(volumeActor);
    applyOpacitySpec(volumeActor, { ...spec, overall: newOpacity });
}
function updateThreshold(volumeActor, newThreshold) {
    const spec = getOpacitySpec(volumeActor);
    applyOpacitySpec(volumeActor, { ...spec, threshold: newThreshold });
}
function updateOpacityMapping(volumeActor, mapping, overall) {
    const spec = getOpacitySpec(volumeActor);
    applyOpacitySpec(volumeActor, {
        ...spec,
        mapping,
        ...(overall !== undefined && { overall }),
    });
}
function getOpacityState(volumeActor) {
    const spec = opacitySpecByActor.get(volumeActor);
    if (spec) {
        return {
            opacity: spec.overall,
            opacityMapping: spec.mapping,
            threshold: spec.threshold ?? null,
        };
    }
    return {
        opacity: getMaxOpacity(volumeActor),
        opacityMapping: undefined,
        threshold: getThresholdValue(volumeActor),
    };
}
function applyOpacitySpec(volumeActor, spec) {
    const overall = spec.overall ?? 1;
    const threshold = spec.threshold ?? null;
    const mapping = spec.mapping;
    opacitySpecByActor.set(volumeActor, { overall, mapping, threshold });
    if (mapping?.length) {
        const ofun = _kitware_vtk_js_Common_DataModel_PiecewiseFunction_js__rspack_import_2/* ["default"].newInstance */.Ay.newInstance();
        const sorted = [...mapping].sort((a, b) => a.value - b.value);
        if (threshold !== null) {
            const span = Math.abs(sorted[sorted.length - 1].value - sorted[0].value) || 1;
            const delta = span * 0.001;
            ofun.addPoint(sorted[0].value, 0);
            ofun.addPoint(threshold - delta, 0);
            sorted.forEach(({ value, opacity }) => {
                if (value >= threshold) {
                    ofun.addPoint(value, opacity * overall);
                }
            });
        }
        else {
            sorted.forEach(({ value, opacity }) => {
                ofun.addPoint(value, opacity * overall);
            });
        }
        volumeActor.getProperty().setScalarOpacity(0, ofun);
        return;
    }
    updateOpacityWithThreshold(volumeActor, overall, threshold);
}
function updateOpacityWithThreshold(volumeActor, opacity, threshold) {
    const meta = volumeActor.getMapper().getInputData().get('voxelManager');
    if (!meta?.voxelManager) {
        throw new Error('No voxel manager was found for the volume actor, or you cannot yet update opacity with a threshold using stacked images');
    }
    const range = meta.voxelManager.getRange();
    const ofun = _kitware_vtk_js_Common_DataModel_PiecewiseFunction_js__rspack_import_2/* ["default"].newInstance */.Ay.newInstance();
    if (threshold !== null) {
        const delta = Math.abs(range[1] - range[0]) * 0.001;
        const thresholdValue = Math.max(range[0], Math.min(range[1], threshold));
        ofun.addPoint(range[0], 0);
        ofun.addPoint(thresholdValue - delta, 0);
        ofun.addPoint(thresholdValue, opacity);
        ofun.addPoint(range[1], opacity);
    }
    else {
        ofun.addPoint(range[0], opacity);
        ofun.addPoint(range[1], opacity);
    }
    volumeActor.getProperty().setScalarOpacity(0, ofun);
}
function getThresholdValue(volumeActor) {
    const opacityFunction = volumeActor.getProperty().getScalarOpacity(0);
    if (!opacityFunction) {
        return null;
    }
    const dataArray = opacityFunction.getDataPointer();
    if (!dataArray || dataArray.length <= 4) {
        return null;
    }
    for (let i = 0; i < dataArray.length - 2; i += 2) {
        const x1 = dataArray[i];
        const y1 = dataArray[i + 1];
        const x2 = dataArray[i + 2];
        const y2 = dataArray[i + 3];
        if (y1 === 0 && y2 > 0) {
            return x2;
        }
    }
    return null;
}
function getMaxOpacity(volumeActor) {
    const opacityFunction = volumeActor.getProperty().getScalarOpacity(0);
    if (!opacityFunction) {
        return 1.0;
    }
    const dataArray = opacityFunction.getDataPointer();
    if (!dataArray || dataArray.length === 0) {
        return 1.0;
    }
    let maxOpacity = 0;
    for (let i = 1; i < dataArray.length; i += 2) {
        if (dataArray[i] > maxOpacity) {
            maxOpacity = dataArray[i];
        }
    }
    return maxOpacity;
}


__webpack_require__.d(__webpack_exports__, {
  findMatchingColormap: () => (findMatchingColormap),
  getColormap: () => (getColormap),
  getColormapNames: () => (getColormapNames),
  getMaxOpacity: () => (getMaxOpacity),
  getOpacityState: () => (getOpacityState),
  getThresholdValue: () => (getThresholdValue),
  registerColormap: () => (registerColormap),
  resolveColormap: () => (resolveColormap),
  setColorMapTransferFunctionForVolumeActor: () => (setColorMapTransferFunctionForVolumeActor),
  updateOpacity: () => (updateOpacity),
  updateOpacityMapping: () => (updateOpacityMapping),
  updateThreshold: () => (updateThreshold)
});


},
97587(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _splitImageIdsBy4DTags_js__rspack_import_0 = __webpack_require__(50863);

function getDynamicVolumeInfo(imageIds) {
    const { imageIdGroups: timePoints, splittingTag } = (0,_splitImageIdsBy4DTags_js__rspack_import_0/* ["default"] */.Ay)(imageIds);
    const isDynamicVolume = timePoints.length > 1;
    return { isDynamicVolume, timePoints, splittingTag };
}
/* export default */ __webpack_exports__.A = (getDynamicVolumeInfo);


},
48392(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _bulkDataFromArray_js__rspack_import_0 = __webpack_require__(61361);
/* import */ var _decodeMultipartRelated_js__rspack_import_1 = __webpack_require__(56799);
/* import */ var _definedAttributesOf_js__rspack_import_2 = __webpack_require__(73813);
/* import */ var _toNumber_js__rspack_import_3 = __webpack_require__(71374);
/* import */ var _isVideoTransferSyntax_js__rspack_import_4 = __webpack_require__(51915);
/* import */ var _imageIdToURI_js__rspack_import_5 = __webpack_require__(95595);
/* import */ var _isEqual_js__rspack_import_6 = __webpack_require__(55332);
/* import */ var _getPixelSpacingInformation_js__rspack_import_7 = __webpack_require__(22159);
/* import */ var _calibratedPixelSpacingMetadataProvider_js__rspack_import_8 = __webpack_require__(43816);
/* import */ var _getNaturalizedField_js__rspack_import_9 = __webpack_require__(52805);
/* import */ var _splitImageIdsBy4DTags_js__rspack_import_10 = __webpack_require__(40569);
/* import */ var _Tags_js__rspack_import_11 = __webpack_require__(35401);
/* import */ var _dicomStream_index_js__rspack_import_12 = __webpack_require__(92017);
/* import */ var _logging_js__rspack_import_13 = __webpack_require__(14921);
/* import */ var _metadataProvider_index_js__rspack_import_14 = __webpack_require__(81830);
/* import */ var _displayset_index_js__rspack_import_15 = __webpack_require__(78766);



















__webpack_require__.d(__webpack_exports__, {
  ECG_AMPLITUDE_INDEX_SIZE: () => (/* reexport safe */ _metadataProvider_index_js__rspack_import_14.ECG_AMPLITUDE_INDEX_SIZE),
  ECG_DEFAULT_MV_PER_UNIT: () => (/* reexport safe */ _metadataProvider_index_js__rspack_import_14.ECG_DEFAULT_MV_PER_UNIT),
  calculateRadiographicPixelSpacing: () => (/* reexport safe */ _getPixelSpacingInformation_js__rspack_import_7.VD),
  calibratedPixelSpacingMetadataProvider: () => (/* reexport safe */ _calibratedPixelSpacingMetadataProvider_js__rspack_import_8.A),
  definedAttributesOf: () => (/* reexport safe */ _definedAttributesOf_js__rspack_import_2.K),
  generateFrameImageId: () => (/* reexport safe */ _splitImageIdsBy4DTags_js__rspack_import_10.Hf),
  getERMF: () => (/* reexport safe */ _getPixelSpacingInformation_js__rspack_import_7.lJ),
  getPixelSpacingInformation: () => (/* reexport safe */ _getPixelSpacingInformation_js__rspack_import_7.Cc),
  handleMultiframe4D: () => (/* reexport safe */ _splitImageIdsBy4DTags_js__rspack_import_10.FM),
  imageIdToURI: () => (/* reexport safe */ _imageIdToURI_js__rspack_import_5.A),
  isVideoTransferSyntax: () => (/* reexport safe */ _isVideoTransferSyntax_js__rspack_import_4.A),
  splitImageIdsBy4DTags: () => (/* reexport safe */ _splitImageIdsBy4DTags_js__rspack_import_10.Ay),
  videoUIDs: () => (/* reexport safe */ _isVideoTransferSyntax_js__rspack_import_4.L)
});


},
98782(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const DEFINED_CURSORS = Symbol('DefinedCursors');
const STANDARD_CURSORS = new Set([
    'alias',
    'all-scroll',
    'auto',
    'cell',
    'col-resize',
    'context-menu',
    'copy',
    'crosshair',
    'default',
    'e-resize',
    'ew-resize',
    'grab',
    'grabbing',
    'help',
    'move',
    'ne-resize',
    'nesw-resize',
    'no-drop',
    'none',
    'not-allowed',
    'n-resize',
    'ns-resize',
    'nw-resize',
    'nwse-resize',
    'pointer',
    'progress',
    'row-resize',
    'se-resize',
    's-resize',
    'sw-resize',
    'text',
    'vertical-text',
    'wait',
    'w-resize',
    'zoom-in',
    'zoom-out',
]);
class MouseCursor {
    constructor(name, fallback) {
        this.name = name + '';
        this.fallback = fallback;
    }
    getName() {
        return this.name + '';
    }
    addFallbackStyleProperty(style) {
        const { fallback } = this;
        if (fallback instanceof MouseCursor) {
            return `${style}, ${fallback.getStyleProperty()}`;
        }
        return style + '';
    }
    getStyleProperty() {
        return this.addFallbackStyleProperty(this.name) + '';
    }
    static getDefinedCursor(name) {
        const definedCursors = getDefinedCursors(MouseCursor, DEFINED_CURSORS);
        let mouseCursor = definedCursors.get(name);
        if (mouseCursor instanceof MouseCursor) {
            return mouseCursor;
        }
        if (STANDARD_CURSORS.has(name)) {
            mouseCursor = new MouseCursor(name);
            definedCursors.set(name, mouseCursor);
            return mouseCursor;
        }
    }
    static setDefinedCursor(name, cursor) {
        if (cursor instanceof MouseCursor) {
            const definedCursors = getDefinedCursors(MouseCursor, DEFINED_CURSORS);
            definedCursors.set(name, cursor);
            return true;
        }
        return false;
    }
}
function getDefinedCursors(context, symbol) {
    let definedCursors = context[symbol];
    if (!(definedCursors instanceof Map)) {
        definedCursors = new Map();
        Object.defineProperty(context, symbol, { value: definedCursors });
    }
    return definedCursors;
}
const standardCursorNames = STANDARD_CURSORS.values();


__webpack_require__.d(__webpack_exports__, {
  A: () => (MouseCursor)
}, {
  i: standardCursorNames
});


},
30905(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _MouseCursor_js__rspack_import_0 = __webpack_require__(98782);

const ELEMENT_CURSORS_MAP = Symbol('ElementCursorsMap');
function initElementCursor(element, cursor) {
    _getElementCursors(element)[0] = cursor;
    _setElementCursor(element, cursor);
}
function _setElementCursor(element, cursor) {
    const cursors = _getElementCursors(element);
    cursors[1] = cursors[0];
    cursors[0] = cursor;
    element.style.cursor = (cursor instanceof _MouseCursor_js__rspack_import_0/* ["default"] */.A
        ? cursor
        : _MouseCursor_js__rspack_import_0/* ["default"].getDefinedCursor */.A.getDefinedCursor('auto')).getStyleProperty();
}
function resetElementCursor(element) {
    _setElementCursor(element, _getElementCursors(element)[1]);
}
function hideElementCursor(element) {
    _setElementCursor(element, _MouseCursor_js__rspack_import_0/* ["default"].getDefinedCursor */.A.getDefinedCursor('none'));
}
function _getElementCursors(element) {
    let map = _getElementCursors[ELEMENT_CURSORS_MAP];
    if (!(map instanceof WeakMap)) {
        map = new WeakMap();
        Object.defineProperty(_getElementCursors, ELEMENT_CURSORS_MAP, {
            value: map,
        });
    }
    let cursors = map.get(element);
    if (!cursors) {
        cursors = [null, null];
        map.set(element, cursors);
    }
    return cursors;
}


__webpack_require__.d(__webpack_exports__, {
  hideElementCursor: () => (hideElementCursor),
  resetElementCursor: () => (resetElementCursor)
});


},
80935(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: CursorNames, CursorSVG, ImageMouseCursor, MouseCursor, SVGMouseCursor, elementCursor, registerCursor, setCursorForElement

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/MouseCursor.js
var cursors_MouseCursor = __webpack_require__(98782);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/ImageMouseCursor.js


const DEFAULT_NAME = 'image-cursor';
class ImageMouseCursor extends cursors_MouseCursor/* ["default"] */.A {
    constructor(url, x, y, name, fallback) {
        super(name || ImageMouseCursor.getUniqueInstanceName(DEFAULT_NAME), fallback);
        this.url = url;
        this.x = Number(x) || 0;
        this.y = Number(y) || 0;
    }
    getStyleProperty() {
        const { url, x, y } = this;
        let style = `url('${url}')`;
        if (x >= 0 && y >= 0 && (x > 0 || y > 0)) {
            style += ` ${x} ${y}`;
        }
        return this.addFallbackStyleProperty(style);
    }
    static getUniqueInstanceName(prefix) {
        return `${prefix}-${esm.utilities.getRuntimeId(ImageMouseCursor)}`;
    }
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/SVGCursorDescriptor.js
const BASE = {
    iconContent: '',
    iconSize: 16,
    viewBox: {
        x: 16,
        y: 16,
    },
    mousePoint: {
        x: 8,
        y: 8,
    },
    mousePointerGroupString: `
    <path stroke="{{color}}" d="M8 16L8 0"></path>
    <path stroke="{{color}}" d="M16 8L0 8"></path>
  `,
};
const SEGMENTATION_CURSOR_BOUNDARIES = {
    x: 127,
    y: 60,
};
const MINUS_RECT = `
<rect fill="{{color}}" x="80.19" y="25.03" width="47.14" height="15.85"/>
`;
const PLUS_RECT = `
<rect fill="{{color}}" x="80.19" y="25.03" width="47.14" height="15.85"/>
<rect fill="{{color}}" x="95.84" y="9.38" width="15.85" height="47.14"/>
`;
const SCISSOR_ICON = `<path fill="{{color}}" d="M82.89,10a12.09,12.09,0,0,0-16.8-2.5l-27.5,20.4-8.5-6.3a2.93,2.93,0,0,1-1.1-3,14.66,14.66,0,0,0,.1-6.6,14.08,14.08,0,1,0-6.5,15.2,2.87,2.87,0,0,1,3.2.2l8.2,6.1-8.2,6.1a2.87,2.87,0,0,1-3.2.2,14.16,14.16,0,1,0,6.7,14.4,14,14,0,0,0-.3-5.8,2.93,2.93,0,0,1,1.1-3l8.5-6.3,27.5,20.4A11.91,11.91,0,0,0,82.89,57l-31.7-23.5ZM15.29,21a5.9,5.9,0,1,1,5.9-5.9A5.91,5.91,0,0,1,15.29,21Zm0,36.8a5.9,5.9,0,1,1,5.9-5.9A5.91,5.91,0,0,1,15.29,57.77Zm28.3-21.5a2.8,2.8,0,1,1,2.8-2.8A2.8,2.8,0,0,1,43.59,36.27Z" transform="translate(-1.17 -0.96)"/>`;
const RECTANGLE_ICON = `<path fill="{{color}}" d="M8.86,2.25V66.08H72.69V2.25H8.86ZM65.28,58.67h-49v-49h49v49Z" transform="translate(-8.86 -2.25)"/>`;
const CIRCLE_ICON = `<path fill="{{color}}" d="M40.77,2.25A31.92,31.92,0,1,0,72.69,34.16,31.92,31.92,0,0,0,40.77,2.25Zm0,57.63A25.71,25.71,0,1,1,66.48,34.16,25.71,25.71,0,0,1,40.77,59.87Z" transform="translate(-8.86 -2.25)"/>`;
const CursorSVG = {
    Angle: extend(BASE, {
        name: 'Angle',
        iconContent: `<path fill="{{color}}" d="M1203 544q0 13-10 23l-393 393 393 393q10 10 10 23t-10 23l-50
    50q-10 10-23 10t-23-10l-466-466q-10-10-10-23t10-23l466-466q10-10 23-10t23
    10l50 50q10 10 10 23z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    ArrowAnnotate: extend(BASE, {
        name: 'ArrowAnnotate',
        iconContent: `<g id="arrowAnnotate-group" fill="none" stroke-width="1" stroke="{{color}}" stroke-linecap="round" stroke-linejoin="round">
    <path id="arrowAnnotate-arrow" d="M23,7 l-15,15 M7,17 l0,6 6,0" stroke-width="2" />
  </g>`,
        viewBox: {
            x: 24,
            y: 24,
        },
    }),
    Bidirectional: extend(BASE, {
        name: 'Bidirectional',
        iconContent: `<g fill="{{color}}" stroke-width="3" stroke="{{color}}">
    <path d="M27.63 3.21L3.12 28.81"></path>
    <path d="M27.63 15.75L15.27 4.43"></path>
    <path d="M16.5 4.28C16.5 4.96 15.95 5.51 15.27 5.51C14.59 5.51 14.03 4.96 14.03 4.28C14.03 3.59 14.59 3.04 15.27 3.04C15.95 3.04 16.5 3.59 16.5 4.28Z" ></path>
    <path d="M28.87 3.19C28.87 3.87 28.31 4.43 27.63 4.43C26.95 4.43 26.4 3.87 26.4 3.19C26.4 2.51 26.95 1.95 27.63 1.95C28.31 1.95 28.87 2.51 28.87 3.19Z"></path>
    <path d="M28.87 15.75C28.87 16.43 28.31 16.99 27.63 16.99C26.95 16.99 26.4 16.43 26.4 15.75C26.4 15.07 26.95 14.51 27.63 14.51C28.31 14.51 28.87 15.07 28.87 15.75Z"></path>
    <path d="M4.73 28.44C4.73 29.12 4.17 29.68 3.49 29.68C2.81 29.68 2.25 29.12 2.25 28.44C2.25 27.76 2.81 27.2 3.49 27.2C4.17 27.2 4.73 27.76 4.73 28.44Z"></path>
  </g>`,
        viewBox: {
            x: 48,
            y: 48,
        },
    }),
    CobbAngle: extend(BASE, {
        name: 'CobbAngle',
        iconContent: `<g stroke="{{color}}" stroke-width="3">
    <path d="M28.59 2.34L3.82 12.32"></path>
    <path d="M28.59 29.66L3.82 19.68"></path>
    <path stroke-dasharray="2" fill-opacity="0" d="M12.37
      23.06C12.67 22.36 12.85 21.93 12.92 21.76C14.6 17.8 14.68 13.35 13.15
      9.33C13.11 9.24 13.02 9 12.88 8.63">
    </path>
  </g>`,
        viewBox: {
            x: 32,
            y: 32,
        },
    }),
    CircleROI: extend(BASE, {
        name: 'CircleROI',
        iconContent: `<circle stroke="{{color}}" fill="none" stroke-width="3" cx="16" cy="16" r="14" />`,
        viewBox: {
            x: 32,
            y: 32,
        },
    }),
    EllipticalROI: extend(BASE, {
        name: 'EllipticalROI',
        iconContent: `<path stroke="{{color}}" fill="none" stroke-width="3" d="M30.74 15.76C30.74 20.99 24.14 25.23 16
    25.23C7.86 25.23 1.26 20.99 1.26 15.76C1.26 10.54 7.86 6.3 16 6.3C24.14
    6.3 30.74 10.54 30.74 15.76Z" />`,
        viewBox: {
            x: 32,
            y: 32,
        },
    }),
    FreehandROI: extend(BASE, {
        name: 'FreehandROI',
        iconContent: `<g fill="{{color}}" stroke="{{color}}" stroke-width="2">
    <ellipse ry="1" rx="1" id="svg_3" cy="4.240343" cx="14.306499"/>
    <line id="svg_4" y2="3.58462" x2="12.242186" y1="3.997482" x1="13.432202"/>
    <line id="svg_5" y2="3.268901" x2="10.857882" y1="3.608906" x1="12.387902"/>
    <line id="svg_6" y2="3.147471" x2="9.740724" y1="3.293187" x1="10.955026"/>
    <line id="svg_7" y2="3.147471" x2="8.089274" y1="3.196043" x1="9.983585"/>
    <line id="svg_8" y2="3.268901" x2="6.874972" y1="3.123185" x1="8.307848"/>
    <line id="svg_9" y2="3.657478" x2="5.587812" y1="3.220329" x1="7.020688"/>
    <line id="svg_10" y2="4.046054" x2="4.737801" y1="3.560334" x1="5.854959"/>
    <line id="svg_11" y2="4.337487" x2="4.300652" y1="3.997482" x1="4.834945"/>
    <line id="svg_12" y2="4.726063" x2="3.88779" y1="4.191771" x1="4.470655"/>
    <line id="svg_15" y2="5.3575" x2="3.377783" y1="4.604633" x1="3.960648"/>
    <line id="svg_16" y2="6.183226" x2="2.916348" y1="5.138926" x1="3.547785"/>
    <line id="svg_17" y2="6.960379" x2="2.770632" y1="5.867507" x1="3.037779"/>
    <line id="svg_18" y2="7.713246" x2="2.673488" y1="6.741804" x1="2.819204"/>
    <line id="svg_19" y2="8.684687" x2="2.697774" y1="7.616102" x1="2.673488"/>
    <line id="svg_20" y2="9.753273" x2="2.892062" y1="8.611829" x1="2.697774"/>
    <line id="svg_21" y2="10.724714" x2="3.134923" y1="9.534698" x1="2.84349"/>
    <line id="svg_23" y2="11.647583" x2="3.596357" y1="10.578998" x1="3.086351"/>
    <line id="svg_25" y2="12.521881" x2="4.276366" y1="11.501867" x1="3.499213"/>
    <line id="svg_26" y2="13.930471" x2="5.830673" y1="12.376165" x1="4.13065"/>
    <line id="svg_28" y2="14.707624" x2="7.263549" y1="13.881899" x1="5.733528"/>
    <line id="svg_29" y2="15.339061" x2="8.963571" y1="14.61048" x1="7.06926"/>
    <line id="svg_30" y2="15.581921" x2="10.882168" y1="15.314775" x1="8.817855"/>
    <line id="svg_31" y2="15.460491" x2="12.023612" y1="15.581921" x1="10.785024"/>
    <line id="svg_33" y2="15.120487" x2="13.092197" y1="15.484777" x1="11.877895"/>
    <line id="svg_34" y2="14.586194" x2="13.86935" y1="15.217631" x1="12.897909"/>
    <line id="svg_35" y2="13.833327" x2="14.597931" y1="14.756196" x1="13.699348"/>
    <line id="svg_37" y2="12.716169" x2="15.180796" y1="13.881899" x1="14.549359"/>
    <line id="svg_39" y2="11.429009" x2="15.520801" y1="12.813313" x1="15.15651"/>
    <ellipse ry="1" rx="1" id="svg_40" cy="10.967574" cx="15.520801"/>
  </g>`,
        viewBox: {
            x: 18,
            y: 18,
        },
    }),
    FreehandROISculptor: extend(BASE, {
        name: 'FreehandROISculptor',
        iconContent: `<g id="icon-freehand-sculpt" fill="none" stroke-width="1.5" stroke="{{color}}" stroke-linecap="round" stroke-linejoin="round">
    <line id="svg_1" y2="2.559367" x2="10.184807" y1="4.467781" x1="8.81711"/>
    <line id="svg_4" y2="1.493836" x2="11.727442" y1="2.766112" x1="10.089386"/>
    <line id="svg_7" y2="1.080346" x2="13.047428" y1="1.748291" x1="11.345759"/>
    <line id="svg_8" y2="1.000829" x2="14.351511" y1="1.112153" x1="12.77707"/>
    <line id="svg_9" y2="1.350705" x2="15.242104" y1="0.905408" x1="13.969828"/>
    <line id="svg_10" y2="2.098167" x2="15.862339" y1="1.14396" x1="14.955842"/>
    <line id="svg_11" y2="3.195505" x2="16.41896" y1="1.939133" x1="15.766918"/>
    <line id="svg_12" y2="4.292843" x2="16.530284" y1="2.925147" x1="16.387153"/>
    <line id="svg_16" y2="5.644637" x2="16.196311" y1="3.831643" x1="16.593898"/>
    <line id="svg_18" y2="7.266789" x2="15.623787" y1="5.19934" x1="16.275829"/>
    <line id="svg_19" y2="10.813258" x2="14.526449" y1="6.726071" x1="15.766918"/>
    <line id="svg_20" y2="5.056209" x2="8.085552" y1="4.181519" x1="8.976145"/>
    <line id="svg_23" y2="5.326568" x2="7.481221" y1="4.78585" x1="8.403621"/>
    <line id="svg_24" y2="5.565119" x2="6.749662" y1="5.294761" x1="7.624352"/>
    <line id="svg_25" y2="5.994512" x2="5.429675" y1="5.533312" x1="6.956407"/>
    <line id="svg_27" y2="6.551133" x2="4.284627" y1="5.962706" x1="5.572807"/>
    <line id="svg_28" y2="7.584858" x2="3.044158" y1="6.392099" x1="4.427758"/>
    <line id="svg_29" y2="8.84123" x2="2.185372" y1="7.489437" x1="3.219096"/>
    <line id="svg_31" y2="10.606513" x2="1.644654" y1="8.602678" x1="2.280792"/>
    <line id="svg_32" y2="13.214679" x2="1.48562" y1="10.352058" x1="1.724171"/>
    <line id="svg_33" y2="14.375631" x2="1.676461" y1="12.992031" x1="1.453813"/>
    <line id="svg_34" y2="15.298031" x2="2.264889" y1="14.152983" x1="1.517427"/>
    <line id="svg_35" y2="16.172721" x2="3.521261" y1="14.948155" x1="1.915013"/>
    <line id="svg_36" y2="16.824762" x2="5.207027" y1="15.997783" x1="3.28271"/>
    <line id="svg_38" y2="17.063314" x2="7.035924" y1="16.745245" x1="4.968475"/>
    <line id="svg_39" y2="16.888376" x2="9.278311" y1="17.047411" x1="6.733758"/>
    <line id="svg_40" y2="16.284045" x2="10.661911" y1="16.983797" x1="8.992048"/>
    <line id="svg_41" y2="15.313934" x2="11.647925" y1="16.395369" x1="10.455166"/>
    <line id="svg_44" y2="13.898527" x2="12.82478" y1="15.425259" x1="11.504794"/>
    <line id="svg_45" y2="12.037824" x2="14.144766" y1="14.312017" x1="12.522614"/>
    <line id="svg_47" y2="10.59061" x2="14.605966" y1="12.228665" x1="13.953925"/>
    <ellipse ry="1" rx="1" id="svg_48" cy="3.982726" cx="13.460918"/>
  </g>`,
        viewBox: {
            x: 18,
            y: 18,
        },
    }),
    Length: extend(BASE, {
        name: 'Length',
        iconContent: `<g id="length-group" fill="none" stroke-width="1" stroke="{{color}}" stroke-linecap="round" stroke-linejoin="round">
    <path id="length-dashes" d="m22.5,6 -16.5,16.5" stroke-width="3" stroke-dasharray="0.6666,5" />
  </g>`,
        viewBox: {
            x: 24,
            y: 24,
        },
    }),
    Height: extend(BASE, {
        name: 'Height',
        iconContent: `<path d="m 6 22 l 8.5 0 v -16 h 8" stroke-width="3" fill="none" stroke="{{color}}" />`,
        viewBox: {
            x: 24,
            y: 24,
        },
    }),
    Probe: extend(BASE, {
        name: 'Probe',
        iconContent: `<path fill="{{color}}" d="M1152 896q0 106-75 181t-181 75-181-75-75-181 75-181 181-75 181 75
    75 181zm-256-544q-148 0-273 73t-198 198-73 273 73 273 198 198 273 73 273-73
    198-198 73-273-73-273-198-198-273-73zm768 544q0 209-103 385.5t-279.5
    279.5-385.5 103-385.5-103-279.5-279.5-103-385.5 103-385.5 279.5-279.5
    385.5-103 385.5 103 279.5 279.5 103 385.5z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    RectangleROI: extend(BASE, {
        name: 'RectangleROI',
        iconContent: `<path fill="{{color}}" d="M1312 256h-832q-66 0-113 47t-47 113v832q0 66 47
    113t113 47h832q66 0 113-47t47-113v-832q0-66-47-113t-113-47zm288 160v832q0
    119-84.5 203.5t-203.5 84.5h-832q-119 0-203.5-84.5t-84.5-203.5v-832q0-119
    84.5-203.5t203.5-84.5h832q119 0 203.5 84.5t84.5 203.5z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    Label: extend(BASE, {
        name: 'Label',
        iconContent: `<path fill="{{color}}" d="M789 559l-170 450q33 0 136.5 2t160.5 2q19 0
    57-2-87-253-184-452zm-725 1105l2-79q23-7 56-12.5t57-10.5 49.5-14.5 44.5-29
    31-50.5l237-616 280-724h128q8 14 11 21l205 480q33 78 106 257.5t114 274.5q15
    34 58 144.5t72 168.5q20 45 35 57 19 15 88 29.5t84 20.5q6 38 6 57 0 5-.5
    13.5t-.5 12.5q-63 0-190-8t-191-8q-76 0-215 7t-178 8q0-43 4-78l131-28q1 0
    12.5-2.5t15.5-3.5 14.5-4.5 15-6.5 11-8 9-11
    2.5-14q0-16-31-96.5t-72-177.5-42-100l-450-2q-26 58-76.5 195.5t-50.5 162.5q0
    22 14 37.5t43.5 24.5 48.5 13.5 57 8.5 41 4q1 19 1 58 0 9-2 27-58
    0-174.5-10t-174.5-10q-8 0-26.5 4t-21.5 4q-80 14-188 14z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    Crosshairs: extend(BASE, {
        name: 'Crosshairs',
        iconContent: `<path fill="{{color}}" d="M1325 1024h-109q-26 0-45-19t-19-45v-128q0-26
    19-45t45-19h109q-32-108-112.5-188.5t-188.5-112.5v109q0 26-19 45t-45
    19h-128q-26 0-45-19t-19-45v-109q-108 32-188.5 112.5t-112.5 188.5h109q26
    0 45 19t19 45v128q0 26-19 45t-45 19h-109q32 108 112.5 188.5t188.5
    112.5v-109q0-26 19-45t45-19h128q26 0 45 19t19 45v109q108-32
    188.5-112.5t112.5-188.5zm339-192v128q0 26-19 45t-45 19h-143q-37 161-154.5
    278.5t-278.5 154.5v143q0 26-19 45t-45 19h-128q-26
    0-45-19t-19-45v-143q-161-37-278.5-154.5t-154.5-278.5h-143q-26
    0-45-19t-19-45v-128q0-26 19-45t45-19h143q37-161
    154.5-278.5t278.5-154.5v-143q0-26 19-45t45-19h128q26 0 45 19t19 45v143q161
    37 278.5 154.5t154.5 278.5h143q26 0 45 19t19 45z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    Eraser: extend(BASE, {
        name: 'Eraser',
        iconContent: `<path transform="translate(0,1792) scale(1,-1)" fill="{{color}}" d="M960 1408l336-384h-768l-336 384h768zm1013-1077q15
    34 9.5 71.5t-30.5 65.5l-896 1024q-38 44-96 44h-768q-38
    0-69.5-20.5t-47.5-54.5q-15-34-9.5-71.5t30.5-65.5l896-1024q38-44 96-44h768q38
    0 69.5 20.5t47.5 54.5z" />`,
        viewBox: {
            x: 2048,
            y: 1792,
        },
    }),
    Magnify: extend(BASE, {
        name: 'Magnify',
        iconContent: `<path fill="{{color}}" d="M508.5 481.6l-129-129c-2.3-2.3-5.3-3.5-8.5-3.5h-10.3C395
    312 416 262.5 416 208 416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c54.5
    0 104-21 141.1-55.2V371c0 3.2 1.3 6.2 3.5 8.5l129 129c4.7 4.7 12.3 4.7 17
    0l9.9-9.9c4.7-4.7 4.7-12.3 0-17zM208 384c-97.3 0-176-78.7-176-176S110.7 32 208
    32s176 78.7 176 176-78.7 176-176 176z" />`,
        viewBox: {
            x: 512,
            y: 512,
        },
    }),
    Pan: extend(BASE, {
        name: 'Pan',
        iconContent: `<path fill="{{color}}" d="M1411 541l-355 355 355 355 144-144q29-31 70-14 39 17
    39 59v448q0 26-19 45t-45 19h-448q-42 0-59-40-17-39 14-69l144-144-355-355-355
    355 144 144q31 30 14 69-17 40-59 40h-448q-26 0-45-19t-19-45v-448q0-42 40-59
    39-17 69 14l144 144 355-355-355-355-144 144q-19 19-45 19-12
    0-24-5-40-17-40-59v-448q0-26 19-45t45-19h448q42 0 59 40 17 39-14 69l-144
    144 355 355 355-355-144-144q-31-30-14-69 17-40 59-40h448q26 0 45 19t19
    45v448q0 42-39 59-13 5-25 5-26 0-45-19z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    Rotate: extend(BASE, {
        name: 'Rotate',
        iconContent: `<path fill="{{color}}" d="M1664 256v448q0 26-19 45t-45 19h-448q-42 0-59-40-17-39
    14-69l138-138q-148-137-349-137-104 0-198.5 40.5t-163.5 109.5-109.5
    163.5-40.5 198.5 40.5 198.5 109.5 163.5 163.5 109.5 198.5 40.5q119 0
    225-52t179-147q7-10 23-12 15 0 25 9l137 138q9 8 9.5 20.5t-7.5 22.5q-109
    132-264 204.5t-327 72.5q-156 0-298-61t-245-164-164-245-61-298 61-298
    164-245 245-164 298-61q147 0 284.5 55.5t244.5 156.5l130-129q29-31 70-14
    39 17 39 59z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    StackScroll: extend(BASE, {
        name: 'StackScroll',
        iconContent: `<path fill="{{color}}" d="M24 21v2c0 0.547-0.453 1-1 1h-22c-0.547
    0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547 0 1 0.453 1 1zM24 13v2c0
    0.547-0.453 1-1 1h-22c-0.547 0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547
    0 1 0.453 1 1zM24 5v2c0 0.547-0.453 1-1 1h-22c-0.547
    0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547 0 1 0.453 1 1z" />`,
        viewBox: {
            x: 24,
            y: 28,
        },
    }),
    WindowLevelRegion: extend(BASE, {
        name: 'WindowLevelRegion',
        iconContent: `<path fill="{{color}}" d="M1664 416v960q0 119-84.5 203.5t-203.5 84.5h-960q-119
    0-203.5-84.5t-84.5-203.5v-960q0-119 84.5-203.5t203.5-84.5h960q119 0 203.5
    84.5t84.5 203.5z" />`,
        viewBox: {
            x: 1792,
            y: 1792,
        },
    }),
    WindowLevel: extend(BASE, {
        name: 'WindowLevel',
        iconContent: `
    <path fill="{{color}}" d="M14.5,3.5 a1 1 0 0 1 -11,11 Z" stroke="none" opacity="0.8" />
    <circle cx="9" cy="9" r="8" fill="none" stroke-width="2" stroke="{{color}}" />`,
        viewBox: {
            x: 18,
            y: 18,
        },
    }),
    Zoom: extend(BASE, {
        name: 'Zoom',
        iconContent: `
  <path fill="{{color}}" d="M508.5 481.6l-129-129c-2.3-2.3-5.3-3.5-8.5-3.5h-10.3C395
    312 416 262.5 416 208 416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c54.5
    0 104-21 141.1-55.2V371c0 3.2 1.3 6.2 3.5 8.5l129 129c4.7 4.7 12.3 4.7 17
    0l9.9-9.9c4.7-4.7 4.7-12.3 0-17zM208 384c-97.3 0-176-78.7-176-176S110.7 32 208
    32s176 78.7 176 176-78.7 176-176 176z" />
  <path fill="{{color}}" transform="scale(0.22,0.22) translate(1400,0)" d="M1216
    320q0 26-19 45t-45 19h-128v1024h128q26 0 45 19t19 45-19 45l-256 256q-19
    19-45 19t-45-19l-256-256q-19-19-19-45t19-45 45-19h128v-1024h-128q-26
    0-45-19t-19-45 19-45l256-256q19-19 45-19t45 19l256 256q19 19 19 45z" />`,
        viewBox: {
            x: 640,
            y: 512,
        },
    }),
    SegmentationFreeHandEraseInside: extend(BASE, {
        name: 'SegmentationFreeHandEraseInside',
        iconContent: `${SCISSOR_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    SegmentationFreeHandFillInside: extend(BASE, {
        name: 'SegmentationFreeHandFillInside',
        iconContent: `${SCISSOR_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    SegmentationFreeHandEraseOutside: extend(BASE, {
        name: 'SegmentationFreeHandEraseOutside',
        iconContent: `${SCISSOR_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    SegmentationFreeHandFillOutside: extend(BASE, {
        name: 'SegmentationFreeHandFillOutside',
        iconContent: `${SCISSOR_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    SegmentationRectangleEraseInside: extend(BASE, {
        name: 'SegmentationRectangleEraseInside',
        iconContent: `${RECTANGLE_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    RectangleScissor: extend(BASE, {
        name: 'RectangleScissor',
        iconContent: `${RECTANGLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'RectangleScissor.FILL_INSIDE': extend(BASE, {
        name: 'RectangleScissor.FILL_INSIDE',
        iconContent: `${RECTANGLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'RectangleScissor.FILL_OUTSIDE': extend(BASE, {
        name: 'RectangleScissor.FILL_OUTSIDE',
        iconContent: `${RECTANGLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'RectangleScissor.ERASE_OUTSIDE': extend(BASE, {
        name: 'RectangleScissor.ERASE_OUTSIDE',
        iconContent: `${RECTANGLE_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'RectangleScissor.ERASE_INSIDE': extend(BASE, {
        name: 'RectangleScissor.ERASE_INSIDE',
        iconContent: `${RECTANGLE_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    CircleScissor: extend(BASE, {
        name: 'CircleScissor',
        iconContent: `${CIRCLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'CircleScissor.FILL_INSIDE': extend(BASE, {
        name: 'CircleScissor.FILL_INSIDE',
        iconContent: `${CIRCLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'CircleScissor.ERASE_OUTSIDE': extend(BASE, {
        name: 'CircleScissor.ERASE_OUTSIDE',
        iconContent: `${CIRCLE_ICON} ${MINUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
    'CircleScissor.FILL_OUTSIDE': extend(BASE, {
        name: 'CircleScissor.FILL_OUTSIDE',
        iconContent: `${CIRCLE_ICON} ${PLUS_RECT}`,
        viewBox: SEGMENTATION_CURSOR_BOUNDARIES,
    }),
};
function extend(base, values) {
    return Object.assign(Object.create(base), {
        ...values,
        name: values.name || base.name,
    });
}
function registerCursor(toolName, iconContent, viewBox) {
    CursorSVG[toolName] = extend(BASE, {
        iconContent,
        viewBox,
    });
}
function getDefinedSVGCursorDescriptor(name) {
    return CursorSVG[name];
}
const svgCursorNames = Object.keys(CursorSVG);


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/helpers.js
var helpers = __webpack_require__(91336);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/SVGMouseCursor.js




const PROPERTY = 'color';
const STATE = enums.AnnotationStyleStates.Highlighted;
const MODE = enums.ToolModes.Active;
class SVGMouseCursor_SVGMouseCursor extends ImageMouseCursor {
    constructor(url, x, y, name, fallback) {
        super(url, x, y, name, fallback);
    }
    static getDefinedCursor(name, pointer = false, color) {
        if (!color) {
            color = (0,helpers/* .getStyleProperty */.h)(PROPERTY, {}, STATE, MODE);
        }
        const urn = getCursorURN(name, pointer, color);
        let cursor = super.getDefinedCursor(urn);
        const pointerStrokeWidth = Number((0,helpers/* .getStyleProperty */.h)('pointerStrokeWidth', {}));
        if (!cursor) {
            const descriptor = getDefinedSVGCursorDescriptor(name);
            if (descriptor) {
                cursor = createSVGMouseCursor(descriptor, urn, pointer, color, pointerStrokeWidth, super.getDefinedCursor('default'));
                super.setDefinedCursor(urn, cursor);
            }
        }
        return cursor;
    }
}
function format(template, dictionary) {
    const dict = Object(dictionary);
    const defined = Object.prototype.hasOwnProperty.bind(dict);
    return (template + '').replace(/\{\{(\w+)\}\}/g, (match, key) => {
        return defined(key) ? dict[key] + '' : '';
    });
}
function getCursorURN(name, pointer, color) {
    const type = pointer ? 'pointer' : 'cursor';
    return `${type}:${name}/${color}`;
}
function createSVGMouseCursor(descriptor, name, pointer, color, pointerStrokeWidth, fallback) {
    const { x, y } = descriptor.mousePoint;
    return new SVGMouseCursor_SVGMouseCursor(createSVGIconUrl(descriptor, pointer, { color, pointerStrokeWidth }), x, y, name, fallback);
}
function createSVGIconUrl(descriptor, pointer, options) {
    const blob = createSVGIconBlob(descriptor, pointer, options);
    const url = URL.createObjectURL(blob);
    const urn = `${url}#${descriptor.name || 'unknown'}-${pointer ? 'pointer' : 'cursor'}`;
    return urn;
}
function createSVGIconBlob(descriptor, pointer, options) {
    const svgString = (pointer ? createSVGIconWithPointer : createSVGIcon)(descriptor, options);
    return new Blob([svgString], { type: 'image/svg+xml' });
}
function createSVGIcon(descriptor, options) {
    const { iconContent, iconSize, viewBox } = descriptor;
    const svgString = `
    <svg data-icon="cursor" role="img" xmlns="http://www.w3.org/2000/svg"
      width="${iconSize}" height="${iconSize}" viewBox="0 0
      ${viewBox.x} ${viewBox.y}">
      ${iconContent}
    </svg>`;
    return format(svgString, options);
}
function createSVGIconWithPointer(descriptor, options) {
    const { iconContent, iconSize, viewBox, mousePointerGroupString } = descriptor;
    const scale = iconSize / Math.max(viewBox.x, viewBox.y, 1);
    const svgSize = 16 + iconSize;
    const pointerStrokeWidth = options.pointerStrokeWidth || 1;
    const svgString = `
    <svg data-icon="cursor" role="img" xmlns="http://www.w3.org/2000/svg"
      width="${svgSize}" height="${svgSize}" viewBox="0 0 ${svgSize} ${svgSize}">
      <g stroke-width="${pointerStrokeWidth}">${mousePointerGroupString}</g>
      <g transform="translate(16, 16) scale(${scale})">${iconContent}</g>
    </svg>`;
    return format(svgString, options);
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/elementCursor.js
var elementCursor = __webpack_require__(30905);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/setCursorForElement.js




const cs3dLogger = esm.utilities.logger.toolsLog.getLogger('cursors.setCursorForElement');
function setCursorForElement(element, cursorName) {
    let cursor = SVGMouseCursor.getDefinedCursor(cursorName, true);
    if (!cursor) {
        cursor = MouseCursor.getDefinedCursor(cursorName);
    }
    if (!cursor) {
        cs3dLogger.info(`Cursor ${cursorName} is not defined either as SVG or as a standard cursor.`);
        cursor = MouseCursor.getDefinedCursor(cursorName);
    }
    setElementCursor(element, cursor);
}
/* export default */ var cursors_setCursorForElement = ((/* unused pure expression or super */ null && (setCursorForElement)));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/index.js






const CursorNames = [...svgCursorNames, ...cursors_MouseCursor/* .standardCursorNames */.i];



},
90870(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ drawingSvg_draw)
});

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/state.js
var state = __webpack_require__(57908);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/getSvgDrawingHelper.js


const VIEWPORT_ELEMENT = 'viewport-element';
function getSvgDrawingHelper(element) {
    const enabledElement = (0,esm.getEnabledElement)(element);
    const { viewportId, renderingEngineId } = enabledElement;
    const canvasHash = `${viewportId}:${renderingEngineId}`;
    const svgLayerElement = _getSvgLayer(element);
    Object.keys(state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]).forEach((cacheKey) => {
        state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey].touched = false;
    });
    return {
        svgLayerElement: svgLayerElement,
        svgNodeCacheForCanvas: state/* .state.svgNodeCache */.wk.svgNodeCache,
        getSvgNode: getSvgNode.bind(this, canvasHash),
        appendNode: appendNode.bind(this, svgLayerElement, canvasHash),
        setNodeTouched: setNodeTouched.bind(this, canvasHash),
        clearUntouched: clearUntouched.bind(this, svgLayerElement, canvasHash),
    };
}
function _getSvgLayer(element) {
    const viewportElement = `.${VIEWPORT_ELEMENT}`;
    const internalDivElement = element.querySelector(viewportElement);
    const svgLayer = internalDivElement?.querySelector(':scope > .svg-layer');
    return svgLayer;
}
function getSvgNode(canvasHash, cacheKey) {
    if (!state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]) {
        return;
    }
    if (state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey]) {
        return state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey].domRef;
    }
}
function appendNode(svgLayerElement, canvasHash, svgNode, cacheKey) {
    if (!state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]) {
        return null;
    }
    state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey] = {
        touched: true,
        domRef: svgNode,
    };
    svgLayerElement.appendChild(svgNode);
}
function setNodeTouched(canvasHash, cacheKey) {
    if (!state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]) {
        return;
    }
    if (state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey]) {
        state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey].touched = true;
    }
}
function clearUntouched(svgLayerElement, canvasHash) {
    if (!state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]) {
        return;
    }
    Object.keys(state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash]).forEach((cacheKey) => {
        const cacheEntry = state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey];
        if (!cacheEntry.touched && cacheEntry.domRef) {
            svgLayerElement.removeChild(cacheEntry.domRef);
            delete state/* .state.svgNodeCache */.wk.svgNodeCache[canvasHash][cacheKey];
        }
    });
}
/* export default */ var drawingSvg_getSvgDrawingHelper = (getSvgDrawingHelper);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/drawing/textBoxOverlapRegistry.js
var textBoxOverlapRegistry = __webpack_require__(19437);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/draw.js


function draw(element, fn) {
    const svgDrawingHelper = drawingSvg_getSvgDrawingHelper(element);
    if (svgDrawingHelper.svgLayerElement) {
        (0,textBoxOverlapRegistry/* .clearTextBoxRegistry */.F4)(svgDrawingHelper.svgLayerElement);
    }
    fn(svgDrawingHelper);
    svgDrawingHelper.clearUntouched();
}
/* export default */ var drawingSvg_draw = (draw);


},
10340(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setAttributesIfNecessary_js__rspack_import_1 = __webpack_require__(9611);
/* import */ var _setNewAttributesIfValid_js__rspack_import_2 = __webpack_require__(51258);



function drawCircle(svgDrawingHelper, annotationUID, circleUID, center, radius, options = {}, dataId = '') {
    const { color, fill, width, lineWidth, lineDash, fillOpacity, strokeOpacity, } = Object.assign({
        color: 'rgb(0, 255, 0)',
        fill: 'transparent',
        width: '2',
        lineDash: undefined,
        lineWidth: undefined,
        strokeOpacity: 1,
        fillOpacity: 1,
    }, options);
    const strokeWidth = lineWidth || width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'circle', circleUID);
    const existingCircleElement = svgDrawingHelper.getSvgNode(svgNodeHash);
    const attributes = {
        cx: `${center[0]}`,
        cy: `${center[1]}`,
        r: `${radius}`,
        stroke: color,
        fill,
        'stroke-width': strokeWidth,
        'stroke-dasharray': lineDash,
        'fill-opacity': fillOpacity,
        'stroke-opacity': strokeOpacity,
    };
    if (existingCircleElement) {
        (0,_setAttributesIfNecessary_js__rspack_import_1/* ["default"] */.A)(attributes, existingCircleElement);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const newCircleElement = document.createElementNS(svgns, 'circle');
        if (dataId !== '') {
            newCircleElement.setAttribute('data-id', dataId);
        }
        (0,_setNewAttributesIfValid_js__rspack_import_2/* ["default"] */.A)(attributes, newCircleElement);
        svgDrawingHelper.appendNode(newCircleElement, svgNodeHash);
    }
}
/* export default */ __webpack_exports__.A = (drawCircle);


},
51616(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _drawEllipseByCoordinates_js__rspack_import_1 = __webpack_require__(24066);


function drawEllipse(svgDrawingHelper, annotationUID, ellipseUID, corner1, corner2, options = {}, dataId = '') {
    const top = [(corner1[0] + corner2[0]) / 2, corner1[1]];
    const bottom = [(corner1[0] + corner2[0]) / 2, corner2[1]];
    const left = [corner1[0], (corner1[1] + corner2[1]) / 2];
    const right = [corner2[0], (corner1[1] + corner2[1]) / 2];
    drawEllipseByCoordinates(svgDrawingHelper, annotationUID, ellipseUID, [bottom, top, left, right], (options = {}), (dataId = ''));
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (drawEllipse)));


},
92922(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setNewAttributesIfValid_js__rspack_import_1 = __webpack_require__(51258);
/* import */ var _setAttributesIfNecessary_js__rspack_import_2 = __webpack_require__(9611);



function drawHandle(svgDrawingHelper, annotationUID, handleGroupUID, handle, options = {}, uniqueIndex) {
    const { color, handleRadius, width, lineWidth, fill, type, opacity } = Object.assign({
        color: 'rgb(0, 255, 0)',
        handleRadius: '6',
        width: '2',
        lineWidth: undefined,
        fill: 'transparent',
        type: 'circle',
        opacity: 1,
    }, options);
    const strokeWidth = lineWidth || width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'handle', `hg-${handleGroupUID}-index-${uniqueIndex}`);
    let attributes;
    if (type === 'circle') {
        attributes = {
            cx: `${handle[0]}`,
            cy: `${handle[1]}`,
            r: handleRadius,
            stroke: color,
            fill,
            'stroke-width': strokeWidth,
            opacity: opacity,
        };
    }
    else if (type === 'rect') {
        const handleRadiusFloat = parseFloat(handleRadius);
        const side = handleRadiusFloat * 1.5;
        const x = handle[0] - side * 0.5;
        const y = handle[1] - side * 0.5;
        attributes = {
            x: `${x}`,
            y: `${y}`,
            width: `${side}`,
            height: `${side}`,
            stroke: color,
            fill,
            'stroke-width': strokeWidth,
            rx: `${side * 0.1}`,
            opacity: opacity,
        };
    }
    else {
        throw new Error(`Unsupported handle type: ${type}`);
    }
    const existingHandleElement = svgDrawingHelper.getSvgNode(svgNodeHash);
    if (existingHandleElement) {
        (0,_setAttributesIfNecessary_js__rspack_import_2/* ["default"] */.A)(attributes, existingHandleElement);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const newHandleElement = document.createElementNS(svgns, type);
        (0,_setNewAttributesIfValid_js__rspack_import_1/* ["default"] */.A)(attributes, newHandleElement);
        svgDrawingHelper.appendNode(newHandleElement, svgNodeHash);
    }
}
/* export default */ __webpack_exports__.A = (drawHandle);


},
66070(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setNewAttributesIfValid_js__rspack_import_1 = __webpack_require__(51258);
/* import */ var _setAttributesIfNecessary_js__rspack_import_2 = __webpack_require__(9611);



function drawLine(svgDrawingHelper, annotationUID, lineUID, start, end, options = {}, dataId = '') {
    if (isNaN(start[0]) || isNaN(start[1]) || isNaN(end[0]) || isNaN(end[1])) {
        return;
    }
    const { color = 'rgb(0, 255, 0)', width = 10, lineWidth, lineDash, markerStartId = null, markerEndId = null, shadow = false, strokeOpacity = 1, textBoxLinkLineColor, } = options;
    const strokeWidth = lineWidth || width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'line', lineUID);
    const existingLine = svgDrawingHelper.getSvgNode(svgNodeHash);
    const layerId = svgDrawingHelper.svgLayerElement.id;
    const dropShadowStyle = shadow ? `url(#shadow-${layerId});` : '';
    const attributes = {
        x1: `${start[0]}`,
        y1: `${start[1]}`,
        x2: `${end[0]}`,
        y2: `${end[1]}`,
        stroke: textBoxLinkLineColor || color,
        filter: dropShadowStyle,
        'stroke-width': strokeWidth,
        'stroke-dasharray': lineDash,
        'marker-start': markerStartId ? `url(#${markerStartId})` : '',
        'marker-end': markerEndId ? `url(#${markerEndId})` : '',
        'stroke-opacity': strokeOpacity,
    };
    if (existingLine) {
        (0,_setAttributesIfNecessary_js__rspack_import_2/* ["default"] */.A)(attributes, existingLine);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const newLine = document.createElementNS(svgns, 'line');
        if (dataId !== '') {
            newLine.setAttribute('data-id', dataId);
        }
        (0,_setNewAttributesIfValid_js__rspack_import_1/* ["default"] */.A)(attributes, newLine);
        svgDrawingHelper.appendNode(newLine, svgNodeHash);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (drawLine)
});


},
47590(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ drawingSvg_drawLinkedTextBox)
});

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/drawTextBox.js
var drawTextBox = __webpack_require__(46962);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/drawLine.js
var drawLine = __webpack_require__(66070);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/math/vec2/findClosestPoint.js
var findClosestPoint = __webpack_require__(24954);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/drawLink.js


function drawLink(svgDrawingHelper, annotationUID, linkUID, annotationAnchorPoints, refPoint, boundingBox, options = {}) {
    const start = annotationAnchorPoints.length > 0
        ? (0,findClosestPoint/* ["default"] */.A)(annotationAnchorPoints, refPoint)
        : refPoint;
    const boundingBoxPoints = _boundingBoxPoints(boundingBox);
    const end = (0,findClosestPoint/* ["default"] */.A)(boundingBoxPoints, start);
    const mergedOptions = Object.assign({
        color: 'rgb(255, 255, 0)',
        lineWidth: '1',
        lineDash: '2,3',
    }, options);
    (0,drawLine/* ["default"] */.A)(svgDrawingHelper, annotationUID, `link-${linkUID}`, start, end, mergedOptions);
}
function _boundingBoxPoints(boundingBox) {
    const { x: left, y: top, height, width } = boundingBox;
    const halfWidth = width / 2;
    const halfHeight = height / 2;
    const topMiddle = [left + halfWidth, top];
    const leftMiddle = [left, top + halfHeight];
    const bottomMiddle = [left + halfWidth, top + height];
    const rightMiddle = [left + width, top + halfHeight];
    return [topMiddle, leftMiddle, bottomMiddle, rightMiddle];
}
/* export default */ var drawingSvg_drawLink = (drawLink);

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/drawingSvg/drawLinkedTextBox.js


function drawLinkedTextBox(svgDrawingHelper, annotationUID, textBoxUID, textLines, textBoxPosition, annotationAnchorPoints, textBox, options = {}) {
    const mergedOptions = Object.assign({
        handleRadius: '6',
        centering: {
            x: false,
            y: true,
        },
    }, options);
    const canvasBoundingBox = (0,drawTextBox/* ["default"] */.A)(svgDrawingHelper, annotationUID, textBoxUID, textLines, textBoxPosition, mergedOptions);
    drawingSvg_drawLink(svgDrawingHelper, annotationUID, textBoxUID, annotationAnchorPoints, textBoxPosition, canvasBoundingBox, mergedOptions);
    return canvasBoundingBox;
}
/* export default */ var drawingSvg_drawLinkedTextBox = (drawLinkedTextBox);


},
23468(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setNewAttributesIfValid_js__rspack_import_1 = __webpack_require__(51258);
/* import */ var _setAttributesIfNecessary_js__rspack_import_2 = __webpack_require__(9611);



function drawPath(svgDrawingHelper, annotationUID, pathUID, points, options) {
    const hasSubArrays = points.length && points[0].length && Array.isArray(points[0][0]);
    const pointsArrays = hasSubArrays ? points : [points];
    const { color = 'rgb(0, 255, 0)', width = 10, fillColor = 'none', fillOpacity = 0, strokeOpacity = 1, lineWidth, lineDash, lineCap, lineJoin, closePath = false, } = options;
    const strokeWidth = lineWidth || width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'path', pathUID);
    const existingNode = svgDrawingHelper.getSvgNode(svgNodeHash);
    let pointsAttribute = '';
    for (let i = 0, numArrays = pointsArrays.length; i < numArrays; i++) {
        const points = pointsArrays[i];
        const numPoints = points.length;
        if (numPoints < 2) {
            continue;
        }
        for (let j = 0; j < numPoints; j++) {
            const point = points[j];
            const cmd = j ? 'L' : 'M';
            pointsAttribute += `${cmd} ${point[0].toFixed(1)}, ${point[1].toFixed(1)} `;
        }
        if (closePath) {
            pointsAttribute += 'Z ';
        }
    }
    if (!pointsAttribute) {
        return;
    }
    const attributes = {
        d: pointsAttribute,
        stroke: color,
        fill: fillColor,
        'fill-opacity': fillOpacity,
        'stroke-opacity': strokeOpacity,
        'stroke-width': strokeWidth,
        'stroke-dasharray': lineDash,
        'stroke-linecap': lineCap,
        'stroke-linejoin': lineJoin,
    };
    if (existingNode) {
        (0,_setAttributesIfNecessary_js__rspack_import_2/* ["default"] */.A)(attributes, existingNode);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const newNode = document.createElementNS(svgns, 'path');
        (0,_setNewAttributesIfValid_js__rspack_import_1/* ["default"] */.A)(attributes, newNode);
        svgDrawingHelper.appendNode(newNode, svgNodeHash);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (drawPath)
});


},
62460(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setNewAttributesIfValid_js__rspack_import_1 = __webpack_require__(51258);
/* import */ var _setAttributesIfNecessary_js__rspack_import_2 = __webpack_require__(9611);



function drawPolyline(svgDrawingHelper, annotationUID, polylineUID, points, options) {
    if (points.length < 2) {
        return;
    }
    const { color = 'rgb(0, 255, 0)', width = 10, fillColor = 'none', fillOpacity = 0, lineWidth, lineDash, closePath = false, markerStartId = null, markerEndId = null, } = options;
    const strokeWidth = lineWidth || width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'polyline', polylineUID);
    const existingPolyLine = svgDrawingHelper.getSvgNode(svgNodeHash);
    let pointsAttribute = '';
    for (const point of points) {
        pointsAttribute += `${point[0].toFixed(1)}, ${point[1].toFixed(1)} `;
    }
    if (closePath) {
        const firstPoint = points[0];
        pointsAttribute += `${firstPoint[0]}, ${firstPoint[1]}`;
    }
    const attributes = {
        points: pointsAttribute,
        stroke: color,
        fill: fillColor,
        'fill-opacity': fillOpacity,
        'stroke-width': strokeWidth,
        'stroke-dasharray': lineDash,
        'marker-start': markerStartId ? `url(#${markerStartId})` : '',
        'marker-end': markerEndId ? `url(#${markerEndId})` : '',
    };
    if (existingPolyLine) {
        (0,_setAttributesIfNecessary_js__rspack_import_2/* ["default"] */.A)(attributes, existingPolyLine);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const newPolyLine = document.createElementNS(svgns, 'polyline');
        (0,_setNewAttributesIfValid_js__rspack_import_1/* ["default"] */.A)(attributes, newPolyLine);
        svgDrawingHelper.appendNode(newPolyLine, svgNodeHash);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (drawPolyline)
});


},
71268(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setAttributesIfNecessary_js__rspack_import_1 = __webpack_require__(9611);
/* import */ var _setNewAttributesIfValid_js__rspack_import_2 = __webpack_require__(51258);



function drawRectByCoordinates(svgDrawingHelper, annotationUID, rectangleUID, canvasCoordinates, options = {}, dataId = '') {
    const { color, width: _width, lineWidth, lineDash, } = Object.assign({
        color: 'rgb(0, 255, 0)',
        width: '2',
        lineWidth: undefined,
        lineDash: undefined,
    }, options);
    const strokeWidth = lineWidth || _width;
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'rect', rectangleUID);
    const existingRect = svgDrawingHelper.getSvgNode(svgNodeHash);
    const [topLeft, topRight, bottomLeft, bottomRight] = canvasCoordinates;
    const width = Math.hypot(topLeft[0] - topRight[0], topLeft[1] - topRight[1]);
    const height = Math.hypot(topLeft[0] - bottomLeft[0], topLeft[1] - bottomLeft[1]);
    const center = [
        (bottomRight[0] + topLeft[0]) / 2,
        (bottomRight[1] + topLeft[1]) / 2,
    ];
    const leftEdgeCenter = [
        (bottomLeft[0] + topLeft[0]) / 2,
        (bottomLeft[1] + topLeft[1]) / 2,
    ];
    const angle = (Math.atan2(center[1] - leftEdgeCenter[1], center[0] - leftEdgeCenter[0]) *
        180) /
        Math.PI;
    const attributes = {
        x: `${center[0] - width / 2}`,
        y: `${center[1] - height / 2}`,
        width: `${width}`,
        height: `${height}`,
        stroke: color,
        fill: 'transparent',
        transform: `rotate(${angle} ${center[0]} ${center[1]})`,
        'stroke-width': strokeWidth,
        'stroke-dasharray': lineDash,
    };
    if (existingRect) {
        (0,_setAttributesIfNecessary_js__rspack_import_1/* ["default"] */.A)(attributes, existingRect);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const svgRectElement = document.createElementNS(svgns, 'rect');
        if (dataId !== '') {
            svgRectElement.setAttribute('data-id', dataId);
        }
        (0,_setNewAttributesIfValid_js__rspack_import_2/* ["default"] */.A)(attributes, svgRectElement);
        svgDrawingHelper.appendNode(svgRectElement, svgNodeHash);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (drawRectByCoordinates)
});


},
46962(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getHash_js__rspack_import_0 = __webpack_require__(35581);
/* import */ var _setAttributesIfNecessary_js__rspack_import_1 = __webpack_require__(9611);
/* import */ var _utilities_drawing_textBoxOverlapRegistry_js__rspack_import_2 = __webpack_require__(19437);



function drawTextBox(svgDrawingHelper, annotationUID, textUID, textLines, position, options = {}) {
    const mergedOptions = Object.assign({
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontSize: '14px',
        color: 'rgb(255, 255, 0)',
        background: '',
        padding: 25,
        centerX: false,
        centerY: true,
    }, options);
    const textGroupBoundingBox = _drawTextGroup(svgDrawingHelper, annotationUID, textUID, textLines, position, mergedOptions);
    if (svgDrawingHelper.svgLayerElement) {
        (0,_utilities_drawing_textBoxOverlapRegistry_js__rspack_import_2/* .registerTextBox */.AL)(svgDrawingHelper.svgLayerElement, textGroupBoundingBox);
    }
    return textGroupBoundingBox;
}
function _drawTextGroup(svgDrawingHelper, annotationUID, textUID, textLines = [''], position, options) {
    const { padding, color, fontFamily, fontSize, background, textBoxBorderRadius, textBoxMargin, } = options;
    let textGroupBoundingBox;
    const [x, y] = [position[0] + padding, position[1] + padding];
    const backgroundStyles = {
        color: background,
        textBoxBorderRadius,
        textBoxMargin,
    };
    const svgns = 'http://www.w3.org/2000/svg';
    const svgNodeHash = (0,_getHash_js__rspack_import_0/* ["default"] */.A)(annotationUID, 'text', textUID);
    const existingTextGroup = svgDrawingHelper.getSvgNode(svgNodeHash);
    if (existingTextGroup) {
        const textElement = existingTextGroup.querySelector('text');
        const textSpans = Array.from(textElement.children);
        for (let i = 0; i < textSpans.length; i++) {
            const textSpanElement = textSpans[i];
            const text = textLines[i] || '';
            textSpanElement.textContent = text;
        }
        if (textLines.length > textSpans.length) {
            for (let i = 0; i < textLines.length - textSpans.length; i++) {
                const textLine = textLines[i + textSpans.length];
                const textSpan = _createTextSpan(textLine);
                textElement.appendChild(textSpan);
            }
            existingTextGroup.appendChild(textElement);
            svgDrawingHelper.appendNode(existingTextGroup, svgNodeHash);
        }
        const textAttributes = {
            fill: color,
            'font-size': fontSize,
            'font-family': fontFamily,
        };
        const textGroupAttributes = {
            transform: `translate(${x} ${y})`,
        };
        (0,_setAttributesIfNecessary_js__rspack_import_1/* ["default"] */.A)(textAttributes, textElement);
        (0,_setAttributesIfNecessary_js__rspack_import_1/* ["default"] */.A)(textGroupAttributes, existingTextGroup);
        existingTextGroup.setAttribute('data-annotation-uid', annotationUID);
        textGroupBoundingBox = _drawTextBackground(existingTextGroup, backgroundStyles);
        svgDrawingHelper.setNodeTouched(svgNodeHash);
    }
    else {
        const textGroup = document.createElementNS(svgns, 'g');
        textGroup.setAttribute('data-annotation-uid', annotationUID);
        textGroup.setAttribute('transform', `translate(${x} ${y})`);
        const textElement = _createTextElement(svgDrawingHelper, options);
        for (let i = 0; i < textLines.length; i++) {
            const textLine = textLines[i];
            const textSpan = _createTextSpan(textLine);
            textElement.appendChild(textSpan);
        }
        textGroup.appendChild(textElement);
        svgDrawingHelper.appendNode(textGroup, svgNodeHash);
        textGroupBoundingBox = _drawTextBackground(textGroup, backgroundStyles);
    }
    return Object.assign({}, textGroupBoundingBox, {
        x: x + textGroupBoundingBox.x,
        y: y + textGroupBoundingBox.y,
        height: textGroupBoundingBox.height,
        width: textGroupBoundingBox.width,
    });
}
function _createTextElement(svgDrawingHelper, options) {
    const { color, fontFamily, fontSize } = options;
    const svgns = 'http://www.w3.org/2000/svg';
    const textElement = document.createElementNS(svgns, 'text');
    const noSelectStyle = 'user-select: none; pointer-events: none; -webkit-tap-highlight-color:  rgba(255, 255, 255, 0);';
    const dropShadowStyle = `filter:url(#shadow-${svgDrawingHelper.svgLayerElement.id});`;
    const combinedStyle = `${noSelectStyle}${dropShadowStyle}`;
    textElement.setAttribute('x', '0');
    textElement.setAttribute('y', '0');
    textElement.setAttribute('fill', color);
    textElement.setAttribute('font-family', fontFamily);
    textElement.setAttribute('font-size', fontSize);
    textElement.setAttribute('style', combinedStyle);
    textElement.setAttribute('pointer-events', 'visible');
    return textElement;
}
function _createTextSpan(text) {
    const svgns = 'http://www.w3.org/2000/svg';
    const textSpanElement = document.createElementNS(svgns, 'tspan');
    textSpanElement.setAttribute('x', '0');
    textSpanElement.setAttribute('dy', '1.2em');
    textSpanElement.textContent = text;
    return textSpanElement;
}
function _drawTextBackground(group, backgroundStyles) {
    const { color, textBoxBorderRadius = 0, textBoxMargin = 0, } = backgroundStyles;
    let element = group.querySelector('rect.background');
    const textElement = group.querySelector('text').getBBox();
    if (!color) {
        if (element) {
            group.removeChild(element);
        }
        return group.getBBox();
    }
    if (!element) {
        element = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        element.setAttribute('class', 'background');
        group.insertBefore(element, group.firstChild);
    }
    const bBox = group.getBBox();
    const attributes = {
        x: `${bBox.x}`,
        y: `${bBox.y}`,
        width: `${textElement.width + Number(textBoxMargin) * 2}`,
        height: `${textElement.height + Number(textBoxMargin) * 2}`,
        fill: color,
        rx: textBoxBorderRadius,
        ry: textBoxBorderRadius,
    };
    if (textBoxMargin) {
        const tSpans = Array.from(group.querySelector('text').querySelectorAll('tspan'));
        tSpans.forEach((tspan, i) => {
            i === 0 && tspan.setAttribute('y', textBoxMargin);
            tspan.setAttribute('x', textBoxMargin);
        });
    }
    (0,_setAttributesIfNecessary_js__rspack_import_1/* ["default"] */.A)(attributes, element);
    return bBox;
}
/* export default */ __webpack_exports__.A = (drawTextBox);


},
9611(__unused_rspack___webpack_module__, __webpack_exports__) {
function setAttributesIfNecessary(attributes, svgNode) {
    Object.keys(attributes).forEach((key) => {
        const currentValue = svgNode.getAttribute(key);
        const newValue = attributes[key];
        if (newValue === undefined || newValue === '') {
            svgNode.removeAttribute(key);
        }
        else if (currentValue !== newValue) {
            svgNode.setAttribute(key, newValue);
        }
    });
}
/* export default */ __webpack_exports__.A = (setAttributesIfNecessary);


},
51258(__unused_rspack___webpack_module__, __webpack_exports__) {
function setNewAttributesIfValid(attributes, svgNode) {
    Object.keys(attributes).forEach((key) => {
        const newValue = attributes[key];
        if (newValue !== undefined && newValue !== '') {
            svgNode.setAttribute(key, newValue);
        }
    });
}
/* export default */ __webpack_exports__.A = (setNewAttributesIfValid);


},
25999(__unused_rspack___webpack_module__, __webpack_exports__) {
var ChangeTypes;
(function (ChangeTypes) {
    ChangeTypes["Interaction"] = "Interaction";
    ChangeTypes["HandlesUpdated"] = "HandlesUpdated";
    ChangeTypes["StatsUpdated"] = "StatsUpdated";
    ChangeTypes["InitialSetup"] = "InitialSetup";
    ChangeTypes["Completed"] = "Completed";
    ChangeTypes["InterpolationUpdated"] = "InterpolationUpdated";
    ChangeTypes["History"] = "History";
    ChangeTypes["MetadataReferenceModified"] = "MetadataReferenceModified";
    ChangeTypes["LabelChange"] = "LabelChange";
})(ChangeTypes || (ChangeTypes = {}));
/* export default */ __webpack_exports__.A = (ChangeTypes);


},
52602(__unused_rspack___webpack_module__, __webpack_exports__) {
var SegmentationRepresentations;
(function (SegmentationRepresentations) {
    SegmentationRepresentations["Labelmap"] = "Labelmap";
    SegmentationRepresentations["Contour"] = "Contour";
    SegmentationRepresentations["Surface"] = "Surface";
})(SegmentationRepresentations || (SegmentationRepresentations = {}));
/* export default */ __webpack_exports__.A = (SegmentationRepresentations);


},
48413(__unused_rspack___webpack_module__, __webpack_exports__) {
var StrategyCallbacks;
(function (StrategyCallbacks) {
    StrategyCallbacks["CalculateCursorGeometry"] = "calculateCursorGeometry";
    StrategyCallbacks["RenderCursor"] = "renderCursor";
    StrategyCallbacks["OnInteractionStart"] = "onInteractionStart";
    StrategyCallbacks["OnInteractionEnd"] = "onInteractionEnd";
    StrategyCallbacks["Preview"] = "preview";
    StrategyCallbacks["RejectPreview"] = "rejectPreview";
    StrategyCallbacks["AcceptPreview"] = "acceptPreview";
    StrategyCallbacks["Fill"] = "fill";
    StrategyCallbacks["Interpolate"] = "interpolate";
    StrategyCallbacks["StrategyFunction"] = "strategyFunction";
    StrategyCallbacks["CreateIsInThreshold"] = "createIsInThreshold";
    StrategyCallbacks["Initialize"] = "initialize";
    StrategyCallbacks["INTERNAL_setValue"] = "setValue";
    StrategyCallbacks["AddPreview"] = "addPreview";
    StrategyCallbacks["ComputeInnerCircleRadius"] = "computeInnerCircleRadius";
    StrategyCallbacks["GetStatistics"] = "getStatistics";
    StrategyCallbacks["EnsureImageVolumeFor3DManipulation"] = "ensureImageVolumeFor3DManipulation";
    StrategyCallbacks["EnsureSegmentationVolumeFor3DManipulation"] = "ensureSegmentationVolumeFor3DManipulation";
})(StrategyCallbacks || (StrategyCallbacks = {}));
/* export default */ __webpack_exports__.A = (StrategyCallbacks);


},
7201() {
var Swipe;
(function (Swipe) {
    Swipe["UP"] = "UP";
    Swipe["DOWN"] = "DOWN";
    Swipe["LEFT"] = "LEFT";
    Swipe["RIGHT"] = "RIGHT";
})(Swipe || (Swipe = {}));



},
36776(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  AnnotationStyleStates: () => (/* reexport */ enums_AnnotationStyleStates),
  ChangeTypes: () => (/* reexport */ enums_ChangeTypes/* ["default"] */.A),
  Events: () => (/* reexport */ Events/* ["default"] */.A),
  KeyboardBindings: () => (/* reexport */ ToolBindings/* .KeyboardBindings */.q),
  MeasurementType: () => (/* reexport */ MeasurementType_MeasurementType),
  MouseBindings: () => (/* reexport */ ToolBindings/* .MouseBindings */.i),
  SegmentationRepresentations: () => (/* reexport */ SegmentationRepresentations/* ["default"] */.A),
  StrategyCallbacks: () => (/* reexport */ StrategyCallbacks/* ["default"] */.A),
  ToolModes: () => (/* reexport */ ToolModes/* ["default"] */.A),
  WorkerTypes: () => (/* reexport */ WorkerTypes)
});

// UNUSED EXPORTS: Swipe

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/ToolBindings.js
var ToolBindings = __webpack_require__(29652);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/ToolModes.js
var ToolModes = __webpack_require__(12772);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/AnnotationStyleStates.js
var AnnotationStyleStates_AnnotationStyleStates;
(function (AnnotationStyleStates) {
    AnnotationStyleStates["Default"] = "";
    AnnotationStyleStates["Highlighted"] = "Highlighted";
    AnnotationStyleStates["Selected"] = "Selected";
    AnnotationStyleStates["Locked"] = "Locked";
    AnnotationStyleStates["AutoGenerated"] = "AutoGenerated";
})(AnnotationStyleStates_AnnotationStyleStates || (AnnotationStyleStates_AnnotationStyleStates = {}));
/* export default */ var enums_AnnotationStyleStates = (AnnotationStyleStates_AnnotationStyleStates);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/Events.js
var Events = __webpack_require__(38021);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/SegmentationRepresentations.js
var SegmentationRepresentations = __webpack_require__(52602);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/Touch.js
var Touch = __webpack_require__(7201);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/StrategyCallbacks.js
var StrategyCallbacks = __webpack_require__(48413);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/ChangeTypes.js
var enums_ChangeTypes = __webpack_require__(25999);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/WorkerTypes.js
var WorkerTypes_ChangeTypes;
(function (ChangeTypes) {
    ChangeTypes["POLYSEG_CONTOUR_TO_LABELMAP"] = "Converting Contour to Labelmap";
    ChangeTypes["POLYSEG_SURFACE_TO_LABELMAP"] = "Converting Surfaces to Labelmap";
    ChangeTypes["POLYSEG_CONTOUR_TO_SURFACE"] = "Converting Contour to Surface";
    ChangeTypes["POLYSEG_LABELMAP_TO_SURFACE"] = "Converting Labelmap to Surface";
    ChangeTypes["SURFACE_CLIPPING"] = "Clipping Surfaces";
    ChangeTypes["COMPUTE_STATISTICS"] = "Computing Statistics";
    ChangeTypes["INTERPOLATE_LABELMAP"] = "Interpolating Labelmap";
    ChangeTypes["COMPUTE_LARGEST_BIDIRECTIONAL"] = "Computing Largest Bidirectional";
    ChangeTypes["GENERATE_CONTOUR_SETS"] = "Generating Contour Sets";
})(WorkerTypes_ChangeTypes || (WorkerTypes_ChangeTypes = {}));
/* export default */ var WorkerTypes = (WorkerTypes_ChangeTypes);

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/MeasurementType.js
var MeasurementType_MeasurementType;
(function (MeasurementType) {
    MeasurementType["Linear"] = "Linear";
    MeasurementType["Area"] = "Area";
    MeasurementType["Volume"] = "Volume";
    MeasurementType["Pixel"] = "Pixel";
})(MeasurementType_MeasurementType || (MeasurementType_MeasurementType = {}));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js













},
42211(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _drawingSvg_index_js__rspack_import_2 = __webpack_require__(88741);
/* import */ var _utilities_getToolsWithModesForElement_js__rspack_import_3 = __webpack_require__(52872);





const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('stateManagement.annotation.AnnotationRenderingEngine');
const { Active, Passive, Enabled } = _enums_index_js__rspack_import_1.ToolModes;
class AnnotationRenderingEngine {
    constructor() {
        this._needsRender = new Set();
        this._animationFrameSet = false;
        this._animationFrameHandle = null;
        this._renderFlaggedViewports = () => {
            this._throwIfDestroyed();
            const elements = Array.from(this._viewportElements.values());
            for (let i = 0; i < elements.length; i++) {
                const element = elements[i];
                if (this._needsRender.has(element)) {
                    this._triggerRender(element);
                    this._needsRender.delete(element);
                    if (this._needsRender.size === 0) {
                        break;
                    }
                }
            }
            this._animationFrameSet = false;
            this._animationFrameHandle = null;
            this._render();
        };
        this._viewportElements = new Map();
    }
    addViewportElement(viewportId, element) {
        this._viewportElements.set(viewportId, element);
    }
    removeViewportElement(viewportId, element) {
        this._viewportElements.delete(viewportId);
        this._needsRender.delete(element);
        this._reset();
    }
    renderViewport(element) {
        this._setViewportsToBeRenderedNextFrame([element]);
    }
    _throwIfDestroyed() {
        if (this.hasBeenDestroyed) {
            throw new Error('this.destroy() has been manually called to free up memory, can not longer use this instance. Instead make a new one.');
        }
    }
    _setAllViewportsToBeRenderedNextFrame() {
        const elements = [...this._viewportElements.values()];
        elements.forEach((element) => {
            this._needsRender.add(element);
        });
        this._renderFlaggedViewports();
    }
    _setViewportsToBeRenderedNextFrame(elements) {
        const elementsEnabled = [...this._viewportElements.values()];
        elements.forEach((element) => {
            if (elementsEnabled.indexOf(element) !== -1) {
                this._needsRender.add(element);
            }
        });
        this._render();
    }
    _render() {
        if (this._needsRender.size > 0 && this._animationFrameSet === false) {
            this._animationFrameHandle = window.requestAnimationFrame(this._renderFlaggedViewports);
            this._animationFrameSet = true;
        }
    }
    _triggerRender(element) {
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
        if (!enabledElement) {
            return;
        }
        const renderingEngine = (0,_cornerstonejs_core__rspack_import_0.getRenderingEngine)(enabledElement.renderingEngineId);
        if (!renderingEngine) {
            cs3dLogger.warn('rendering Engine has been destroyed');
            return;
        }
        const enabledTools = (0,_utilities_getToolsWithModesForElement_js__rspack_import_3/* ["default"] */.A)(element, [
            Active,
            Passive,
            Enabled,
        ]);
        const { renderingEngineId, viewportId } = enabledElement;
        const eventDetail = {
            element,
            renderingEngineId,
            viewportId,
        };
        (0,_drawingSvg_index_js__rspack_import_2.draw)(element, (svgDrawingHelper) => {
            let anyRendered = false;
            const handleDrawSvg = (tool) => {
                if (tool.renderAnnotation) {
                    const rendered = tool.renderAnnotation(enabledElement, svgDrawingHelper);
                    anyRendered = anyRendered || rendered;
                }
            };
            enabledTools.forEach(handleDrawSvg);
            if (anyRendered) {
                (0,_cornerstonejs_core__rspack_import_0.triggerEvent)(element, _enums_index_js__rspack_import_1.Events.ANNOTATION_RENDERED, { ...eventDetail });
            }
        });
    }
    _reset() {
        window.cancelAnimationFrame(this._animationFrameHandle);
        this._needsRender.clear();
        this._animationFrameSet = false;
        this._animationFrameHandle = null;
        this._setAllViewportsToBeRenderedNextFrame();
    }
}
const annotationRenderingEngine = new AnnotationRenderingEngine();


__webpack_require__.d(__webpack_exports__, {
}, {
  o: annotationRenderingEngine
});


},
52997(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

function isUnsafeKey(key) {
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
}
class FrameOfReferenceSpecificAnnotationManager {
    constructor(uid) {
        this.getGroupKey = (annotationGroupSelector) => {
            if (typeof annotationGroupSelector === 'string') {
                return annotationGroupSelector;
            }
            const element = annotationGroupSelector;
            const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
            if (!enabledElement) {
                throw new Error('Element not enabled, you must have an enabled element if you are not providing a FrameOfReferenceUID');
            }
            return enabledElement.FrameOfReferenceUID;
        };
        this._imageVolumeModifiedHandler = (evt) => {
            const eventDetail = evt.detail;
            const { FrameOfReferenceUID } = eventDetail;
            const annotations = this.annotations;
            const frameOfReferenceSpecificAnnotations = annotations[FrameOfReferenceUID];
            if (!frameOfReferenceSpecificAnnotations) {
                return;
            }
            Object.keys(frameOfReferenceSpecificAnnotations).forEach((toolName) => {
                const toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[toolName];
                toolSpecificAnnotations.forEach((annotation) => {
                    const invalidated = annotation.invalidated;
                    if (invalidated !== undefined) {
                        annotation.invalidated = true;
                    }
                });
            });
        };
        this.getFramesOfReference = () => {
            return Object.keys(this.annotations);
        };
        this.getAnnotations = (groupKey, toolName) => {
            const annotations = this.annotations;
            if (!annotations[groupKey]) {
                return [];
            }
            if (toolName) {
                return annotations[groupKey][toolName]
                    ? annotations[groupKey][toolName]
                    : [];
            }
            return annotations[groupKey];
        };
        this.getAnnotation = (annotationUID) => {
            const annotations = this.annotations;
            for (const frameOfReferenceUID in annotations) {
                const frameOfReferenceAnnotations = annotations[frameOfReferenceUID];
                for (const toolName in frameOfReferenceAnnotations) {
                    const toolSpecificAnnotations = frameOfReferenceAnnotations[toolName];
                    for (const annotation of toolSpecificAnnotations) {
                        if (annotationUID === annotation.annotationUID) {
                            return annotation;
                        }
                    }
                }
            }
        };
        this.getNumberOfAnnotations = (groupKey, toolName) => {
            const annotations = this.getAnnotations(groupKey, toolName);
            if (!annotations.length) {
                return 0;
            }
            if (toolName) {
                return annotations.length;
            }
            let total = 0;
            for (const toolName in annotations) {
                total += annotations[toolName].length;
            }
            return total;
        };
        this.addAnnotation = (annotation, groupKey) => {
            const { metadata } = annotation;
            const { FrameOfReferenceUID, toolName } = metadata;
            groupKey = groupKey || FrameOfReferenceUID;
            if (isUnsafeKey(groupKey) || isUnsafeKey(toolName)) {
                return;
            }
            const annotations = this.annotations;
            let frameOfReferenceSpecificAnnotations = annotations[groupKey];
            if (!frameOfReferenceSpecificAnnotations) {
                annotations[groupKey] = {};
                frameOfReferenceSpecificAnnotations = annotations[groupKey];
            }
            let toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[toolName];
            if (!toolSpecificAnnotations) {
                frameOfReferenceSpecificAnnotations[toolName] = [];
                toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[toolName];
            }
            if (this.preprocessingFn) {
                annotation = this.preprocessingFn(annotation);
            }
            toolSpecificAnnotations.push(annotation);
        };
        this.removeAnnotation = (annotationUID) => {
            const { annotations } = this;
            for (const groupKey in annotations) {
                const groupAnnotations = annotations[groupKey];
                for (const toolName in groupAnnotations) {
                    const toolAnnotations = groupAnnotations[toolName];
                    const index = toolAnnotations.findIndex((annotation) => annotation.annotationUID === annotationUID);
                    if (index !== -1) {
                        toolAnnotations.splice(index, 1);
                        if (toolAnnotations.length === 0) {
                            delete groupAnnotations[toolName];
                        }
                    }
                }
                if (Object.keys(groupAnnotations).length === 0) {
                    delete annotations[groupKey];
                }
            }
        };
        this.removeAnnotations = (groupKey, toolName) => {
            const annotations = this.annotations;
            const removedAnnotations = [];
            if (!annotations[groupKey]) {
                return removedAnnotations;
            }
            if (toolName) {
                const annotationsForTool = annotations[groupKey][toolName];
                if (annotationsForTool) {
                    for (const annotation of annotationsForTool) {
                        this.removeAnnotation(annotation.annotationUID);
                        removedAnnotations.push(annotation);
                    }
                }
            }
            else {
                for (const toolName in annotations[groupKey]) {
                    const annotationsForTool = annotations[groupKey][toolName];
                    for (const annotation of annotationsForTool) {
                        this.removeAnnotation(annotation.annotationUID);
                        removedAnnotations.push(annotation);
                    }
                }
            }
            return removedAnnotations;
        };
        this.saveAnnotations = (groupKey, toolName) => {
            const annotations = this.annotations;
            if (groupKey && toolName) {
                const frameOfReferenceSpecificAnnotations = annotations[groupKey];
                if (!frameOfReferenceSpecificAnnotations) {
                    return;
                }
                const toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[toolName];
                return _cornerstonejs_core__rspack_import_0.utilities.deepClone(toolSpecificAnnotations);
            }
            else if (groupKey) {
                const frameOfReferenceSpecificAnnotations = annotations[groupKey];
                return _cornerstonejs_core__rspack_import_0.utilities.deepClone(frameOfReferenceSpecificAnnotations);
            }
            return _cornerstonejs_core__rspack_import_0.utilities.deepClone(annotations);
        };
        this.restoreAnnotations = (state, groupKey, toolName) => {
            const annotations = this.annotations;
            if (groupKey && toolName) {
                let frameOfReferenceSpecificAnnotations = annotations[groupKey];
                if (!frameOfReferenceSpecificAnnotations) {
                    annotations[groupKey] = {};
                    frameOfReferenceSpecificAnnotations = annotations[groupKey];
                }
                frameOfReferenceSpecificAnnotations[toolName] = state;
            }
            else if (groupKey) {
                annotations[groupKey] = state;
            }
            else {
                this.annotations = _cornerstonejs_core__rspack_import_0.utilities.deepClone(state);
            }
        };
        this.getAllAnnotations = () => {
            return Object.values(this.annotations)
                .map((frameOfReferenceSpecificAnnotations) => Object.values(frameOfReferenceSpecificAnnotations))
                .flat(2);
        };
        this.getNumberOfAllAnnotations = () => {
            let count = 0;
            const annotations = this.annotations;
            for (const groupKey in annotations) {
                const frameOfReferenceSpecificAnnotations = annotations[groupKey];
                for (const toolName in frameOfReferenceSpecificAnnotations) {
                    const toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[toolName];
                    count += toolSpecificAnnotations.length;
                }
            }
            return count;
        };
        this.removeAllAnnotations = () => {
            const removedAnnotations = [];
            for (const annotation of this.getAllAnnotations()) {
                this.removeAnnotation(annotation.annotationUID);
                removedAnnotations.push(annotation);
            }
            return removedAnnotations;
        };
        if (!uid) {
            uid = _cornerstonejs_core__rspack_import_0.utilities.uuidv4();
        }
        this.annotations = {};
        this.uid = uid;
        _cornerstonejs_core__rspack_import_0.eventTarget.addEventListener(_cornerstonejs_core__rspack_import_0.Enums.Events.IMAGE_VOLUME_MODIFIED, this._imageVolumeModifiedHandler);
    }
    setPreprocessingFn(preprocessingFn) {
        this.preprocessingFn = preprocessingFn;
    }
}
const defaultFrameOfReferenceSpecificAnnotationManager = new FrameOfReferenceSpecificAnnotationManager('DEFAULT');

/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (FrameOfReferenceSpecificAnnotationManager)));

__webpack_require__.d(__webpack_exports__, {
}, {
  H: defaultFrameOfReferenceSpecificAnnotationManager
});


},
64796(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _annotationState_js__rspack_import_2 = __webpack_require__(77864);



const globalLockedAnnotationUIDsSet = new Set();
function setAnnotationLocked(annotationUID, locked = true) {
    const detail = makeEventDetail();
    if (annotationUID) {
        if (locked) {
            lock(annotationUID, globalLockedAnnotationUIDsSet, detail);
        }
        else {
            unlock(annotationUID, globalLockedAnnotationUIDsSet, detail);
        }
    }
    publish(detail, globalLockedAnnotationUIDsSet);
}
function unlockAllAnnotations() {
    const detail = makeEventDetail();
    clearLockedAnnotationsSet(globalLockedAnnotationUIDsSet, detail);
    publish(detail, globalLockedAnnotationUIDsSet);
}
function getAnnotationsLocked() {
    return Array.from(globalLockedAnnotationUIDsSet);
}
function isAnnotationLocked(annotationUID) {
    return globalLockedAnnotationUIDsSet.has(annotationUID);
}
function getAnnotationsLockedCount() {
    return globalLockedAnnotationUIDsSet.size;
}
function checkAndSetAnnotationLocked(annotationUID) {
    const isLocked = isAnnotationLocked(annotationUID);
    setAnnotationLocked(annotationUID, isLocked);
    return isLocked;
}
function makeEventDetail() {
    return Object.freeze({
        added: [],
        removed: [],
        locked: [],
    });
}
function lock(annotationUID, lockedAnnotationUIDsSet, detail) {
    if (!lockedAnnotationUIDsSet.has(annotationUID)) {
        lockedAnnotationUIDsSet.add(annotationUID);
        detail.added.push(annotationUID);
        const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(annotationUID);
        if (annotation) {
            annotation.isLocked = true;
        }
    }
}
function unlock(annotationUID, lockedAnnotationUIDsSet, detail) {
    if (lockedAnnotationUIDsSet.delete(annotationUID)) {
        detail.removed.push(annotationUID);
        const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(annotationUID);
        if (annotation) {
            annotation.isLocked = false;
        }
    }
}
function clearLockedAnnotationsSet(lockedAnnotationUIDsSet, detail) {
    lockedAnnotationUIDsSet.forEach((annotationUID) => {
        unlock(annotationUID, lockedAnnotationUIDsSet, detail);
    });
}
function publish(detail, lockedAnnotationUIDsSet) {
    if (detail.added.length > 0 || detail.removed.length > 0) {
        lockedAnnotationUIDsSet.forEach((item) => void detail.locked.push(item));
        (0,_cornerstonejs_core__rspack_import_0.triggerEvent)(_cornerstonejs_core__rspack_import_0.eventTarget, _enums_index_js__rspack_import_1.Events.ANNOTATION_LOCK_CHANGE, detail);
    }
}


__webpack_require__.d(__webpack_exports__, {
  checkAndSetAnnotationLocked: () => (checkAndSetAnnotationLocked),
  isAnnotationLocked: () => (isAnnotationLocked),
  setAnnotationLocked: () => (setAnnotationLocked)
});


},
49151(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _annotationState_js__rspack_import_2 = __webpack_require__(77864);



const selectedAnnotationUIDs = new Set();
function setAnnotationSelected(annotationUID, selected = true, preserveSelected = false) {
    if (selected) {
        selectAnnotation(annotationUID, preserveSelected);
    }
    else {
        deselectAnnotation(annotationUID);
    }
}
function selectAnnotation(annotationUID, preserveSelected = false) {
    const detail = makeEventDetail();
    if (!preserveSelected) {
        clearSelectionSet(selectedAnnotationUIDs, detail);
        const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(annotationUID);
        if (annotation) {
            annotation.isSelected = true;
        }
    }
    if (annotationUID && !selectedAnnotationUIDs.has(annotationUID)) {
        selectedAnnotationUIDs.add(annotationUID);
        detail.added.push(annotationUID);
        const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(annotationUID);
        if (annotation) {
            annotation.isSelected = true;
        }
    }
    publish(detail, selectedAnnotationUIDs);
}
function deselectAnnotation(annotationUID) {
    const detail = makeEventDetail();
    if (annotationUID) {
        if (selectedAnnotationUIDs.delete(annotationUID)) {
            detail.removed.push(annotationUID);
            const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(annotationUID);
            annotation.isSelected = false;
        }
    }
    else {
        clearSelectionSet(selectedAnnotationUIDs, detail);
    }
    publish(detail, selectedAnnotationUIDs);
}
function getAnnotationsSelected() {
    return Array.from(selectedAnnotationUIDs);
}
function getAnnotationsSelectedByToolName(toolName) {
    return getAnnotationsSelected().filter((annotationUID) => {
        const annotation = getAnnotation(annotationUID);
        return annotation?.metadata?.toolName === toolName;
    });
}
function isAnnotationSelected(annotationUID) {
    return selectedAnnotationUIDs.has(annotationUID);
}
function getAnnotationsSelectedCount() {
    return selectedAnnotationUIDs.size;
}
function makeEventDetail() {
    return Object.freeze({
        added: [],
        removed: [],
        selection: [],
    });
}
function clearSelectionSet(selectionSet, detail) {
    selectionSet.forEach((value) => {
        if (selectionSet.delete(value)) {
            detail.removed.push(value);
            const annotation = (0,_annotationState_js__rspack_import_2.getAnnotation)(value);
            if (annotation) {
                annotation.isSelected = false;
            }
        }
    });
}
function publish(detail, selectionSet) {
    if (detail.added.length > 0 || detail.removed.length > 0) {
        selectionSet.forEach((item) => void detail.selection.push(item));
        (0,_cornerstonejs_core__rspack_import_0.triggerEvent)(_cornerstonejs_core__rspack_import_0.eventTarget, _enums_index_js__rspack_import_1.Events.ANNOTATION_SELECTION_CHANGE, detail);
    }
}


__webpack_require__.d(__webpack_exports__, {
  deselectAnnotation: () => (deselectAnnotation),
  isAnnotationSelected: () => (isAnnotationSelected),
  setAnnotationSelected: () => (setAnnotationSelected)
});


},
77864(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _helpers_state_js__rspack_import_1 = __webpack_require__(70033);


let defaultManager;
function getAnnotationManager() {
    return defaultManager;
}
function setAnnotationManager(annotationManager) {
    defaultManager = annotationManager;
}
function getAnnotations(toolName, annotationGroupSelector) {
    const manager = getAnnotationManager();
    const groupKey = manager.getGroupKey(annotationGroupSelector);
    return manager.getAnnotations(groupKey, toolName);
}
function getAnnotation(annotationUID) {
    const manager = getAnnotationManager();
    return manager.getAnnotation(annotationUID);
}
function getAllAnnotations() {
    const manager = getAnnotationManager();
    return manager.getAllAnnotations();
}
function clearParentAnnotation(annotation) {
    const { annotationUID: childUID, parentAnnotationUID } = annotation;
    if (!parentAnnotationUID) {
        return;
    }
    const parentAnnotation = getAnnotation(parentAnnotationUID);
    const childUIDIndex = parentAnnotation.childAnnotationUIDs.indexOf(childUID);
    parentAnnotation.childAnnotationUIDs.splice(childUIDIndex, 1);
    annotation.parentAnnotationUID = undefined;
}
function addChildAnnotation(parentAnnotation, childAnnotation) {
    const { annotationUID: parentUID } = parentAnnotation;
    const { annotationUID: childUID } = childAnnotation;
    clearParentAnnotation(childAnnotation);
    if (!parentAnnotation.childAnnotationUIDs) {
        parentAnnotation.childAnnotationUIDs = [];
    }
    if (parentAnnotation.childAnnotationUIDs.includes(childUID)) {
        return;
    }
    parentAnnotation.childAnnotationUIDs.push(childUID);
    childAnnotation.parentAnnotationUID = parentUID;
}
function getParentAnnotation(annotation) {
    return annotation.parentAnnotationUID
        ? getAnnotation(annotation.parentAnnotationUID)
        : undefined;
}
function getChildAnnotations(annotation) {
    return (annotation.childAnnotationUIDs?.map((childAnnotationUID) => getAnnotation(childAnnotationUID)) ?? []);
}
function addAnnotation(annotation, annotationGroupSelector) {
    if (!annotation.annotationUID) {
        annotation.annotationUID = _cornerstonejs_core__rspack_import_0.utilities.uuidv4();
    }
    const manager = getAnnotationManager();
    if (annotationGroupSelector instanceof HTMLDivElement &&
        (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(annotationGroupSelector)) {
        const groupKey = manager.getGroupKey(annotationGroupSelector);
        manager.addAnnotation(annotation, groupKey);
        (0,_helpers_state_js__rspack_import_1.triggerAnnotationAddedForElement)(annotation, annotationGroupSelector);
    }
    else {
        manager.addAnnotation(annotation, undefined);
        (0,_helpers_state_js__rspack_import_1.triggerAnnotationAddedForFOR)(annotation);
    }
    return annotation.annotationUID;
}
function getNumberOfAnnotations(toolName, annotationGroupSelector) {
    const manager = getAnnotationManager();
    const groupKey = manager.getGroupKey(annotationGroupSelector);
    return manager.getNumberOfAnnotations(groupKey, toolName);
}
function removeAnnotation(annotationUID) {
    if (!annotationUID) {
        return;
    }
    const manager = getAnnotationManager();
    const annotation = manager.getAnnotation(annotationUID);
    if (!annotation) {
        return;
    }
    annotation.childAnnotationUIDs?.forEach((childAnnotationUID) => removeAnnotation(childAnnotationUID));
    manager.removeAnnotation(annotationUID);
    (0,_helpers_state_js__rspack_import_1.triggerAnnotationRemoved)({ annotation, annotationManagerUID: manager.uid });
}
function removeAllAnnotations() {
    const manager = getAnnotationManager();
    const removedAnnotations = manager.removeAllAnnotations();
    for (const annotation of removedAnnotations) {
        (0,_helpers_state_js__rspack_import_1.triggerAnnotationRemoved)({
            annotation,
            annotationManagerUID: manager.uid,
        });
    }
}
function removeAnnotations(toolName, annotationGroupSelector) {
    const manager = getAnnotationManager();
    const groupKey = manager.getGroupKey(annotationGroupSelector);
    const removedAnnotations = manager.removeAnnotations(groupKey, toolName);
    for (const annotation of removedAnnotations) {
        (0,_helpers_state_js__rspack_import_1.triggerAnnotationRemoved)({
            annotation,
            annotationManagerUID: manager.uid,
        });
    }
}
function invalidateAnnotation(annotation) {
    let currAnnotation = annotation;
    while (currAnnotation) {
        currAnnotation.invalidated = true;
        currAnnotation = currAnnotation.parentAnnotationUID
            ? getAnnotation(currAnnotation.parentAnnotationUID)
            : undefined;
    }
}


__webpack_require__.d(__webpack_exports__, {
  addAnnotation: () => (addAnnotation),
  addChildAnnotation: () => (addChildAnnotation),
  clearParentAnnotation: () => (clearParentAnnotation),
  getAllAnnotations: () => (getAllAnnotations),
  getAnnotation: () => (getAnnotation),
  getAnnotationManager: () => (getAnnotationManager),
  getAnnotations: () => (getAnnotations),
  getChildAnnotations: () => (getChildAnnotations),
  getNumberOfAnnotations: () => (getNumberOfAnnotations),
  getParentAnnotation: () => (getParentAnnotation),
  invalidateAnnotation: () => (invalidateAnnotation),
  removeAllAnnotations: () => (removeAllAnnotations),
  removeAnnotation: () => (removeAnnotation),
  removeAnnotations: () => (removeAnnotations),
  setAnnotationManager: () => (setAnnotationManager)
});


},
18785(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _annotationSelection_js__rspack_import_2 = __webpack_require__(49151);
/* import */ var _annotationState_js__rspack_import_3 = __webpack_require__(77864);




const globalHiddenAnnotationUIDsSet = new Set();
function setAnnotationVisibility(annotationUID, visible = true) {
    const detail = makeEventDetail();
    if (annotationUID) {
        if (visible) {
            show(annotationUID, globalHiddenAnnotationUIDsSet, detail);
        }
        else {
            hide(annotationUID, globalHiddenAnnotationUIDsSet, detail);
        }
    }
    publish(detail);
}
function showAllAnnotations() {
    const detail = makeEventDetail();
    globalHiddenAnnotationUIDsSet.forEach((annotationUID) => {
        show(annotationUID, globalHiddenAnnotationUIDsSet, detail);
    });
    publish(detail);
}
function isAnnotationVisible(annotationUID) {
    const annotation = (0,_annotationState_js__rspack_import_3.getAnnotation)(annotationUID);
    if (annotation) {
        return !globalHiddenAnnotationUIDsSet.has(annotationUID);
    }
}
function makeEventDetail() {
    return Object.freeze({
        lastVisible: [],
        lastHidden: [],
        hidden: [],
    });
}
function show(annotationUID, annotationUIDsSet, detail) {
    if (annotationUIDsSet.delete(annotationUID)) {
        detail.lastVisible.push(annotationUID);
        const annotation = (0,_annotationState_js__rspack_import_3.getAnnotation)(annotationUID);
        annotation.isVisible = true;
    }
}
function hide(annotationUID, annotationUIDsSet, detail) {
    if (!annotationUIDsSet.has(annotationUID)) {
        annotationUIDsSet.add(annotationUID);
        if ((0,_annotationSelection_js__rspack_import_2.isAnnotationSelected)(annotationUID)) {
            (0,_annotationSelection_js__rspack_import_2.deselectAnnotation)(annotationUID);
        }
        detail.lastHidden.push(annotationUID);
        const annotation = (0,_annotationState_js__rspack_import_3.getAnnotation)(annotationUID);
        annotation.isVisible = false;
    }
}
function publish(detail) {
    if (detail.lastHidden.length > 0 || detail.lastVisible.length > 0) {
        globalHiddenAnnotationUIDsSet.forEach((item) => void detail.hidden.push(item));
        (0,_cornerstonejs_core__rspack_import_0.triggerEvent)(_cornerstonejs_core__rspack_import_0.eventTarget, _enums_index_js__rspack_import_1.Events.ANNOTATION_VISIBILITY_CHANGE, detail);
    }
}
function checkAndSetAnnotationVisibility(annotationUID) {
    const isVisible = !globalHiddenAnnotationUIDsSet.has(annotationUID);
    setAnnotationVisibility(annotationUID, isVisible);
    return isVisible;
}


__webpack_require__.d(__webpack_exports__, {
  checkAndSetAnnotationVisibility: () => (checkAndSetAnnotationVisibility),
  isAnnotationVisible: () => (isAnnotationVisible)
});


},
52646(__unused_rspack___webpack_module__, __webpack_exports__) {
class ToolStyle {
    constructor() {
        const defaultConfig = {
            color: 'rgb(255, 255, 0)',
            colorHighlighted: 'rgb(0, 255, 0)',
            colorSelected: 'rgb(0, 220, 0)',
            colorLocked: 'rgb(209, 193, 90)',
            lineWidth: '1',
            lineDash: '',
            shadow: true,
            textBoxVisibility: true,
            textBoxFontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            textBoxFontSize: '14px',
            textBoxColor: 'rgb(255, 255, 0)',
            textBoxColorHighlighted: 'rgb(0, 255, 0)',
            textBoxColorSelected: 'rgb(0, 255, 0)',
            textBoxColorLocked: 'rgb(209, 193, 90)',
            textBoxBackground: '',
            textBoxLinkLineWidth: '1',
            textBoxLinkLineDash: '2,3',
            textBoxShadow: true,
            markerSize: '10',
            angleArcLineDash: '',
        };
        this._initializeConfig(defaultConfig);
    }
    getAnnotationToolStyles(annotationUID) {
        return this.config.annotations && this.config.annotations[annotationUID];
    }
    getViewportToolStyles(viewportId) {
        return this.config.viewports && this.config.viewports[viewportId];
    }
    getToolGroupToolStyles(toolGroupId) {
        return this.config.toolGroups && this.config.toolGroups[toolGroupId];
    }
    getDefaultToolStyles() {
        return this.config.default;
    }
    setAnnotationStyles(annotationUID, styles) {
        let annotationSpecificStyles = this.config.annotations;
        if (!annotationSpecificStyles) {
            this.config = {
                ...this.config,
                annotations: {},
            };
            annotationSpecificStyles = this.config.annotations;
        }
        annotationSpecificStyles[annotationUID] = styles;
    }
    setViewportToolStyles(viewportId, styles) {
        let viewportSpecificStyles = this.config.viewports;
        if (!viewportSpecificStyles) {
            this.config = {
                ...this.config,
                viewports: {},
            };
            viewportSpecificStyles = this.config.viewports;
        }
        viewportSpecificStyles[viewportId] = styles;
    }
    setToolGroupToolStyles(toolGroupId, styles) {
        let toolGroupSpecificStyles = this.config.toolGroups;
        if (!toolGroupSpecificStyles) {
            this.config = {
                ...this.config,
                toolGroups: {},
            };
            toolGroupSpecificStyles = this.config.toolGroups;
        }
        toolGroupSpecificStyles[toolGroupId] = styles;
    }
    setDefaultToolStyles(styles) {
        this.config.default = styles;
    }
    getStyleProperty(toolStyle, specifications) {
        const { annotationUID, viewportId, toolGroupId, toolName } = specifications;
        return this._getToolStyle(toolStyle, annotationUID, viewportId, toolGroupId, toolName);
    }
    _getToolStyle(property, annotationUID, viewportId, toolGroupId, toolName) {
        if (annotationUID) {
            const annotationToolStyles = this.getAnnotationToolStyles(annotationUID);
            if (annotationToolStyles) {
                if (annotationToolStyles[property] !== undefined) {
                    return annotationToolStyles[property];
                }
            }
        }
        if (viewportId) {
            const viewportToolStyles = this.getViewportToolStyles(viewportId);
            if (viewportToolStyles) {
                if (viewportToolStyles[toolName] &&
                    viewportToolStyles[toolName][property] !== undefined) {
                    return viewportToolStyles[toolName][property];
                }
                if (viewportToolStyles.global &&
                    viewportToolStyles.global[property] !== undefined) {
                    return viewportToolStyles.global[property];
                }
            }
        }
        if (toolGroupId) {
            const toolGroupToolStyles = this.getToolGroupToolStyles(toolGroupId);
            if (toolGroupToolStyles) {
                if (toolGroupToolStyles[toolName] &&
                    toolGroupToolStyles[toolName][property] !== undefined) {
                    return toolGroupToolStyles[toolName][property];
                }
                if (toolGroupToolStyles.global &&
                    toolGroupToolStyles.global[property] !== undefined) {
                    return toolGroupToolStyles.global[property];
                }
            }
        }
        const globalStyles = this.getDefaultToolStyles();
        if (globalStyles[toolName] &&
            globalStyles[toolName][property] !== undefined) {
            return globalStyles[toolName][property];
        }
        if (globalStyles.global && globalStyles.global[property] !== undefined) {
            return globalStyles.global[property];
        }
    }
    _initializeConfig(config) {
        const toolStyles = {};
        for (const name in config) {
            toolStyles[name] = config[name];
        }
        this.config = {
            default: {
                global: toolStyles,
            },
        };
    }
}
const toolStyle = new ToolStyle();
/* export default */ __webpack_exports__.A = (toolStyle);


},
67369(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  getState: () => (/* reexport */ getState/* ["default"] */.A)
});

// UNUSED EXPORTS: getFont, style

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/getState.js
var getState = __webpack_require__(49396);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/helpers.js
var helpers = __webpack_require__(91336);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/getFont.js

function getFont(styleSpecifier, state, mode) {
    const fontSize = getStyleProperty('textBoxFontSize', styleSpecifier, state, mode);
    const fontFamily = getStyleProperty('textBoxFontFamily', styleSpecifier, state, mode);
    return `${fontSize}px ${fontFamily}`;
}
/* export default */ var config_getFont = ((/* unused pure expression or super */ null && (getFont)));

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/ToolStyle.js
var ToolStyle = __webpack_require__(52646);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/index.js






},
51236(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  state: () => (/* binding */ annotation_state)
});

// UNUSED EXPORTS: AnnotationGroup, FrameOfReferenceSpecificAnnotationManager, config, locking, selection, visibility

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/config/index.js + 1 modules
var config = __webpack_require__(67369);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationLocking.js
var annotationLocking = __webpack_require__(64796);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationSelection.js
var annotationSelection = __webpack_require__(49151);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationState.js
var annotationState = __webpack_require__(77864);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/helpers/state.js
var state = __webpack_require__(70033);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationVisibility.js
var annotationVisibility = __webpack_require__(18785);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/FrameOfReferenceSpecificAnnotationManager.js
var FrameOfReferenceSpecificAnnotationManager = __webpack_require__(52997);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/Events.js
var enums_Events = __webpack_require__(38021);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/AnnotationGroup.js



class AnnotationGroup {
    constructor() {
        this.annotationUIDs = new Set();
        this._isVisible = true;
        this.visibleFilter = this.unboundVisibleFilter.bind(this);
    }
    unboundVisibleFilter(uid) {
        return !this._isVisible || !this.annotationUIDs.has(uid);
    }
    has(uid) {
        return this.annotationUIDs.has(uid);
    }
    setVisible(isVisible = true, baseEvent, filter) {
        if (this._isVisible === isVisible) {
            return;
        }
        this._isVisible = isVisible;
        this.annotationUIDs.forEach((uid) => {
            const annotation = getAnnotation(uid);
            if (!annotation) {
                this.annotationUIDs.delete(uid);
                return;
            }
            if (annotation.isVisible === isVisible) {
                return;
            }
            if (!isVisible && filter?.(uid) === false) {
                return;
            }
            annotation.isVisible = isVisible;
            const eventDetail = {
                ...baseEvent,
                annotation,
            };
            triggerEvent(eventTarget, Events.ANNOTATION_MODIFIED, eventDetail);
        });
    }
    get isVisible() {
        return this._isVisible;
    }
    findNearby(uid, direction) {
        const uids = [...this.annotationUIDs];
        if (uids.length === 0) {
            return null;
        }
        if (!uid) {
            return uids[direction === 1 ? 0 : uids.length - 1];
        }
        const index = uids.indexOf(uid);
        if (index === -1 ||
            index + direction < 0 ||
            index + direction >= uids.length) {
            return null;
        }
        return uids[index + direction];
    }
    add(...annotationUIDs) {
        annotationUIDs.forEach((annotationUID) => this.annotationUIDs.add(annotationUID));
    }
    remove(...annotationUIDs) {
        annotationUIDs.forEach((annotationUID) => this.annotationUIDs.delete(annotationUID));
    }
    clear() {
        this.annotationUIDs.clear();
    }
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/resetAnnotationManager.js + 1 modules
var resetAnnotationManager = __webpack_require__(75907);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/index.js









const annotation_state = {
    ...annotationState,
    ...state,
    resetAnnotationManager: resetAnnotationManager/* .resetAnnotationManager */.c,
};



},
91155(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_2 = __webpack_require__(1282);
/* import */ var _kitware_vtk_js_Common_DataModel_PiecewiseFunction_js__rspack_import_3 = __webpack_require__(25837);
/* import */ var _helpers_getViewportLabelmapRenderMode_js__rspack_import_4 = __webpack_require__(15422);
/* import */ var _triggerSegmentationEvents_js__rspack_import_5 = __webpack_require__(11815);
/* import */ var _SegmentationStyle_js__rspack_import_6 = __webpack_require__(29966);
/* import */ var _events_triggerSegmentationAdded_js__rspack_import_7 = __webpack_require__(84539);
/* import */ var _labelmapModel_index_js__rspack_import_8 = __webpack_require__(82159);










const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.SegmentationStateManager');
const initialDefaultState = {
    colorLUT: [],
    segmentations: [],
    viewportSegRepresentations: {},
};
class SegmentationStateManager {
    constructor(uid) {
        uid ||= _cornerstonejs_core__rspack_import_0.utilities.uuidv4();
        this.state = Object.freeze(_cornerstonejs_core__rspack_import_0.utilities.deepClone(initialDefaultState));
        this.uid = uid;
        this.labelmapImageReferenceResolver = new _labelmapModel_index_js__rspack_import_8/* .LabelmapImageReferenceResolver */.Lp(this.getSegmentation.bind(this));
    }
    getState() {
        return this.state;
    }
    updateState(updater) {
        const newState = _cornerstonejs_core__rspack_import_0.utilities.deepClone(this.state);
        updater(newState);
        this.state = Object.freeze(newState);
    }
    getColorLUT(lutIndex) {
        return this.state.colorLUT[lutIndex];
    }
    getNextColorLUTIndex() {
        return this.state.colorLUT.length;
    }
    resetState() {
        this.labelmapImageReferenceResolver.reset();
        this.state = Object.freeze(_cornerstonejs_core__rspack_import_0.utilities.deepClone(initialDefaultState));
    }
    getSegmentation(segmentationId) {
        return this.state.segmentations.find((segmentation) => segmentation.segmentationId === segmentationId);
    }
    updateSegmentation(segmentationId, payload) {
        this.updateState((draftState) => {
            const segmentation = draftState.segmentations.find((segmentation) => segmentation.segmentationId === segmentationId);
            if (!segmentation) {
                cs3dLogger.warn(`Segmentation with id ${segmentationId} not found. Update aborted.`);
                return;
            }
            Object.assign(segmentation, payload);
            if (payload.label !== undefined &&
                payload.labelIsGenerated === undefined) {
                segmentation.labelIsGenerated = false;
            }
            if (segmentation.representationData?.Labelmap) {
                (0,_labelmapModel_index_js__rspack_import_8/* .ensureLabelmapState */.uk)(segmentation);
                (0,_labelmapModel_index_js__rspack_import_8/* .syncLegacyLabelmapData */.xS)(segmentation);
            }
        });
        (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationModified)(segmentationId);
    }
    addSegmentation(segmentation) {
        if (this.getSegmentation(segmentation.segmentationId)) {
            throw new Error(`Segmentation with id ${segmentation.segmentationId} already exists`);
        }
        this.updateState((state) => {
            const newSegmentation = _cornerstonejs_core__rspack_import_0.utilities.deepClone(segmentation);
            if (newSegmentation.representationData?.Labelmap) {
                (0,_labelmapModel_index_js__rspack_import_8/* .ensureLabelmapState */.uk)(newSegmentation);
                (0,_labelmapModel_index_js__rspack_import_8/* .syncLegacyLabelmapData */.xS)(newSegmentation);
            }
            const labelmapData = newSegmentation.representationData.Labelmap;
            if (labelmapData?.volumeId && !('imageIds' in labelmapData)) {
                const imageIds = this.getLabelmapImageIds(newSegmentation.representationData);
                newSegmentation.representationData
                    .Labelmap.imageIds = imageIds;
            }
            state.segmentations.push(newSegmentation);
        });
        (0,_events_triggerSegmentationAdded_js__rspack_import_7/* .triggerSegmentationAdded */.R)(segmentation.segmentationId);
    }
    removeSegmentation(segmentationId) {
        this.labelmapImageReferenceResolver.removeSegmentation(segmentationId);
        this.updateState((state) => {
            const filteredSegmentations = state.segmentations.filter((segmentation) => segmentation.segmentationId !== segmentationId);
            state.segmentations.splice(0, state.segmentations.length, ...filteredSegmentations);
        });
        (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRemoved)(segmentationId);
    }
    addSegmentationRepresentation(viewportId, segmentationId, type, renderingConfig) {
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElementByViewportId)(viewportId);
        if (!enabledElement) {
            return;
        }
        const existingRepresentations = this.getSegmentationRepresentations(viewportId, {
            type: type,
            segmentationId,
        });
        if (existingRepresentations.length > 0) {
            cs3dLogger.debug('A segmentation representation of type', type, 'already exists in viewport', viewportId, 'for segmentation', segmentationId);
            (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationModified)(viewportId, segmentationId, type);
            return;
        }
        this.updateState((state) => {
            if (!state.viewportSegRepresentations[viewportId]) {
                state.viewportSegRepresentations[viewportId] = [];
                _SegmentationStyle_js__rspack_import_6/* .segmentationStyle.setRenderInactiveSegmentations */.Y.setRenderInactiveSegmentations(viewportId, true);
            }
            if (type !== _enums_index_js__rspack_import_1.SegmentationRepresentations.Labelmap) {
                this.addDefaultSegmentationRepresentation(state, viewportId, segmentationId, type, renderingConfig);
            }
            else {
                this.addLabelmapRepresentation(state, viewportId, segmentationId, renderingConfig);
            }
        });
        (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationModified)(viewportId, segmentationId, type);
    }
    addDefaultSegmentationRepresentation(state, viewportId, segmentationId, type, renderingConfig) {
        const segmentation = state.segmentations.find((segmentation) => segmentation.segmentationId === segmentationId);
        if (!segmentation) {
            return;
        }
        const segmentReps = {};
        Object.keys(segmentation.segments).forEach((segmentIndex) => {
            segmentReps[Number(segmentIndex)] = {
                visible: true,
            };
        });
        state.viewportSegRepresentations[viewportId].push({
            segmentationId,
            type,
            active: true,
            visible: true,
            colorLUTIndex: renderingConfig?.colorLUTIndex || 0,
            segments: segmentReps,
            config: {
                ...getDefaultRenderingConfig(type),
                ...renderingConfig,
            },
        });
        this._setActiveSegmentation(state, viewportId, segmentationId);
    }
    addLabelmapRepresentation(state, viewportId, segmentationId, renderingConfig = getDefaultRenderingConfig(_enums_index_js__rspack_import_1.SegmentationRepresentations.Labelmap)) {
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElementByViewportId)(viewportId);
        if (!enabledElement) {
            return;
        }
        const segmentation = this.getSegmentation(segmentationId);
        if (!segmentation) {
            return;
        }
        const { representationData } = segmentation;
        if (!representationData.Labelmap) {
            return this.addDefaultSegmentationRepresentation(state, viewportId, segmentationId, _enums_index_js__rspack_import_1.SegmentationRepresentations.Labelmap, renderingConfig);
        }
        this.processLabelmapRepresentationAddition(viewportId, segmentationId);
        this.addDefaultSegmentationRepresentation(state, viewportId, segmentationId, _enums_index_js__rspack_import_1.SegmentationRepresentations.Labelmap, renderingConfig);
    }
    async processLabelmapRepresentationAddition(viewportId, segmentationId) {
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElementByViewportId)(viewportId);
        if (!enabledElement) {
            return;
        }
        const segmentation = this.getSegmentation(segmentationId);
        if (!segmentation) {
            return;
        }
        const volumeViewport = (0,_helpers_getViewportLabelmapRenderMode_js__rspack_import_4/* ["default"] */.A)(enabledElement.viewport) === 'volume';
        const { representationData } = segmentation;
        const isBaseVolumeSegmentation = !!representationData.Labelmap.volumeId;
        if (!volumeViewport && !isBaseVolumeSegmentation) {
            !this.updateLabelmapSegmentationImageReferences(viewportId, segmentation.segmentationId);
        }
    }
    updateLabelmapSegmentationImageReferences(viewportId, segmentationId) {
        return this.labelmapImageReferenceResolver.updateLabelmapSegmentationImageReferences(viewportId, segmentationId);
    }
    getLabelmapImageIds(representationData) {
        return this.labelmapImageReferenceResolver.getLabelmapImageIds(representationData);
    }
    getLabelmapImageIdsForImageId(imageId, segmentationId) {
        return this.labelmapImageReferenceResolver.getLabelmapImageIdsForImageId(imageId, segmentationId);
    }
    getCurrentLabelmapImageIdsForViewport(viewportId, segmentationId) {
        return this.labelmapImageReferenceResolver.getCurrentLabelmapImageIdsForViewport(viewportId, segmentationId);
    }
    getCurrentLabelmapImageIdForViewport(viewportId, segmentationId) {
        return this.labelmapImageReferenceResolver.getCurrentLabelmapImageIdForViewport(viewportId, segmentationId);
    }
    getStackSegmentationImageIdsForViewport(viewportId, segmentationId) {
        return this.labelmapImageReferenceResolver.getStackSegmentationImageIdsForViewport(viewportId, segmentationId);
    }
    removeSegmentationRepresentationsInternal(viewportId, specifier) {
        const removedRepresentations = [];
        this.updateState((state) => {
            if (!state.viewportSegRepresentations[viewportId]) {
                return;
            }
            const currentRepresentations = state.viewportSegRepresentations[viewportId];
            let activeRepresentationRemoved = false;
            if (!specifier ||
                Object.values(specifier).every((value) => value === undefined)) {
                removedRepresentations.push(...currentRepresentations);
                delete state.viewportSegRepresentations[viewportId];
            }
            else {
                const { segmentationId, type } = specifier;
                state.viewportSegRepresentations[viewportId] =
                    currentRepresentations.filter((representation) => {
                        const shouldRemove = (segmentationId &&
                            type &&
                            representation.segmentationId === segmentationId &&
                            representation.type === type) ||
                            (segmentationId &&
                                !type &&
                                representation.segmentationId === segmentationId) ||
                            (!segmentationId && type && representation.type === type);
                        if (shouldRemove) {
                            removedRepresentations.push(representation);
                            if (representation.active) {
                                activeRepresentationRemoved = true;
                            }
                        }
                        return !shouldRemove;
                    });
                if (state.viewportSegRepresentations[viewportId].length === 0) {
                    delete state.viewportSegRepresentations[viewportId];
                }
                else if (activeRepresentationRemoved) {
                    const remainingRepresentations = state.viewportSegRepresentations[viewportId];
                    const hasActiveRepresentation = remainingRepresentations.some((representation) => representation.active);
                    if (!hasActiveRepresentation) {
                        remainingRepresentations[0].active = true;
                    }
                }
            }
        });
        return removedRepresentations;
    }
    removeSegmentationRepresentations(viewportId, specifier) {
        const removedRepresentations = this.removeSegmentationRepresentationsInternal(viewportId, specifier);
        removedRepresentations.forEach((representation) => {
            (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationRemoved)(viewportId, representation.segmentationId, representation.type);
        });
        const activeRepresentation = this.getSegmentationRepresentations(viewportId).find((representation) => representation.active);
        if (activeRepresentation) {
            (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationModified)(viewportId, activeRepresentation.segmentationId, activeRepresentation.type);
        }
        return removedRepresentations;
    }
    removeSegmentationRepresentation(viewportId, specifier, suppressEvent) {
        const removedRepresentations = this.removeSegmentationRepresentationsInternal(viewportId, specifier);
        if (!suppressEvent) {
            removedRepresentations.forEach(({ segmentationId, type }) => {
                (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationRemoved)(viewportId, segmentationId, type);
            });
        }
        return removedRepresentations;
    }
    _setActiveSegmentation(state, viewportId, segmentationId) {
        const viewport = state.viewportSegRepresentations[viewportId];
        if (!viewport) {
            return;
        }
        viewport.forEach((value) => {
            value.active = value.segmentationId === segmentationId;
        });
    }
    setActiveSegmentation(viewportId, segmentationId) {
        this.updateState((state) => {
            const viewport = state.viewportSegRepresentations[viewportId];
            if (!viewport) {
                return;
            }
            viewport.forEach((value) => {
                value.active = value.segmentationId === segmentationId;
            });
        });
        (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationModified)(viewportId, segmentationId);
    }
    getActiveSegmentation(viewportId) {
        if (!this.state.viewportSegRepresentations[viewportId]) {
            return;
        }
        const activeSegRep = this.state.viewportSegRepresentations[viewportId].find((segRep) => segRep.active);
        if (!activeSegRep) {
            return;
        }
        return this.getSegmentation(activeSegRep.segmentationId);
    }
    getSegmentationRepresentations(viewportId, specifier = {}) {
        const viewportRepresentations = this.state.viewportSegRepresentations[viewportId];
        if (!viewportRepresentations) {
            return [];
        }
        if (!specifier.type && !specifier.segmentationId) {
            return viewportRepresentations;
        }
        return viewportRepresentations.filter((representation) => {
            const typeMatch = specifier.type
                ? representation.type === specifier.type
                : true;
            const idMatch = specifier.segmentationId
                ? representation.segmentationId === specifier.segmentationId
                : true;
            return typeMatch && idMatch;
        });
    }
    getSegmentationRepresentation(viewportId, specifier) {
        return this.getSegmentationRepresentations(viewportId, specifier)[0];
    }
    getSegmentationRepresentationVisibility(viewportId, specifier) {
        const viewportRepresentation = this.getSegmentationRepresentation(viewportId, specifier);
        return viewportRepresentation?.visible;
    }
    setSegmentationRepresentationVisibility(viewportId, specifier, visible) {
        this.updateState((state) => {
            const viewportRepresentations = state.viewportSegRepresentations[viewportId]?.filter((representation) => representation.segmentationId === specifier.segmentationId &&
                representation.type === specifier.type);
            if (!viewportRepresentations) {
                return;
            }
            viewportRepresentations.forEach((representation) => {
                representation.visible = visible;
                Object.values(representation.segments).forEach((segment) => {
                    segment.visible = visible;
                });
            });
        });
        (0,_triggerSegmentationEvents_js__rspack_import_5.triggerSegmentationRepresentationModified)(viewportId, specifier.segmentationId, specifier.type);
    }
    addColorLUT(colorLUT, lutIndex) {
        this.updateState((state) => {
            if (state.colorLUT[lutIndex]) {
                cs3dLogger.warn('Color LUT table already exists, overwriting');
            }
            state.colorLUT[lutIndex] = _cornerstonejs_core__rspack_import_0.utilities.deepClone(colorLUT);
        });
    }
    removeColorLUT(colorLUTIndex) {
        this.updateState((state) => {
            delete state.colorLUT[colorLUTIndex];
        });
    }
    _getStackIdForImageIds(imageIds) {
        return imageIds
            .map((imageId) => imageId.slice(-Math.round(imageId.length * 0.15)))
            .join('_');
    }
    getAllViewportSegmentationRepresentations() {
        return Object.entries(this.state.viewportSegRepresentations).map(([viewportId, representations]) => ({
            viewportId,
            representations,
        }));
    }
    getSegmentationRepresentationsBySegmentationId(segmentationId) {
        const result = [];
        Object.entries(this.state.viewportSegRepresentations).forEach(([viewportId, viewportReps]) => {
            const filteredReps = viewportReps.filter((representation) => representation.segmentationId === segmentationId);
            if (filteredReps.length > 0) {
                result.push({ viewportId, representations: filteredReps });
            }
        });
        return result;
    }
}
async function internalComputeVolumeLabelmapFromStack({ imageIds, options, }) {
    const segmentationImageIds = imageIds;
    const volumeId = options?.volumeId || csUtils.uuidv4();
    await volumeLoader.createAndCacheVolumeFromImages(volumeId, segmentationImageIds);
    return { volumeId };
}
async function internalConvertStackToVolumeLabelmap({ segmentationId, options, }) {
    const sourceSegmentation = defaultSegmentationStateManager.getSegmentation(segmentationId);
    const sourceLabelmapState = ensureLabelmapState(sourceSegmentation);
    const sourcePrimaryLayer = sourceLabelmapState?.labelmaps[sourceLabelmapState.primaryLabelmapId];
    if (sourcePrimaryLayer &&
        hasMultipleLabelmapImagesPerReferencedImageId(sourcePrimaryLayer)) {
        return;
    }
    const data = sourceSegmentation.representationData
        .Labelmap;
    const dynamicVolume = getOrCreateDynamicLabelmapVolume(sourceSegmentation);
    if (dynamicVolume) {
        data.volumeId =
            dynamicVolume.volumeId;
        return;
    }
    const { volumeId } = await internalComputeVolumeLabelmapFromStack({
        imageIds: data.imageIds,
        options,
    });
    const segmentation = defaultSegmentationStateManager.getSegmentation(segmentationId);
    if (!segmentation) {
        return;
    }
    const labelmapState = ensureLabelmapState(segmentation);
    const primaryLayer = labelmapState?.labelmaps[labelmapState.primaryLabelmapId];
    if (primaryLayer) {
        primaryLayer.volumeId = volumeId;
        primaryLayer.storageKind = 'volume';
    }
    syncLegacyLabelmapData(segmentation);
}
function getDefaultRenderingConfig(type) {
    const cfun = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_2/* ["default"].newInstance */.Ay.newInstance();
    const ofun = _kitware_vtk_js_Common_DataModel_PiecewiseFunction_js__rspack_import_3/* ["default"].newInstance */.Ay.newInstance();
    ofun.addPoint(0, 0);
    if (type === _enums_index_js__rspack_import_1.SegmentationRepresentations.Labelmap) {
        return {
            cfun,
            ofun,
        };
    }
    else {
        return {};
    }
}
const defaultSegmentationStateManager = new SegmentationStateManager('DEFAULT');


__webpack_require__.d(__webpack_exports__, {
}, {
  _6: defaultSegmentationStateManager
});


},
98522(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: addSegmentations, default

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/SegmentationStateManager.js
var SegmentationStateManager = __webpack_require__(91155);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/triggerSegmentationEvents.js + 4 modules
var triggerSegmentationEvents = __webpack_require__(11815);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/helpers/labelmapSegmentationState.js
var labelmapSegmentationState = __webpack_require__(92996);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/helpers/normalizeSegmentationInput.js



function normalizeSegmentationInput_normalizeSegmentationInput(segmentationInput) {
    const { segmentationId, representation, config } = segmentationInput;
    const { type, data: inputData } = representation;
    const data = inputData ? { ...inputData } : {};
    if (!data) {
        throw new Error('Segmentation representation data may not be undefined');
    }
    if (type === SegmentationRepresentations.Contour) {
        normalizeContourData(data);
    }
    const normalizedSegments = normalizeSegments(config?.segments, type, data);
    delete config?.segments;
    const segmentation = {
        segmentationId,
        label: config?.label ?? null,
        fallbackLabel: config?.fallbackLabel ?? null,
        labelIsGenerated: config?.labelIsGenerated ?? !config?.label,
        predecessorImageId: config?.predecessorImageId,
        cachedStats: config?.cachedStats ?? {},
        segments: normalizedSegments,
        segmentOrder: config?.segmentOrder ??
            Object.keys(normalizedSegments)
                .map(Number)
                .sort((a, b) => a - b),
        representationData: {
            [type]: {
                ...data,
            },
        },
    };
    if (type === SegmentationRepresentations.Labelmap) {
        ensureLabelmapState(segmentation);
        syncLegacyLabelmapData(segmentation);
    }
    return segmentation;
}
function normalizeContourData(contourData) {
    contourData.geometryIds = contourData.geometryIds ?? [];
    contourData.annotationUIDsMap = contourData.annotationUIDsMap ?? new Map();
}
function normalizeSegments(segmentsConfig, type, data) {
    const normalizedSegments = {};
    if (segmentsConfig) {
        Object.entries(segmentsConfig).forEach(([segmentIndex, segment]) => {
            const { label, locked, cachedStats, active, ...rest } = segment;
            const normalizedSegment = {
                segmentIndex: Number(segmentIndex),
                label: label ?? `Segment ${segmentIndex}`,
                locked: locked ?? false,
                cachedStats: cachedStats ?? {},
                active: active ?? false,
                ...rest,
            };
            normalizedSegments[segmentIndex] = normalizedSegment;
        });
    }
    else if (type === SegmentationRepresentations.Contour) {
        normalizeContourSegments(normalizedSegments, data);
    }
    else if (type === SegmentationRepresentations.Surface) {
        normalizeSurfaceSegments(normalizedSegments, data);
    }
    else {
        normalizedSegments[1] = createDefaultSegment();
    }
    return normalizedSegments;
}
function normalizeContourSegments(normalizedSegments, contourData) {
    const { geometryIds } = contourData;
    geometryIds?.forEach((geometryId) => {
        const geometry = cache.getGeometry(geometryId);
        if (geometry?.data) {
            const { segmentIndex } = geometry.data;
            normalizedSegments[segmentIndex] = { segmentIndex };
        }
    });
}
function normalizeSurfaceSegments(normalizedSegments, surfaceData) {
    const { geometryIds } = surfaceData;
    geometryIds?.forEach((geometryId) => {
        const geometry = cache.getGeometry(geometryId);
        if (geometry?.data) {
            const { segmentIndex } = geometry.data;
            normalizedSegments[segmentIndex] = { segmentIndex };
        }
    });
}
function createDefaultSegment() {
    return {
        segmentIndex: 1,
        label: 'Segment 1',
        locked: false,
        cachedStats: {},
        active: true,
    };
}
/* export default */ var helpers_normalizeSegmentationInput = ((/* unused pure expression or super */ null && (normalizeSegmentationInput_normalizeSegmentationInput)));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/addSegmentations.js



function addSegmentations(segmentationInputArray, suppressEvents) {
    const segmentationStateManager = defaultSegmentationStateManager;
    segmentationInputArray.forEach((segmentationInput) => {
        const segmentation = normalizeSegmentationInput(segmentationInput);
        segmentationStateManager.addSegmentation(segmentation);
        if (!suppressEvents) {
            triggerSegmentationModified(segmentation.segmentationId);
        }
    });
}
/* export default */ var segmentation_addSegmentations = ((/* unused pure expression or super */ null && (addSegmentations)));


},
12366(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _utilities_segmentation_utilities_js__rspack_import_2 = __webpack_require__(57055);
/* import */ var _labelmapModel_dynamicLabelmapVolume_js__rspack_import_3 = __webpack_require__(74136);




function triggerSegmentationDataModified(segmentationId, modifiedSlicesToUse, segmentIndex, { voxelsUnchanged, dimensionGroupNumber = (0,_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .getDynamicLabelmapTimePointForSegmentation */.oE)(segmentationId), } = {}) {
    const eventDetail = {
        segmentationId,
        modifiedSlicesToUse,
        segmentIndex,
        ...(voxelsUnchanged ? { voxelsUnchanged } : {}),
        ...(dimensionGroupNumber ? { dimensionGroupNumber } : {}),
    };
    (0,_utilities_segmentation_utilities_js__rspack_import_2/* .setSegmentationDirty */.HM)(segmentationId);
    (0,_cornerstonejs_core__rspack_import_0.triggerEvent)(_cornerstonejs_core__rspack_import_0.eventTarget, _enums_index_js__rspack_import_1.Events.SEGMENTATION_DATA_MODIFIED, eventDetail);
}

__webpack_require__.d(__webpack_exports__, {
  Q: () => (triggerSegmentationDataModified)
});


},
47290(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

function getSegmentationRepresentations(viewportId, specifier = {}) {
    const segmentationStateManager = _SegmentationStateManager_js__rspack_import_0/* .defaultSegmentationStateManager */._6;
    return segmentationStateManager.getSegmentationRepresentations(viewportId, specifier);
}
function getSegmentationRepresentation(viewportId, specifier) {
    const segmentationStateManager = _SegmentationStateManager_js__rspack_import_0/* .defaultSegmentationStateManager */._6;
    if (!specifier.segmentationId || !specifier.type) {
        throw new Error('getSegmentationRepresentation: No segmentationId or type provided, you need to provide at least one of them');
    }
    const representations = segmentationStateManager.getSegmentationRepresentations(viewportId, specifier);
    return representations?.[0];
}
function getSegmentationRepresentationsBySegmentationId(segmentationId) {
    const segmentationStateManager = defaultSegmentationStateManager;
    return segmentationStateManager.getSegmentationRepresentationsBySegmentationId(segmentationId);
}

__webpack_require__.d(__webpack_exports__, {
  Ut: () => (getSegmentationRepresentation),
  r$: () => (getSegmentationRepresentations)
});


},
39046(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

function getSegmentations() {
    const segmentationStateManager = defaultSegmentationStateManager;
    const state = segmentationStateManager.getState();
    return state.segmentations;
}


},
40493(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

function getStackSegmentationImageIdsForViewport(viewportId, segmentationId) {
    const segmentationStateManager = defaultSegmentationStateManager;
    return segmentationStateManager.getStackSegmentationImageIdsForViewport(viewportId, segmentationId);
}


},
85160(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getSegmentation_js__rspack_import_0 = __webpack_require__(50115);
/* import */ var _SegmentationStateManager_js__rspack_import_1 = __webpack_require__(91155);


function getViewportSegmentations(viewportId, type) {
    const viewportRepresentations = getViewportSegmentationRepresentations(viewportId);
    const segmentations = viewportRepresentations.map((representation) => {
        if (type && representation.type === type) {
            return getSegmentation(representation.segmentationId);
        }
        return getSegmentation(representation.segmentationId);
    });
    const filteredSegmentations = segmentations.filter((segmentation) => segmentation !== undefined);
    return filteredSegmentations;
}
function getViewportSegmentationRepresentations(viewportId) {
    const segmentationStateManager = defaultSegmentationStateManager;
    const state = segmentationStateManager.getState();
    const viewportRepresentations = state.viewportSegRepresentations[viewportId];
    return viewportRepresentations;
}


},
11474(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: computeStackLabelmapFromVolume, convertVolumeToStackLabelmap

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/getSegmentation.js
var segmentation_getSegmentation = __webpack_require__(50115);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/triggerSegmentationEvents.js + 4 modules
var triggerSegmentationEvents = __webpack_require__(11815);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/addSegmentationRepresentationsToViewport.js + 1 modules
var addSegmentationRepresentationsToViewport = __webpack_require__(71371);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/helpers/updateStackSegmentationState.js





async function updateStackSegmentationState_updateStackSegmentationState({ segmentationId, viewportId, imageIds, options, }) {
    const segmentation = getSegmentation(segmentationId);
    if (options?.removeOriginal) {
        const data = segmentation.representationData
            .Labelmap;
        if (cache.getVolume(data.volumeId)) {
            cache.removeVolumeLoadObject(data.volumeId);
        }
        segmentation.representationData.Labelmap = {
            imageIds,
        };
    }
    else {
        segmentation.representationData.Labelmap = {
            ...segmentation.representationData.Labelmap,
            imageIds,
        };
    }
    await addSegmentationRepresentations(viewportId, [
        {
            segmentationId,
            type: SegmentationRepresentations.Labelmap,
        },
    ]);
    eventTarget.addEventListenerOnce(Events.SEGMENTATION_RENDERED, () => triggerSegmentationDataModified(segmentationId));
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/labelmapModel/dynamicLabelmapVolume.js
var dynamicLabelmapVolume = __webpack_require__(74136);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/helpers/computeStackLabelmapFromVolume.js




function getStackImageIds(segmentationVolume) {
    return (getDynamicLabelmapImageIds(segmentationVolume) ??
        segmentationVolume.imageIds);
}
async function computeStackLabelmapFromVolume({ volumeId, }) {
    const segmentationVolume = cache.getVolume(volumeId);
    return { imageIds: getStackImageIds(segmentationVolume) };
}
function convertVolumeToStackLabelmap({ segmentationId, options, }) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        return;
    }
    const { volumeId } = segmentation.representationData
        .Labelmap;
    const segmentationVolume = cache.getVolume(volumeId);
    return updateStackSegmentationState({
        segmentationId,
        viewportId: options.viewportId,
        imageIds: getStackImageIds(segmentationVolume),
        options,
    });
}


},
32690(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

async function computeVolumeLabelmapFromStack(args) {
    return internalComputeVolumeLabelmapFromStack(args);
}


},
74136(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _labelmapImageIdMapping_js__rspack_import_1 = __webpack_require__(27749);


const { VoxelManager, deepClone, generateVolumePropsFromImageIds, sortImageIdsAndGetSpacing, splitImageIdsBy4DTags, } = _cornerstonejs_core__rspack_import_0.utilities;
const dynamicLabelmaps = new WeakMap();
const timePointByVoxelManager = new WeakMap();
const volumeIdBySegmentationId = new Map();
function createDynamicLabelmapVolume(volumeId, layer) {
    const imageIdByReferencedImageId = new Map();
    (0,_labelmapImageIdMapping_js__rspack_import_1/* .forEachLabelmapImageReference */.Zd)(layer, (referencedImageId, imageId) => {
        imageIdByReferencedImageId.set(referencedImageId, imageId);
    });
    const { imageIdGroups: unsortedReferencedGroups } = splitImageIdsBy4DTags([
        ...imageIdByReferencedImageId.keys(),
    ]);
    if (unsortedReferencedGroups.length < 2) {
        return;
    }
    const groupSize = unsortedReferencedGroups[0].length;
    if (unsortedReferencedGroups.some((group) => group.length !== groupSize ||
        group.some((id) => !imageIdByReferencedImageId.has(id)))) {
        _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('dynamicLabelmapVolume')
            .warn(`Labelmap ${layer.labelmapId}: the 4D split does not match the labelmap images; using a static volume`);
        return;
    }
    const referencedImageIdByImageId = new Map();
    imageIdByReferencedImageId.forEach((imageId, referencedImageId) => referencedImageIdByImageId.set(imageId, referencedImageId));
    const firstGroup = unsortedReferencedGroups[0].map((referencedImageId) => imageIdByReferencedImageId.get(referencedImageId));
    const volumeProps = generateVolumePropsFromImageIds(firstGroup, volumeId);
    const scanAxisNormal = volumeProps.direction.slice(6, 9);
    const imageIdGroups = unsortedReferencedGroups.map((referencedImageIds) => sortImageIdsAndGetSpacing(referencedImageIds.map((referencedImageId) => imageIdByReferencedImageId.get(referencedImageId)), scanAxisNormal).sortedImageIds);
    const referencedImageIdGroups = imageIdGroups.map((imageIds) => imageIds.map((imageId) => referencedImageIdByImageId.get(imageId)));
    const groupIndexByReferencedImageId = new Map();
    referencedImageIdGroups.forEach((referencedImageIds, groupIndex) => referencedImageIds.forEach((referencedImageId) => groupIndexByReferencedImageId.set(referencedImageId, groupIndex)));
    const voxelManager = VoxelManager.createScalarDynamicVolumeVoxelManager({
        imageIdGroups,
        dimensions: volumeProps.dimensions,
        numberOfComponents: 1,
        id: volumeId,
    });
    const volume = new _cornerstonejs_core__rspack_import_0.ImageVolume({
        volumeId,
        dataType: volumeProps.dataType,
        metadata: deepClone(volumeProps.metadata),
        dimensions: volumeProps.dimensions,
        spacing: volumeProps.spacing,
        origin: volumeProps.origin,
        direction: volumeProps.direction,
        imageIds: imageIdGroups[0],
        referencedImageIds: referencedImageIdGroups[0],
        voxelManager,
    });
    const dynamicLabelmap = {
        imageIdGroups,
        referencedImageIdGroups,
        groupIndexByReferencedImageId,
        groupIndex: 0,
        setGroupIndex: (groupIndex) => {
            voxelManager.setDimensionGroupNumber(groupIndex + 1);
            volume.imageIds = imageIdGroups[groupIndex];
            volume.referencedImageIds = referencedImageIdGroups[groupIndex];
            dynamicLabelmap.groupIndex = groupIndex;
        },
        groupVoxelManagers: [],
    };
    dynamicLabelmaps.set(volume, dynamicLabelmap);
    _cornerstonejs_core__rspack_import_0.cache.putVolumeSync(volumeId, volume);
    for (const imageVolume of _cornerstonejs_core__rspack_import_0.cache.getVolumes()) {
        if (syncDynamicLabelmapVolume(volume, imageVolume)) {
            break;
        }
    }
    return volume;
}
function syncDynamicLabelmapVolume(labelmapVolume, imageVolume) {
    const currentImageIds = imageVolume.getCurrentDimensionGroupImageIds?.();
    return Boolean(currentImageIds?.length &&
        syncDynamicLabelmapVolumeToImageId(labelmapVolume, currentImageIds[0]));
}
function syncDynamicLabelmapVolumeToImageId(labelmapVolume, referencedImageId) {
    const dynamicLabelmap = dynamicLabelmaps.get(labelmapVolume);
    const groupIndex = dynamicLabelmap?.groupIndexByReferencedImageId.get(referencedImageId);
    if (groupIndex === undefined || groupIndex === dynamicLabelmap.groupIndex) {
        return false;
    }
    dynamicLabelmap.setGroupIndex(groupIndex);
    return true;
}
function isDynamicLabelmapImageCovered(labelmapVolume, referencedImageId) {
    const dynamicLabelmap = labelmapVolume && dynamicLabelmaps.get(labelmapVolume);
    return (!dynamicLabelmap ||
        dynamicLabelmap.groupIndexByReferencedImageId.has(referencedImageId));
}
function getDynamicLabelmapTimePoint(volume) {
    const dynamicLabelmap = volume && dynamicLabelmaps.get(volume);
    if (!dynamicLabelmap) {
        return;
    }
    const { groupIndex, groupVoxelManagers, imageIdGroups } = dynamicLabelmap;
    const dimensionGroupNumber = groupIndex + 1;
    groupVoxelManagers[groupIndex] ??= VoxelManager.createImageVolumeVoxelManager({
        dimensions: volume.dimensions,
        imageIds: imageIdGroups[groupIndex],
        numberOfComponents: 1,
        id: `${volume.volumeId}-${dimensionGroupNumber}`,
    });
    timePointByVoxelManager.set(groupVoxelManagers[groupIndex], dimensionGroupNumber);
    return { dimensionGroupNumber, voxelManager: groupVoxelManagers[groupIndex] };
}
function getVoxelManagerTimePoint(voxelManager) {
    return timePointByVoxelManager.get(voxelManager);
}
function setDynamicLabelmapVolumeId(segmentationId, volumeId) {
    volumeIdBySegmentationId.set(segmentationId, volumeId);
}
function getDynamicLabelmapTimePointForSegmentation(segmentationId) {
    const volumeId = volumeIdBySegmentationId.get(segmentationId);
    const volume = volumeId && _cornerstonejs_core__rspack_import_0.cache.getVolume(volumeId);
    const dynamicLabelmap = volume && dynamicLabelmaps.get(volume);
    return dynamicLabelmap && dynamicLabelmap.groupIndex + 1;
}
function getDynamicLabelmapImageIds(volume) {
    return volume && dynamicLabelmaps.get(volume)?.imageIdGroups.flat();
}
function isDynamicLabelmapVolume(volume) {
    return Boolean(volume && dynamicLabelmaps.has(volume));
}


__webpack_require__.d(__webpack_exports__, {
  Bm: () => (getDynamicLabelmapTimePoint),
  Ix: () => (createDynamicLabelmapVolume),
  Tj: () => (getVoxelManagerTimePoint),
  UP: () => (isDynamicLabelmapVolume),
  Yf: () => (syncDynamicLabelmapVolumeToImageId),
  oE: () => (getDynamicLabelmapTimePointForSegmentation),
  tl: () => (isDynamicLabelmapImageCovered),
  v0: () => (setDynamicLabelmapVolumeId)
});


},
53344(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _normalizeLabelmapSegmentationData_js__rspack_import_0 = __webpack_require__(18782);
/* import */ var _labelmapLayerStore_js__rspack_import_1 = __webpack_require__(53325);
/* import */ var _labelmapLegacyAdapter_js__rspack_import_2 = __webpack_require__(19637);



function getSegmentBinding(segmentation, segmentIndex) {
    return (0,_normalizeLabelmapSegmentationData_js__rspack_import_0/* .ensureLabelmapState */.uk)(segmentation)?.segmentBindings?.[segmentIndex];
}
function setSegmentBinding(segmentation, segmentIndex, binding) {
    const labelmapState = (0,_normalizeLabelmapSegmentationData_js__rspack_import_0/* .ensureLabelmapState */.uk)(segmentation);
    if (!labelmapState) {
        return;
    }
    const previousBinding = labelmapState.segmentBindings[segmentIndex];
    if (previousBinding) {
        const previousLayer = labelmapState.labelmaps[previousBinding.labelmapId];
        if (previousLayer?.labelToSegmentIndex) {
            delete previousLayer.labelToSegmentIndex[previousBinding.labelValue];
        }
    }
    labelmapState.segmentBindings[segmentIndex] = binding;
    const layer = labelmapState.labelmaps[binding.labelmapId];
    if (layer) {
        layer.labelToSegmentIndex ||= {};
        layer.labelToSegmentIndex[binding.labelValue] = segmentIndex;
    }
}
function getSegmentsOnLabelmap(segmentation, labelmapId) {
    const labelmapState = (0,_normalizeLabelmapSegmentationData_js__rspack_import_0/* .ensureLabelmapState */.uk)(segmentation);
    if (!labelmapState) {
        return [];
    }
    return Object.entries(labelmapState.segmentBindings)
        .filter(([, binding]) => binding.labelmapId === labelmapId)
        .map(([segmentIndex]) => Number(segmentIndex))
        .sort((a, b) => a - b);
}
function getSegmentIndexForLabelValue(segmentation, labelmapId, labelValue) {
    const layer = (0,_labelmapLayerStore_js__rspack_import_1/* .getLabelmap */.Hs)(segmentation, labelmapId);
    if (!layer || labelValue == null) {
        return;
    }
    return layer.labelToSegmentIndex?.[labelValue] ?? labelValue;
}
function getLabelToSegmentIndex(segmentation, labelmapId) {
    return {
        ...(getLabelmap(segmentation, labelmapId)?.labelToSegmentIndex ?? {}),
    };
}
function getLabelValueForSegment(segmentation, segmentIndex) {
    return (getSegmentBinding(segmentation, segmentIndex)?.labelValue ?? segmentIndex);
}
function getLabelmapForSegment(segmentation, segmentIndex) {
    const binding = getSegmentBinding(segmentation, segmentIndex);
    if (!binding) {
        return;
    }
    return (0,_labelmapLayerStore_js__rspack_import_1/* .getLabelmap */.Hs)(segmentation, binding.labelmapId);
}
function resolveLabelmapForSegment(segmentation, segmentIndex) {
    return (getLabelmapForSegment(segmentation, segmentIndex) ??
        (0,_labelmapLayerStore_js__rspack_import_1/* .getLabelmaps */.m)(segmentation)[0]);
}
function removeSegmentBinding(segmentation, segmentIndex) {
    const labelmapState = ensureLabelmapState(segmentation);
    const binding = labelmapState?.segmentBindings?.[segmentIndex];
    if (!labelmapState || !binding) {
        return;
    }
    const layer = labelmapState.labelmaps[binding.labelmapId];
    if (layer?.labelToSegmentIndex) {
        delete layer.labelToSegmentIndex[binding.labelValue];
    }
    delete labelmapState.segmentBindings[segmentIndex];
    if (getSegmentsOnLabelmap(segmentation, binding.labelmapId).length === 0) {
        removeLabelmap(segmentation, binding.labelmapId);
    }
    syncLegacyLabelmapData(segmentation);
}


__webpack_require__.d(__webpack_exports__, {
  I3: () => (getSegmentsOnLabelmap),
  Mx: () => (getSegmentIndexForLabelValue),
  Nf: () => (resolveLabelmapForSegment),
  Zs: () => (setSegmentBinding),
  hM: () => (getSegmentBinding),
  r: () => (getLabelmapForSegment)
});


},
9737(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

function removeColorLUT(colorLUTIndex) {
    const segmentationStateManager = defaultSegmentationStateManager;
    segmentationStateManager.removeColorLUT(colorLUTIndex);
}


},
2915(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);
/* import */ var _triggerSegmentationEvents_js__rspack_import_1 = __webpack_require__(11815);
/* import */ var _removeSegmentationRepresentations_js__rspack_import_2 = __webpack_require__(16489);



function removeSegmentation(segmentationId) {
    const segmentationStateManager = defaultSegmentationStateManager;
    const viewportsWithSegmentation = segmentationStateManager
        .getAllViewportSegmentationRepresentations()
        .filter(({ representations }) => representations.some((rep) => rep.segmentationId === segmentationId))
        .map(({ viewportId }) => viewportId);
    viewportsWithSegmentation.forEach((viewportId) => {
        removeSegmentationRepresentations(viewportId, { segmentationId });
    });
    segmentationStateManager.removeSegmentation(segmentationId);
    triggerSegmentationRemoved(segmentationId);
}
function removeAllSegmentations() {
    const segmentationStateManager = defaultSegmentationStateManager;
    const segmentations = segmentationStateManager.getState().segmentations;
    const segmentationIds = segmentations.map((segmentation) => segmentation.segmentationId);
    segmentationIds.forEach((segmentationId) => {
        removeSegmentation(segmentationId);
    });
    segmentationStateManager.resetState();
}


},
54766(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _SegmentationStateManager_js__rspack_import_0 = __webpack_require__(91155);

function setSegmentationRepresentationVisibility(viewportId, specifier, visible) {
    const segmentationStateManager = defaultSegmentationStateManager;
    segmentationStateManager.setSegmentationRepresentationVisibility(viewportId, specifier, visible);
}


},
11815(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  triggerSegmentationDataModified: () => (/* reexport */ triggerSegmentationDataModified/* .triggerSegmentationDataModified */.Q),
  triggerSegmentationModified: () => (/* reexport */ triggerSegmentationModified),
  triggerSegmentationRemoved: () => (/* reexport */ triggerSegmentationRemoved),
  triggerSegmentationRepresentationModified: () => (/* reexport */ triggerSegmentationRepresentationModified),
  triggerSegmentationRepresentationRemoved: () => (/* reexport */ triggerSegmentationRepresentationRemoved)
});

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/events/triggerSegmentationDataModified.js
var triggerSegmentationDataModified = __webpack_require__(12366);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/events/triggerSegmentationModified.js


function triggerSegmentationModified(segmentationId) {
    const eventDetail = {
        segmentationId,
    };
    (0,esm.triggerEvent)(esm.eventTarget, enums.Events.SEGMENTATION_MODIFIED, eventDetail);
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/events/triggerSegmentationRemoved.js


function triggerSegmentationRemoved(segmentationId) {
    const eventDetail = {
        segmentationId,
    };
    (0,esm.triggerEvent)(esm.eventTarget, enums.Events.SEGMENTATION_REMOVED, eventDetail);
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/events/triggerSegmentationRepresentationModified.js


function triggerSegmentationRepresentationModified(viewportId, segmentationId, type) {
    const eventDetail = {
        segmentationId,
        type,
        viewportId,
    };
    (0,esm.triggerEvent)(esm.eventTarget, enums.Events.SEGMENTATION_REPRESENTATION_MODIFIED, eventDetail);
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/events/triggerSegmentationRepresentationRemoved.js


function triggerSegmentationRepresentationRemoved(viewportId, segmentationId, type) {
    const eventDetail = {
        viewportId,
        segmentationId,
        type,
    };
    (0,esm.triggerEvent)(esm.eventTarget, enums.Events.SEGMENTATION_REPRESENTATION_REMOVED, eventDetail);
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/triggerSegmentationEvents.js








},
50196(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getSegmentation_js__rspack_import_0 = __webpack_require__(50115);

function getAnnotationsUIDMapFromSegmentation(segmentationId) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        return;
    }
    const contourRepresentationData = segmentation.representationData
        ?.Contour;
    if (!contourRepresentationData) {
        return;
    }
    const { annotationUIDsMap } = contourRepresentationData;
    if (!annotationUIDsMap) {
        return;
    }
    return annotationUIDsMap;
}


},
71821(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _cornerstonejs_core__rspack_import_1 = __webpack_require__(62721);
/* import */ var _utilities_getViewportICamera_js__rspack_import_2 = __webpack_require__(40196);
/* import */ var _getViewportIdsWithSegmentation_js__rspack_import_3 = __webpack_require__(66155);




function getViewportsAssociatedToSegmentation(segmentationId) {
    const viewportIds = getViewportIdsWithSegmentation(segmentationId);
    if (viewportIds?.length === 0) {
        return [];
    }
    const viewports = [];
    for (const viewportId of viewportIds) {
        const { viewport } = getEnabledElementByViewportId(viewportId) || {};
        if (viewport) {
            viewports.push(viewport);
        }
    }
    return viewports;
}
function getViewportAssociatedToSegmentation(segmentationId) {
    const viewports = getViewportsAssociatedToSegmentation(segmentationId);
    return viewports.length > 0 ? viewports[0] : undefined;
}
function getViewportWithMatchingViewPlaneNormal(viewports, annotation, dotThreshold = 0.99) {
    const annotationViewPlaneNormal = annotation.metadata?.viewPlaneNormal;
    if (!annotationViewPlaneNormal || !Array.isArray(annotationViewPlaneNormal)) {
        return undefined;
    }
    const normalizedAnnotationNormal = vec3.create();
    vec3.normalize(normalizedAnnotationNormal, annotationViewPlaneNormal);
    for (const viewport of viewports) {
        const camera = getViewportICamera(viewport);
        if (!camera?.viewPlaneNormal) {
            continue;
        }
        const normalizedCameraNormal = vec3.create();
        vec3.normalize(normalizedCameraNormal, camera.viewPlaneNormal);
        const dotProduct = vec3.dot(normalizedAnnotationNormal, normalizedCameraNormal);
        if (Math.abs(dotProduct) >= dotThreshold) {
            return viewport;
        }
    }
    return undefined;
}


},
98791(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: convertContourHoles, decimateContours, extractSegmentPolylines, getAnnotationMapFromSegmentation, getAnnotationsUIDMapFromSegmentation, getViewportAssociatedToSegmentation, getViewportWithMatchingViewPlaneNormal, removeCompleteContourAnnotation, removeContourHoles, removeContourIslands, smoothContours

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/getAnnotationsUIDMapFromSegmentation.js
var getAnnotationsUIDMapFromSegmentation = __webpack_require__(50196);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/getViewportAssociatedToSegmentation.js
var getViewportAssociatedToSegmentation = __webpack_require__(71821);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationState.js
var annotationState = __webpack_require__(77864);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/getAnnotationMapFromSegmentation.js

function getAnnotationMapFromSegmentation_getAnnotationMapFromSegmentation(contourRepresentationData, options = {}) {
    const annotationMap = contourRepresentationData.annotationUIDsMap;
    const segmentIndices = options.segmentIndices?.length
        ? options.segmentIndices
        : Array.from(annotationMap.keys());
    const annotationUIDsInSegmentMap = new Map();
    segmentIndices.forEach((index) => {
        const annotationUIDsInSegment = annotationMap.get(index);
        let uids = Array.from(annotationUIDsInSegment);
        uids = uids.filter((uid) => !getAnnotation(uid).parentAnnotationUID);
        const annotations = uids.map((uid) => {
            const annotation = getAnnotation(uid);
            const hasChildAnnotations = annotation.childAnnotationUIDs?.length;
            const childPolylinesInformation = hasChildAnnotations &&
                annotation.childAnnotationUIDs.map((childUID) => {
                    const childAnnotation = getAnnotation(childUID);
                    return {
                        polyline: childAnnotation.data.contour.polyline,
                        isClosed: childAnnotation.data.contour.closed,
                    };
                });
            const holesClosed = hasChildAnnotations &&
                childPolylinesInformation.map((childInfo) => childInfo.isClosed);
            const childPolylines = hasChildAnnotations &&
                childPolylinesInformation.map((childInfo) => childInfo.polyline);
            return {
                polyline: annotation.data.contour.polyline,
                isClosed: annotation.data.contour.closed,
                annotationUID: annotation.annotationUID,
                referencedImageId: annotation.metadata.referencedImageId,
                holesPolyline: childPolylines,
                holesUIDs: annotation.childAnnotationUIDs,
                holesClosed,
            };
        });
        annotationUIDsInSegmentMap.set(index, annotations);
    });
    return { segmentIndices, annotationUIDsInSegmentMap };
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/getSegmentation.js
var segmentation_getSegmentation = __webpack_require__(50115);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/index.js
var contourSegmentation = __webpack_require__(79083);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/getPolylineMap.js


const cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.getPolylineMap');
function closePolyline(polyline, closed) {
    if (!polyline || polyline.length === 0) {
        return [];
    }
    if (!closed) {
        return [...polyline];
    }
    const firstPoint = polyline[0];
    const lastPoint = polyline[polyline.length - 1];
    const isAlreadyClosed = firstPoint[0] === lastPoint[0] &&
        firstPoint[1] === lastPoint[1] &&
        firstPoint[2] === lastPoint[2];
    if (isAlreadyClosed) {
        return [...polyline];
    }
    return [...polyline, firstPoint];
}
function getPolylineMap_getPolylinesMap(contourRepresentationData, segmentIndex) {
    const { annotationUIDsInSegmentMap } = getAnnotationMapFromSegmentation(contourRepresentationData);
    if (!annotationUIDsInSegmentMap.has(segmentIndex)) {
        cs3dLogger.warn(`No contour information found for segmentIndex ${segmentIndex}`);
        return;
    }
    const polylines = new Map();
    const annotationsInfo = annotationUIDsInSegmentMap.get(segmentIndex);
    for (const annotationInfo of annotationsInfo) {
        polylines.set(annotationInfo.annotationUID, closePolyline(annotationInfo.polyline, annotationInfo.isClosed));
        for (let i = 0; i < annotationInfo.holesUIDs?.length; i++) {
            polylines.set(annotationInfo.holesUIDs[i], closePolyline(annotationInfo.holesPolyline[i], annotationInfo.holesClosed[i]));
        }
    }
    return polylines;
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/extractSegmentPolylines.js





function extractSegmentPolylines_extractSegmentPolylines(segmentationId, segmentIndex) {
    const viewports = getViewportsAssociatedToSegmentation(segmentationId);
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        return;
    }
    if (!segmentation.representationData.Contour) {
        return;
    }
    const contourRepresentationData = segmentation.representationData
        .Contour;
    const { annotationUIDsMap } = contourRepresentationData;
    if (!annotationUIDsMap) {
        return;
    }
    if (!annotationUIDsMap.get(segmentIndex)) {
        return;
    }
    const polyLinesMap = getPolylinesMap(contourRepresentationData, segmentIndex);
    if (!polyLinesMap) {
        return;
    }
    const keys = Array.from(polyLinesMap?.keys());
    const polylinesCanvasMap = new Map();
    for (const key of keys) {
        const annotation = getAnnotation(key);
        const viewport = getViewportWithMatchingViewPlaneNormal(viewports, annotation);
        polylinesCanvasMap.set(key, convertContourPolylineToCanvasSpace(polyLinesMap.get(key), viewport));
    }
    return polylinesCanvasMap;
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/math/polyline/decimate.js
var polyline_decimate = __webpack_require__(9992);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/decimateContours.js






const decimateContours_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.decimateContours');
function decimateContours(segmentationId, segmentIndex, options = { epsilon: 0.1 }) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        decimateContours_cs3dLogger.warn(`Invalid segmentation given ${segmentationId}`);
        return;
    }
    if (!segmentation.representationData.Contour) {
        decimateContours_cs3dLogger.warn(`No contour representation found for segmentation ${segmentationId}`);
        return;
    }
    const viewports = getViewportsAssociatedToSegmentation(segmentationId);
    if (!viewports) {
        decimateContours_cs3dLogger.warn('No viewport associated to the segmentation found');
        return;
    }
    const polylinesCanvasMap = extractSegmentPolylines(segmentationId, segmentIndex);
    if (!polylinesCanvasMap) {
        decimateContours_cs3dLogger.warn(`Error extracting contour data from segment ${segmentIndex} in segmentation ${segmentationId}`);
        return;
    }
    const keys = Array.from(polylinesCanvasMap?.keys());
    for (const annotationUID of keys) {
        const annotation = getAnnotation(annotationUID);
        if (!annotation) {
            continue;
        }
        const polylineCanvas = polylinesCanvasMap.get(annotationUID);
        const decimatedPolyline2D = decimate(polylineCanvas, options.epsilon);
        const viewport = getViewportWithMatchingViewPlaneNormal(viewports, annotation);
        if (viewport) {
            annotation.data.contour.polyline = decimatedPolyline2D.map((point2D) => viewport.canvasToWorld(point2D));
            invalidateAnnotation(annotation);
        }
    }
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/removeCompleteContourAnnotation.js


function removeCompleteContourAnnotation_removeCompleteContourAnnotation(annotation) {
    if (!annotation) {
        return;
    }
    if (annotation.parentAnnotationUID) {
        clearParentAnnotation(annotation);
    }
    removeAnnotation(annotation.annotationUID);
    removeContourSegmentationAnnotation(annotation);
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/index.js + 5 modules
var contours = __webpack_require__(96854);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/removeContourHoles.js






const removeContourHoles_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.removeContourHoles');
function removeContourHoles(segmentationId, segmentIndex) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        removeContourHoles_cs3dLogger.warn(`Invalid segmentation given ${segmentationId}`);
        return;
    }
    if (!segmentation.representationData.Contour) {
        removeContourHoles_cs3dLogger.warn(`No contour representation found for segmentation ${segmentationId}`);
        return;
    }
    const polylinesCanvasMap = extractSegmentPolylines(segmentationId, segmentIndex);
    if (!polylinesCanvasMap) {
        removeContourHoles_cs3dLogger.warn(`Error extracting contour data from segment ${segmentIndex} in segmentation ${segmentationId}`);
        return;
    }
    const keys = Array.from(polylinesCanvasMap?.keys());
    const polylines = keys.map((key) => polylinesCanvasMap.get(key));
    const holeDetectionResults = findContourHoles(polylines);
    if (holeDetectionResults?.length > 0) {
        holeDetectionResults.forEach((hole) => {
            hole.holeIndexes.forEach((index) => {
                const annotation = getAnnotation(keys[index]);
                removeCompleteContourAnnotation(annotation);
            });
        });
    }
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/findIslands.js
var contours_findIslands = __webpack_require__(83753);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/removeContourIslands.js






const removeContourIslands_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.removeContourIslands');
function removeContourIslands(segmentationId, segmentIndex, options = { threshold: 3 }) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        removeContourIslands_cs3dLogger.warn(`Invalid segmentation given ${segmentationId}`);
        return;
    }
    if (!segmentation.representationData.Contour) {
        removeContourIslands_cs3dLogger.warn(`No contour representation found for segmentation ${segmentationId}`);
        return;
    }
    const polylinesCanvasMap = extractSegmentPolylines(segmentationId, segmentIndex);
    if (!polylinesCanvasMap) {
        removeContourIslands_cs3dLogger.warn(`Error extracting contour data from segment ${segmentIndex} in segmentation ${segmentationId}`);
        return;
    }
    const keys = Array.from(polylinesCanvasMap?.keys());
    const polylines = keys.map((key) => polylinesCanvasMap.get(key));
    const islands = findIslands(polylines, options.threshold);
    if (islands?.length > 0) {
        islands.forEach((index) => {
            const annotation = getAnnotation(keys[index]);
            removeCompleteContourAnnotation(annotation);
        });
    }
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/planarFreehandROITool/interpolation/interpolateSegmentPoints.js
var interpolation_interpolateSegmentPoints = __webpack_require__(52424);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/smoothContours.js




const smoothContours_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.smoothContours');
function smoothContours(segmentationId, segmentIndex, options = { knotsRatioPercentage: 30 }) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        smoothContours_cs3dLogger.warn(`Invalid segmentation given ${segmentationId}`);
        return;
    }
    if (!segmentation.representationData.Contour) {
        smoothContours_cs3dLogger.warn(`No contour representation found for segmentation ${segmentationId}`);
        return;
    }
    const contourRepresentationData = segmentation.representationData
        .Contour;
    const { annotationUIDsMap } = contourRepresentationData;
    if (!annotationUIDsMap) {
        smoothContours_cs3dLogger.warn(`No contours found for segmentation ${segmentationId}`);
        return;
    }
    if (!annotationUIDsMap.has(segmentIndex)) {
        smoothContours_cs3dLogger.warn(`Error extracting contour data from segment ${segmentIndex} in segmentation ${segmentationId}`);
        return;
    }
    const annotationList = annotationUIDsMap.get(segmentIndex);
    annotationList.forEach((annotationUID) => {
        const annotation = getAnnotation(annotationUID);
        if (!annotation) {
            return;
        }
        const polyline = annotation.data.contour.polyline;
        if (!polyline || polyline.length < 3) {
            return;
        }
        const smoothedPolyline = interpolateSegmentPoints(polyline, 0, polyline.length - 1, options.knotsRatioPercentage);
        annotation.data.contour.polyline = smoothedPolyline;
    });
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/convertContourHoles.js





const convertContourHoles_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('stateManagement.segmentation.utilities.convertContourHoles');
function convertContourHoles(segmentationId, segmentIndex, targetSegmentationId, targetSegmentationIndex) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        convertContourHoles_cs3dLogger.warn(`Invalid segmentation given ${segmentationId}`);
        return;
    }
    if (!segmentation.representationData.Contour) {
        convertContourHoles_cs3dLogger.warn(`No contour representation found for segmentation ${segmentationId}`);
        return;
    }
    const { annotationUIDsMap } = segmentation?.representationData.Contour || {};
    if (!annotationUIDsMap) {
        convertContourHoles_cs3dLogger.warn(`No annotation map found for segmentation ${segmentationId}`);
        return;
    }
    const annotationsUIDsSet = annotationUIDsMap?.get(segmentIndex);
    if (!annotationsUIDsSet) {
        convertContourHoles_cs3dLogger.warn(`Segmentation index ${segmentIndex} has no annotations in segmentation ${segmentationId}`);
        return;
    }
    let targetUIDsSet;
    if (targetSegmentationId && typeof targetSegmentationIndex === 'number') {
        const targetSegmentation = getSegmentation(targetSegmentationId);
        if (!targetSegmentation) {
            convertContourHoles_cs3dLogger.warn(`Target segmentation ${targetSegmentationId} does not exist.`);
            return;
        }
        if (!targetSegmentation.representationData.Contour) {
            convertContourHoles_cs3dLogger.warn(`No contour representation found for target segmentation ${targetSegmentationId}`);
            return;
        }
        targetUIDsSet =
            targetSegmentation.representationData.Contour.annotationUIDsMap.get(targetSegmentationIndex);
        if (!targetUIDsSet) {
            targetUIDsSet = new Set();
            targetSegmentation.representationData.Contour.annotationUIDsMap.set(targetSegmentationIndex, targetUIDsSet);
        }
    }
    const polylinesCanvasMap = extractSegmentPolylines(segmentationId, segmentIndex);
    if (!polylinesCanvasMap) {
        convertContourHoles_cs3dLogger.warn(`Error extracting contour data from segment ${segmentIndex} in segmentation ${segmentationId}`);
        return;
    }
    const keys = Array.from(polylinesCanvasMap?.keys());
    const polylines = keys.map((key) => polylinesCanvasMap.get(key));
    const holeDetectionResults = findContourHoles(polylines);
    if (holeDetectionResults?.length > 0) {
        holeDetectionResults.forEach((hole) => {
            hole.holeIndexes.forEach((index) => {
                const annotation = getAnnotation(keys[index]);
                clearParentAnnotation(annotation);
                if (targetSegmentationId &&
                    typeof targetSegmentationIndex === 'number') {
                    targetUIDsSet.add(annotation.annotationUID);
                }
                else {
                    annotationsUIDsSet.add(annotation.annotationUID);
                }
            });
        });
    }
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/index.js













},
91893(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  getToolGroup: () => (/* reexport */ ToolGroupManager_getToolGroup/* ["default"] */.A),
  getToolGroupForViewport: () => (/* reexport */ getToolGroupForViewport/* ["default"] */.A),
  getToolGroupsWithToolName: () => (/* reexport */ getToolGroupsWithToolName/* ["default"] */.A)
});

// UNUSED EXPORTS: createToolGroup, destroy, destroyToolGroup, getAllToolGroups

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/state.js
var store_state = __webpack_require__(57908);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
// EXTERNAL MODULE: ../../node_modules/lodash.get/index.js
var lodash_get = __webpack_require__(5157);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/index.js + 4 modules
var cursors = __webpack_require__(80935);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/cursors/elementCursor.js
var elementCursor = __webpack_require__(30905);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/getToolGroup.js
var ToolGroupManager_getToolGroup = __webpack_require__(48433);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/ToolGroup.js









const cs3dLogger = esm.utilities.logger.toolsLog.getLogger('store.ToolGroupManager.ToolGroup');
const { Active, Passive, Enabled, Disabled } = enums.ToolModes;
const PRIMARY_BINDINGS = [{ mouseButton: enums.MouseBindings.Primary }];
class ToolGroup_ToolGroup {
    constructor(id) {
        this.viewportsInfo = [];
        this.toolOptions = {};
        this.currentActivePrimaryToolName = null;
        this.prevActivePrimaryToolName = null;
        this.restoreToolOptions = {};
        this._toolInstances = {};
        this.id = id;
    }
    getViewportIds() {
        return this.viewportsInfo.map(({ viewportId }) => viewportId);
    }
    getViewportsInfo() {
        return this.viewportsInfo.slice();
    }
    getToolInstance(toolInstanceName) {
        const toolInstance = this._toolInstances[toolInstanceName];
        if (!toolInstance) {
            cs3dLogger.warn(`'${toolInstanceName}' is not registered with this toolGroup (${this.id}).`);
            return;
        }
        return toolInstance;
    }
    getToolInstances() {
        return this._toolInstances;
    }
    hasTool(toolName) {
        return !!this._toolInstances[toolName];
    }
    addTool(toolName, configuration = {}) {
        const toolDefinition = state.tools[toolName];
        const hasToolName = typeof toolName !== 'undefined' && toolName !== '';
        const localToolInstance = this.toolOptions[toolName];
        if (!hasToolName) {
            cs3dLogger.warn('Tool with configuration did not produce a toolName: ', configuration);
            return;
        }
        if (!toolDefinition) {
            cs3dLogger.warn(`'${toolName}' is not registered with the library. You need to use cornerstoneTools.addTool to register it.`);
            return;
        }
        if (localToolInstance) {
            cs3dLogger.warn(`'${toolName}' is already registered for ToolGroup ${this.id}.`);
            return;
        }
        const { toolClass: ToolClass } = toolDefinition;
        const toolProps = {
            name: toolName,
            toolGroupId: this.id,
            configuration,
        };
        const instantiatedTool = new ToolClass(toolProps);
        this._toolInstances[toolName] = instantiatedTool;
    }
    addToolInstance(toolName, parentClassName, configuration = {}) {
        let ToolClassToUse = state.tools[toolName]
            ?.toolClass;
        if (!ToolClassToUse) {
            const ParentClass = state.tools[parentClassName]
                .toolClass;
            class ToolInstance extends ParentClass {
            }
            ToolInstance.toolName = toolName;
            ToolClassToUse = ToolInstance;
            state.tools[toolName] = {
                toolClass: ToolInstance,
            };
        }
        this.addTool(ToolClassToUse.toolName, configuration);
    }
    addViewport(viewportId, renderingEngineId) {
        if (typeof viewportId !== 'string') {
            throw new Error('viewportId must be defined and be a string');
        }
        const renderingEngineUIDToUse = this._findRenderingEngine(viewportId, renderingEngineId);
        if (!this.viewportsInfo.some(({ viewportId: vpId }) => vpId === viewportId)) {
            this.viewportsInfo.push({
                viewportId,
                renderingEngineId: renderingEngineUIDToUse,
            });
        }
        const toolName = this.getActivePrimaryMouseButtonTool();
        this.setViewportsCursorByToolName(toolName);
        const eventDetail = {
            toolGroupId: this.id,
            viewportId,
            renderingEngineId: renderingEngineUIDToUse,
        };
        triggerEvent(eventTarget, Events.TOOLGROUP_VIEWPORT_ADDED, eventDetail);
    }
    removeViewports(renderingEngineId, viewportId) {
        const indices = [];
        this.viewportsInfo.forEach((vpInfo, index) => {
            let match = false;
            if (vpInfo.renderingEngineId === renderingEngineId) {
                match = true;
                if (viewportId && vpInfo.viewportId !== viewportId) {
                    match = false;
                }
            }
            if (match) {
                indices.push(index);
            }
        });
        if (indices.length) {
            for (let i = indices.length - 1; i >= 0; i--) {
                this.viewportsInfo.splice(indices[i], 1);
            }
        }
        const eventDetail = {
            toolGroupId: this.id,
            viewportId,
            renderingEngineId,
        };
        triggerEvent(eventTarget, Events.TOOLGROUP_VIEWPORT_REMOVED, eventDetail);
    }
    setActiveStrategy(toolName, strategyName) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not added to toolGroup, can't set tool configuration.`);
            return;
        }
        toolInstance.setActiveStrategy(strategyName);
    }
    setToolMode(toolName, mode, options = {}) {
        if (!toolName) {
            cs3dLogger.warn('setToolMode: toolName must be defined');
            return;
        }
        if (mode === ToolModes.Active) {
            this.setToolActive(toolName, options || this.restoreToolOptions[toolName]);
            return;
        }
        if (mode === ToolModes.Passive) {
            this.setToolPassive(toolName);
            return;
        }
        if (mode === ToolModes.Enabled) {
            this.setToolEnabled(toolName);
            return;
        }
        if (mode === ToolModes.Disabled) {
            this.setToolDisabled(toolName);
            return;
        }
        cs3dLogger.warn('setToolMode: mode must be defined');
    }
    setToolActive(toolName, toolBindingsOptions = {}) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not added to toolGroup, can't set tool mode.`);
            return;
        }
        if (!toolInstance) {
            cs3dLogger.warn(`'${toolName}' instance ${toolInstance} is not registered with this toolGroup, can't set tool mode.`);
            return;
        }
        const prevBindings = this.toolOptions[toolName]
            ? this.toolOptions[toolName].bindings
            : [];
        const newBindings = toolBindingsOptions.bindings
            ? toolBindingsOptions.bindings
            : [];
        const bindingsToUse = [...prevBindings, ...newBindings].reduce((unique, binding) => {
            const TouchBinding = binding.numTouchPoints !== undefined;
            const MouseBinding = binding.mouseButton !== undefined;
            if (!unique.some((obj) => hasSameBinding(obj, binding)) &&
                (TouchBinding || MouseBinding)) {
                unique.push(binding);
            }
            return unique;
        }, []);
        const toolOptions = {
            bindings: bindingsToUse,
            mode: Active,
        };
        this.toolOptions[toolName] = toolOptions;
        this._toolInstances[toolName].mode = Active;
        if (!this._hasMousePrimaryButtonBinding(toolBindingsOptions)) {
            const activeToolIdentifier = this.getActivePrimaryMouseButtonTool();
            if (!activeToolIdentifier) {
                const cursor = MouseCursor.getDefinedCursor('default');
                this._setCursorForViewports(cursor);
            }
            toolInstance.isPrimary = false;
        }
        else {
            this.setViewportsCursorByToolName(toolName);
            toolInstance.isPrimary = true;
        }
        if (this._hasMousePrimaryButtonBinding(toolBindingsOptions)) {
            if (this.prevActivePrimaryToolName === null) {
                this.prevActivePrimaryToolName = toolName;
            }
            else {
                this.prevActivePrimaryToolName = this.currentActivePrimaryToolName;
            }
            this.currentActivePrimaryToolName = toolName;
        }
        if (typeof toolInstance.onSetToolActive === 'function') {
            toolInstance.onSetToolActive();
        }
        this._renderViewports();
        const eventDetail = {
            toolGroupId: this.id,
            toolName,
            toolBindingsOptions,
        };
        triggerEvent(eventTarget, Events.TOOL_ACTIVATED, eventDetail);
        this._triggerToolModeChangedEvent(toolName, Active, toolBindingsOptions);
    }
    setToolPassive(toolName, options) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not added to toolGroup, can't set tool mode.`);
            return;
        }
        const prevToolOptions = this.getToolOptions(toolName);
        const toolOptions = Object.assign({
            bindings: prevToolOptions ? prevToolOptions.bindings : [],
        }, prevToolOptions, {
            mode: Passive,
        });
        const matchBindings = Array.isArray(options?.removeAllBindings)
            ? options.removeAllBindings
            : this.getDefaultPrimaryBindings();
        toolOptions.bindings = toolOptions.bindings.filter((binding) => options?.removeAllBindings !== true &&
            !matchBindings.some((matchBinding) => hasSameBinding(binding, matchBinding)));
        let mode = Passive;
        if (toolOptions.bindings.length !== 0) {
            mode = Active;
            toolOptions.mode = mode;
        }
        this.toolOptions[toolName] = toolOptions;
        toolInstance.mode = mode;
        toolInstance.isPrimary = false;
        if (typeof toolInstance.onSetToolPassive === 'function') {
            toolInstance.onSetToolPassive();
        }
        this._renderViewports();
        this._triggerToolModeChangedEvent(toolName, Passive);
    }
    setToolEnabled(toolName) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not added to toolGroup, can't set tool mode.`);
            return;
        }
        const toolOptions = {
            bindings: [],
            mode: Enabled,
        };
        this.toolOptions[toolName] = toolOptions;
        toolInstance.mode = Enabled;
        if (typeof toolInstance.onSetToolEnabled === 'function') {
            toolInstance.onSetToolEnabled();
        }
        this._renderViewports();
        this._triggerToolModeChangedEvent(toolName, Enabled);
    }
    setToolDisabled(toolName) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not added to toolGroup, can't set tool mode.`);
            return;
        }
        const toolOptions = {
            bindings: [],
            mode: Disabled,
        };
        this.restoreToolOptions[toolName] = this.toolOptions[toolName];
        this.toolOptions[toolName] = toolOptions;
        toolInstance.mode = Disabled;
        if (typeof toolInstance.onSetToolDisabled === 'function') {
            toolInstance.onSetToolDisabled();
        }
        this._renderViewports();
        this._triggerToolModeChangedEvent(toolName, Disabled);
    }
    getToolOptions(toolName) {
        const toolOptionsForTool = this.toolOptions[toolName];
        if (toolOptionsForTool === undefined) {
            return;
        }
        return toolOptionsForTool;
    }
    getActivePrimaryMouseButtonTool() {
        return Object.keys(this.toolOptions).find((toolName) => {
            const toolOptions = this.toolOptions[toolName];
            return (toolOptions.mode === Active &&
                this._hasMousePrimaryButtonBinding(toolOptions));
        });
    }
    setViewportsCursorByToolName(toolName, strategyName) {
        const cursor = this._getCursor(toolName, strategyName);
        this._setCursorForViewports(cursor);
    }
    _getCursor(toolName, strategyName) {
        let cursorName;
        let cursor;
        if (strategyName) {
            cursorName = `${toolName}.${strategyName}`;
            cursor = SVGMouseCursor.getDefinedCursor(cursorName, true);
            if (cursor) {
                return cursor;
            }
        }
        cursorName = `${toolName}`;
        cursor = SVGMouseCursor.getDefinedCursor(cursorName, true);
        if (cursor) {
            return cursor;
        }
        cursorName = toolName;
        cursor = SVGMouseCursor.getDefinedCursor(cursorName, true);
        if (cursor) {
            return cursor;
        }
        return MouseCursor.getDefinedCursor('default');
    }
    _setCursorForViewports(cursor) {
        const runtimeSettings = Settings.getRuntimeSettings();
        if (!runtimeSettings.get('useCursors')) {
            return;
        }
        this.viewportsInfo.forEach(({ renderingEngineId, viewportId }) => {
            const enabledElement = getEnabledElementByIds(viewportId, renderingEngineId);
            if (!enabledElement) {
                return;
            }
            const { viewport } = enabledElement;
            initElementCursor(viewport.element, cursor);
        });
    }
    setToolConfiguration(toolName, configuration, overwrite) {
        const toolInstance = this._toolInstances[toolName];
        if (toolInstance === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not present, can't set tool configuration.`);
            return false;
        }
        let _configuration;
        if (overwrite) {
            _configuration = configuration;
        }
        else {
            _configuration = Object.assign(toolInstance.configuration, configuration);
        }
        toolInstance.configuration = _configuration;
        if (typeof toolInstance.onSetToolConfiguration === 'function') {
            toolInstance.onSetToolConfiguration();
        }
        this._renderViewports();
        return true;
    }
    getDefaultMousePrimary() {
        return MouseBindings.Primary;
    }
    getDefaultPrimaryBindings() {
        return PRIMARY_BINDINGS;
    }
    getToolConfiguration(toolName, configurationPath) {
        if (this._toolInstances[toolName] === undefined) {
            cs3dLogger.warn(`Tool ${toolName} not present, can't set tool configuration.`);
            return;
        }
        const _configuration = get(this._toolInstances[toolName].configuration, configurationPath) ||
            this._toolInstances[toolName].configuration;
        return utilities.deepClone(_configuration);
    }
    getPrevActivePrimaryToolName() {
        return this.prevActivePrimaryToolName;
    }
    setActivePrimaryTool(toolName) {
        const activeToolName = this.getCurrentActivePrimaryToolName();
        this.setToolDisabled(activeToolName);
        this.setToolActive(toolName, {
            bindings: [{ mouseButton: MouseBindings.Primary }],
        });
    }
    getCurrentActivePrimaryToolName() {
        return this.currentActivePrimaryToolName;
    }
    clone(newToolGroupId, fnToolFilter = null) {
        let toolGroup = getToolGroup(newToolGroupId);
        if (toolGroup) {
            cs3dLogger.debug(`ToolGroup ${newToolGroupId} already exists`);
            return toolGroup;
        }
        toolGroup = new ToolGroup_ToolGroup(newToolGroupId);
        state.toolGroups.push(toolGroup);
        fnToolFilter = fnToolFilter ?? (() => true);
        Object.keys(this._toolInstances)
            .filter(fnToolFilter)
            .forEach((toolName) => {
            const sourceToolInstance = this._toolInstances[toolName];
            const sourceToolOptions = this.toolOptions[toolName];
            const sourceToolMode = sourceToolInstance.mode;
            toolGroup.addTool(toolName);
            toolGroup.setToolMode(toolName, sourceToolMode, {
                bindings: sourceToolOptions?.bindings ?? [],
            });
        });
        return toolGroup;
    }
    _hasMousePrimaryButtonBinding(toolOptions) {
        const primaryBindings = this.getDefaultPrimaryBindings();
        return toolOptions?.bindings?.some((binding) => primaryBindings.some((primary) => hasSameBinding(binding, primary)));
    }
    _renderViewports() {
        this.viewportsInfo.forEach(({ renderingEngineId, viewportId }) => {
            getRenderingEngine(renderingEngineId).renderViewport(viewportId);
        });
    }
    _triggerToolModeChangedEvent(toolName, mode, toolBindingsOptions) {
        const eventDetail = {
            toolGroupId: this.id,
            toolName,
            mode,
            toolBindingsOptions,
        };
        triggerEvent(eventTarget, Events.TOOL_MODE_CHANGED, eventDetail);
    }
    _findRenderingEngine(viewportId, renderingEngineId) {
        const renderingEngines = getRenderingEngines();
        if (renderingEngines?.length === 0) {
            throw new Error('No rendering engines found.');
        }
        if (renderingEngineId) {
            return renderingEngineId;
        }
        const matchingEngines = renderingEngines.filter((engine) => engine.getViewport(viewportId));
        if (matchingEngines.length === 0) {
            if (renderingEngines.length === 1) {
                return renderingEngines[0].id;
            }
            throw new Error('No rendering engines found that contain the viewport with the same viewportId, you must specify a renderingEngineId.');
        }
        if (matchingEngines.length > 1) {
            throw new Error('Multiple rendering engines found that contain the viewport with the same viewportId, you must specify a renderingEngineId.');
        }
        return matchingEngines[0].id;
    }
}
function hasSameBinding(binding1, binding2) {
    if (binding1.mouseButton !== binding2.mouseButton) {
        return false;
    }
    if (binding1.numTouchPoints !== binding2.numTouchPoints) {
        return false;
    }
    return binding1.modifierKey === binding2.modifierKey;
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/createToolGroup.js



const createToolGroup_cs3dLogger = esm.utilities.logger.toolsLog.getLogger('store.ToolGroupManager.createToolGroup');
function createToolGroup(toolGroupId) {
    const toolGroupWithIdExists = state.toolGroups.some((tg) => tg.id === toolGroupId);
    if (toolGroupWithIdExists) {
        createToolGroup_cs3dLogger.warn(`'${toolGroupId}' already exists.`);
        return;
    }
    const toolGroup = new ToolGroup(toolGroupId);
    state.toolGroups.push(toolGroup);
    return toolGroup;
}
/* export default */ var ToolGroupManager_createToolGroup = ((/* unused pure expression or super */ null && (createToolGroup)));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/destroyToolGroup.js

function destroyToolGroup_destroyToolGroup(toolGroupId) {
    const toolGroupIndex = state.toolGroups.findIndex((tg) => tg.id === toolGroupId);
    if (toolGroupIndex > -1) {
        state.toolGroups.splice(toolGroupIndex, 1);
    }
}
/* export default */ var ToolGroupManager_destroyToolGroup = ((/* unused pure expression or super */ null && (destroyToolGroup_destroyToolGroup)));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/destroy.js


function destroy() {
    const toolGroups = [...state.toolGroups];
    for (const toolGroup of toolGroups) {
        destroyToolGroup(toolGroup.id);
    }
    state.toolGroups = [];
}
/* export default */ var ToolGroupManager_destroy = ((/* unused pure expression or super */ null && (destroy)));

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/getToolGroupForViewport.js
var getToolGroupForViewport = __webpack_require__(98960);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/getAllToolGroups.js

function getAllToolGroups() {
    return state.toolGroups;
}
/* export default */ var ToolGroupManager_getAllToolGroups = ((/* unused pure expression or super */ null && (getAllToolGroups)));

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/getToolGroupsWithToolName.js
var getToolGroupsWithToolName = __webpack_require__(50877);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/store/ToolGroupManager/index.js










},
36552(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _state_js__rspack_import_0 = __webpack_require__(57908);

function addTool(ToolClass) {
    const toolName = ToolClass.toolName;
    if (!toolName) {
        throw new Error(`No Tool Found for the ToolClass ${ToolClass.name}`);
    }
    if (!_state_js__rspack_import_0/* .state.tools */.wk.tools[toolName]) {
        _state_js__rspack_import_0/* .state.tools */.wk.tools[toolName] = {
            toolClass: ToolClass,
        };
    }
}
function hasTool(ToolClass) {
    const toolName = ToolClass.toolName;
    return !!(toolName && state.tools[toolName]);
}
function hasToolByName(toolName) {
    return !!(toolName && _state_js__rspack_import_0/* .state.tools */.wk.tools[toolName]);
}
function removeTool(ToolClass) {
    const toolName = ToolClass.toolName;
    if (!toolName) {
        throw new Error(`No tool found for: ${ToolClass.name}`);
    }
    if (!state.tools[toolName] !== undefined) {
        delete state.tools[toolName];
    }
    else {
        throw new Error(`${toolName} cannot be removed because it has not been added`);
    }
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (addTool)));

__webpack_require__.d(__webpack_exports__, {
  Gx: () => (addTool),
  l$: () => (hasToolByName)
});


},
57908(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _svgNodeCache_js__rspack_import_1 = __webpack_require__(56017);


const defaultState = (/* unused pure expression or super */ null && ({
    isInteractingWithTool: false,
    isMultiPartToolActive: false,
    tools: {},
    toolGroups: [],
    synchronizers: [],
    svgNodeCache: svgNodeCache,
    enabledElements: [],
    handleRadius: 6,
}));
let state = {
    isInteractingWithTool: false,
    isMultiPartToolActive: false,
    tools: {},
    toolGroups: [],
    synchronizers: [],
    svgNodeCache: _svgNodeCache_js__rspack_import_1/* ["default"] */.A,
    enabledElements: [],
    handleRadius: 6,
};
function resetCornerstoneToolsState() {
    resetSvgNodeCache();
    state = {
        ...utilities.deepClone({
            ...defaultState,
            svgNodeCache: {},
        }),
        svgNodeCache: {
            ...defaultState.svgNodeCache,
        },
    };
}


__webpack_require__.d(__webpack_exports__, {
  wk: () => (state)
});


},
62030(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _BaseTool_js__rspack_import_1 = __webpack_require__(33266);
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_2 = __webpack_require__(77864);
/* import */ var _utilities_triggerAnnotationRender_js__rspack_import_3 = __webpack_require__(58533);
/* import */ var _utilities_planar_filterAnnotationsForDisplay_js__rspack_import_4 = __webpack_require__(29362);
/* import */ var _utilities_getViewportICamera_js__rspack_import_5 = __webpack_require__(40196);
/* import */ var _stateManagement_annotation_config_helpers_js__rspack_import_6 = __webpack_require__(91336);
/* import */ var _stateManagement_annotation_config_index_js__rspack_import_7 = __webpack_require__(67369);








class AnnotationDisplayTool extends _BaseTool_js__rspack_import_1/* ["default"] */.A {
    constructor() {
        super(...arguments);
        this.onImageSpacingCalibrated = (evt) => {
            const { element, imageId } = evt.detail;
            const imageURI = _cornerstonejs_core__rspack_import_0.utilities.imageIdToURI(imageId);
            const annotationManager = (0,_stateManagement_annotation_annotationState_js__rspack_import_2.getAnnotationManager)();
            const framesOfReference = annotationManager.getFramesOfReference();
            framesOfReference.forEach((frameOfReference) => {
                const frameOfReferenceSpecificAnnotations = annotationManager.getAnnotations(frameOfReference);
                const toolSpecificAnnotations = frameOfReferenceSpecificAnnotations[this.getToolName()];
                if (!toolSpecificAnnotations || !toolSpecificAnnotations.length) {
                    return;
                }
                toolSpecificAnnotations.forEach((annotation) => {
                    if (!annotation.metadata?.referencedImageId) {
                        return;
                    }
                    const referencedImageURI = _cornerstonejs_core__rspack_import_0.utilities.imageIdToURI(annotation.metadata.referencedImageId);
                    if (referencedImageURI === imageURI) {
                        annotation.invalidated = true;
                        annotation.data.cachedStats = {};
                    }
                });
                (0,_utilities_triggerAnnotationRender_js__rspack_import_3/* ["default"] */.A)(element);
            });
        };
    }
    filterInteractableAnnotationsForElement(element, annotations) {
        if (!annotations?.length) {
            return [];
        }
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
        const { viewport } = enabledElement;
        return (0,_utilities_planar_filterAnnotationsForDisplay_js__rspack_import_4/* ["default"] */.A)(viewport, annotations);
    }
    static createAnnotation(...annotationBaseData) {
        let annotation = {
            annotationUID: null,
            highlighted: true,
            invalidated: true,
            isLocked: false,
            isVisible: true,
            metadata: {
                toolName: this.toolName,
            },
            data: {
                handles: {
                    points: new Array(),
                    activeHandleIndex: null,
                    textBox: {
                        hasMoved: false,
                        worldPosition: [0, 0, 0],
                        worldBoundingBox: {
                            topLeft: [0, 0, 0],
                            topRight: [0, 0, 0],
                            bottomLeft: [0, 0, 0],
                            bottomRight: [0, 0, 0],
                        },
                    },
                },
                cachedStats: {},
                label: '',
            },
        };
        for (const baseData of annotationBaseData) {
            annotation = _cornerstonejs_core__rspack_import_0.utilities.deepMerge(annotation, baseData);
        }
        return annotation;
    }
    createAnnotation(evt, points, ...annotationBaseData) {
        const eventDetail = evt.detail;
        const { currentPoints, element } = eventDetail;
        const { world: worldPos } = currentPoints;
        const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
        const { viewport } = enabledElement;
        const viewReference = viewport.getViewReference({ points: [worldPos] });
        const { viewPlaneNormal, viewUp, position: cameraPosition, } = (0,_utilities_getViewportICamera_js__rspack_import_5/* ["default"] */.A)(viewport, viewReference);
        const referencedImageId = viewReference.referencedImageId ||
            (viewPlaneNormal
                ? this.getReferencedImageId(viewport, worldPos, viewPlaneNormal, viewUp)
                : undefined);
        const annotation = AnnotationDisplayTool.createAnnotation({
            metadata: {
                toolName: this.getToolName(),
                ...viewReference,
                ...(referencedImageId ? { referencedImageId } : {}),
                ...(viewUp ? { viewUp } : {}),
                ...(cameraPosition ? { cameraPosition } : {}),
            },
            data: {
                handles: {
                    points: points || [],
                },
            },
        }, ...annotationBaseData);
        return annotation;
    }
    getReferencedImageId(viewport, worldPos, viewPlaneNormal, viewUp) {
        const targetId = this.getTargetId(viewport);
        let referencedImageId = targetId.split(/^[a-zA-Z]+:/)[1];
        if (viewport instanceof _cornerstonejs_core__rspack_import_0.BaseVolumeViewport) {
            const volumeId = _cornerstonejs_core__rspack_import_0.utilities.getVolumeId(targetId);
            const imageVolume = _cornerstonejs_core__rspack_import_0.cache.getVolume(volumeId);
            referencedImageId = _cornerstonejs_core__rspack_import_0.utilities.getClosestImageId(imageVolume, worldPos, viewPlaneNormal);
        }
        return referencedImageId;
    }
    getStyle(property, specifications, annotation) {
        return (0,_stateManagement_annotation_config_helpers_js__rspack_import_6/* .getStyleProperty */.h)(property, specifications, (0,_stateManagement_annotation_config_index_js__rspack_import_7.getState)(annotation), this.mode);
    }
}
AnnotationDisplayTool.toolName = 'AnnotationDisplayTool';
/* export default */ __webpack_exports__.A = (AnnotationDisplayTool);


},
33266(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_ToolModes_js__rspack_import_1 = __webpack_require__(12772);
/* import */ var _enums_Events_js__rspack_import_2 = __webpack_require__(38021);
/* import */ var _utilities_touch_constants_js__rspack_import_3 = __webpack_require__(76201);
/* import */ var _measurementTargetFilters_js__rspack_import_4 = __webpack_require__(69377);





const { DefaultHistoryMemo } = _cornerstonejs_core__rspack_import_0.utilities.HistoryMemo;
class BaseTool {
    get configurationTyped() {
        return this.configuration;
    }
    constructor(toolProps, defaultToolProps) {
        this.handlesMultiTouchGestures = false;
        this.isPrimary = false;
        this.statsNeedUpdate = (stats, unitKey = 'areaUnit', statKeys = ['mean', 'max', 'stdDev']) => stats?.[unitKey] == null ||
            (!stats.statsArray && statKeys.some((key) => stats[key] == null));
        const mergedDefaults = BaseTool.mergeDefaultProps(BaseTool.defaults, defaultToolProps);
        const initialProps = _cornerstonejs_core__rspack_import_0.utilities.deepMerge(mergedDefaults, toolProps);
        const { configuration = {}, supportedInteractionTypes, toolGroupId, } = initialProps;
        this.toolGroupId = toolGroupId;
        this.supportedInteractionTypes = supportedInteractionTypes || [];
        this.configuration = Object.assign({}, configuration);
        this.mode = _enums_ToolModes_js__rspack_import_1/* ["default"].Disabled */.A.Disabled;
    }
    static mergeDefaultProps(defaultProps = {}, additionalProps) {
        if (!additionalProps) {
            return defaultProps;
        }
        return _cornerstonejs_core__rspack_import_0.utilities.deepMerge(defaultProps, additionalProps);
    }
    static isSpecifiedTargetId(desiredVolumeId) {
        return (_viewport, { targetId }) => {
            return targetId.includes(desiredVolumeId);
        };
    }
    get toolName() {
        return this.getToolName();
    }
    getToolName() {
        return this.constructor.toolName;
    }
    applyActiveStrategy(enabledElement, operationData) {
        const { strategies, activeStrategy } = this.configuration;
        return strategies[activeStrategy]?.call(this, enabledElement, operationData);
    }
    applyActiveStrategyCallback(enabledElement, operationData, callbackType, ...extraArgs) {
        const { strategies, activeStrategy } = this.configuration;
        if (!strategies[activeStrategy]) {
            throw new Error(`applyActiveStrategyCallback: active strategy ${activeStrategy} not found, check tool configuration or spellings`);
        }
        return strategies[activeStrategy][callbackType]?.call(this, enabledElement, operationData, ...extraArgs);
    }
    setConfiguration(newConfiguration) {
        this.configuration = _cornerstonejs_core__rspack_import_0.utilities.deepMerge(this.configuration, newConfiguration);
    }
    setActiveStrategy(strategyName) {
        this.setConfiguration({ activeStrategy: strategyName });
    }
    _isTouchInteraction(evt) {
        const eventName = evt?.detail?.eventName;
        return (eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_START */.A.TOUCH_START ||
            eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_START_ACTIVATE */.A.TOUCH_START_ACTIVATE ||
            eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_DRAG */.A.TOUCH_DRAG ||
            eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_END */.A.TOUCH_END ||
            eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_TAP */.A.TOUCH_TAP ||
            eventName === _enums_Events_js__rspack_import_2/* ["default"].TOUCH_PRESS */.A.TOUCH_PRESS);
    }
    getTargetImageData(targetId) {
        if (targetId.startsWith('imageId:')) {
            const imageId = targetId.split('imageId:')[1];
            const imageURI = _cornerstonejs_core__rspack_import_0.utilities.imageIdToURI(imageId);
            let viewports = _cornerstonejs_core__rspack_import_0.utilities.getViewportsWithImageURI(imageURI);
            if (!viewports || !viewports.length) {
                return;
            }
            viewports = viewports.filter((viewport) => {
                return viewport.getCurrentImageId() === imageId;
            });
            if (!viewports || !viewports.length) {
                return;
            }
            return viewports[0].getImageData();
        }
        else if (targetId.startsWith('volumeId:')) {
            const volumeId = _cornerstonejs_core__rspack_import_0.utilities.getVolumeId(targetId);
            const viewports = _cornerstonejs_core__rspack_import_0.utilities.getViewportsWithVolumeId(volumeId);
            if (!viewports || !viewports.length) {
                return;
            }
            return viewports[0].getImageData(volumeId);
        }
        else if (targetId.startsWith('videoId:')) {
            const imageURI = _cornerstonejs_core__rspack_import_0.utilities.imageIdToURI(targetId);
            const viewports = _cornerstonejs_core__rspack_import_0.utilities.getViewportsWithImageURI(imageURI);
            if (!viewports || !viewports.length) {
                return;
            }
            return viewports[0].getImageData();
        }
        else if (targetId.startsWith('frameOfReference:')) {
            return;
        }
        else {
            throw new Error('getTargetIdImage: targetId must start with "imageId:" or "volumeId:"');
        }
    }
    getTargetId(viewport, data) {
        return this.getMeasurementTargets(viewport, data)[0];
    }
    getMeasurementTargets(viewport, data) {
        const { targetsFilter, isPreferredTargetId } = this.configurationTyped;
        if (isPreferredTargetId && data?.cachedStats) {
            for (const [targetId, cachedStat] of Object.entries(data.cachedStats)) {
                if (isPreferredTargetId(viewport, { targetId, cachedStat })) {
                    return [targetId];
                }
            }
        }
        if (targetsFilter) {
            const candidates = this.getMeasurementTargetCandidates(viewport, data);
            const options = {
                viewport,
                configuration: this.configurationTyped,
                data,
            };
            return targetsFilter(candidates, options).map((candidate) => candidate.targetId);
        }
        const defaultTargetId = viewport.getViewReferenceId?.();
        if (defaultTargetId) {
            return [defaultTargetId];
        }
        throw new Error('getMeasurementTargets: viewport must have a getViewReferenceId method');
    }
    getMeasurementTargetCandidates(viewport, data) {
        const candidates = [];
        const displaySets = BaseTool.getViewportDisplaySets(viewport);
        const actors = viewport.getActors?.() || [];
        for (let index = 0; index < actors.length; index++) {
            const { referencedId, representationUID } = actors[index];
            if (!referencedId) {
                continue;
            }
            const volume = _cornerstonejs_core__rspack_import_0.cache.getVolume(referencedId);
            if (!volume) {
                continue;
            }
            const targetId = BaseTool.findCachedStatsTargetId(data, referencedId) ||
                viewport.getViewReferenceId?.({ volumeId: referencedId });
            if (!targetId) {
                continue;
            }
            const displaySetInfo = displaySets.find((displaySet) => displaySet.volumeId === referencedId);
            const imageIds = displaySetInfo?.imageIds ??
                (volume.imageIds?.length ? volume.imageIds : undefined);
            const instance = displaySetInfo?.instance ?? BaseTool.getExemplarInstance(imageIds);
            candidates.push({
                targetId,
                referencedId,
                representationUID: representationUID,
                displaySet: displaySetInfo?.displaySet,
                displaySetUID: displaySetInfo?.displaySetUID,
                instance,
                modality: instance?.Modality ?? volume.metadata?.Modality,
                imageIds,
                index,
            });
        }
        if (!candidates.length) {
            const targetId = viewport.getViewReferenceId?.();
            if (targetId) {
                const displaySetInfo = displaySets[0];
                candidates.push({
                    targetId,
                    index: 0,
                    displaySet: displaySetInfo?.displaySet,
                    displaySetUID: displaySetInfo?.displaySetUID,
                    instance: displaySetInfo?.instance,
                    modality: displaySetInfo?.modality,
                    imageIds: displaySetInfo?.imageIds,
                });
            }
        }
        return candidates;
    }
    static getViewportDisplaySets(viewport) {
        const displaySets = viewport.getDisplaySets?.();
        if (!displaySets?.length) {
            return [];
        }
        const provider = _cornerstonejs_core__rspack_import_0.utilities.genericViewportDisplaySetMetadataProvider;
        return displaySets.map(({ displaySetId }) => {
            const genericRegistration = provider.get(provider.VIEWPORT_V2_DISPLAY_SET, displaySetId);
            const registeredImageIds = Array.isArray(genericRegistration)
                ? genericRegistration
                : genericRegistration?.imageIds;
            const typedDisplaySet = registeredImageIds
                ?.map((imageId) => _cornerstonejs_core__rspack_import_0.metaData.get('displaySetModule', imageId))
                .find((displaySet) => displaySet !== undefined);
            const imageIds = typedDisplaySet?.imageIds?.length
                ? Array.from(typedDisplaySet.imageIds)
                : registeredImageIds;
            const registered = typedDisplaySet ?? genericRegistration;
            const instance = typedDisplaySet?.instances?.[0] ??
                BaseTool.getExemplarInstance(imageIds);
            return {
                displaySetUID: typedDisplaySet?.displaySetId ?? displaySetId,
                displaySet: registered,
                instance,
                imageIds,
                volumeId: genericRegistration?.volumeId,
                modality: instance?.Modality ??
                    (imageIds?.length
                        ? _cornerstonejs_core__rspack_import_0.metaData.get('generalSeriesModule', imageIds[0])?.modality
                        : undefined),
            };
        });
    }
    static getExemplarInstance(imageIds) {
        if (!imageIds?.length) {
            return;
        }
        return _cornerstonejs_core__rspack_import_0.metaData.get('instance', imageIds[0]);
    }
    static findCachedStatsTargetId(data, referencedId) {
        if (!data?.cachedStats) {
            return;
        }
        return Object.keys(data.cachedStats).find((key) => key.startsWith('volumeId:') && _cornerstonejs_core__rspack_import_0.utilities.getVolumeId(key) === referencedId);
    }
    ensureCachedStatsTargets(data, targetIds, needsUpdate) {
        let missing = false;
        const cachedStats = (data.cachedStats ??= {});
        for (const targetId of targetIds) {
            const stats = cachedStats[targetId];
            if (!stats || needsUpdate?.(stats)) {
                cachedStats[targetId] = {};
                missing = true;
            }
        }
        return missing;
    }
    undo() {
        this.doneEditMemo();
        DefaultHistoryMemo.undo();
    }
    redo() {
        DefaultHistoryMemo.redo();
    }
    static createZoomPanMemo(viewport) {
        if (!(0,_cornerstonejs_core__rspack_import_0.viewportHasPan)(viewport) || !(0,_cornerstonejs_core__rspack_import_0.viewportHasZoom)(viewport)) {
            return;
        }
        const state = {
            pan: viewport.getPan(),
            zoom: viewport.getZoom(),
        };
        const zoomPanMemo = {
            restoreMemo: () => {
                const currentPan = viewport.getPan();
                const currentZoom = viewport.getZoom();
                const renderableViewport = viewport;
                viewport.setZoom(state.zoom);
                viewport.setPan(state.pan);
                if (typeof renderableViewport.render === 'function') {
                    renderableViewport.render();
                }
                state.pan = currentPan;
                state.zoom = currentZoom;
            },
        };
        DefaultHistoryMemo.push(zoomPanMemo);
        return zoomPanMemo;
    }
    doneEditMemo() {
        if (this.memo?.commitMemo?.()) {
            DefaultHistoryMemo.push(this.memo);
        }
        this.memo = null;
    }
    static startGroupRecording() {
        DefaultHistoryMemo.startGroupRecording();
    }
    static endGroupRecording() {
        DefaultHistoryMemo.endGroupRecording();
    }
    static calculateLengthInIndex(calibrate, indexPoints, closed = false) {
        const scale = calibrate?.scale || 1;
        const scaleY = calibrate?.scaleY || scale;
        const scaleZ = calibrate?.scaleZ || scale;
        let length = 0;
        const count = indexPoints.length;
        const start = closed ? 0 : 1;
        let lastPoint = closed ? indexPoints[count - 1] : indexPoints[0];
        for (let i = start; i < count; i++) {
            const point = indexPoints[i];
            const dx = (point[0] - lastPoint[0]) / scale;
            const dy = (point[1] - lastPoint[1]) / scaleY;
            const dz = (point[2] - lastPoint[2]) / scaleZ;
            length += Math.sqrt(dx * dx + dy * dy + dz * dz);
            lastPoint = point;
        }
        return length;
    }
    static isInsideVolume(dimensions, indexPoints) {
        const { length: count } = indexPoints;
        for (let i = 0; i < count; i++) {
            if (!_cornerstonejs_core__rspack_import_0.utilities.indexAlmostWithinDimensions(indexPoints[i], dimensions)) {
                return false;
            }
        }
        return true;
    }
}
BaseTool.TOUCH_PROXIMITY = (/* inlined export .TOUCH_PROXIMITY */36);
BaseTool.MOUSE_PROXIMITY = (/* inlined export .MOUSE_PROXIMITY */6);
BaseTool.TOUCH_TAP_MAX_CANVAS_DISTANCE = (/* inlined export .TOUCH_TAP_MAX_CANVAS_DISTANCE */24);
BaseTool.TOUCH_TAP_TOLERANCE_MS = (/* inlined export .TOUCH_TAP_TOLERANCE_MS */300);
BaseTool.defaults = {
    configuration: {
        strategies: {},
        defaultStrategy: undefined,
        activeStrategy: undefined,
        strategyOptions: {},
    },
};
BaseTool.toolName = 'BaseTool';
/* export default */ __webpack_exports__.A = (BaseTool);


},
61191(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _utilities_getCalibratedUnits_js__rspack_import_1 = __webpack_require__(67392);
/* import */ var gl_matrix__rspack_import_2 = __webpack_require__(50341);
/* import */ var _stateManagement_index_js__rspack_import_3 = __webpack_require__(63666);
/* import */ var _stateManagement_annotation_annotationLocking_js__rspack_import_4 = __webpack_require__(64796);
/* import */ var _drawingSvg_index_js__rspack_import_5 = __webpack_require__(88741);
/* import */ var _utilities_viewportFilters_index_js__rspack_import_6 = __webpack_require__(93514);
/* import */ var _utilities_throttle_js__rspack_import_7 = __webpack_require__(36754);
/* import */ var _utilities_debounce_js__rspack_import_8 = __webpack_require__(20361);
/* import */ var _utilities_planar_getWorldWidthAndHeightFromCorners_js__rspack_import_9 = __webpack_require__(31969);
/* import */ var _utilities_planar_getStartEndProjectionPoints_js__rspack_import_10 = __webpack_require__(92686);
/* import */ var _stateManagement_annotation_annotationVisibility_js__rspack_import_11 = __webpack_require__(18785);
/* import */ var _cursors_elementCursor_js__rspack_import_12 = __webpack_require__(30905);
/* import */ var _utilities_triggerAnnotationRenderForViewportIds_js__rspack_import_13 = __webpack_require__(74128);
/* import */ var _stateManagement_annotation_helpers_state_js__rspack_import_14 = __webpack_require__(70033);
/* import */ var _annotation_RectangleROITool_js__rspack_import_15 = __webpack_require__(10826);
/* import */ var _utilities_viewport_isViewportPreScaled_js__rspack_import_16 = __webpack_require__(18414);
/* import */ var _utilities_math_basic_index_js__rspack_import_17 = __webpack_require__(51342);
/* import */ var _utilities_planar_index_js__rspack_import_18 = __webpack_require__(84468);
/* import */ var _utilities_getPixelValueUnits_js__rspack_import_19 = __webpack_require__(56922);





















const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('tools.segmentation.RectangleROIStartEndThresholdTool');
const { transformWorldToIndex } = _cornerstonejs_core__rspack_import_0.utilities;
class RectangleROIStartEndThresholdTool extends _annotation_RectangleROITool_js__rspack_import_15/* ["default"] */.A {
    constructor(toolProps = {}, defaultToolProps = {
        supportedInteractionTypes: ['Mouse', 'Touch'],
        configuration: {
            storePointData: false,
            numSlicesToPropagate: 10,
            calculatePointsInsideVolume: true,
            getTextLines: defaultGetTextLines,
            statsCalculator: _utilities_math_basic_index_js__rspack_import_17.BasicStatsCalculator,
            showTextBox: false,
            throttleTimeout: 100,
        },
    }) {
        super(toolProps, defaultToolProps);
        this.addNewAnnotation = (evt) => {
            const eventDetail = evt.detail;
            const { currentPoints, element } = eventDetail;
            const worldPos = currentPoints.world;
            const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
            const { viewport, renderingEngine } = enabledElement;
            const camera = viewport.getCamera();
            const { viewPlaneNormal, viewUp } = camera;
            if (viewport instanceof _cornerstonejs_core__rspack_import_0.StackViewport) {
                throw new Error('Stack Viewport Not implemented');
            }
            const target = this.getTargetVolume(viewport);
            if (!target) {
                return null;
            }
            const volumeId = _cornerstonejs_core__rspack_import_0.utilities.getVolumeId(target.targetId);
            const imageVolume = target.imageVolume;
            const referencedImageId = _cornerstonejs_core__rspack_import_0.utilities.getClosestImageId(imageVolume, worldPos, viewPlaneNormal);
            this.isDrawing = true;
            const spacingInNormal = _cornerstonejs_core__rspack_import_0.utilities.getSpacingInNormalDirection(imageVolume, viewPlaneNormal);
            const startCoord = this._getStartCoordinate(worldPos, viewPlaneNormal);
            const endCoord = this._getEndCoordinate(worldPos, spacingInNormal, viewPlaneNormal);
            const FrameOfReferenceUID = viewport.getFrameOfReferenceUID();
            const annotation = {
                highlighted: true,
                invalidated: true,
                metadata: {
                    viewPlaneNormal: [...viewPlaneNormal],
                    enabledElement,
                    viewUp: [...viewUp],
                    FrameOfReferenceUID,
                    referencedImageId,
                    toolName: this.getToolName(),
                    volumeId,
                    spacingInNormal,
                },
                data: {
                    label: '',
                    startCoordinate: startCoord,
                    endCoordinate: endCoord,
                    cachedStats: {
                        pointsInVolume: [],
                        projectionPoints: [],
                        projectionPointsImageIds: [referencedImageId],
                        statistics: [],
                    },
                    handles: {
                        textBox: {
                            hasMoved: false,
                            worldPosition: [0, 0, 0],
                            worldBoundingBox: {
                                topLeft: [0, 0, 0],
                                topRight: [0, 0, 0],
                                bottomLeft: [0, 0, 0],
                                bottomRight: [0, 0, 0],
                            },
                        },
                        points: [
                            [...worldPos],
                            [...worldPos],
                            [...worldPos],
                            [...worldPos],
                        ],
                        activeHandleIndex: null,
                    },
                },
            };
            this._computeProjectionPoints(annotation, imageVolume);
            (0,_stateManagement_index_js__rspack_import_3/* .addAnnotation */.lC)(annotation, element);
            const viewportIdsToRender = (0,_utilities_viewportFilters_index_js__rspack_import_6.getViewportIdsWithToolToRender)(element, this.getToolName());
            this.editData = {
                annotation,
                viewportIdsToRender,
                handleIndex: 3,
                newAnnotation: true,
                hasMoved: false,
            };
            this._activateDraw(element);
            (0,_cursors_elementCursor_js__rspack_import_12.hideElementCursor)(element);
            evt.preventDefault();
            (0,_utilities_triggerAnnotationRenderForViewportIds_js__rspack_import_13/* ["default"] */.A)(viewportIdsToRender);
            return annotation;
        };
        this._endCallback = (evt) => {
            const eventDetail = evt.detail;
            const { element } = eventDetail;
            const { annotation, viewportIdsToRender, newAnnotation, hasMoved } = this.editData;
            const { data } = annotation;
            if (newAnnotation && !hasMoved) {
                return;
            }
            data.handles.activeHandleIndex = null;
            this._deactivateModify(element);
            this._deactivateDraw(element);
            (0,_cursors_elementCursor_js__rspack_import_12.resetElementCursor)(element);
            const { metadata } = annotation;
            const { enabledElement } = metadata;
            this.editData = null;
            this.isDrawing = false;
            if (this.isHandleOutsideImage &&
                this.configuration.preventHandleOutsideImage) {
                (0,_stateManagement_index_js__rspack_import_3/* .removeAnnotation */.O8)(annotation.annotationUID);
            }
            const target = this.getTargetVolume(enabledElement.viewport);
            if (target) {
                this._computeProjectionPoints(annotation, target.imageVolume);
                this._computePointsInsideVolume(annotation, target.targetId, target.imageVolume, enabledElement);
            }
            (0,_utilities_triggerAnnotationRenderForViewportIds_js__rspack_import_13/* ["default"] */.A)(viewportIdsToRender);
            if (newAnnotation) {
                (0,_stateManagement_annotation_helpers_state_js__rspack_import_14.triggerAnnotationCompleted)(annotation);
            }
            else {
                (0,_stateManagement_annotation_helpers_state_js__rspack_import_14.triggerAnnotationModified)(annotation, element);
            }
        };
        this.renderAnnotation = (enabledElement, svgDrawingHelper) => {
            let renderStatus = false;
            const { viewport } = enabledElement;
            let annotations = (0,_stateManagement_index_js__rspack_import_3/* .getAnnotations */.Rh)(this.getToolName(), viewport.element);
            if (!annotations?.length) {
                return renderStatus;
            }
            annotations = (0,_utilities_planar_index_js__rspack_import_18.filterAnnotationsWithinSamePlane)(annotations, viewport.getCamera());
            const styleSpecifier = {
                toolGroupId: this.toolGroupId,
                toolName: this.getToolName(),
                viewportId: enabledElement.viewport.id,
            };
            for (let i = 0; i < annotations.length; i++) {
                const annotation = annotations[i];
                const { annotationUID, data, metadata } = annotation;
                const { startCoordinate, endCoordinate } = data;
                const { points, activeHandleIndex } = data.handles;
                const { enabledElement: annotationEnabledElement } = metadata;
                const canvasCoordinates = points.map((p) => viewport.worldToCanvas(p));
                styleSpecifier.annotationUID = annotationUID;
                const lineWidth = this.getStyle('lineWidth', styleSpecifier, annotation);
                const lineDash = this.getStyle('lineDash', styleSpecifier, annotation);
                const color = this.getStyle('color', styleSpecifier, annotation);
                const focalPoint = viewport.getCamera().focalPoint;
                const viewplaneNormal = viewport.getCamera().viewPlaneNormal;
                let startCoord = this._resolveViewPlaneCoordinate(startCoordinate, viewplaneNormal);
                let endCoord = this._resolveViewPlaneCoordinate(endCoordinate, viewplaneNormal);
                if (this._isCoordinateTuple(startCoordinate)) {
                    const indexOfDirection = this._getIndexOfCoordinatesForViewplaneNormal(viewplaneNormal);
                    data.handles.points.forEach((point) => {
                        point[indexOfDirection] = startCoord;
                    });
                    data.startCoordinate = startCoord;
                }
                if (this._isCoordinateTuple(endCoordinate)) {
                    data.endCoordinate = endCoord;
                }
                const roundedStartCoord = _cornerstonejs_core__rspack_import_0.utilities.roundToPrecision(startCoord);
                const roundedEndCoord = _cornerstonejs_core__rspack_import_0.utilities.roundToPrecision(endCoord);
                const coord = this._getCoordinateForViewplaneNormal(focalPoint, viewplaneNormal);
                const roundedCoord = _cornerstonejs_core__rspack_import_0.utilities.roundToPrecision(coord);
                if (roundedCoord < Math.min(roundedStartCoord, roundedEndCoord) ||
                    roundedCoord > Math.max(roundedStartCoord, roundedEndCoord)) {
                    continue;
                }
                const annotationViewport = annotationEnabledElement?.viewport;
                if (annotation.invalidated &&
                    annotationViewport?.hasVolumeId?.(metadata.volumeId)) {
                    this._throttledCalculateCachedStats(annotation, annotationEnabledElement);
                }
                let firstOrLastSlice = false;
                if (roundedCoord === roundedStartCoord ||
                    roundedCoord === roundedEndCoord) {
                    firstOrLastSlice = true;
                }
                if (!viewport.getRenderingEngine()) {
                    cs3dLogger.warn('Rendering Engine has been destroyed');
                    return renderStatus;
                }
                let activeHandleCanvasCoords;
                if (!(0,_stateManagement_annotation_annotationVisibility_js__rspack_import_11.isAnnotationVisible)(annotationUID)) {
                    continue;
                }
                if (!(0,_stateManagement_annotation_annotationLocking_js__rspack_import_4.isAnnotationLocked)(annotationUID) &&
                    !this.editData &&
                    activeHandleIndex !== null &&
                    firstOrLastSlice) {
                    activeHandleCanvasCoords = [canvasCoordinates[activeHandleIndex]];
                }
                if (activeHandleCanvasCoords) {
                    const handleGroupUID = '0';
                    (0,_drawingSvg_index_js__rspack_import_5.drawHandles)(svgDrawingHelper, annotationUID, handleGroupUID, activeHandleCanvasCoords, {
                        color,
                    });
                }
                let lineDashToUse = lineDash;
                if (!firstOrLastSlice) {
                    lineDashToUse = 2;
                }
                const rectangleUID = '0';
                (0,_drawingSvg_index_js__rspack_import_5.drawRect)(svgDrawingHelper, annotationUID, rectangleUID, canvasCoordinates[0], canvasCoordinates[3], {
                    color,
                    lineDash: lineDashToUse,
                    lineWidth,
                });
                renderStatus = true;
                if (this.configuration.showTextBox) {
                    const textLines = this.configuration.getTextLines(data, { metadata });
                    if (!textLines || textLines.length === 0) {
                        continue;
                    }
                    if (!this.renderLinkedTextBoxAnnotation({
                        enabledElement,
                        svgDrawingHelper,
                        annotation,
                        styleSpecifier,
                        textLines,
                        canvasCoordinates,
                    })) {
                        continue;
                    }
                }
            }
            return renderStatus;
        };
        if (this.configuration.calculatePointsInsideVolume) {
            this._throttledCalculateCachedStats = (0,_utilities_throttle_js__rspack_import_7/* ["default"] */.A)(this._calculateCachedStatsTool, this.configuration.throttleTimeout, { trailing: true });
        }
        else {
            this._throttledCalculateCachedStats = (0,_utilities_debounce_js__rspack_import_8/* ["default"] */.A)(this._calculateCachedStatsTool, this.configuration.throttleTimeout);
        }
    }
    _isCoordinateTuple(value) {
        return Array.isArray(value) || ArrayBuffer.isView(value);
    }
    _resolveViewPlaneCoordinate(coordinate, viewPlaneNormal) {
        if (this._isCoordinateTuple(coordinate)) {
            return this._getCoordinateForViewplaneNormal(coordinate, viewPlaneNormal);
        }
        return coordinate;
    }
    _computeProjectionPoints(annotation, imageVolume) {
        const { data, metadata } = annotation;
        const { viewPlaneNormal, spacingInNormal } = metadata;
        const startCoordinate = this._resolveViewPlaneCoordinate(data.startCoordinate, viewPlaneNormal);
        const endCoordinate = this._resolveViewPlaneCoordinate(data.endCoordinate, viewPlaneNormal);
        const newProjectionPoints = (0,_utilities_planar_getStartEndProjectionPoints_js__rspack_import_10/* ["default"] */.A)(data.handles.points, this._getIndexOfCoordinatesForViewplaneNormal(viewPlaneNormal), startCoordinate, endCoordinate, spacingInNormal);
        data.cachedStats.projectionPoints = newProjectionPoints;
        data.cachedStats.projectionPointsImageIds = newProjectionPoints.map((projection) => _cornerstonejs_core__rspack_import_0.utilities.getClosestImageId(imageVolume, projection[0], viewPlaneNormal));
    }
    _computePointsInsideVolume(annotation, targetId, imageVolume, enabledElement) {
        const { data, metadata } = annotation;
        const { viewPlaneNormal, viewUp } = metadata;
        const { viewport } = enabledElement;
        const projectionPoints = data.cachedStats.projectionPoints;
        const pointsInsideVolume = [[]];
        const image = this.getTargetImageData(targetId);
        const worldPos1 = data.handles.points[0];
        const worldPos2 = data.handles.points[3];
        const { worldWidth, worldHeight } = (0,_utilities_planar_getWorldWidthAndHeightFromCorners_js__rspack_import_9/* ["default"] */.A)(viewPlaneNormal, viewUp, worldPos1, worldPos2);
        const indexCoordinates = data.handles.points.map((point) => image.imageData.worldToIndex(point));
        const measureInfo = (0,_utilities_getCalibratedUnits_js__rspack_import_1/* .getCalibratedLengthUnitsAndScale */.Op)(image, indexCoordinates);
        const area = (0,_utilities_getCalibratedUnits_js__rspack_import_1/* .getCalibratedWorldArea */.pe)(image, measureInfo, Math.abs(worldWidth * worldHeight));
        const modalityUnitOptions = {
            isPreScaled: (0,_utilities_viewport_isViewportPreScaled_js__rspack_import_16/* .isViewportPreScaled */.u)(viewport, targetId),
            isSuvScaled: this.isSuvScaled(viewport, targetId, annotation.metadata.referencedImageId),
        };
        const modality = imageVolume?.metadata?.Modality;
        const modalityUnit = (0,_utilities_getPixelValueUnits_js__rspack_import_19/* .getPixelValueUnits */.j)(modality, annotation.metadata.referencedImageId, modalityUnitOptions);
        for (let i = 0; i < projectionPoints.length; i++) {
            if (!imageVolume) {
                continue;
            }
            const projectionPoint = projectionPoints[i][0];
            const { dimensions, imageData, voxelManager } = imageVolume;
            const worldPos1Index = transformWorldToIndex(imageData, worldPos1);
            const worldProjectionPointIndex = transformWorldToIndex(imageData, projectionPoint);
            const indexOfProjection = this._getIndexOfCoordinatesForViewplaneNormal(viewPlaneNormal);
            worldPos1Index[0] = Math.floor(worldPos1Index[0]);
            worldPos1Index[1] = Math.floor(worldPos1Index[1]);
            worldPos1Index[2] = Math.floor(worldPos1Index[2]);
            worldPos1Index[indexOfProjection] =
                worldProjectionPointIndex[indexOfProjection];
            const worldPos2Index = transformWorldToIndex(imageData, worldPos2);
            worldPos2Index[0] = Math.floor(worldPos2Index[0]);
            worldPos2Index[1] = Math.floor(worldPos2Index[1]);
            worldPos2Index[2] = Math.floor(worldPos2Index[2]);
            worldPos2Index[indexOfProjection] =
                worldProjectionPointIndex[indexOfProjection];
            if (this._isInsideVolume(worldPos1Index, worldPos2Index, dimensions)) {
                this.isHandleOutsideImage = false;
                const iMin = Math.min(worldPos1Index[0], worldPos2Index[0]);
                const iMax = Math.max(worldPos1Index[0], worldPos2Index[0]);
                const jMin = Math.min(worldPos1Index[1], worldPos2Index[1]);
                const jMax = Math.max(worldPos1Index[1], worldPos2Index[1]);
                const kMin = Math.min(worldPos1Index[2], worldPos2Index[2]);
                const kMax = Math.max(worldPos1Index[2], worldPos2Index[2]);
                const boundsIJK = [
                    [iMin, iMax],
                    [jMin, jMax],
                    [kMin, kMax],
                ];
                const pointsInShape = voxelManager.forEach(this.configuration.statsCalculator.statsCallback, {
                    boundsIJK,
                    imageData,
                    returnPoints: this.configuration.storePointData,
                });
                pointsInsideVolume.push(pointsInShape);
            }
        }
        const stats = this.configuration.statsCalculator.getStatistics();
        data.cachedStats.pointsInVolume = pointsInsideVolume;
        data.cachedStats.statistics = {
            Modality: modality,
            area,
            mean: stats.mean?.value,
            stdDev: stats.stdDev?.value,
            max: stats.max?.value,
            statsArray: stats.array,
            areaUnit: measureInfo.areaUnit,
            modalityUnit,
        };
    }
    _calculateCachedStatsTool(annotation, enabledElement) {
        const data = annotation.data;
        const { viewport } = enabledElement;
        const { cachedStats } = data;
        const target = this.getTargetVolume(viewport);
        if (!target) {
            annotation.invalidated = false;
            return cachedStats;
        }
        const { targetId, imageVolume } = target;
        this._computeProjectionPoints(annotation, imageVolume);
        this._computePointsInsideVolume(annotation, targetId, imageVolume, enabledElement);
        annotation.invalidated = false;
        (0,_stateManagement_annotation_helpers_state_js__rspack_import_14.triggerAnnotationModified)(annotation, viewport.element);
        return cachedStats;
    }
    _getStartCoordinate(worldPos, viewPlaneNormal) {
        const startPos = worldPos;
        const startCoord = this._getCoordinateForViewplaneNormal(startPos, viewPlaneNormal);
        return startCoord;
    }
    _getEndCoordinate(worldPos, spacingInNormal, viewPlaneNormal) {
        const numSlicesToPropagate = this.configuration.numSlicesToPropagate;
        const endPos = [0, 0, 0];
        gl_matrix__rspack_import_2.vec3.scaleAndAdd(endPos, worldPos, viewPlaneNormal, numSlicesToPropagate * spacingInNormal);
        const endCoord = this._getCoordinateForViewplaneNormal(endPos, viewPlaneNormal);
        return endCoord;
    }
    _getIndexOfCoordinatesForViewplaneNormal(viewPlaneNormal) {
        const viewplaneNormalAbs = [
            Math.abs(viewPlaneNormal[0]),
            Math.abs(viewPlaneNormal[1]),
            Math.abs(viewPlaneNormal[2]),
        ];
        const indexOfDirection = viewplaneNormalAbs.indexOf(Math.max(...viewplaneNormalAbs));
        return indexOfDirection;
    }
    _getCoordinateForViewplaneNormal(pos, viewPlaneNormal) {
        const indexOfDirection = this._getIndexOfCoordinatesForViewplaneNormal(viewPlaneNormal);
        return pos[indexOfDirection];
    }
}
function defaultGetTextLines(data, _context = {}) {
    const cachedVolumeStats = data.cachedStats.statistics;
    const { area, mean, max, stdDev, areaUnit, modalityUnit } = cachedVolumeStats;
    if (mean === undefined) {
        return;
    }
    const textLines = [];
    textLines.push(`Area: ${_cornerstonejs_core__rspack_import_0.utilities.roundNumber(area)} ${areaUnit}`);
    textLines.push(`Mean: ${_cornerstonejs_core__rspack_import_0.utilities.roundNumber(mean)} ${modalityUnit}`);
    textLines.push(`Max: ${_cornerstonejs_core__rspack_import_0.utilities.roundNumber(max)} ${modalityUnit}`);
    textLines.push(`Std Dev: ${_cornerstonejs_core__rspack_import_0.utilities.roundNumber(stdDev)} ${modalityUnit}`);
    return textLines;
}
RectangleROIStartEndThresholdTool.toolName = 'RectangleROIStartEndThreshold';
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (RectangleROIStartEndThresholdTool)));


},
80336(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_index_js__rspack_import_1 = __webpack_require__(63666);
/* import */ var _stateManagement_annotation_annotationLocking_js__rspack_import_2 = __webpack_require__(64796);
/* import */ var _drawingSvg_index_js__rspack_import_3 = __webpack_require__(88741);
/* import */ var _utilities_viewportFilters_index_js__rspack_import_4 = __webpack_require__(93514);
/* import */ var _cursors_elementCursor_js__rspack_import_5 = __webpack_require__(30905);
/* import */ var _utilities_triggerAnnotationRenderForViewportIds_js__rspack_import_6 = __webpack_require__(74128);
/* import */ var _stateManagement_annotation_annotationVisibility_js__rspack_import_7 = __webpack_require__(18785);
/* import */ var _stateManagement_annotation_helpers_state_js__rspack_import_8 = __webpack_require__(70033);
/* import */ var _annotation_RectangleROITool_js__rspack_import_9 = __webpack_require__(10826);











const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('tools.segmentation.RectangleROIThresholdTool');
class RectangleROIThresholdTool extends _annotation_RectangleROITool_js__rspack_import_9/* ["default"] */.A {
    constructor(toolProps = {}, defaultToolProps = {
        supportedInteractionTypes: ['Mouse', 'Touch'],
        configuration: {
            shadow: true,
            preventHandleOutsideImage: false,
        },
    }) {
        super(toolProps, defaultToolProps);
        this.addNewAnnotation = (evt) => {
            const eventDetail = evt.detail;
            const { currentPoints, element } = eventDetail;
            const worldPos = currentPoints.world;
            const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
            const { viewport, renderingEngine } = enabledElement;
            this.isDrawing = true;
            const camera = viewport.getCamera();
            const { viewPlaneNormal, viewUp } = camera;
            const targetId = this.getTargetId(viewport);
            let referencedImageId, volumeId;
            if (viewport instanceof _cornerstonejs_core__rspack_import_0.StackViewport) {
                referencedImageId = targetId.split('imageId:')[1];
            }
            else {
                volumeId = _cornerstonejs_core__rspack_import_0.utilities.getVolumeId(targetId);
                const imageVolume = _cornerstonejs_core__rspack_import_0.cache.getVolume(volumeId);
                referencedImageId = _cornerstonejs_core__rspack_import_0.utilities.getClosestImageId(imageVolume, worldPos, viewPlaneNormal);
            }
            const FrameOfReferenceUID = viewport.getFrameOfReferenceUID();
            const annotation = {
                highlighted: true,
                invalidated: true,
                metadata: {
                    viewPlaneNormal: [...viewPlaneNormal],
                    enabledElement,
                    viewUp: [...viewUp],
                    FrameOfReferenceUID,
                    referencedImageId,
                    toolName: this.getToolName(),
                    volumeId,
                },
                data: {
                    label: '',
                    handles: {
                        textBox: {
                            hasMoved: false,
                            worldPosition: null,
                            worldBoundingBox: null,
                        },
                        points: [
                            [...worldPos],
                            [...worldPos],
                            [...worldPos],
                            [...worldPos],
                        ],
                        activeHandleIndex: null,
                    },
                    segmentationId: null,
                },
            };
            (0,_stateManagement_index_js__rspack_import_1/* .addAnnotation */.lC)(annotation, element);
            const viewportIdsToRender = (0,_utilities_viewportFilters_index_js__rspack_import_4.getViewportIdsWithToolToRender)(element, this.getToolName());
            this.editData = {
                annotation,
                viewportIdsToRender,
                handleIndex: 3,
                newAnnotation: true,
                hasMoved: false,
            };
            this._activateDraw(element);
            (0,_cursors_elementCursor_js__rspack_import_5.hideElementCursor)(element);
            evt.preventDefault();
            (0,_utilities_triggerAnnotationRenderForViewportIds_js__rspack_import_6/* ["default"] */.A)(viewportIdsToRender);
            return annotation;
        };
        this.renderAnnotation = (enabledElement, svgDrawingHelper) => {
            let renderStatus = false;
            const { viewport } = enabledElement;
            const { element } = viewport;
            let annotations = (0,_stateManagement_index_js__rspack_import_1/* .getAnnotations */.Rh)(this.getToolName(), element);
            if (!annotations?.length) {
                return renderStatus;
            }
            annotations = this.filterInteractableAnnotationsForElement(element, annotations);
            if (!annotations?.length) {
                return renderStatus;
            }
            const styleSpecifier = {
                toolGroupId: this.toolGroupId,
                toolName: this.getToolName(),
                viewportId: enabledElement.viewport.id,
            };
            for (let i = 0; i < annotations.length; i++) {
                const annotation = annotations[i];
                const { annotationUID, data } = annotation;
                const { points, activeHandleIndex } = data.handles;
                const canvasCoordinates = points.map((p) => viewport.worldToCanvas(p));
                styleSpecifier.annotationUID = annotationUID;
                const lineWidth = this.getStyle('lineWidth', styleSpecifier, annotation);
                const lineDash = this.getStyle('lineDash', styleSpecifier, annotation);
                const color = this.getStyle('color', styleSpecifier, annotation);
                if (!viewport.getRenderingEngine()) {
                    cs3dLogger.warn('Rendering Engine has been destroyed');
                    return renderStatus;
                }
                (0,_stateManagement_annotation_helpers_state_js__rspack_import_8.triggerAnnotationModified)(annotation, element);
                let activeHandleCanvasCoords;
                if (!(0,_stateManagement_annotation_annotationVisibility_js__rspack_import_7.isAnnotationVisible)(annotationUID)) {
                    continue;
                }
                if (!(0,_stateManagement_annotation_annotationLocking_js__rspack_import_2.isAnnotationLocked)(annotationUID) &&
                    !this.editData &&
                    activeHandleIndex !== null) {
                    activeHandleCanvasCoords = [canvasCoordinates[activeHandleIndex]];
                }
                if (activeHandleCanvasCoords) {
                    const handleGroupUID = '0';
                    (0,_drawingSvg_index_js__rspack_import_3.drawHandles)(svgDrawingHelper, annotationUID, handleGroupUID, activeHandleCanvasCoords, {
                        color,
                    });
                }
                const rectangleUID = '0';
                (0,_drawingSvg_index_js__rspack_import_3.drawRect)(svgDrawingHelper, annotationUID, rectangleUID, canvasCoordinates[0], canvasCoordinates[3], {
                    color,
                    lineDash,
                    lineWidth,
                });
                renderStatus = true;
            }
            return renderStatus;
        };
    }
}
RectangleROIThresholdTool.toolName = 'RectangleROIThreshold';
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (RectangleROIThresholdTool)));


},
86657(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_StrategyCallbacks_js__rspack_import_1 = __webpack_require__(48413);
/* import */ var _stateManagement_segmentation_getSegmentation_js__rspack_import_2 = __webpack_require__(50115);
/* import */ var _utilities_segmentation_getOrCreateImageVolume_js__rspack_import_3 = __webpack_require__(14915);
/* import */ var _stateManagement_segmentation_labelmapModel_index_js__rspack_import_4 = __webpack_require__(82159);
/* import */ var _stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_5 = __webpack_require__(74136);






function getDynamicImageVolume(referencedImageIds, isDynamicLabelmap) {
    const volume = _cornerstonejs_core__rspack_import_0.cache.getVolumeContainingImageId(referencedImageIds[0])
        ?.volume;
    if (!volume?.isDynamicVolume?.()) {
        return;
    }
    if (!isDynamicLabelmap ||
        volume.getCurrentDimensionGroupImageIds().includes(referencedImageIds[0])) {
        return volume;
    }
}
/* export default */ __webpack_exports__.A = ({
    [_enums_StrategyCallbacks_js__rspack_import_1/* ["default"].EnsureImageVolumeFor3DManipulation */.A.EnsureImageVolumeFor3DManipulation]: (data) => {
        const { operationData, viewport } = data;
        const segmentation = (0,_stateManagement_segmentation_getSegmentation_js__rspack_import_2/* .getSegmentation */.T)(operationData.segmentationId);
        const dynamicLabelmapVolume = (0,_stateManagement_segmentation_labelmapModel_index_js__rspack_import_4/* .getOrCreateDynamicLabelmapVolume */.bx)(segmentation);
        let referencedImageIds;
        if (dynamicLabelmapVolume) {
            if (viewport) {
                (0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_5/* .syncDynamicLabelmapVolumeToImageId */.Yf)(dynamicLabelmapVolume, viewport.getCurrentImageId());
            }
            referencedImageIds = dynamicLabelmapVolume.referencedImageIds;
        }
        else if (viewport) {
            referencedImageIds = viewport.getImageIds();
            const isValidVolumeForSphere = _cornerstonejs_core__rspack_import_0.utilities.isValidVolume(referencedImageIds);
            if (!isValidVolumeForSphere) {
                throw new Error('Volume is not reconstructable for sphere manipulation');
            }
        }
        else {
            const imageIds = segmentation.representationData
                .Labelmap.imageIds;
            referencedImageIds = imageIds.map((imageId) => {
                const image = _cornerstonejs_core__rspack_import_0.cache.getImage(imageId);
                return image.referencedImageId;
            });
        }
        const imageVolume = (viewport && !dynamicLabelmapVolume
            ? undefined
            : getDynamicImageVolume(referencedImageIds, Boolean(dynamicLabelmapVolume))) ?? (0,_utilities_segmentation_getOrCreateImageVolume_js__rspack_import_3/* ["default"] */.A)(referencedImageIds);
        if (!imageVolume) {
            throw new Error('Failed to create or get image volume');
        }
        operationData.imageVoxelManager = imageVolume.voxelManager;
        operationData.imageData = imageVolume.imageData;
    },
});


},
16300(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_StrategyCallbacks_js__rspack_import_1 = __webpack_require__(48413);
/* import */ var _utilities_segmentation_getOrCreateSegmentationVolume_js__rspack_import_2 = __webpack_require__(95906);
/* import */ var _stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3 = __webpack_require__(74136);




/* export default */ __webpack_exports__.A = ({
    [_enums_StrategyCallbacks_js__rspack_import_1/* ["default"].EnsureSegmentationVolumeFor3DManipulation */.A.EnsureSegmentationVolumeFor3DManipulation]: (data) => {
        const { operationData, viewport } = data;
        const { segmentationId, imageIds: segImageIds } = operationData;
        const segVolume = (0,_utilities_segmentation_getOrCreateSegmentationVolume_js__rspack_import_2/* ["default"] */.A)(segmentationId);
        if ((0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .isDynamicLabelmapVolume */.UP)(segVolume)) {
            if (viewport) {
                const imageId = viewport.getCurrentImageId();
                if (!(0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .isDynamicLabelmapImageCovered */.tl)(segVolume, imageId)) {
                    operationData.segmentationVoxelManager = undefined;
                    return;
                }
                (0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .syncDynamicLabelmapVolumeToImageId */.Yf)(segVolume, imageId);
            }
            operationData.segmentationVoxelManager =
                (0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .getDynamicLabelmapTimePoint */.Bm)(segVolume).voxelManager;
            operationData.segmentationImageData = segVolume.imageData;
            return;
        }
        const referencedImageIds = viewport
            ? viewport.getImageIds()
            : segImageIds.map((imageId) => _cornerstonejs_core__rspack_import_0.cache.getImage(imageId).referencedImageId);
        const isValidVolumeForSphere = _cornerstonejs_core__rspack_import_0.utilities.isValidVolume(referencedImageIds);
        if (!isValidVolumeForSphere) {
            throw new Error('Volume is not reconstructable for sphere manipulation');
        }
        if (!segVolume) {
            return;
        }
        operationData.segmentationVoxelManager = segVolume.voxelManager;
        operationData.segmentationImageData = segVolume.imageData;
        return;
    },
});


},
40137(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_segmentation_segmentationState_js__rspack_import_1 = __webpack_require__(61342);
/* import */ var _stateManagement_segmentation_helpers_index_js__rspack_import_2 = __webpack_require__(28142);
/* import */ var _stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3 = __webpack_require__(74136);
/* import */ var _utilities_segmentation_getReferenceVolumeForSegmentationVolume_js__rspack_import_4 = __webpack_require__(40469);





function getStrategyDataForVolumeViewport({ operationData, }) {
    const { volumeId } = operationData;
    if (!volumeId) {
        const event = new CustomEvent(_cornerstonejs_core__rspack_import_0.Enums.Events.ERROR_EVENT, {
            detail: {
                type: 'Segmentation',
                message: 'No volume id found for the segmentation',
            },
            cancelable: true,
        });
        _cornerstonejs_core__rspack_import_0.eventTarget.dispatchEvent(event);
        return null;
    }
    const segmentationVolume = _cornerstonejs_core__rspack_import_0.cache.getVolume(volumeId);
    const imageVolume = (0,_utilities_segmentation_getReferenceVolumeForSegmentationVolume_js__rspack_import_4/* .getReferenceVolumeForSegmentationVolume */.b)(volumeId);
    if (!segmentationVolume || !imageVolume) {
        return null;
    }
    const currentImageIds = imageVolume.getCurrentDimensionGroupImageIds?.();
    if (currentImageIds?.length &&
        !(0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .isDynamicLabelmapImageCovered */.tl)(segmentationVolume, currentImageIds[0])) {
        return null;
    }
    const { imageData: segmentationImageData } = segmentationVolume;
    const segmentationVoxelManager = (0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_3/* .getDynamicLabelmapTimePoint */.Bm)(segmentationVolume)?.voxelManager ??
        segmentationVolume.voxelManager;
    const { voxelManager: imageVoxelManager, imageData } = imageVolume;
    return {
        segmentationImageData,
        segmentationVoxelManager,
        segmentationScalarData: null,
        imageScalarData: null,
        imageVoxelManager,
        imageData,
    };
}
function getStrategyDataForStackViewport({ operationData, viewport, strategy, }) {
    const { segmentationId } = operationData;
    let segmentationImageData;
    let segmentationVoxelManager;
    let getSegmentationScalarData;
    let imageScalarData;
    let imageVoxelManager;
    let imageData;
    if (strategy.ensureSegmentationVolumeFor3DManipulation) {
        strategy.ensureSegmentationVolumeFor3DManipulation({
            operationData,
            viewport,
        });
        segmentationVoxelManager = operationData.segmentationVoxelManager;
        if (!segmentationVoxelManager) {
            return null;
        }
        segmentationImageData = operationData.segmentationImageData;
        getSegmentationScalarData = () => null;
    }
    else {
        const labelmapImageId = (0,_stateManagement_segmentation_segmentationState_js__rspack_import_1.getCurrentLabelmapImageIdForViewport)(viewport.id, segmentationId);
        if (!labelmapImageId) {
            return null;
        }
        const actorEntry = (0,_stateManagement_segmentation_helpers_index_js__rspack_import_2/* .getLabelmapActorEntry */.wV)(viewport.id, segmentationId, labelmapImageId);
        if (!actorEntry) {
            return null;
        }
        const currentSegImage = _cornerstonejs_core__rspack_import_0.cache.getImage(labelmapImageId);
        segmentationImageData = actorEntry.actor.getMapper().getInputData();
        segmentationVoxelManager = currentSegImage.voxelManager;
        const currentSegmentationImageId = operationData.imageId;
        const segmentationImage = _cornerstonejs_core__rspack_import_0.cache.getImage(currentSegmentationImageId);
        if (!segmentationImage) {
            return null;
        }
        getSegmentationScalarData = () => segmentationImage.getPixelData?.();
    }
    if (strategy.ensureImageVolumeFor3DManipulation) {
        strategy.ensureImageVolumeFor3DManipulation({
            operationData,
            viewport,
        });
        imageVoxelManager = operationData.imageVoxelManager;
        imageScalarData = operationData.imageScalarData;
        imageData = operationData.imageData;
    }
    else {
        const currentImageId = viewport.getCurrentImageId();
        if (!currentImageId) {
            return null;
        }
        const image = _cornerstonejs_core__rspack_import_0.cache.getImage(currentImageId);
        imageData = image ? null : viewport.getImageData();
        imageScalarData = image?.getPixelData() || imageData.getScalarData();
        imageVoxelManager = image?.voxelManager;
    }
    return {
        segmentationImageData,
        get segmentationScalarData() {
            return getSegmentationScalarData();
        },
        imageScalarData,
        segmentationVoxelManager,
        imageVoxelManager,
        imageData,
    };
}
function getStrategyData({ operationData, viewport, strategy, }) {
    if (!operationData) {
        return null;
    }
    if (('volumeId' in operationData && operationData.volumeId != null) ||
        ('referencedVolumeId' in operationData &&
            operationData.referencedVolumeId != null)) {
        return getStrategyDataForVolumeViewport({ operationData });
    }
    return getStrategyDataForStackViewport({ operationData, viewport, strategy });
}


__webpack_require__.d(__webpack_exports__, {
  S: () => (getStrategyData)
});


},
40098() {
function extend2DBoundingBoxInViewAxis(boundsIJK, numSlicesToProject) {
    const sliceNormalIndex = boundsIJK.findIndex(([min, max]) => min === max);
    if (sliceNormalIndex === -1) {
        throw new Error('3D bounding boxes not supported in an oblique plane');
    }
    boundsIJK[sliceNormalIndex][0] -= numSlicesToProject;
    boundsIJK[sliceNormalIndex][1] += numSlicesToProject;
    return boundsIJK;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (extend2DBoundingBoxInViewAxis)));


},
739() {
function snapIndexBounds(min, max) {
    const delta = max - min;
    if (delta <= 1) {
        const index = Math.round((min + max) / 2);
        return [index, index];
    }
    return [Math.floor(min), Math.ceil(max)];
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (snapIndexBounds)));


},
12262() {
function areSameSegment(firstAnnotation, secondAnnotation) {
    const { segmentation: firstSegmentation } = firstAnnotation.data;
    const { segmentation: secondSegmentation } = secondAnnotation.data;
    return (firstSegmentation.segmentationId === secondSegmentation.segmentationId &&
        firstSegmentation.segmentIndex === secondSegmentation.segmentIndex);
}


},
21234(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var clipper2_ts__rspack_import_0 = __webpack_require__(64387);

const PRECISION = 4;
var BooleanOp;
(function (BooleanOp) {
    BooleanOp[BooleanOp["Union"] = 0] = "Union";
    BooleanOp[BooleanOp["Difference"] = 1] = "Difference";
    BooleanOp[BooleanOp["Intersection"] = 2] = "Intersection";
    BooleanOp[BooleanOp["Xor"] = 3] = "Xor";
})(BooleanOp || (BooleanOp = {}));
const opToClipType = {
    [BooleanOp.Union]: clipper2_ts__rspack_import_0/* .ClipType.Union */.nQ.Union,
    [BooleanOp.Difference]: clipper2_ts__rspack_import_0/* .ClipType.Difference */.nQ.Difference,
    [BooleanOp.Intersection]: clipper2_ts__rspack_import_0/* .ClipType.Intersection */.nQ.Intersection,
    [BooleanOp.Xor]: clipper2_ts__rspack_import_0/* .ClipType.Xor */.nQ.Xor,
};
function point2ToPathD(polyline) {
    const len = polyline.length;
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
        out[i] = { x: polyline[i][0], y: polyline[i][1] };
    }
    return out;
}
function pathDToPoint2(path) {
    const len = path.length;
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
        out[i] = [path[i].x, path[i].y];
    }
    return out;
}
function polygonsToPathsD(polygons) {
    const paths = [];
    for (const p of polygons) {
        if (p.outer.length >= 3) {
            paths.push(point2ToPathD(p.outer));
        }
        if (p.holes) {
            for (const hole of p.holes) {
                if (hole.length >= 3) {
                    paths.push(point2ToPathD(hole));
                }
            }
        }
    }
    return paths;
}
function polyTreeToPolygons(tree) {
    const out = [];
    collectOuters(tree, out);
    return out;
}
function collectOuters(node, out) {
    for (let i = 0; i < node.count; i++) {
        const child = node.child(i);
        if (child.isHole) {
            collectOuters(child, out);
            continue;
        }
        const outerPoly = child.poly;
        if (!outerPoly || outerPoly.length < 3) {
            continue;
        }
        const polygon = { outer: pathDToPoint2(outerPoly) };
        const holes = [];
        for (let j = 0; j < child.count; j++) {
            const grand = child.child(j);
            if (grand.isHole) {
                const holePoly = grand.poly;
                if (holePoly && holePoly.length >= 3) {
                    holes.push(pathDToPoint2(holePoly));
                }
                collectOuters(grand, out);
            }
        }
        if (holes.length > 0) {
            polygon.holes = holes;
        }
        out.push(polygon);
    }
}
function clonePolygons(polygons) {
    return polygons.map((p) => ({
        outer: p.outer.map((pt) => [pt[0], pt[1]]),
        holes: p.holes?.map((h) => h.map((pt) => [pt[0], pt[1]])),
    }));
}
function applyBoolean(subjects, clips, op) {
    if (subjects.length === 0) {
        if (op === BooleanOp.Union || op === BooleanOp.Xor) {
            return clonePolygons(clips);
        }
        return [];
    }
    if (clips.length === 0) {
        if (op === BooleanOp.Intersection) {
            return [];
        }
        return clonePolygons(subjects);
    }
    const subjectPaths = polygonsToPathsD(subjects);
    const clipPaths = polygonsToPathsD(clips);
    if (subjectPaths.length === 0) {
        if (op === BooleanOp.Union || op === BooleanOp.Xor) {
            return clonePolygons(clips);
        }
        return [];
    }
    if (clipPaths.length === 0) {
        if (op === BooleanOp.Intersection) {
            return [];
        }
        return clonePolygons(subjects);
    }
    const tree = new PolyTreeD();
    Clipper.booleanOpDWithPolyTree(opToClipType[op], subjectPaths, clipPaths, tree, FillRule.EvenOdd, PRECISION);
    return polyTreeToPolygons(tree);
}
function splitSelfIntersections(polyline) {
    if (polyline.length < 3) {
        return [];
    }
    const tree = new clipper2_ts__rspack_import_0/* .PolyTreeD */.nF();
    clipper2_ts__rspack_import_0/* .Clipper.booleanOpDWithPolyTree */.Qw.booleanOpDWithPolyTree(clipper2_ts__rspack_import_0/* .ClipType.Union */.nQ.Union, [point2ToPathD(polyline)], null, tree, clipper2_ts__rspack_import_0/* .FillRule.EvenOdd */.gY.EvenOdd, PRECISION);
    return polyTreeToPolygons(tree);
}

__webpack_require__.d(__webpack_exports__, {
  NE: () => (splitSelfIntersections)
});


},
80902(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_0 = __webpack_require__(77864);
/* import */ var _getViewportsForAnnotation_js__rspack_import_1 = __webpack_require__(3615);
/* import */ var _sharedOperations_js__rspack_import_2 = __webpack_require__(35092);
/* import */ var _cornerstonejs_core__rspack_import_3 = __webpack_require__(62721);




const cs3dLogger = _cornerstonejs_core__rspack_import_3.utilities.logger.toolsLog.getLogger('utilities.contourSegmentation.contourSegmentationOperation');
async function contourSegmentationOperation(sourceAnnotationOrUID, targetAnnotationOrUID, viewport, contourHoleProcessingEnabled = true) {
    const sourceAnnotation = typeof sourceAnnotationOrUID === 'string'
        ? getAnnotation(sourceAnnotationOrUID)
        : sourceAnnotationOrUID;
    const targetAnnotation = typeof targetAnnotationOrUID === 'string'
        ? getAnnotation(targetAnnotationOrUID)
        : targetAnnotationOrUID;
    if (!sourceAnnotation || !targetAnnotation) {
        throw new Error('Both source and target annotations must be valid');
    }
    if (!viewport) {
        viewport = getViewportFromAnnotation(sourceAnnotation);
    }
    const sourcePolyline = convertContourPolylineToCanvasSpace(sourceAnnotation.data.contour.polyline, viewport);
    const targetPolyline = convertContourPolylineToCanvasSpace(targetAnnotation.data.contour.polyline, viewport);
    const intersectionInfo = checkIntersection(sourcePolyline, targetPolyline);
    if (!intersectionInfo.hasIntersection) {
        cs3dLogger.warn('No intersection found between the two annotations');
        return;
    }
    if (intersectionInfo.isContourHole) {
        if (!contourHoleProcessingEnabled) {
            cs3dLogger.warn('Hole processing is disabled');
            return;
        }
        createPolylineHole(viewport, targetAnnotation, sourceAnnotation);
    }
    else {
        combinePolylines(viewport, targetAnnotation, targetPolyline, sourceAnnotation, sourcePolyline);
    }
}
function getViewportFromAnnotation(annotation) {
    const viewports = getViewportsForAnnotation(annotation);
    if (!viewports.length) {
        throw new Error('No viewport found for the annotation');
    }
    return viewports[0];
}


},
647(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_index_js__rspack_import_1 = __webpack_require__(63666);
/* import */ var _stateManagement_segmentation_utilities_getViewportAssociatedToSegmentation_js__rspack_import_2 = __webpack_require__(71821);
/* import */ var _store_ToolGroupManager_index_js__rspack_import_3 = __webpack_require__(91893);
/* import */ var _stateManagement_segmentation_utilities_getAnnotationsUIDMapFromSegmentation_js__rspack_import_4 = __webpack_require__(50196);





function copyAnnotation(annotation, segmentationId, segmentIndex) {
    const newAnnotation = {
        annotationUID: utilities.uuidv4(),
        data: {
            contour: {
                closed: true,
                polyline: [],
            },
            segmentation: {
                segmentationId,
                segmentIndex,
            },
            handles: {},
        },
        handles: {},
        highlighted: false,
        autoGenerated: false,
        invalidated: false,
        isLocked: false,
        isVisible: true,
        metadata: {
            ...annotation.metadata,
            toolName: annotation.metadata.toolName,
        },
    };
    newAnnotation.data.segmentation.segmentationId = segmentationId;
    newAnnotation.data.segmentation.segmentIndex = segmentIndex;
    if (annotation.data.contour?.polyline) {
        newAnnotation.data.contour.polyline = [...annotation.data.contour.polyline];
    }
    if (annotation.data.handles?.points) {
        newAnnotation.data.handles.points = annotation.data.handles.points.map((point) => [...point]);
    }
    return newAnnotation;
}
function copyContourSegment(segmentationId, segmentIndex, targetSegmentationId, targetSegmentIndex) {
    const annotationUIDsMap = getAnnotationsUIDMapFromSegmentation(segmentationId);
    const targetAnnotationUIDsMap = getAnnotationsUIDMapFromSegmentation(targetSegmentationId);
    if (!annotationUIDsMap || !targetAnnotationUIDsMap) {
        return;
    }
    if (!annotationUIDsMap?.has(segmentIndex)) {
        return;
    }
    const annotationUIDs = annotationUIDsMap.get(segmentIndex);
    const viewport = getViewportAssociatedToSegmentation(targetSegmentationId);
    if (!viewport) {
        return;
    }
    const toolGroup = getToolGroupForViewport(viewport.id);
    const copyContourAnnotation = (annotation) => {
        const newAnnotation = copyAnnotation(annotation, targetSegmentationId, targetSegmentIndex);
        if (toolGroup) {
            const instance = toolGroup.getToolInstance(annotation.metadata.toolName);
            if (instance) {
                if (typeof instance.isSplineAnnotation === 'function' &&
                    instance.isSplineAnnotation(annotation)) {
                    instance.createSplineObjectFromType(newAnnotation, annotation.data.spline.type);
                }
            }
        }
        addAnnotation(newAnnotation, viewport.element);
        newAnnotationsUID.add(newAnnotation.annotationUID);
        return newAnnotation;
    };
    const newAnnotationsUID = new Set();
    for (const annotationUID of annotationUIDs) {
        const annotation = getAnnotation(annotationUID);
        const newAnnotation = copyContourAnnotation(annotation);
        if (annotation?.childAnnotationUIDs) {
            newAnnotation.childAnnotationUIDs = [];
            for (const childAnnotationUID of annotation.childAnnotationUIDs) {
                const childAnnotation = getAnnotation(childAnnotationUID);
                const newChildAnnotation = copyContourAnnotation(childAnnotation);
                newChildAnnotation.parentAnnotationUID = newAnnotation.annotationUID;
                newAnnotation.childAnnotationUIDs.push(newChildAnnotation.annotationUID);
            }
        }
    }
    targetAnnotationUIDsMap.set(targetSegmentIndex, newAnnotationsUID);
}


},
17716(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _math_index_js__rspack_import_0 = __webpack_require__(9820);

function findAllIntersectingContours(viewport, sourcePolyline, contourSegmentationAnnotations) {
    const intersectingContours = [];
    const sourceAABB = math.polyline.getAABB(sourcePolyline);
    for (let i = 0; i < contourSegmentationAnnotations.length; i++) {
        const targetAnnotation = contourSegmentationAnnotations[i];
        const targetPolyline = convertContourPolylineToCanvasSpace(targetAnnotation.data.contour.polyline, viewport);
        const targetAABB = math.polyline.getAABB(targetPolyline);
        const aabbIntersect = math.aabb.intersectAABB(sourceAABB, targetAABB);
        if (!aabbIntersect) {
            continue;
        }
        const lineSegmentsIntersect = math.polyline.intersectPolyline(sourcePolyline, targetPolyline);
        const isContourHole = !lineSegmentsIntersect &&
            math.polyline.containsPoints(targetPolyline, sourcePolyline);
        if (lineSegmentsIntersect || isContourHole) {
            intersectingContours.push({
                targetAnnotation,
                targetPolyline,
                isContourHole,
            });
        }
    }
    return intersectingContours;
}
function convertContourPolylineToCanvasSpace(polyline, viewport) {
    const numPoints = polyline.length;
    const projectedPolyline = new Array(numPoints);
    for (let i = 0; i < numPoints; i++) {
        projectedPolyline[i] = viewport.worldToCanvas(polyline[i]);
    }
    return projectedPolyline;
}



},
41444() {
function getViewReferenceFromAnnotation(annotation) {
    const { metadata } = annotation;
    if (!metadata) {
        return {};
    }
    const { FrameOfReferenceUID, referencedImageId, referencedImageURI, multiSliceReference, cameraFocalPoint, viewPlaneNormal, viewUp, sliceIndex, volumeId, bounds, } = metadata;
    const viewReference = {
        FrameOfReferenceUID,
        referencedImageId,
        referencedImageURI,
        multiSliceReference,
        cameraFocalPoint,
        viewPlaneNormal,
        viewUp,
        sliceIndex,
        volumeId,
        bounds,
    };
    return viewReference;
}


},
14514() {
function isContourSegmentationAnnotation(annotation) {
    return !!annotation.data?.segmentation;
}


},
57788(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: LogicalOperation, add, copy, deleteOperation, intersect, subtract, xor

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/index.js
var stateManagement = __webpack_require__(63666);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/sharedOperations.js
var sharedOperations = __webpack_require__(35092);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/annotation/annotationState.js
var annotationState = __webpack_require__(77864);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/updateContourPolyline.js
var contours_updateContourPolyline = __webpack_require__(19719);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/types/ContourAnnotation.js
var ContourAnnotation = __webpack_require__(9734);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/addPolylinesToSegmentation.js





const DEFAULT_CONTOUR_SEG_TOOLNAME = 'PlanarFreehandContourSegmentationTool';
function addPolylinesToSegmentation_addPolylinesToSegmentation(viewport, annotationUIDsMap, segmentationId, polylinesInfo, segmentIndex) {
    polylinesInfo.forEach(({ polyline, viewReference, holePolylines }) => {
        if (polyline.length < 3) {
            return;
        }
        const parentAnnotation = createContourSegmentationAnnotation(segmentationId, segmentIndex, viewReference);
        addAnnotation(parentAnnotation, viewport.element);
        const parentPolylineCanvas = polyline.map((point) => viewport.worldToCanvas(point));
        updateContourPolyline(parentAnnotation, {
            points: parentPolylineCanvas,
            closed: true,
            targetWindingDirection: ContourWindingDirection.Clockwise,
        }, viewport);
        const currentSet = annotationUIDsMap?.get(segmentIndex) || new Set();
        currentSet.add(parentAnnotation.annotationUID);
        annotationUIDsMap.set(segmentIndex, currentSet);
        holePolylines?.forEach((holePolyline) => {
            if (holePolyline.length < 3) {
                return;
            }
            const holeAnnotation = createContourSegmentationAnnotation(segmentationId, segmentIndex, viewReference);
            addAnnotation(holeAnnotation, viewport.element);
            addChildAnnotation(parentAnnotation, holeAnnotation);
            const holePolylineCanvas = holePolyline.map((point) => viewport.worldToCanvas(point));
            updateContourPolyline(holeAnnotation, {
                points: holePolylineCanvas,
                closed: true,
                targetWindingDirection: ContourWindingDirection.CounterClockwise,
            }, viewport);
        });
    });
    return annotationUIDsMap;
}
function createContourSegmentationAnnotation(segmentationId, segmentIndex, viewReference) {
    return {
        annotationUID: utilities.uuidv4(),
        data: {
            contour: {
                closed: true,
                polyline: [],
            },
            segmentation: {
                segmentationId,
                segmentIndex,
            },
            handles: {},
            cachedStats: {},
        },
        handles: {},
        highlighted: false,
        autoGenerated: false,
        invalidated: false,
        isLocked: false,
        isVisible: true,
        metadata: {
            toolName: DEFAULT_CONTOUR_SEG_TOOLNAME,
            ...viewReference,
        },
    };
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/getSegmentation.js
var segmentation_getSegmentation = __webpack_require__(50115);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/copyAnnotation.js
var copyAnnotation = __webpack_require__(647);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/removeContourSegmentationAnnotation.js
var contourSegmentation_removeContourSegmentationAnnotation = __webpack_require__(24618);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/stateManagement/segmentation/utilities/getViewportAssociatedToSegmentation.js
var utilities_getViewportAssociatedToSegmentation = __webpack_require__(71821);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/polylineUnify.js
var polylineUnify = __webpack_require__(80228);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/polylineSubtract.js
var polylineSubtract = __webpack_require__(68479);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/polylineIntersect.js
var polylineIntersect = __webpack_require__(12090);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/polylineXor.js
var polylineXor = __webpack_require__(6802);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/getViewReferenceFromAnnotation.js
var contourSegmentation_getViewReferenceFromAnnotation = __webpack_require__(41444);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/logicalOperators.js













const cs3dLogger = esm.utilities.logger.toolsLog.getLogger('utilities.contourSegmentation.logicalOperators');
var logicalOperators_LogicalOperation;
(function (LogicalOperation) {
    LogicalOperation[LogicalOperation["Union"] = 0] = "Union";
    LogicalOperation[LogicalOperation["Subtract"] = 1] = "Subtract";
    LogicalOperation[LogicalOperation["Intersect"] = 2] = "Intersect";
    LogicalOperation[LogicalOperation["XOR"] = 3] = "XOR";
    LogicalOperation[LogicalOperation["Copy"] = 4] = "Copy";
    LogicalOperation[LogicalOperation["Delete"] = 5] = "Delete";
})(logicalOperators_LogicalOperation || (logicalOperators_LogicalOperation = {}));
function getPolylinesInfoWorld(contourRepresentationData, segmentIndex) {
    const polylinesInfo = [];
    const { annotationUIDsMap } = contourRepresentationData || {};
    if (!annotationUIDsMap?.has(segmentIndex)) {
        return;
    }
    const annotationUIDs = annotationUIDsMap.get(segmentIndex);
    for (const annotationUID of annotationUIDs) {
        const annotation = getAnnotation(annotationUID);
        const { polyline } = annotation.data.contour;
        const childAnnotations = getChildAnnotations(annotation);
        const holePolylines = childAnnotations.length > 0
            ? childAnnotations.map((child) => child.data.contour.polyline)
            : undefined;
        polylinesInfo.push({
            polyline,
            viewReference: getViewReferenceFromAnnotation(annotation),
            ...(holePolylines ? { holePolylines } : {}),
        });
    }
    return polylinesInfo;
}
function extractPolylinesInCanvasSpace(viewport, segment1, segment2) {
    const segmentation1 = getSegmentation(segment1.segmentationId);
    const segmentation2 = getSegmentation(segment2.segmentationId);
    if (!segmentation1 || !segmentation2) {
        return;
    }
    if (!segmentation1.representationData.Contour ||
        !segmentation2.representationData.Contour) {
        return;
    }
    const polyLinesInfoWorld1 = getPolylinesInfoWorld(segmentation1.representationData.Contour, segment1.segmentIndex);
    const polyLinesInfoWorld2 = getPolylinesInfoWorld(segmentation2.representationData.Contour, segment2.segmentIndex);
    if (!polyLinesInfoWorld1 || !polyLinesInfoWorld2) {
        return;
    }
    const polyLinesInfoCanvas1 = polyLinesInfoWorld1.map(({ polyline, viewReference, holePolylines }) => {
        return {
            polyline: convertContourPolylineToCanvasSpace(polyline, viewport),
            viewReference,
            ...(holePolylines?.length
                ? {
                    holePolylines: holePolylines.map((hole) => convertContourPolylineToCanvasSpace(hole, viewport)),
                }
                : {}),
        };
    });
    const polyLinesInfoCanvas2 = polyLinesInfoWorld2.map(({ polyline, viewReference, holePolylines }) => {
        return {
            polyline: convertContourPolylineToCanvasSpace(polyline, viewport),
            viewReference,
            ...(holePolylines?.length
                ? {
                    holePolylines: holePolylines.map((hole) => convertContourPolylineToCanvasSpace(hole, viewport)),
                }
                : {}),
        };
    });
    return { polyLinesInfoCanvas1, polyLinesInfoCanvas2 };
}
function addSegmentInSegmentation(segmentation, { segmentIndex, label, color }) {
    if (!segmentation?.segments) {
        return;
    }
    const segmentData = segmentation.segments[segmentIndex] ?? {
        active: false,
        locked: false,
        segmentIndex,
        cachedStats: {},
        label,
        color,
    };
    if (label !== undefined) {
        segmentData.label = label;
    }
    if (color !== undefined) {
        segmentData.color = color;
    }
    segmentation.segments[segmentIndex] = segmentData;
}
function removeAnnotations(annotationUIDList) {
    annotationUIDList.forEach((annotationUID) => {
        const annotation = getAnnotation(annotationUID);
        removeAnnotation(annotationUID);
        removeContourSegmentationAnnotation(annotation);
    });
    annotationUIDList.clear();
}
function applyLogicalOperation(segment1, segment2, options, operation) {
    const viewport = getViewportAssociatedToSegmentation(segment1.segmentationId);
    if (!viewport) {
        return;
    }
    const { polyLinesInfoCanvas1, polyLinesInfoCanvas2 } = extractPolylinesInCanvasSpace(viewport, segment1, segment2) || {};
    if (!polyLinesInfoCanvas1 || !polyLinesInfoCanvas2) {
        return;
    }
    let polylinesMerged;
    switch (operation) {
        case logicalOperators_LogicalOperation.Union:
            polylinesMerged = unifyPolylineSets(polyLinesInfoCanvas1, polyLinesInfoCanvas2);
            break;
        case logicalOperators_LogicalOperation.Subtract:
            polylinesMerged = subtractPolylineSets(polyLinesInfoCanvas1, polyLinesInfoCanvas2);
            break;
        case logicalOperators_LogicalOperation.Intersect:
            polylinesMerged = intersectPolylinesSets(polyLinesInfoCanvas1, polyLinesInfoCanvas2);
            break;
        case logicalOperators_LogicalOperation.XOR:
            polylinesMerged = xorPolylinesSets(polyLinesInfoCanvas1, polyLinesInfoCanvas2);
            break;
        default:
            polylinesMerged = unifyPolylineSets(polyLinesInfoCanvas1, polyLinesInfoCanvas2);
            break;
    }
    const polyLinesWorld = polylinesMerged.map(({ polyline, viewReference, holePolylines }) => ({
        polyline: convertContourPolylineToWorld(polyline, viewport),
        viewReference,
        ...(holePolylines?.length
            ? {
                holePolylines: holePolylines.map((hole) => convertContourPolylineToWorld(hole, viewport)),
            }
            : {}),
    }));
    const resultSegment = options;
    const segmentation = getSegmentation(resultSegment.segmentationId);
    const segmentIndex = resultSegment.segmentIndex;
    const color = resultSegment.color;
    const label = resultSegment.label;
    const contourRepresentationData = segmentation.representationData
        .Contour;
    const { annotationUIDsMap } = contourRepresentationData;
    if (!annotationUIDsMap) {
        return;
    }
    if (segment1.segmentationId === resultSegment.segmentationId &&
        segment1.segmentIndex === segmentIndex) {
        const existingAnnotationUIDs = annotationUIDsMap.get(segmentIndex);
        if (existingAnnotationUIDs) {
            removeAnnotations(existingAnnotationUIDs);
        }
    }
    addPolylinesToSegmentation(viewport, annotationUIDsMap, segmentation.segmentationId, polyLinesWorld, segmentIndex);
    addSegmentInSegmentation(segmentation, { segmentIndex, color, label });
}
function add(segment1, segment2, options) {
    applyLogicalOperation(segment1, segment2, options, logicalOperators_LogicalOperation.Union);
}
function subtract(segment1, segment2, options) {
    applyLogicalOperation(segment1, segment2, options, logicalOperators_LogicalOperation.Subtract);
}
function intersect(segment1, segment2, options) {
    applyLogicalOperation(segment1, segment2, options, logicalOperators_LogicalOperation.Intersect);
}
function xor(segment1, segment2, options) {
    applyLogicalOperation(segment1, segment2, options, logicalOperators_LogicalOperation.XOR);
}
function copy(segment, options) {
    copyContourSegment(segment.segmentationId, segment.segmentIndex, options.segmentationId, options.segmentIndex);
}
function deleteOperation(segment) {
    const segmentation = getSegmentation(segment.segmentationId);
    if (!segmentation) {
        cs3dLogger.info('No active segmentation detected');
        return;
    }
    if (!segmentation.representationData.Contour) {
        cs3dLogger.info('No contour representation found');
        return;
    }
    const representationData = segmentation.representationData.Contour;
    const { annotationUIDsMap } = representationData;
    if (!annotationUIDsMap) {
        cs3dLogger.info('No annotation map found');
        return;
    }
    if (!annotationUIDsMap.has(segment.segmentIndex)) {
        cs3dLogger.info('Segmentation index has no annotations');
        return;
    }
    const annotationUIDList = annotationUIDsMap.get(segment.segmentIndex);
    removeAnnotations(annotationUIDList);
}


},
20725(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _types_ContourAnnotation_js__rspack_import_1 = __webpack_require__(9734);
/* import */ var _math_index_js__rspack_import_2 = __webpack_require__(9820);
/* import */ var _contours_updateContourPolyline_js__rspack_import_3 = __webpack_require__(19719);
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_4 = __webpack_require__(77864);
/* import */ var _addContourSegmentationAnnotation_js__rspack_import_5 = __webpack_require__(36988);
/* import */ var _removeContourSegmentationAnnotation_js__rspack_import_6 = __webpack_require__(24618);
/* import */ var _stateManagement_annotation_helpers_state_js__rspack_import_7 = __webpack_require__(70033);
/* import */ var _triggerAnnotationRenderForViewportIds_js__rspack_import_8 = __webpack_require__(74128);
/* import */ var _viewportFilters_index_js__rspack_import_9 = __webpack_require__(93514);
/* import */ var _store_addTool_js__rspack_import_10 = __webpack_require__(36552);
/* import */ var _clipperBooleanOps_js__rspack_import_11 = __webpack_require__(21234);













const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.contourSegmentation.mergeMultipleAnnotations');
const DEFAULT_CONTOUR_SEG_TOOL_NAME = 'PlanarFreehandContourSegmentationTool';
function processMultipleIntersections(viewport, sourceAnnotation, sourcePolyline, intersectingContours) {
    const holeOperations = intersectingContours.filter((item) => item.isContourHole);
    const mergeOperations = intersectingContours.filter((item) => !item.isContourHole);
    if (holeOperations.length > 0) {
        const primaryHoleTarget = holeOperations[0];
        createPolylineHole(viewport, primaryHoleTarget.targetAnnotation, sourceAnnotation);
        updateViewportsForAnnotations(viewport, [
            sourceAnnotation,
            primaryHoleTarget.targetAnnotation,
        ]);
        return;
    }
    if (mergeOperations.length === 0) {
        return;
    }
    if (!hasToolByName(DEFAULT_CONTOUR_SEG_TOOL_NAME)) {
        cs3dLogger.warn(`${DEFAULT_CONTOUR_SEG_TOOL_NAME} is not registered in cornerstone. Cannot process multiple intersections.`);
        return;
    }
    processSequentialIntersections(viewport, sourceAnnotation, sourcePolyline, mergeOperations);
}
function processSequentialIntersections(viewport, sourceAnnotation, sourcePolyline, mergeOperations) {
    const { element } = viewport;
    const subjects = mergeOperations.map(({ targetAnnotation, targetPolyline }) => {
        const holes = getContourHolesData(viewport, targetAnnotation).map((h) => h.polyline);
        return {
            outer: targetPolyline,
            holes: holes.length ? holes : undefined,
        };
    });
    const clips = [{ outer: sourcePolyline }];
    const sourceStartPoint = sourcePolyline[0];
    const shouldMerge = mergeOperations.some(({ targetPolyline }) => math.polyline.containsPoint(targetPolyline, sourceStartPoint));
    const op = shouldMerge ? BooleanOp.Union : BooleanOp.Difference;
    const resultPolygons = applyBoolean(subjects, clips, op);
    const allHoleAnnotations = [];
    const allAnnotationsToRemove = [
        sourceAnnotation,
    ];
    mergeOperations.forEach(({ targetAnnotation }) => {
        allAnnotationsToRemove.push(targetAnnotation);
        getContourHolesData(viewport, targetAnnotation).forEach((h) => allHoleAnnotations.push(h.annotation));
    });
    [...allAnnotationsToRemove, ...allHoleAnnotations].forEach((annotation) => {
        removeAnnotation(annotation.annotationUID);
        removeContourSegmentationAnnotation(annotation);
    });
    const baseAnnotation = mergeOperations[0].targetAnnotation;
    resultPolygons.forEach((polygon) => {
        if (polygon.outer.length < 3) {
            return;
        }
        const parent = createNewAnnotationFromPolyline(viewport, baseAnnotation, polygon.outer, ContourWindingDirection.Clockwise);
        addAnnotation(parent, element);
        addContourSegmentationAnnotation(parent);
        triggerAnnotationModified(parent, element);
        polygon.holes?.forEach((holePolyline) => {
            if (holePolyline.length < 3) {
                return;
            }
            const hole = createNewAnnotationFromPolyline(viewport, baseAnnotation, holePolyline, ContourWindingDirection.CounterClockwise);
            addAnnotation(hole, element);
            addChildAnnotation(parent, hole);
            triggerAnnotationModified(hole, element);
        });
    });
    updateViewportsForAnnotations(viewport, allAnnotationsToRemove);
}
function createNewAnnotationFromPolyline(viewport, baseAnnotation, polyline, windingDirection = ContourWindingDirection.Clockwise) {
    const startPointWorld = viewport.canvasToWorld(polyline[0]);
    const endPointWorld = viewport.canvasToWorld(polyline[polyline.length - 1]);
    const newAnnotation = {
        metadata: {
            ...baseAnnotation.metadata,
            toolName: DEFAULT_CONTOUR_SEG_TOOL_NAME,
            originalToolName: baseAnnotation.metadata.originalToolName ||
                baseAnnotation.metadata.toolName,
        },
        data: {
            cachedStats: {},
            handles: {
                points: [startPointWorld, endPointWorld],
                textBox: baseAnnotation.data.handles.textBox
                    ? { ...baseAnnotation.data.handles.textBox }
                    : undefined,
            },
            contour: {
                polyline: [],
                closed: true,
            },
            spline: baseAnnotation.data.spline,
            segmentation: {
                ...baseAnnotation.data.segmentation,
            },
        },
        annotationUID: csUtils.uuidv4(),
        highlighted: true,
        invalidated: true,
        isLocked: false,
        isVisible: undefined,
        interpolationUID: baseAnnotation.interpolationUID,
        interpolationCompleted: baseAnnotation.interpolationCompleted,
    };
    updateContourPolyline(newAnnotation, {
        points: polyline,
        closed: true,
        targetWindingDirection: windingDirection,
    }, viewport);
    return newAnnotation;
}
function getContourHolesData(viewport, annotation) {
    return getChildAnnotations(annotation).map((holeAnnotation) => {
        const contourHoleAnnotation = holeAnnotation;
        const polyline = convertContourPolylineToCanvasSpace(contourHoleAnnotation.data.contour.polyline, viewport);
        return { annotation: contourHoleAnnotation, polyline };
    });
}
function createPolylineHole(viewport, targetAnnotation, holeAnnotation) {
    addChildAnnotation(targetAnnotation, holeAnnotation);
    removeContourSegmentationAnnotation(holeAnnotation);
    const { contour: holeContour } = holeAnnotation.data;
    const holePolylineCanvas = convertContourPolylineToCanvasSpace(holeContour.polyline, viewport);
    updateContourPolyline(holeAnnotation, {
        points: holePolylineCanvas,
        closed: holeContour.closed,
        targetWindingDirection: targetAnnotation.data.contour.windingDirection ===
            ContourWindingDirection.Clockwise
            ? ContourWindingDirection.CounterClockwise
            : ContourWindingDirection.Clockwise,
    }, viewport);
}
function convertContourPolylineToCanvasSpace(polyline, viewport) {
    const numPoints = polyline.length;
    const projectedPolyline = new Array(numPoints);
    for (let i = 0; i < numPoints; i++) {
        projectedPolyline[i] = viewport.worldToCanvas(polyline[i]);
    }
    return projectedPolyline;
}
function updateViewportsForAnnotations(viewport, annotations) {
    const { element } = viewport;
    const updatedToolNames = new Set([DEFAULT_CONTOUR_SEG_TOOL_NAME]);
    annotations.forEach((annotation) => {
        updatedToolNames.add(annotation.metadata.toolName);
    });
    for (const toolName of updatedToolNames.values()) {
        if (hasToolByName(toolName)) {
            const viewportIdsToRender = getViewportIdsWithToolToRender(element, toolName);
            triggerAnnotationRenderForViewportIds(viewportIdsToRender);
        }
    }
}



},
12090(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _polylineSetOps_js__rspack_import_0 = __webpack_require__(49919);
/* import */ var _clipperBooleanOps_js__rspack_import_1 = __webpack_require__(21234);


function intersectPolylinesSets(set1, set2) {
    return runBooleanOpByView(set1, set2, BooleanOp.Intersection);
}


},
49919(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: runBooleanOpByView

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/areViewReferencesEqual.js
function areViewReferencesEqual_areViewReferencesEqual(a, b) {
    if (!a || !b) {
        return false;
    }
    if (a.FrameOfReferenceUID !== b.FrameOfReferenceUID) {
        return false;
    }
    if (a.referencedImageId !== b.referencedImageId) {
        return false;
    }
    if (!a.viewPlaneNormal || !b.viewPlaneNormal) {
        return false;
    }
    if (a.viewPlaneNormal.length !== b.viewPlaneNormal.length) {
        return false;
    }
    for (let i = 0; i < a.viewPlaneNormal.length; i++) {
        if (a.viewPlaneNormal[i] !== b.viewPlaneNormal[i]) {
            return false;
        }
    }
    return true;
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/clipperBooleanOps.js
var clipperBooleanOps = __webpack_require__(21234);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contourSegmentation/polylineSetOps.js


function toPolygon(info) {
    return {
        outer: info.polyline,
        holes: info.holePolylines?.length ? info.holePolylines : undefined,
    };
}
function groupByViewReference(set) {
    const groups = [];
    for (const info of set) {
        if (info.polyline.length < 3) {
            continue;
        }
        const existing = groups.find((g) => areViewReferencesEqual(g.viewReference, info.viewReference));
        if (existing) {
            existing.polygons.push(toPolygon(info));
        }
        else {
            groups.push({
                viewReference: info.viewReference,
                polygons: [toPolygon(info)],
            });
        }
    }
    return groups;
}
function flatten(result, viewReference) {
    return result.map((p) => ({
        polyline: p.outer,
        viewReference,
        ...(p.holes?.length ? { holePolylines: p.holes } : {}),
    }));
}
function runBooleanOpByView(setA, setB, op) {
    const aGroups = groupByViewReference(setA);
    const bGroups = groupByViewReference(setB);
    const out = [];
    const matchedB = new Set();
    for (const aGroup of aGroups) {
        const bGroup = bGroups.find((g) => areViewReferencesEqual(g.viewReference, aGroup.viewReference));
        if (bGroup) {
            matchedB.add(bGroup);
            const result = applyBoolean(aGroup.polygons, bGroup.polygons, op);
            out.push(...flatten(result, aGroup.viewReference));
        }
        else if (op === BooleanOp.Intersection) {
        }
        else {
            out.push(...flatten(aGroup.polygons, aGroup.viewReference));
        }
    }
    if (op === BooleanOp.Union || op === BooleanOp.Xor) {
        for (const bGroup of bGroups) {
            if (matchedB.has(bGroup)) {
                continue;
            }
            out.push(...flatten(bGroup.polygons, bGroup.viewReference));
        }
    }
    return out;
}


},
68479(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _sharedOperations_js__rspack_import_0 = __webpack_require__(35092);
/* import */ var _getViewReferenceFromAnnotation_js__rspack_import_1 = __webpack_require__(41444);
/* import */ var _polylineSetOps_js__rspack_import_2 = __webpack_require__(49919);
/* import */ var _clipperBooleanOps_js__rspack_import_3 = __webpack_require__(21234);
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_4 = __webpack_require__(77864);





function subtractPolylineSets(polylinesSetA, polylinesSetB) {
    return runBooleanOpByView(polylinesSetA, polylinesSetB, BooleanOp.Difference);
}
function subtractMultiplePolylineSets(basePolylineSet, subtractorSets) {
    if (subtractorSets.length === 0) {
        return [...basePolylineSet];
    }
    let result = basePolylineSet;
    for (const subtractor of subtractorSets) {
        result = subtractPolylineSets(result, subtractor);
    }
    return result;
}
function subtractAnnotationPolylines(baseAnnotations, subtractorAnnotations, viewport) {
    const toInfo = (annotation) => {
        const holePolylines = getChildAnnotations(annotation).map((child) => convertContourPolylineToCanvasSpace(child.data.contour.polyline, viewport));
        return {
            polyline: convertContourPolylineToCanvasSpace(annotation.data.contour.polyline, viewport),
            viewReference: getViewReferenceFromAnnotation(annotation),
            ...(holePolylines.length ? { holePolylines } : {}),
        };
    };
    return subtractPolylineSets(baseAnnotations.map(toInfo), subtractorAnnotations.map(toInfo));
}


},
80228(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _sharedOperations_js__rspack_import_0 = __webpack_require__(35092);
/* import */ var _getViewReferenceFromAnnotation_js__rspack_import_1 = __webpack_require__(41444);
/* import */ var _polylineSetOps_js__rspack_import_2 = __webpack_require__(49919);
/* import */ var _clipperBooleanOps_js__rspack_import_3 = __webpack_require__(21234);
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_4 = __webpack_require__(77864);





function unifyPolylineSets(polylinesSetA, polylinesSetB) {
    return runBooleanOpByView(polylinesSetA, polylinesSetB, BooleanOp.Union);
}
function unifyMultiplePolylineSets(polylineSets) {
    if (polylineSets.length === 0) {
        return [];
    }
    if (polylineSets.length === 1) {
        return [...polylineSets[0]];
    }
    let result = polylineSets[0];
    for (let i = 1; i < polylineSets.length; i++) {
        result = unifyPolylineSets(result, polylineSets[i]);
    }
    return result;
}
function unifyAnnotationPolylines(annotationsSetA, annotationsSetB, viewport) {
    const toInfo = (annotation) => {
        const holePolylines = getChildAnnotations(annotation).map((child) => convertContourPolylineToCanvasSpace(child.data.contour.polyline, viewport));
        return {
            polyline: convertContourPolylineToCanvasSpace(annotation.data.contour.polyline, viewport),
            viewReference: getViewReferenceFromAnnotation(annotation),
            ...(holePolylines.length ? { holePolylines } : {}),
        };
    };
    return unifyPolylineSets(annotationsSetA.map(toInfo), annotationsSetB.map(toInfo));
}


},
6802(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _polylineSetOps_js__rspack_import_0 = __webpack_require__(49919);
/* import */ var _clipperBooleanOps_js__rspack_import_1 = __webpack_require__(21234);


function xorPolylinesSets(polylinesSetA, polylinesSetB) {
    return runBooleanOpByView(polylinesSetA, polylinesSetB, BooleanOp.Xor);
}


},
35092(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _types_ContourAnnotation_js__rspack_import_1 = __webpack_require__(9734);
/* import */ var _math_index_js__rspack_import_2 = __webpack_require__(9820);
/* import */ var _contours_updateContourPolyline_js__rspack_import_3 = __webpack_require__(19719);
/* import */ var _stateManagement_annotation_annotationState_js__rspack_import_4 = __webpack_require__(77864);
/* import */ var _addContourSegmentationAnnotation_js__rspack_import_5 = __webpack_require__(36988);
/* import */ var _removeContourSegmentationAnnotation_js__rspack_import_6 = __webpack_require__(24618);
/* import */ var _stateManagement_annotation_helpers_state_js__rspack_import_7 = __webpack_require__(70033);
/* import */ var _triggerAnnotationRenderForViewportIds_js__rspack_import_8 = __webpack_require__(74128);
/* import */ var _viewportFilters_index_js__rspack_import_9 = __webpack_require__(93514);
/* import */ var _store_addTool_js__rspack_import_10 = __webpack_require__(36552);
/* import */ var _clipperBooleanOps_js__rspack_import_11 = __webpack_require__(21234);













const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.contourSegmentation.sharedOperations');
const TOLERANCE = 1e-10;
const DEFAULT_CONTOUR_SEG_TOOL_NAME = 'PlanarFreehandContourSegmentationTool';
function convertContourPolylineToCanvasSpace(polyline, viewport) {
    const numPoints = polyline.length;
    const projectedPolyline = new Array(numPoints);
    for (let i = 0; i < numPoints; i++) {
        projectedPolyline[i] = viewport.worldToCanvas(polyline[i]);
    }
    return projectedPolyline;
}
function convertContourPolylineToWorld(polyline, viewport) {
    const numPoints = polyline.length;
    const projectedPolyline = new Array(numPoints);
    for (let i = 0; i < numPoints; i++) {
        projectedPolyline[i] = viewport.canvasToWorld(polyline[i]);
    }
    return projectedPolyline;
}
function checkIntersection(sourcePolyline, targetPolyline) {
    const sourceAABB = math.polyline.getAABB(sourcePolyline);
    const targetAABB = math.polyline.getAABB(targetPolyline);
    const aabbIntersect = math.aabb.intersectAABB(sourceAABB, targetAABB);
    if (!aabbIntersect) {
        return {
            hasIntersection: false,
            isContourHole: false,
            isTargetInsideSource: false,
        };
    }
    const lineSegmentsIntersect = math.polyline.intersectPolyline(sourcePolyline, targetPolyline);
    const isContourHole = !lineSegmentsIntersect &&
        math.polyline.containsPoints(targetPolyline, sourcePolyline);
    const isTargetInsideSource = !lineSegmentsIntersect &&
        !isContourHole &&
        math.polyline.containsPoints(sourcePolyline, targetPolyline);
    const hasIntersection = lineSegmentsIntersect || isContourHole || isTargetInsideSource;
    return { hasIntersection, isContourHole, isTargetInsideSource };
}
function getContourHolesData(viewport, annotation) {
    return getChildAnnotations(annotation).map((holeAnnotation) => {
        const contourHoleAnnotation = holeAnnotation;
        const polyline = convertContourPolylineToCanvasSpace(contourHoleAnnotation.data.contour.polyline, viewport);
        return { annotation: contourHoleAnnotation, polyline };
    });
}
function createPolylineHole(viewport, targetAnnotation, holeAnnotation) {
    (0,_stateManagement_annotation_annotationState_js__rspack_import_4.addChildAnnotation)(targetAnnotation, holeAnnotation);
    (0,_removeContourSegmentationAnnotation_js__rspack_import_6/* .removeContourSegmentationAnnotation */.M)(holeAnnotation);
    const { contour: holeContour } = holeAnnotation.data;
    const holePolylineCanvas = convertContourPolylineToCanvasSpace(holeContour.polyline, viewport);
    (0,_contours_updateContourPolyline_js__rspack_import_3/* ["default"] */.A)(holeAnnotation, {
        points: holePolylineCanvas,
        closed: holeContour.closed,
        targetWindingDirection: targetAnnotation.data.contour.windingDirection ===
            _types_ContourAnnotation_js__rspack_import_1/* .ContourWindingDirection.Clockwise */.W.Clockwise
            ? _types_ContourAnnotation_js__rspack_import_1/* .ContourWindingDirection.CounterClockwise */.W.CounterClockwise
            : _types_ContourAnnotation_js__rspack_import_1/* .ContourWindingDirection.Clockwise */.W.Clockwise,
    }, viewport);
    const { element } = viewport;
    updateViewportsForAnnotations(viewport, [targetAnnotation, holeAnnotation]);
}
function combinePolylines(viewport, targetAnnotation, targetPolyline, sourceAnnotation, sourcePolyline) {
    if (!hasToolByName(DEFAULT_CONTOUR_SEG_TOOL_NAME)) {
        cs3dLogger.warn(`${DEFAULT_CONTOUR_SEG_TOOL_NAME} is not registered in cornerstone. Cannot combine polylines.`);
        return;
    }
    const sourceStartPoint = sourcePolyline[0];
    const mergePolylines = math.polyline.containsPoint(targetPolyline, sourceStartPoint);
    const contourHolesData = getContourHolesData(viewport, targetAnnotation);
    const subjects = [
        {
            outer: targetPolyline,
            holes: contourHolesData.length
                ? contourHolesData.map((h) => h.polyline)
                : undefined,
        },
    ];
    const clips = [{ outer: sourcePolyline }];
    const resultPolygons = applyBoolean(subjects, clips, mergePolylines ? BooleanOp.Union : BooleanOp.Difference);
    const { element } = viewport;
    const annotationsToRemove = [
        sourceAnnotation,
        targetAnnotation,
        ...contourHolesData.map((h) => h.annotation),
    ];
    annotationsToRemove.forEach((annotation) => {
        removeAnnotation(annotation.annotationUID);
        removeContourSegmentationAnnotation(annotation);
    });
    resultPolygons.forEach((polygon) => {
        if (polygon.outer.length < 3) {
            return;
        }
        const parent = createNewAnnotationFromPolyline(viewport, targetAnnotation, polygon.outer, ContourWindingDirection.Clockwise);
        addAnnotation(parent, element);
        addContourSegmentationAnnotation(parent);
        triggerAnnotationModified(parent, element);
        polygon.holes?.forEach((holePolyline) => {
            if (holePolyline.length < 3) {
                return;
            }
            const hole = createNewAnnotationFromPolyline(viewport, targetAnnotation, holePolyline, ContourWindingDirection.CounterClockwise);
            addAnnotation(hole, element);
            addChildAnnotation(parent, hole);
            triggerAnnotationModified(hole, element);
        });
    });
    updateViewportsForAnnotations(viewport, [targetAnnotation, sourceAnnotation]);
}
function createNewAnnotationFromPolyline(viewport, templateAnnotation, polyline, windingDirection = ContourWindingDirection.Clockwise) {
    const startPointWorld = viewport.canvasToWorld(polyline[0]);
    const endPointWorld = viewport.canvasToWorld(polyline[polyline.length - 1]);
    const newAnnotation = {
        metadata: {
            ...templateAnnotation.metadata,
            toolName: DEFAULT_CONTOUR_SEG_TOOL_NAME,
            originalToolName: templateAnnotation.metadata.originalToolName ||
                templateAnnotation.metadata.toolName,
        },
        data: {
            cachedStats: {},
            handles: {
                points: [startPointWorld, endPointWorld],
                textBox: templateAnnotation.data.handles.textBox
                    ? { ...templateAnnotation.data.handles.textBox }
                    : undefined,
            },
            contour: {
                polyline: [],
                closed: true,
            },
            spline: templateAnnotation.data.spline,
            segmentation: {
                ...templateAnnotation.data.segmentation,
            },
        },
        annotationUID: csUtils.uuidv4(),
        highlighted: true,
        invalidated: true,
        isLocked: false,
        isVisible: undefined,
        interpolationUID: templateAnnotation.interpolationUID,
        interpolationCompleted: templateAnnotation.interpolationCompleted,
    };
    updateContourPolyline(newAnnotation, {
        points: polyline,
        closed: true,
        targetWindingDirection: windingDirection,
    }, viewport);
    return newAnnotation;
}
function updateViewportsForAnnotations(viewport, annotations) {
    const { element } = viewport;
    const updatedToolNames = new Set([DEFAULT_CONTOUR_SEG_TOOL_NAME]);
    annotations.forEach((annotation) => {
        updatedToolNames.add(annotation.metadata.toolName);
    });
    for (const toolName of updatedToolNames.values()) {
        if ((0,_store_addTool_js__rspack_import_10/* .hasToolByName */.l$)(toolName)) {
            const viewportIdsToRender = (0,_viewportFilters_index_js__rspack_import_9.getViewportIdsWithToolToRender)(element, toolName);
            (0,_triggerAnnotationRenderForViewportIds_js__rspack_import_8/* ["default"] */.A)(viewportIdsToRender);
        }
    }
}
function removeDuplicatePoints(polyline) {
    if (!polyline || polyline.length < 2) {
        return polyline;
    }
    const cleaned = [polyline[0]];
    for (let i = 1; i < polyline.length; i++) {
        const currentPoint = polyline[i];
        const lastPoint = cleaned[cleaned.length - 1];
        const dx = Math.abs(currentPoint[0] - lastPoint[0]);
        const dy = Math.abs(currentPoint[1] - lastPoint[1]);
        if (dx > TOLERANCE || dy > TOLERANCE) {
            cleaned.push(currentPoint);
        }
    }
    return cleaned;
}
function cleanupPolylines(polylines) {
    const validPolylines = [];
    const seenPolylines = new Set();
    for (let polyline of polylines) {
        if (!polyline || polyline.length < 3) {
            continue;
        }
        polyline = removeDuplicatePoints(polyline);
        if (polyline.length < 3) {
            continue;
        }
        const sortedPoints = [...polyline].sort((a, b) => {
            if (a[0] !== b[0]) {
                return a[0] - b[0];
            }
            return a[1] - b[1];
        });
        const polylineKey = sortedPoints
            .map((p) => `${p[0].toFixed(6)},${p[1].toFixed(6)}`)
            .join('|');
        if (!seenPolylines.has(polylineKey)) {
            seenPolylines.add(polylineKey);
            validPolylines.push(polyline);
        }
    }
    return validPolylines;
}

__webpack_require__.d(__webpack_exports__, {
  rK: () => (createPolylineHole)
});


},
83753(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _math_polyline_isClosed_js__rspack_import_0 = __webpack_require__(89102);
/* import */ var _math_polyline_index_js__rspack_import_1 = __webpack_require__(1109);


function findIslands(polylines, threshold) {
    if (!polylines || polylines.length === 0) {
        return [];
    }
    if (threshold <= 0) {
        return [];
    }
    const islandIndexes = [];
    for (let i = 0; i < polylines.length; i++) {
        const polyline = polylines[i];
        if (!polyline || polyline.length < 3) {
            continue;
        }
        const isClosedPolyline = isClosed(polyline);
        if (isClosedPolyline) {
            const area = Math.abs(getSignedArea(polyline)) / 100;
            if (area < threshold) {
                islandIndexes.push(i);
            }
        }
    }
    return islandIndexes;
}


},
96854(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {

// UNUSED EXPORTS: AnnotationToPointData, acceptAutogeneratedInterpolations, areCoplanarContours, contourFinder, detectContourHoles, findContourHoles, findHandlePolylineIndex, findIslands, generateContourSetsFromLabelmap, getContourHolesDataCanvas, getContourHolesDataWorld, getDeduplicatedVTKPolyDataPoints, updateContourPolyline

// EXTERNAL MODULE: ../../node_modules/gl-matrix/esm/index.js
var esm = __webpack_require__(50341);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/areCoplanarContours.js

function areCoplanarContours(firstAnnotation, secondAnnotation) {
    const { viewPlaneNormal: firstViewPlaneNormal } = firstAnnotation.metadata;
    const { viewPlaneNormal: secondViewPlaneNormal } = secondAnnotation.metadata;
    const dot = vec3.dot(firstViewPlaneNormal, secondViewPlaneNormal);
    const parallelPlanes = glMatrix.equals(1, Math.abs(dot));
    if (!parallelPlanes) {
        return false;
    }
    const { polyline: firstPolyline } = firstAnnotation.data.contour;
    const { polyline: secondPolyline } = secondAnnotation.data.contour;
    const firstDistance = vec3.dot(firstViewPlaneNormal, firstPolyline[0]);
    const secondDistance = vec3.dot(firstViewPlaneNormal, secondPolyline[0]);
    return glMatrix.equals(firstDistance, secondDistance);
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/contourFinder.js
var contourFinder = __webpack_require__(79636);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/getDeduplicatedVTKPolyDataPoints.js
var getDeduplicatedVTKPolyDataPoints = __webpack_require__(27850);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/detectContourHoles.js
const getIsPointInsidePolygon = (point, vertices) => {
    const x = point[0];
    const y = point[1];
    let inside = false;
    for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
        const xi = vertices[i][0], yi = vertices[i][1];
        const xj = vertices[j][0], yj = vertices[j][1];
        const intersect = yi > y != yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
        if (intersect) {
            inside = !inside;
        }
    }
    return inside;
};
function checkEnclosed(outerContour, innerContour, points) {
    const vertices = [];
    outerContour.contourPoints.forEach((point) => {
        vertices.push([points[point][0], points[point][1]]);
    });
    let pointsNotEnclosed = 0;
    innerContour.contourPoints.forEach((point) => {
        const result = getIsPointInsidePolygon([points[point][0], points[point][1]], vertices);
        if (!result) {
            pointsNotEnclosed++;
        }
    });
    return pointsNotEnclosed === 0;
}
function processContourHoles(contours, points, useXOR = true) {
    const retContours = contours.filter((contour) => contour.type !== 'CLOSED_PLANAR');
    const closedContours = contours.filter((contour) => contour.type === 'CLOSED_PLANAR');
    const contourWithHoles = [];
    let contourWithoutHoles = [];
    closedContours.forEach((contour, index) => {
        const holes = [];
        closedContours.forEach((hContour, hIndex) => {
            if (index != hIndex) {
                if (checkEnclosed(contour, hContour, points)) {
                    holes.push(hIndex);
                }
            }
        });
        if (holes.length > 0) {
            contourWithHoles.push({
                contour,
                holes,
            });
        }
        else {
            contourWithoutHoles.push(index);
        }
    });
    if (useXOR) {
        contourWithHoles.forEach((contourHoleSet) => {
            contourHoleSet.contour.type = 'CLOSEDPLANAR_XOR';
            retContours.push(contourHoleSet.contour);
            contourHoleSet.holes.forEach((holeIndex) => {
                closedContours[holeIndex].type = 'CLOSEDPLANAR_XOR';
                retContours.push(closedContours[holeIndex]);
                contourWithoutHoles = contourWithoutHoles.filter((contourIndex) => {
                    return contourIndex !== holeIndex;
                });
            });
        });
        contourWithoutHoles.forEach((contourIndex) => {
            retContours.push(closedContours[contourIndex]);
        });
    }
    else {
    }
    return retContours;
}
/* export default */ var detectContourHoles = ((/* unused pure expression or super */ null && ({ processContourHoles })));

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/math/polyline/getSignedArea.js
var polyline_getSignedArea = __webpack_require__(80713);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/math/polyline/containsPoints.js
var polyline_containsPoints = __webpack_require__(56772);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/math/polyline/isClosed.js
var polyline_isClosed = __webpack_require__(89102);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/findContourHoles.js



function isPolygonInsidePolygon(inner, outer) {
    return containsPoints(outer, inner);
}
function findContourHoles(polylines) {
    const results = [];
    const closedPolylines = [];
    polylines.forEach((polyline, index) => {
        if (isClosed(polyline)) {
            closedPolylines.push({ polyline, originalIndex: index });
        }
    });
    for (let i = 0; i < closedPolylines.length; i++) {
        const outerContour = closedPolylines[i];
        const outerArea = Math.abs(getSignedArea(outerContour.polyline));
        const holeIndexes = [];
        for (let j = 0; j < closedPolylines.length; j++) {
            if (i === j) {
                continue;
            }
            const potentialHole = closedPolylines[j];
            const holeArea = Math.abs(getSignedArea(potentialHole.polyline));
            if (holeArea < outerArea &&
                isPolygonInsidePolygon(potentialHole.polyline, outerContour.polyline)) {
                holeIndexes.push(potentialHole.originalIndex);
            }
        }
        if (holeIndexes.length > 0) {
            results.push({
                contourIndex: outerContour.originalIndex,
                holeIndexes: holeIndexes.sort((a, b) => a - b),
            });
        }
    }
    return results.sort((a, b) => a.contourIndex - b.contourIndex);
}


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var dist_esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/SegmentationRepresentations.js
var SegmentationRepresentations = __webpack_require__(52602);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/registerComputeWorker.js
var utilities_registerComputeWorker = __webpack_require__(88172);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/segmentation/utilsForWorker.js
var utilsForWorker = __webpack_require__(54605);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/segmentation/getOrCreateSegmentationVolume.js
var segmentation_getOrCreateSegmentationVolume = __webpack_require__(95906);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/generateContourSetsFromLabelmap.js







const cs3dLogger = dist_esm.utilities.logger.toolsLog.getLogger('utilities.contours.generateContourSetsFromLabelmap');
const { Labelmap } = SegmentationRepresentations/* ["default"] */.A;
async function generateContourSetsFromLabelmap({ segmentations }) {
    registerComputeWorker();
    triggerWorkerProgress(WorkerTypes.GENERATE_CONTOUR_SETS, 0);
    const { representationData, segments = [0, 1], segmentationId, } = segmentations;
    let { volumeId: segVolumeId } = representationData[Labelmap];
    if (!segVolumeId) {
        const segVolume = getOrCreateSegmentationVolume(segmentationId);
        if (segVolume) {
            segVolumeId = segVolume.volumeId;
        }
    }
    const vol = cornerstoneCache.getVolume(segVolumeId);
    if (!vol) {
        cs3dLogger.warn(`No volume found for ${segVolumeId}`);
        return;
    }
    const voxelManager = vol.voxelManager;
    const segScalarData = voxelManager.getCompleteScalarDataArray();
    const segmentationInfo = {
        scalarData: segScalarData,
        dimensions: vol.dimensions,
        spacing: vol.imageData.getSpacing(),
        origin: vol.imageData.getOrigin(),
        direction: vol.imageData.getDirection(),
    };
    const indices = Array.isArray(segments)
        ? segments
            .filter((segment) => segment !== null)
            .map((segment) => segment.segmentIndex || segment)
        : Object.values(segments)
            .filter((segment) => segment !== null)
            .map((segment) => segment.segmentIndex || segment);
    const contourSets = await getWebWorkerManager().executeTask('compute', 'generateContourSetsFromLabelmapVolume', {
        segmentation: segmentationInfo,
        indices,
        mode: 'individual',
    });
    const refImages = vol.imageIds.map((imageId) => {
        const refImageId = cache.getImage(imageId)?.referencedImageId;
        return refImageId ? cache.getImage(refImageId) : undefined;
    });
    const refImageDataMetadata = refImages.map((image) => {
        return utilities.getImageDataMetadata(image);
    });
    const processedContourSets = contourSets
        .map((contourSet) => {
        const segment = segments[contourSet.segment.segmentIndex] || {};
        if (!contourSet.sliceContours.length) {
            return null;
        }
        const p1 = contourSet.sliceContours[0].polyData.points[0];
        let refImageId;
        if (p1) {
            const refImageIndex = refImageDataMetadata.findIndex((imageDataMetadata) => {
                const { scanAxisNormal, origin } = imageDataMetadata;
                const plane = utilities.planar.planeEquation(scanAxisNormal, origin);
                return utilities.planar.isPointOnPlane(p1, plane);
            });
            if (refImageIndex !== -1) {
                refImageId = refImages[refImageIndex].imageId;
            }
        }
        return {
            label: segment.label,
            color: segment.color,
            metadata: {
                FrameOfReferenceUID: vol.metadata.FrameOfReferenceUID,
                referencedImageId: refImageId,
            },
            sliceContours: contourSet.sliceContours.map((contourData) => ({
                contours: contourData.contours,
                polyData: contourData.polyData,
                FrameNumber: contourData.sliceIndex + 1,
                sliceIndex: contourData.sliceIndex,
                FrameOfReferenceUID: vol.metadata.FrameOfReferenceUID,
                referencedImageId: refImageId,
            })),
        };
    })
        .filter((contourSet) => contourSet !== null);
    triggerWorkerProgress(WorkerTypes.GENERATE_CONTOUR_SETS, 100);
    return processedContourSets;
}


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/AnnotationToPointData.js + 1 modules
var AnnotationToPointData = __webpack_require__(93181);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/getContourHolesDataWorld.js
var getContourHolesDataWorld = __webpack_require__(32459);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/getContourHolesDataCanvas.js
var getContourHolesDataCanvas = __webpack_require__(55579);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/updateContourPolyline.js
var updateContourPolyline = __webpack_require__(19719);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/segmentation/InterpolationManager/InterpolationManager.js
var InterpolationManager_InterpolationManager = __webpack_require__(62076);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/interpolation/acceptAutogeneratedInterpolations.js

function acceptAutogeneratedInterpolations(annotationGroupSelector, selector) {
    InterpolationManager.acceptAutoGenerated(annotationGroupSelector, selector);
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/findHandlePolylineIndex.js
var findHandlePolylineIndex = __webpack_require__(2877);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/findIslands.js
var findIslands = __webpack_require__(83753);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/contours/index.js
















},
19437(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const registry = new WeakMap();
function clearTextBoxRegistry(svgLayerElement) {
    registry.set(svgLayerElement, []);
}
function registerTextBox(svgLayerElement, rect) {
    let boxes = registry.get(svgLayerElement);
    if (!boxes) {
        boxes = [];
        registry.set(svgLayerElement, boxes);
    }
    boxes.push({
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
    });
}
function getRegisteredTextBoxes(svgLayerElement) {
    return registry.get(svgLayerElement) || [];
}

__webpack_require__.d(__webpack_exports__, {
  AL: () => (registerTextBox),
  F4: () => (clearTextBoxRegistry),
  Pd: () => (getRegisteredTextBoxes)
});


},
55762(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _distanceToPointSquared_js__rspack_import_0 = __webpack_require__(14109);

function distanceToPoint(aabb, point) {
    return Math.sqrt(distanceToPointSquared(aabb, point));
}


},
96765(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function intersectAABB(aabb1, aabb2) {
    return (aabb1.minX <= aabb2.maxX &&
        aabb1.maxX >= aabb2.minX &&
        aabb1.minY <= aabb2.maxY &&
        aabb1.maxY >= aabb2.minY);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (intersectAABB)
});


},
43475(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _angleBetweenLines_js__rspack_import_0 = __webpack_require__(47499);




},
24716(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.math.basic.Calculator');
class Calculator {
}
class InstanceCalculator {
    constructor(options) {
        this.storePointData = options.storePointData;
    }
    getStatistics() {
        cs3dLogger.debug('InstanceCalculator getStatistics called');
    }
}

__webpack_require__.d(__webpack_exports__, {
  I: () => (InstanceCalculator),
  t: () => (Calculator)
});


},
51342(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _BasicStatsCalculator_js__rspack_import_0 = __webpack_require__(75637);
/* import */ var _Calculator_js__rspack_import_1 = __webpack_require__(24716);




__webpack_require__.d(__webpack_exports__, {
  BasicStatsCalculator: () => (/* reexport safe */ _BasicStatsCalculator_js__rspack_import_0.O)
});


},
68685(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _distanceToPointSquaredInfo_js__rspack_import_0 = __webpack_require__(83581);

function distanceToPointSquared(lineStart, lineEnd, point) {
    return (0,_distanceToPointSquaredInfo_js__rspack_import_0/* ["default"] */.A)(lineStart, lineEnd, point).distanceSquared;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (distanceToPointSquared)
});


},
83581(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _point_index_js__rspack_import_0 = __webpack_require__(3756);

function distanceToPointSquaredInfo(lineStart, lineEnd, point) {
    let closestPoint;
    const distanceSquared = (0,_point_index_js__rspack_import_0.distanceToPointSquared)(lineStart, lineEnd);
    if (lineStart[0] === lineEnd[0] && lineStart[1] === lineEnd[1]) {
        closestPoint = lineStart;
    }
    if (!closestPoint) {
        const dotProduct = ((point[0] - lineStart[0]) * (lineEnd[0] - lineStart[0]) +
            (point[1] - lineStart[1]) * (lineEnd[1] - lineStart[1])) /
            distanceSquared;
        if (dotProduct < 0) {
            closestPoint = lineStart;
        }
        else if (dotProduct > 1) {
            closestPoint = lineEnd;
        }
        else {
            closestPoint = [
                lineStart[0] + dotProduct * (lineEnd[0] - lineStart[0]),
                lineStart[1] + dotProduct * (lineEnd[1] - lineStart[1]),
            ];
        }
    }
    return {
        point: [...closestPoint],
        distanceSquared: (0,_point_index_js__rspack_import_0.distanceToPointSquared)(point, closestPoint),
    };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (distanceToPointSquaredInfo)
});


},
65546() {
const ORIENTATION_TOLERANCE = 1e-2;
function isPointOnLineSegment(lineStart, lineEnd, point) {
    const minX = lineStart[0] <= lineEnd[0] ? lineStart[0] : lineEnd[0];
    const maxX = lineStart[0] >= lineEnd[0] ? lineStart[0] : lineEnd[0];
    const minY = lineStart[1] <= lineEnd[1] ? lineStart[1] : lineEnd[1];
    const maxY = lineStart[1] >= lineEnd[1] ? lineStart[1] : lineEnd[1];
    const aabbContainsPoint = point[0] >= minX - ORIENTATION_TOLERANCE &&
        point[0] <= maxX + ORIENTATION_TOLERANCE &&
        point[1] >= minY - ORIENTATION_TOLERANCE &&
        point[1] <= maxY + ORIENTATION_TOLERANCE;
    if (!aabbContainsPoint) {
        return false;
    }
    const orientation = (lineEnd[1] - lineStart[1]) * (point[0] - lineEnd[0]) -
        (lineEnd[0] - lineStart[0]) * (point[1] - lineEnd[1]);
    const absOrientation = orientation >= 0 ? orientation : -orientation;
    return absOrientation <= ORIENTATION_TOLERANCE;
}


},
33910(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _distanceToPointSquared_js__rspack_import_0 = __webpack_require__(86849);

function distanceToPoint(p1, p2) {
    return Math.sqrt((0,_distanceToPointSquared_js__rspack_import_0/* ["default"] */.A)(p1, p2));
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (distanceToPoint)
});


},
86849(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function distanceToPointSquared(p1, p2) {
    if (p1.length !== p2.length) {
        throw Error('Both points should have the same dimensionality');
    }
    const [x1, y1, z1 = 0] = p1;
    const [x2, y2, z2 = 0] = p2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    return dx * dx + dy * dy + dz * dz;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (distanceToPointSquared)
});


},
13248(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var gl_matrix__rspack_import_1 = __webpack_require__(50341);



const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.math.polyline.addCanvasPointsToArray');
const addCanvasPointsToArray = (element, canvasPoints, newCanvasPoint, commonData) => {
    const { xDir, yDir, spacing } = commonData;
    const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element);
    const { viewport } = enabledElement;
    if (!canvasPoints.length) {
        canvasPoints.push(newCanvasPoint);
        cs3dLogger.info('>>>>> !canvasPoints. :: RETURN');
        return 1;
    }
    const lastWorldPos = viewport.canvasToWorld(canvasPoints[canvasPoints.length - 1]);
    const newWorldPos = viewport.canvasToWorld(newCanvasPoint);
    const worldPosDiff = gl_matrix__rspack_import_1.vec3.create();
    gl_matrix__rspack_import_1.vec3.subtract(worldPosDiff, newWorldPos, lastWorldPos);
    const xDist = Math.abs(gl_matrix__rspack_import_1.vec3.dot(worldPosDiff, xDir));
    const yDist = Math.abs(gl_matrix__rspack_import_1.vec3.dot(worldPosDiff, yDir));
    const numPointsToAdd = Math.max(Math.floor(xDist / spacing[0]), Math.floor(yDist / spacing[0]));
    if (numPointsToAdd > 1) {
        const lastCanvasPoint = canvasPoints[canvasPoints.length - 1];
        const canvasDist = gl_matrix__rspack_import_1.vec2.dist(lastCanvasPoint, newCanvasPoint);
        const canvasDir = gl_matrix__rspack_import_1.vec2.create();
        gl_matrix__rspack_import_1.vec2.subtract(canvasDir, newCanvasPoint, lastCanvasPoint);
        gl_matrix__rspack_import_1.vec2.set(canvasDir, canvasDir[0] / canvasDist, canvasDir[1] / canvasDist);
        const distPerPoint = canvasDist / numPointsToAdd;
        for (let i = 1; i <= numPointsToAdd; i++) {
            canvasPoints.push([
                lastCanvasPoint[0] + distPerPoint * canvasDir[0] * i,
                lastCanvasPoint[1] + distPerPoint * canvasDir[1] * i,
            ]);
        }
    }
    else {
        canvasPoints.push(newCanvasPoint);
    }
    return numPointsToAdd;
};
/* export default */ __webpack_exports__.A = (addCanvasPointsToArray);


},
1801(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function areLineSegmentsIntersecting(p1, q1, p2, q2) {
    let result = false;
    const line1MinX = p1[0] < q1[0] ? p1[0] : q1[0];
    const line1MinY = p1[1] < q1[1] ? p1[1] : q1[1];
    const line1MaxX = p1[0] > q1[0] ? p1[0] : q1[0];
    const line1MaxY = p1[1] > q1[1] ? p1[1] : q1[1];
    const line2MinX = p2[0] < q2[0] ? p2[0] : q2[0];
    const line2MinY = p2[1] < q2[1] ? p2[1] : q2[1];
    const line2MaxX = p2[0] > q2[0] ? p2[0] : q2[0];
    const line2MaxY = p2[1] > q2[1] ? p2[1] : q2[1];
    if (line1MinX > line2MaxX ||
        line1MaxX < line2MinX ||
        line1MinY > line2MaxY ||
        line1MaxY < line2MinY) {
        return false;
    }
    const orient = [
        orientation(p1, q1, p2),
        orientation(p1, q1, q2),
        orientation(p2, q2, p1),
        orientation(p2, q2, q1),
    ];
    if (orient[0] !== orient[1] && orient[2] !== orient[3]) {
        return true;
    }
    if (orient[0] === 0 && onSegment(p1, p2, q1)) {
        result = true;
    }
    else if (orient[1] === 0 && onSegment(p1, q2, q1)) {
        result = true;
    }
    else if (orient[2] === 0 && onSegment(p2, p1, q2)) {
        result = true;
    }
    else if (orient[3] === 0 && onSegment(p2, q1, q2)) {
        result = true;
    }
    return result;
}
function orientation(p, q, r) {
    const orientationValue = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
    if (orientationValue === 0) {
        return 0;
    }
    return orientationValue > 0 ? 1 : 2;
}
function onSegment(p, q, r) {
    if (q[0] <= Math.max(p[0], r[0]) &&
        q[0] >= Math.min(p[0], r[0]) &&
        q[1] <= Math.max(p[1], r[1]) &&
        q[1] >= Math.min(p[1], r[1])) {
        return true;
    }
    return false;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (areLineSegmentsIntersecting)
});


},
62290(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _robustSegmentIntersection_js__rspack_import_0 = __webpack_require__(99047);

function arePolylinesIdentical(poly1, poly2) {
    if (poly1.length !== poly2.length) {
        return false;
    }
    const len = poly1.length;
    if (len === 0) {
        return true;
    }
    let identicalForward = true;
    for (let i = 0; i < len; i++) {
        if (!pointsAreEqual(poly1[i], poly2[i])) {
            identicalForward = false;
            break;
        }
    }
    if (identicalForward) {
        return true;
    }
    let identicalReverse = true;
    for (let i = 0; i < len; i++) {
        if (!pointsAreEqual(poly1[i], poly2[len - 1 - i])) {
            identicalReverse = false;
            break;
        }
    }
    if (identicalReverse) {
        return true;
    }
    for (let offset = 1; offset < len; offset++) {
        let cyclicForward = true;
        for (let i = 0; i < len; i++) {
            if (!pointsAreEqual(poly1[i], poly2[(i + offset) % len])) {
                cyclicForward = false;
                break;
            }
        }
        if (cyclicForward) {
            return true;
        }
        let cyclicReverse = true;
        for (let i = 0; i < len; i++) {
            if (!pointsAreEqual(poly1[i], poly2[(len - 1 - i + offset) % len])) {
                cyclicReverse = false;
                break;
            }
        }
        if (cyclicReverse) {
            return true;
        }
    }
    return false;
}


},
42561(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _point_index_js__rspack_import_0 = __webpack_require__(3756);
/* import */ var _getLineSegmentIntersectionsIndexes_js__rspack_import_1 = __webpack_require__(76335);
/* import */ var _containsPoint_js__rspack_import_2 = __webpack_require__(45393);
/* import */ var _containsPoints_js__rspack_import_3 = __webpack_require__(56772);
/* import */ var _intersectPolyline_js__rspack_import_4 = __webpack_require__(78901);
/* import */ var _getNormal2_js__rspack_import_5 = __webpack_require__(57393);
/* import */ var gl_matrix__rspack_import_6 = __webpack_require__(50341);
/* import */ var _getLinesIntersection_js__rspack_import_7 = __webpack_require__(56476);
/* import */ var _cornerstonejs_core__rspack_import_8 = __webpack_require__(62721);









const cs3dLogger = _cornerstonejs_core__rspack_import_8.utilities.logger.toolsLog.getLogger('utilities.math.polyline.combinePolyline');
var PolylinePointType;
(function (PolylinePointType) {
    PolylinePointType[PolylinePointType["Vertex"] = 0] = "Vertex";
    PolylinePointType[PolylinePointType["Intersection"] = 1] = "Intersection";
})(PolylinePointType || (PolylinePointType = {}));
var PolylinePointPosition;
(function (PolylinePointPosition) {
    PolylinePointPosition[PolylinePointPosition["Outside"] = -1] = "Outside";
    PolylinePointPosition[PolylinePointPosition["Edge"] = 0] = "Edge";
    PolylinePointPosition[PolylinePointPosition["Inside"] = 1] = "Inside";
})(PolylinePointPosition || (PolylinePointPosition = {}));
var PolylinePointDirection;
(function (PolylinePointDirection) {
    PolylinePointDirection[PolylinePointDirection["Exiting"] = -1] = "Exiting";
    PolylinePointDirection[PolylinePointDirection["Unknown"] = 0] = "Unknown";
    PolylinePointDirection[PolylinePointDirection["Entering"] = 1] = "Entering";
})(PolylinePointDirection || (PolylinePointDirection = {}));
function ensuresNextPointers(polylinePoints) {
    for (let i = 0, len = polylinePoints.length; i < len; i++) {
        const currentPoint = polylinePoints[i];
        if (!currentPoint.next) {
            currentPoint.next = polylinePoints[i === len - 1 ? 0 : i + 1];
        }
    }
}
function getSourceAndTargetPointsList(targetPolyline, sourcePolyline) {
    const targetPolylinePoints = [];
    const sourcePolylinePoints = [];
    const sourceIntersectionsCache = new Map();
    const isFirstPointInside = containsPoint(sourcePolyline, targetPolyline[0]);
    let intersectionPointDirection = isFirstPointInside
        ? PolylinePointDirection.Exiting
        : PolylinePointDirection.Entering;
    for (let i = 0, len = targetPolyline.length; i < len; i++) {
        const p1 = targetPolyline[i];
        const pointInside = containsPoint(sourcePolyline, p1);
        const vertexPoint = {
            type: PolylinePointType.Vertex,
            coordinates: p1,
            position: pointInside
                ? PolylinePointPosition.Inside
                : PolylinePointPosition.Outside,
            visited: false,
            next: null,
        };
        targetPolylinePoints.push(vertexPoint);
        const q1 = targetPolyline[i === len - 1 ? 0 : i + 1];
        const intersectionsInfo = getLineSegmentIntersectionsIndexes(sourcePolyline, p1, q1).map((intersectedLineSegment) => {
            const sourceLineSegmentId = intersectedLineSegment[0];
            const p2 = sourcePolyline[intersectedLineSegment[0]];
            const q2 = sourcePolyline[intersectedLineSegment[1]];
            const intersectionCoordinate = getLinesIntersection(p1, q1, p2, q2);
            const targetStartPointDistSquared = mathPoint.distanceToPointSquared(p1, intersectionCoordinate);
            return {
                sourceLineSegmentId,
                coordinate: intersectionCoordinate,
                targetStartPointDistSquared,
            };
        });
        intersectionsInfo.sort((left, right) => left.targetStartPointDistSquared - right.targetStartPointDistSquared);
        intersectionsInfo.forEach((intersectionInfo) => {
            const { sourceLineSegmentId, coordinate: intersectionCoordinate } = intersectionInfo;
            const targetEdgePoint = {
                type: PolylinePointType.Intersection,
                coordinates: intersectionCoordinate,
                position: PolylinePointPosition.Edge,
                direction: intersectionPointDirection,
                visited: false,
                next: null,
            };
            const sourceEdgePoint = {
                ...targetEdgePoint,
                direction: PolylinePointDirection.Unknown,
                cloned: true,
            };
            if (intersectionPointDirection === PolylinePointDirection.Entering) {
                targetEdgePoint.next = sourceEdgePoint;
            }
            else {
                sourceEdgePoint.next = targetEdgePoint;
            }
            let sourceIntersectionPoints = sourceIntersectionsCache.get(sourceLineSegmentId);
            if (!sourceIntersectionPoints) {
                sourceIntersectionPoints = [];
                sourceIntersectionsCache.set(sourceLineSegmentId, sourceIntersectionPoints);
            }
            targetPolylinePoints.push(targetEdgePoint);
            sourceIntersectionPoints.push(sourceEdgePoint);
            intersectionPointDirection *= -1;
        });
    }
    for (let i = 0, len = sourcePolyline.length; i < len; i++) {
        const lineSegmentId = i;
        const p1 = sourcePolyline[i];
        const vertexPoint = {
            type: PolylinePointType.Vertex,
            coordinates: p1,
            visited: false,
            next: null,
        };
        sourcePolylinePoints.push(vertexPoint);
        const sourceIntersectionPoints = sourceIntersectionsCache.get(lineSegmentId);
        if (!sourceIntersectionPoints?.length) {
            continue;
        }
        sourceIntersectionPoints
            .map((intersectionPoint) => ({
            intersectionPoint,
            lineSegStartDistSquared: mathPoint.distanceToPointSquared(p1, intersectionPoint.coordinates),
        }))
            .sort((left, right) => left.lineSegStartDistSquared - right.lineSegStartDistSquared)
            .map(({ intersectionPoint }) => intersectionPoint)
            .forEach((intersectionPoint) => sourcePolylinePoints.push(intersectionPoint));
    }
    ensuresNextPointers(targetPolylinePoints);
    ensuresNextPointers(sourcePolylinePoints);
    return { targetPolylinePoints, sourcePolylinePoints };
}
function getUnvisitedOutsidePoint(polylinePoints) {
    for (let i = 0, len = polylinePoints.length; i < len; i++) {
        const point = polylinePoints[i];
        if (!point.visited &&
            point.position === PolylinePointPosition.Outside &&
            point.type === PolylinePointType.Vertex) {
            return point;
        }
    }
    for (let i = 0, len = polylinePoints.length; i < len; i++) {
        const point = polylinePoints[i];
        if (!point.visited && point.position === PolylinePointPosition.Outside) {
            return point;
        }
    }
    return undefined;
}
function mergePolylines(targetPolyline, sourcePolyline) {
    const targetNormal = getNormal2(targetPolyline);
    const sourceNormal = getNormal2(sourcePolyline);
    const dotNormals = vec3.dot(sourceNormal, targetNormal);
    if (!glMatrix.equals(1, dotNormals)) {
        sourcePolyline = sourcePolyline.slice().reverse();
    }
    const lineSegmentsIntersect = intersectPolyline(sourcePolyline, targetPolyline);
    const targetContainedInSource = !lineSegmentsIntersect && containsPoints(sourcePolyline, targetPolyline);
    if (targetContainedInSource) {
        return sourcePolyline.slice();
    }
    const { targetPolylinePoints } = getSourceAndTargetPointsList(targetPolyline, sourcePolyline);
    const startPoint = getUnvisitedOutsidePoint(targetPolylinePoints);
    if (!startPoint) {
        return targetPolyline.slice();
    }
    const mergedPolyline = [startPoint.coordinates];
    let currentPoint = startPoint.next;
    let iterationCount = 0;
    const maxIterations = targetPolyline.length + sourcePolyline.length + 1000;
    while (currentPoint !== startPoint && iterationCount < maxIterations) {
        iterationCount++;
        if (currentPoint.type === PolylinePointType.Intersection &&
            currentPoint.cloned) {
            currentPoint = currentPoint.next;
            continue;
        }
        mergedPolyline.push(currentPoint.coordinates);
        currentPoint = currentPoint.next;
        if (!currentPoint) {
            cs3dLogger.warn('Broken linked list detected in mergePolylines, breaking loop');
            break;
        }
    }
    if (iterationCount >= maxIterations) {
        cs3dLogger.warn('Maximum iterations reached in mergePolylines, possible infinite loop detected');
    }
    return mergedPolyline;
}



},
56772(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _containsPoint_js__rspack_import_0 = __webpack_require__(45393);

function containsPoints(polyline, points) {
    for (let i = 0, numPoint = points.length; i < numPoint; i++) {
        if (!containsPoint(polyline, points[i])) {
            return false;
        }
    }
    return true;
}


},
9992(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _line_index_js__rspack_import_0 = __webpack_require__(48682);

const DEFAULT_EPSILON = 0.1;
function decimate(polyline, epsilon = DEFAULT_EPSILON) {
    const numPoints = polyline.length;
    if (numPoints < 3) {
        return polyline;
    }
    const epsilonSquared = epsilon * epsilon;
    const partitionQueue = [[0, numPoints - 1]];
    const polylinePointFlags = new Array(numPoints).fill(false);
    let numDecimatedPoints = 2;
    polylinePointFlags[0] = true;
    polylinePointFlags[numPoints - 1] = true;
    while (partitionQueue.length) {
        const [startIndex, endIndex] = partitionQueue.pop();
        if (endIndex - startIndex === 1) {
            continue;
        }
        const startPoint = polyline[startIndex];
        const endPoint = polyline[endIndex];
        let maxDistSquared = -Infinity;
        let maxDistIndex = -1;
        for (let i = startIndex + 1; i < endIndex; i++) {
            const currentPoint = polyline[i];
            const distSquared = _line_index_js__rspack_import_0.distanceToPointSquared(startPoint, endPoint, currentPoint);
            if (distSquared > maxDistSquared) {
                maxDistSquared = distSquared;
                maxDistIndex = i;
            }
        }
        if (maxDistSquared < epsilonSquared) {
            continue;
        }
        polylinePointFlags[maxDistIndex] = true;
        numDecimatedPoints++;
        partitionQueue.push([maxDistIndex, endIndex]);
        partitionQueue.push([startIndex, maxDistIndex]);
    }
    const decimatedPolyline = new Array(numDecimatedPoints);
    for (let srcIndex = 0, dstIndex = 0; srcIndex < numPoints; srcIndex++) {
        if (polylinePointFlags[srcIndex]) {
            decimatedPolyline[dstIndex++] = polyline[srcIndex];
        }
    }
    return decimatedPolyline;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (decimate)
});


},
40701(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function getArea(points) {
    const n = points.length;
    let area = 0.0;
    let j = n - 1;
    for (let i = 0; i < n; i++) {
        area += (points[j][0] + points[i][0]) * (points[j][1] - points[i][1]);
        j = i;
    }
    return Math.abs(area / 2.0);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getArea)
});


},
26771(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _areLineSegmentsIntersecting_js__rspack_import_1 = __webpack_require__(1801);


function getClosestLineSegmentIntersection(points, p1, q1, closed = true) {
    let initialQ2Index;
    let p2Index;
    if (closed) {
        p2Index = points.length - 1;
        initialQ2Index = 0;
    }
    else {
        p2Index = 0;
        initialQ2Index = 1;
    }
    const intersections = [];
    for (let q2Index = initialQ2Index; q2Index < points.length; q2Index++) {
        const p2 = points[p2Index];
        const q2 = points[q2Index];
        if (areLineSegmentsIntersecting(p1, q1, p2, q2)) {
            intersections.push([p2Index, q2Index]);
        }
        p2Index = q2Index;
    }
    if (intersections.length === 0) {
        return;
    }
    const distances = [];
    intersections.forEach((intersection) => {
        const intersectionPoints = [
            points[intersection[0]],
            points[intersection[1]],
        ];
        const midpoint = [
            (intersectionPoints[0][0] + intersectionPoints[1][0]) / 2,
            (intersectionPoints[0][1] + intersectionPoints[1][1]) / 2,
        ];
        distances.push(vec2.distance(midpoint, p1));
    });
    const minDistance = Math.min(...distances);
    const indexOfMinDistance = distances.indexOf(minDistance);
    return {
        segment: intersections[indexOfMinDistance],
        distance: minDistance,
    };
}


},
97042(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _areLineSegmentsIntersecting_js__rspack_import_0 = __webpack_require__(1801);

function getFirstLineSegmentIntersectionIndexes(points, p1, q1, closed = true) {
    let initialI;
    let j;
    if (closed) {
        j = points.length - 1;
        initialI = 0;
    }
    else {
        j = 0;
        initialI = 1;
    }
    for (let i = initialI; i < points.length; i++) {
        const p2 = points[j];
        const q2 = points[i];
        if ((0,_areLineSegmentsIntersecting_js__rspack_import_0/* ["default"] */.A)(p1, q1, p2, q2)) {
            return [j, i];
        }
        j = i;
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getFirstLineSegmentIntersectionIndexes)
});


},
63060(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getLineSegmentIntersectionsIndexes_js__rspack_import_0 = __webpack_require__(76335);
/* import */ var _getLinesIntersection_js__rspack_import_1 = __webpack_require__(56476);


function getLineSegmentIntersectionsCoordinates(points, p1, q1, closed = true) {
    const result = [];
    const polylineIndexes = getLineSegmentIntersectionsIndexes(points, p1, q1, closed);
    for (let i = 0; i < polylineIndexes.length; i++) {
        const p2 = points[polylineIndexes[i][0]];
        const q2 = points[polylineIndexes[i][1]];
        const intersection = getLinesIntersection(p1, q1, p2, q2);
        result.push(intersection);
    }
    return result;
}


},
76335(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _areLineSegmentsIntersecting_js__rspack_import_0 = __webpack_require__(1801);

function getLineSegmentIntersectionsIndexes(polyline, p1, q1, closed = true) {
    const intersections = [];
    const numPoints = polyline.length;
    const maxI = numPoints - (closed ? 1 : 2);
    for (let i = 0; i <= maxI; i++) {
        const p2 = polyline[i];
        const j = i === numPoints - 1 ? 0 : i + 1;
        const q2 = polyline[j];
        if (areLineSegmentsIntersecting(p1, q1, p2, q2)) {
            intersections.push([i, j]);
        }
    }
    return intersections;
}


},
56476(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _line_index_js__rspack_import_0 = __webpack_require__(48682);

const PARALLEL_LINES_TOLERANCE = 1e-2;
function getLinesIntersection(p1, q1, p2, q2) {
    const diffQ1P1 = [q1[0] - p1[0], q1[1] - p1[1]];
    const diffQ2P2 = [q2[0] - p2[0], q2[1] - p2[1]];
    const denominator = diffQ2P2[1] * diffQ1P1[0] - diffQ2P2[0] * diffQ1P1[1];
    const absDenominator = denominator >= 0 ? denominator : -denominator;
    if (absDenominator < PARALLEL_LINES_TOLERANCE) {
        const line1AABB = [
            p1[0] < q1[0] ? p1[0] : q1[0],
            p1[0] > q1[0] ? p1[0] : q1[0],
            p1[1] < q1[1] ? p1[1] : q1[1],
            p1[1] > q1[1] ? p1[1] : q1[1],
        ];
        const line2AABB = [
            p2[0] < q2[0] ? p2[0] : q2[0],
            p2[0] > q2[0] ? p2[0] : q2[0],
            p2[1] < q2[1] ? p2[1] : q2[1],
            p2[1] > q2[1] ? p2[1] : q2[1],
        ];
        const aabbIntersects = line1AABB[0] <= line2AABB[1] &&
            line1AABB[1] >= line2AABB[0] &&
            line1AABB[2] <= line2AABB[3] &&
            line1AABB[3] >= line2AABB[2];
        if (!aabbIntersects) {
            return;
        }
        const overlap = mathLine.isPointOnLineSegment(p1, q1, p2) ||
            mathLine.isPointOnLineSegment(p1, q1, q2) ||
            mathLine.isPointOnLineSegment(p2, q2, p1);
        if (!overlap) {
            return;
        }
        const minX = line1AABB[0] > line2AABB[0] ? line1AABB[0] : line2AABB[0];
        const maxX = line1AABB[1] < line2AABB[1] ? line1AABB[1] : line2AABB[1];
        const minY = line1AABB[2] > line2AABB[2] ? line1AABB[2] : line2AABB[2];
        const maxY = line1AABB[3] < line2AABB[3] ? line1AABB[3] : line2AABB[3];
        const midX = (minX + maxX) * 0.5;
        const midY = (minY + maxY) * 0.5;
        return [midX, midY];
    }
    let a = p1[1] - p2[1];
    let b = p1[0] - p2[0];
    const numerator1 = diffQ2P2[0] * a - diffQ2P2[1] * b;
    const numerator2 = diffQ1P1[0] * a - diffQ1P1[1] * b;
    a = numerator1 / denominator;
    b = numerator2 / denominator;
    const resultX = p1[0] + a * diffQ1P1[0];
    const resultY = p1[1] + a * diffQ1P1[1];
    return [resultX, resultY];
}


},
57393(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getSignedArea_js__rspack_import_0 = __webpack_require__(80713);

function getNormal2(polyline) {
    const area = getSignedArea(polyline);
    return [0, 0, area / Math.abs(area)];
}


},
89506(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

function _getAreaVector(polyline) {
    const vecArea = vec3.create();
    const refPoint = polyline[0];
    for (let i = 0, len = polyline.length; i < len; i++) {
        const p1 = polyline[i];
        const p2Index = i === len - 1 ? 0 : i + 1;
        const p2 = polyline[p2Index];
        const aX = p1[0] - refPoint[0];
        const aY = p1[1] - refPoint[1];
        const aZ = p1[2] - refPoint[2];
        const bX = p2[0] - refPoint[0];
        const bY = p2[1] - refPoint[1];
        const bZ = p2[2] - refPoint[2];
        vecArea[0] += aY * bZ - aZ * bY;
        vecArea[1] += aZ * bX - aX * bZ;
        vecArea[2] += aX * bY - aY * bX;
    }
    vec3.scale(vecArea, vecArea, 0.5);
    return vecArea;
}
function getNormal3(polyline) {
    const vecArea = _getAreaVector(polyline);
    return vec3.normalize(vecArea, vecArea);
}


},
65849(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var gl_matrix__rspack_import_1 = __webpack_require__(50341);
/* import */ var _getViewportICamera_js__rspack_import_2 = __webpack_require__(40196);



const { getEffectiveSpacingAlongDirection } = _cornerstonejs_core__rspack_import_0.utilities;
const EPSILON = 1e-3;
const getSubPixelSpacingAndXYDirections = (viewport, subPixelResolution) => {
    let spacing;
    let xDir;
    let yDir;
    const isGeneric = _cornerstonejs_core__rspack_import_0.utilities.isGenericViewport(viewport);
    const isImageSlice = viewport instanceof _cornerstonejs_core__rspack_import_0.StackViewport ||
        (isGeneric && _cornerstonejs_core__rspack_import_0.utilities.getViewportContentMode(viewport) === 'stack');
    if (isImageSlice) {
        const imageData = viewport.getImageData();
        if (!imageData) {
            return;
        }
        xDir = imageData.direction.slice(0, 3);
        yDir = imageData.direction.slice(3, 6);
        spacing = imageData.spacing;
    }
    else {
        const imageData = viewport.getImageData();
        const { direction, spacing: volumeSpacing } = imageData;
        const { viewPlaneNormal, viewUp } = (isGeneric ? (0,_getViewportICamera_js__rspack_import_2/* ["default"] */.A)(viewport) : viewport.getCamera());
        const iVector = direction.slice(0, 3);
        const jVector = direction.slice(3, 6);
        const kVector = direction.slice(6, 9);
        const normalizedViewUp = gl_matrix__rspack_import_1.vec3.create();
        gl_matrix__rspack_import_1.vec3.normalize(normalizedViewUp, viewUp);
        const viewRight = gl_matrix__rspack_import_1.vec3.create();
        gl_matrix__rspack_import_1.vec3.cross(viewRight, normalizedViewUp, viewPlaneNormal);
        gl_matrix__rspack_import_1.vec3.normalize(viewRight, viewRight);
        const absViewRightDotI = Math.abs(gl_matrix__rspack_import_1.vec3.dot(viewRight, iVector));
        const absViewRightDotJ = Math.abs(gl_matrix__rspack_import_1.vec3.dot(viewRight, jVector));
        const absViewRightDotK = Math.abs(gl_matrix__rspack_import_1.vec3.dot(viewRight, kVector));
        let xSpacing;
        if (Math.abs(1 - absViewRightDotI) < EPSILON) {
            xSpacing = volumeSpacing[0];
            xDir = iVector;
        }
        else if (Math.abs(1 - absViewRightDotJ) < EPSILON) {
            xSpacing = volumeSpacing[1];
            xDir = jVector;
        }
        else if (Math.abs(1 - absViewRightDotK) < EPSILON) {
            xSpacing = volumeSpacing[2];
            xDir = kVector;
        }
        else {
            xSpacing = getEffectiveSpacingAlongDirection(imageData, viewRight);
            xDir = Array.from(viewRight);
        }
        const absViewUpDotI = Math.abs(gl_matrix__rspack_import_1.vec3.dot(normalizedViewUp, iVector));
        const absViewUpDotJ = Math.abs(gl_matrix__rspack_import_1.vec3.dot(normalizedViewUp, jVector));
        const absViewUpDotK = Math.abs(gl_matrix__rspack_import_1.vec3.dot(normalizedViewUp, kVector));
        let ySpacing;
        if (Math.abs(1 - absViewUpDotI) < EPSILON) {
            ySpacing = volumeSpacing[0];
            yDir = iVector;
        }
        else if (Math.abs(1 - absViewUpDotJ) < EPSILON) {
            ySpacing = volumeSpacing[1];
            yDir = jVector;
        }
        else if (Math.abs(1 - absViewUpDotK) < EPSILON) {
            ySpacing = volumeSpacing[2];
            yDir = kVector;
        }
        else {
            ySpacing = getEffectiveSpacingAlongDirection(imageData, normalizedViewUp);
            yDir = Array.from(normalizedViewUp);
        }
        spacing = [xSpacing, ySpacing];
    }
    const subPixelSpacing = [
        spacing[0] / subPixelResolution,
        spacing[1] / subPixelResolution,
    ];
    return { spacing: subPixelSpacing, xDir, yDir };
};
/* export default */ __webpack_exports__.A = (getSubPixelSpacingAndXYDirections);


},
74767(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getSignedArea_js__rspack_import_0 = __webpack_require__(80713);

function getWindingDirection(polyline) {
    const signedArea = (0,_getSignedArea_js__rspack_import_0/* ["default"] */.A)(polyline);
    return signedArea >= 0 ? 1 : -1;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getWindingDirection)
});


},
78901(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _getFirstLineSegmentIntersectionIndexes_js__rspack_import_0 = __webpack_require__(97042);

function intersectPolyline(sourcePolyline, targetPolyline) {
    for (let i = 0, sourceLen = sourcePolyline.length; i < sourceLen; i++) {
        const sourceP1 = sourcePolyline[i];
        const sourceP2Index = i === sourceLen - 1 ? 0 : i + 1;
        const sourceP2 = sourcePolyline[sourceP2Index];
        const intersectionPointIndexes = getFirstLineSegmentIntersectionIndexes(targetPolyline, sourceP1, sourceP2);
        if (intersectionPointIndexes?.length === 2) {
            return true;
        }
    }
    return false;
}


},
44096(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _containsPoint_js__rspack_import_1 = __webpack_require__(45393);
/* import */ var _getSignedArea_js__rspack_import_2 = __webpack_require__(80713);
/* import */ var _robustSegmentIntersection_js__rspack_import_3 = __webpack_require__(99047);
/* import */ var _cornerstonejs_core__rspack_import_4 = __webpack_require__(62721);





const cs3dLogger = _cornerstonejs_core__rspack_import_4.utilities.logger.toolsLog.getLogger('utilities.math.polyline.intersectPolylines');
function intersectPolylines(mainPolyCoords, clipPolyCoordsInput) {
    if (mainPolyCoords.length < 3 || clipPolyCoordsInput.length < 3) {
        return [];
    }
    let clipPolyCoords = clipPolyCoordsInput.slice();
    const mainArea = getSignedArea(mainPolyCoords);
    const clipArea = getSignedArea(clipPolyCoords);
    if (Math.abs(mainArea) < EPSILON || Math.abs(clipArea) < EPSILON) {
        return [];
    }
    if (mainArea < 0) {
        mainPolyCoords = mainPolyCoords.slice().reverse();
    }
    if (clipArea < 0) {
        clipPolyCoords = clipPolyCoords.slice().reverse();
    }
    const currentClipPolyForPIP = clipPolyCoords;
    const intersections = [];
    for (let i = 0; i < mainPolyCoords.length; i++) {
        const p1 = mainPolyCoords[i];
        const p2 = mainPolyCoords[(i + 1) % mainPolyCoords.length];
        for (let j = 0; j < clipPolyCoords.length; j++) {
            const q1 = clipPolyCoords[j];
            const q2 = clipPolyCoords[(j + 1) % clipPolyCoords.length];
            const intersectPt = robustSegmentIntersection(p1, p2, q1, q2);
            if (intersectPt) {
                const lenP = Math.sqrt(vec2.squaredDistance(p1, p2));
                const lenQ = Math.sqrt(vec2.squaredDistance(q1, q2));
                intersections.push({
                    coord: [...intersectPt],
                    seg1Idx: i,
                    seg2Idx: j,
                    alpha1: lenP < EPSILON
                        ? 0
                        : Math.sqrt(vec2.squaredDistance(p1, intersectPt)) / lenP,
                    alpha2: lenQ < EPSILON
                        ? 0
                        : Math.sqrt(vec2.squaredDistance(q1, intersectPt)) / lenQ,
                });
            }
        }
    }
    if (intersections.length === 0) {
        if (containsPoint(currentClipPolyForPIP, mainPolyCoords[0]) &&
            mainPolyCoords.every((pt) => containsPoint(currentClipPolyForPIP, pt))) {
            return [[...mainPolyCoords.map((p) => [...p])]];
        }
        if (containsPoint(mainPolyCoords, clipPolyCoords[0]) &&
            clipPolyCoords.every((pt) => containsPoint(mainPolyCoords, pt))) {
            return [[...clipPolyCoords.map((p) => [...p])]];
        }
        return [];
    }
    const buildAugmentedList = (polyCoords, polyIndex, allIntersections) => {
        const augmentedList = [];
        let nodeIdCounter = 0;
        for (let i = 0; i < polyCoords.length; i++) {
            const p1 = polyCoords[i];
            augmentedList.push({
                id: `${polyIndex}_v${nodeIdCounter++}`,
                coordinates: [...p1],
                type: PolylineNodeType.Vertex,
                originalPolyIndex: polyIndex,
                originalVertexIndex: i,
                next: null,
                prev: null,
                isIntersection: false,
                visited: false,
                processedInPath: false,
                intersectionDir: IntersectionDirection.Unknown,
            });
            const segmentIntersections = allIntersections
                .filter((isect) => (polyIndex === 0 ? isect.seg1Idx : isect.seg2Idx) === i)
                .sort((a, b) => (polyIndex === 0 ? a.alpha1 : a.alpha2) -
                (polyIndex === 0 ? b.alpha1 : b.alpha2));
            for (const isect of segmentIntersections) {
                if (augmentedList.length > 0 &&
                    pointsAreEqual(augmentedList[augmentedList.length - 1].coordinates, isect.coord)) {
                    const lastNode = augmentedList[augmentedList.length - 1];
                    if (!lastNode.isIntersection) {
                        lastNode.isIntersection = true;
                        lastNode.intersectionInfo = isect;
                        lastNode.alpha = polyIndex === 0 ? isect.alpha1 : isect.alpha2;
                        lastNode.type = PolylineNodeType.Intersection;
                    }
                    continue;
                }
                augmentedList.push({
                    id: `${polyIndex}_i${nodeIdCounter++}`,
                    coordinates: [...isect.coord],
                    type: PolylineNodeType.Intersection,
                    originalPolyIndex: polyIndex,
                    next: null,
                    prev: null,
                    isIntersection: true,
                    visited: false,
                    processedInPath: false,
                    alpha: polyIndex === 0 ? isect.alpha1 : isect.alpha2,
                    intersectionInfo: isect,
                    intersectionDir: IntersectionDirection.Unknown,
                });
            }
        }
        const finalList = [];
        if (augmentedList.length > 0) {
            finalList.push(augmentedList[0]);
            for (let i = 1; i < augmentedList.length; i++) {
                if (!pointsAreEqual(augmentedList[i].coordinates, finalList[finalList.length - 1].coordinates)) {
                    finalList.push(augmentedList[i]);
                }
                else {
                    const lastNodeInFinal = finalList[finalList.length - 1];
                    if (augmentedList[i].isIntersection &&
                        augmentedList[i].intersectionInfo) {
                        lastNodeInFinal.isIntersection = true;
                        lastNodeInFinal.intersectionInfo =
                            augmentedList[i].intersectionInfo;
                        lastNodeInFinal.alpha = augmentedList[i].alpha;
                        lastNodeInFinal.type = PolylineNodeType.Intersection;
                    }
                }
            }
        }
        if (finalList.length > 1 &&
            pointsAreEqual(finalList[0].coordinates, finalList[finalList.length - 1].coordinates)) {
            const firstNode = finalList[0];
            const lastNodePopped = finalList.pop();
            if (lastNodePopped.isIntersection &&
                !firstNode.isIntersection &&
                lastNodePopped.intersectionInfo) {
                firstNode.isIntersection = true;
                firstNode.intersectionInfo = lastNodePopped.intersectionInfo;
                firstNode.alpha = lastNodePopped.alpha;
                firstNode.type = PolylineNodeType.Intersection;
            }
        }
        if (finalList.length > 0) {
            for (let i = 0; i < finalList.length; i++) {
                finalList[i].next = finalList[(i + 1) % finalList.length];
                finalList[i].prev =
                    finalList[(i - 1 + finalList.length) % finalList.length];
            }
        }
        return finalList;
    };
    const mainAugmented = buildAugmentedList(mainPolyCoords, 0, intersections);
    const clipAugmented = buildAugmentedList(clipPolyCoords, 1, intersections);
    if (mainAugmented.length === 0 || clipAugmented.length === 0) {
        return [];
    }
    mainAugmented.forEach((mainNode) => {
        if (mainNode.isIntersection && mainNode.intersectionInfo) {
            const mainIntersectData = mainNode.intersectionInfo;
            const partnerNode = clipAugmented.find((clipNode) => clipNode.isIntersection &&
                clipNode.intersectionInfo &&
                pointsAreEqual(clipNode.coordinates, mainNode.coordinates) &&
                clipNode.intersectionInfo.seg1Idx === mainIntersectData.seg1Idx &&
                clipNode.intersectionInfo.seg2Idx === mainIntersectData.seg2Idx);
            if (partnerNode) {
                mainNode.partnerNode = partnerNode;
                partnerNode.partnerNode = mainNode;
                const v_arrival_main = vec2.subtract(vec2.create(), mainNode.coordinates, mainNode.prev.coordinates);
                const v_departure_clip = vec2.subtract(vec2.create(), partnerNode.next.coordinates, partnerNode.coordinates);
                const crossZ = v_arrival_main[0] * v_departure_clip[1] -
                    v_arrival_main[1] * v_departure_clip[0];
                if (crossZ > EPSILON) {
                    mainNode.intersectionDir = IntersectionDirection.Entering;
                    partnerNode.intersectionDir = IntersectionDirection.Exiting;
                }
                else if (crossZ < -EPSILON) {
                    mainNode.intersectionDir = IntersectionDirection.Exiting;
                    partnerNode.intersectionDir = IntersectionDirection.Entering;
                }
                else {
                    const midPrevMainSeg = [
                        (mainNode.prev.coordinates[0] + mainNode.coordinates[0]) / 2,
                        (mainNode.prev.coordinates[1] + mainNode.coordinates[1]) / 2,
                    ];
                    if (containsPoint(currentClipPolyForPIP, midPrevMainSeg)) {
                        mainNode.intersectionDir = IntersectionDirection.Exiting;
                        partnerNode.intersectionDir = IntersectionDirection.Entering;
                    }
                    else {
                        mainNode.intersectionDir = IntersectionDirection.Entering;
                        partnerNode.intersectionDir = IntersectionDirection.Exiting;
                    }
                }
            }
            else {
                mainNode.isIntersection = false;
                mainNode.intersectionInfo = undefined;
            }
        }
    });
    const resultPolygons = [];
    for (const startCand of mainAugmented) {
        if (!startCand.isIntersection ||
            startCand.visited ||
            startCand.intersectionDir !== IntersectionDirection.Entering) {
            continue;
        }
        let currentPathCoords = [];
        let currentNode = startCand;
        let onMainList = true;
        const pathStartNode = startCand;
        let safetyBreak = 0;
        const maxIter = (mainAugmented.length + clipAugmented.length) * 2;
        mainAugmented.forEach((n) => (n.processedInPath = false));
        clipAugmented.forEach((n) => (n.processedInPath = false));
        do {
            if (safetyBreak++ > maxIter) {
                cs3dLogger.warn('Intersection: Max iterations in path tracing.', pathStartNode.id, currentNode.id);
                currentPathCoords = [];
                break;
            }
            if (currentNode.processedInPath && currentNode !== pathStartNode) {
                cs3dLogger.warn('Intersection: Path processing loop detected, discarding path segment.', pathStartNode.id, currentNode.id);
                currentPathCoords = [];
                break;
            }
            currentNode.processedInPath = true;
            currentNode.visited = true;
            if (currentPathCoords.length === 0 ||
                !pointsAreEqual(currentPathCoords[currentPathCoords.length - 1], currentNode.coordinates)) {
                currentPathCoords.push([...currentNode.coordinates]);
            }
            let switchedList = false;
            if (currentNode.isIntersection && currentNode.partnerNode) {
                if (onMainList) {
                    currentNode = currentNode.partnerNode;
                    onMainList = false;
                    switchedList = true;
                }
                else {
                    currentNode = currentNode.partnerNode;
                    onMainList = true;
                    switchedList = true;
                }
            }
            if (!switchedList) {
                currentNode = currentNode.next;
            }
            else {
                currentNode = currentNode.next;
            }
        } while (currentNode !== pathStartNode ||
            (onMainList && currentNode.originalPolyIndex !== 0) ||
            (!onMainList && currentNode.originalPolyIndex !== 1));
        if (safetyBreak > maxIter || currentPathCoords.length === 0) {
        }
        else if (currentPathCoords.length > 0 &&
            pointsAreEqual(currentPathCoords[0], currentPathCoords[currentPathCoords.length - 1])) {
            currentPathCoords.pop();
        }
        if (currentPathCoords.length >= 3) {
            const resultArea = getSignedArea(currentPathCoords);
            if (mainArea > 0 && resultArea < 0) {
                currentPathCoords.reverse();
            }
            else if (mainArea < 0 && resultArea > 0) {
                currentPathCoords.reverse();
            }
            resultPolygons.push(currentPathCoords.map((p) => [...p]));
        }
    }
    return resultPolygons;
}


},
94018(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

const pointCanProjectOnLine = (p, p1, p2, proximity) => {
    const p1p = [p[0] - p1[0], p[1] - p1[1]];
    const p1p2 = [p2[0] - p1[0], p2[1] - p1[1]];
    const dot = p1p[0] * p1p2[0] + p1p[1] * p1p2[1];
    if (dot < 0) {
        return false;
    }
    const p1p2Mag = Math.sqrt(p1p2[0] * p1p2[0] + p1p2[1] * p1p2[1]);
    if (p1p2Mag === 0) {
        return false;
    }
    const projectionVectorMag = dot / p1p2Mag;
    const p1p2UnitVector = [p1p2[0] / p1p2Mag, p1p2[1] / p1p2Mag];
    const projectionVector = [
        p1p2UnitVector[0] * projectionVectorMag,
        p1p2UnitVector[1] * projectionVectorMag,
    ];
    const projectionPoint = [
        p1[0] + projectionVector[0],
        p1[1] + projectionVector[1],
    ];
    const distance = gl_matrix__rspack_import_0.vec2.distance(p, projectionPoint);
    if (distance > proximity) {
        return false;
    }
    if (gl_matrix__rspack_import_0.vec2.distance(p1, projectionPoint) > gl_matrix__rspack_import_0.vec2.distance(p1, p2)) {
        return false;
    }
    return true;
};
/* export default */ __webpack_exports__.A = (pointCanProjectOnLine);


},
41177(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

const pointsAreWithinCloseContourProximity = (p1, p2, closeContourProximity) => {
    return gl_matrix__rspack_import_0.vec2.dist(p1, p2) < closeContourProximity;
};
/* export default */ __webpack_exports__.A = (pointsAreWithinCloseContourProximity);


},
99047(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var gl_matrix__rspack_import_1 = __webpack_require__(50341);


const EPSILON = 1e-7;
function vec2CrossZ(a, b) {
    return a[0] * b[1] - a[1] * b[0];
}
function pointsAreEqual(p1, p2) {
    return utilities.isEqual(p1, p2, EPSILON);
}
function robustSegmentIntersection(p1, p2, q1, q2) {
    const r = vec2.subtract(vec2.create(), p2, p1);
    const s = vec2.subtract(vec2.create(), q2, q1);
    const rxs = vec2CrossZ(r, s);
    const qmp = vec2.subtract(vec2.create(), q1, p1);
    const qmpxr = vec2CrossZ(qmp, r);
    if (Math.abs(rxs) < EPSILON) {
        if (Math.abs(qmpxr) < EPSILON) {
            const rDotR = vec2.dot(r, r);
            const sDotS = vec2.dot(s, s);
            if (rDotR < EPSILON || sDotS < EPSILON) {
                if (pointsAreEqual(p1, q1) || pointsAreEqual(p1, q2)) {
                    return p1;
                }
                if (pointsAreEqual(p2, q1) || pointsAreEqual(p2, q2)) {
                    return p2;
                }
                return null;
            }
            const t0 = vec2.dot(vec2.subtract(vec2.create(), q1, p1), r) / rDotR;
            const t1 = vec2.dot(vec2.subtract(vec2.create(), q2, p1), r) / rDotR;
            const u0 = vec2.dot(vec2.subtract(vec2.create(), p1, q1), s) / sDotS;
            const u1 = vec2.dot(vec2.subtract(vec2.create(), p2, q1), s) / sDotS;
            const isInRange = (t) => t >= -EPSILON && t <= 1 + EPSILON;
            if (isInRange(t0)) {
                const projectedPoint = vec2.scaleAndAdd(vec2.create(), p1, r, t0);
                if (pointsAreEqual(q1, projectedPoint)) {
                    return q1;
                }
            }
            if (isInRange(t1)) {
                const projectedPoint = vec2.scaleAndAdd(vec2.create(), p1, r, t1);
                if (pointsAreEqual(q2, projectedPoint)) {
                    return q2;
                }
            }
            if (isInRange(u0)) {
                const projectedPoint = vec2.scaleAndAdd(vec2.create(), q1, s, u0);
                if (pointsAreEqual(p1, projectedPoint)) {
                    return p1;
                }
            }
            if (isInRange(u1)) {
                const projectedPoint = vec2.scaleAndAdd(vec2.create(), q1, s, u1);
                if (pointsAreEqual(p2, projectedPoint)) {
                    return p2;
                }
            }
        }
        return null;
    }
    const t = vec2CrossZ(qmp, s) / rxs;
    const u = qmpxr / rxs;
    if (t >= -EPSILON && t <= 1 + EPSILON && u >= -EPSILON && u <= 1 + EPSILON) {
        return [p1[0] + t * r[0], p1[1] + t * r[1]];
    }
    return null;
}
var PolylineNodeType;
(function (PolylineNodeType) {
    PolylineNodeType[PolylineNodeType["Vertex"] = 0] = "Vertex";
    PolylineNodeType[PolylineNodeType["Intersection"] = 1] = "Intersection";
})(PolylineNodeType || (PolylineNodeType = {}));
var IntersectionDirection;
(function (IntersectionDirection) {
    IntersectionDirection[IntersectionDirection["Entering"] = 0] = "Entering";
    IntersectionDirection[IntersectionDirection["Exiting"] = 1] = "Exiting";
    IntersectionDirection[IntersectionDirection["Unknown"] = 2] = "Unknown";
})(IntersectionDirection || (IntersectionDirection = {}));


},
985(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _getSignedArea_js__rspack_import_1 = __webpack_require__(80713);
/* import */ var _robustSegmentIntersection_js__rspack_import_2 = __webpack_require__(99047);
/* import */ var _containsPoint_js__rspack_import_3 = __webpack_require__(45393);
/* import */ var _arePolylinesIdentical_js__rspack_import_4 = __webpack_require__(62290);
/* import */ var _cornerstonejs_core__rspack_import_5 = __webpack_require__(62721);






const cs3dLogger = _cornerstonejs_core__rspack_import_5.utilities.logger.toolsLog.getLogger('utilities.math.polyline.subtractPolylines');
function subtractPolylines(targetPolylineCoords, sourcePolylineCoordsInput) {
    if (targetPolylineCoords.length < 3) {
        return [];
    }
    if (sourcePolylineCoordsInput.length < 3) {
        return [targetPolylineCoords.slice()];
    }
    const sourcePolylineCoords = sourcePolylineCoordsInput.slice();
    if (arePolylinesIdentical(targetPolylineCoords, sourcePolylineCoordsInput)) {
        return [];
    }
    const targetArea = getSignedArea(targetPolylineCoords);
    const sourceArea = getSignedArea(sourcePolylineCoords);
    if (Math.sign(targetArea) === Math.sign(sourceArea) &&
        Math.abs(sourceArea) > EPSILON) {
        sourcePolylineCoords.reverse();
    }
    const intersections = [];
    for (let i = 0; i < targetPolylineCoords.length; i++) {
        const p1 = targetPolylineCoords[i];
        const p2 = targetPolylineCoords[(i + 1) % targetPolylineCoords.length];
        for (let j = 0; j < sourcePolylineCoords.length; j++) {
            const q1 = sourcePolylineCoords[j];
            const q2 = sourcePolylineCoords[(j + 1) % sourcePolylineCoords.length];
            const intersectPt = robustSegmentIntersection(p1, p2, q1, q2);
            if (intersectPt) {
                const lenP = Math.sqrt(vec2.squaredDistance(p1, p2));
                const lenQ = Math.sqrt(vec2.squaredDistance(q1, q2));
                intersections.push({
                    coord: intersectPt,
                    seg1Idx: i,
                    seg2Idx: j,
                    alpha1: lenP < EPSILON
                        ? 0
                        : Math.sqrt(vec2.squaredDistance(p1, intersectPt)) / lenP,
                    alpha2: lenQ < EPSILON
                        ? 0
                        : Math.sqrt(vec2.squaredDistance(q1, intersectPt)) / lenQ,
                });
            }
        }
    }
    const buildAugmentedList = (polyCoords, polyIndex, allIntersections) => {
        const augmentedList = [];
        let nodeIdCounter = 0;
        for (let i = 0; i < polyCoords.length; i++) {
            const p1 = polyCoords[i];
            augmentedList.push({
                id: `${polyIndex}_v${nodeIdCounter++}`,
                coordinates: p1,
                type: PolylineNodeType.Vertex,
                originalPolyIndex: polyIndex,
                originalVertexIndex: i,
                next: null,
                prev: null,
                isIntersection: false,
                visited: false,
            });
            const segmentIntersections = allIntersections
                .filter((isect) => (polyIndex === 0 ? isect.seg1Idx : isect.seg2Idx) === i)
                .sort((a, b) => (polyIndex === 0 ? a.alpha1 : a.alpha2) -
                (polyIndex === 0 ? b.alpha1 : b.alpha2));
            for (const isect of segmentIntersections) {
                if (augmentedList.length > 0 &&
                    pointsAreEqual(augmentedList[augmentedList.length - 1].coordinates, isect.coord)) {
                    if (!augmentedList[augmentedList.length - 1].isIntersection) {
                        augmentedList[augmentedList.length - 1].isIntersection = true;
                        augmentedList[augmentedList.length - 1].intersectionInfo = isect;
                        augmentedList[augmentedList.length - 1].alpha =
                            polyIndex === 0 ? isect.alpha1 : isect.alpha2;
                    }
                    continue;
                }
                augmentedList.push({
                    id: `${polyIndex}_i${nodeIdCounter++}`,
                    coordinates: isect.coord,
                    type: PolylineNodeType.Intersection,
                    originalPolyIndex: polyIndex,
                    next: null,
                    prev: null,
                    isIntersection: true,
                    visited: false,
                    alpha: polyIndex === 0 ? isect.alpha1 : isect.alpha2,
                    intersectionInfo: isect,
                });
            }
        }
        const finalList = [];
        if (augmentedList.length > 0) {
            finalList.push(augmentedList[0]);
            for (let i = 1; i < augmentedList.length; i++) {
                if (!pointsAreEqual(augmentedList[i].coordinates, finalList[finalList.length - 1].coordinates)) {
                    finalList.push(augmentedList[i]);
                }
                else {
                    if (augmentedList[i].isIntersection) {
                        finalList[finalList.length - 1].isIntersection = true;
                        finalList[finalList.length - 1].intersectionInfo =
                            augmentedList[i].intersectionInfo;
                        finalList[finalList.length - 1].alpha = augmentedList[i].alpha;
                    }
                }
            }
        }
        if (finalList.length > 0) {
            for (let i = 0; i < finalList.length; i++) {
                finalList[i].next = finalList[(i + 1) % finalList.length];
                finalList[i].prev =
                    finalList[(i - 1 + finalList.length) % finalList.length];
            }
        }
        return finalList;
    };
    const targetAugmented = buildAugmentedList(targetPolylineCoords, 0, intersections);
    const sourceAugmented = buildAugmentedList(sourcePolylineCoords, 1, intersections);
    targetAugmented.forEach((tnode) => {
        if (tnode.isIntersection) {
            const tData = tnode.intersectionInfo;
            const partner = sourceAugmented.find((snode) => snode.isIntersection &&
                pointsAreEqual(snode.coordinates, tnode.coordinates) &&
                snode.intersectionInfo.seg1Idx ===
                    tData.seg1Idx &&
                snode.intersectionInfo.seg2Idx === tData.seg2Idx);
            if (partner) {
                tnode.partnerNode = partner;
                partner.partnerNode = tnode;
                const p_prev = tnode.prev.coordinates;
                const p_curr = tnode.coordinates;
                const p_next_source = partner.next.coordinates;
                const v_target_arrival = vec2.subtract(vec2.create(), p_curr, p_prev);
                const v_source_departure = vec2.subtract(vec2.create(), p_next_source, p_curr);
                const midPrevTargetSeg = [
                    (tnode.prev.coordinates[0] + tnode.coordinates[0]) / 2,
                    (tnode.prev.coordinates[1] + tnode.coordinates[1]) / 2,
                ];
                const prevSegMidpointInsideSource = containsPoint(sourcePolylineCoordsInput, midPrevTargetSeg);
                if (prevSegMidpointInsideSource) {
                    tnode.intersectionDir = IntersectionDirection.Exiting;
                }
                else {
                    tnode.intersectionDir = IntersectionDirection.Entering;
                }
            }
            else {
                tnode.isIntersection = false;
            }
        }
    });
    targetAugmented.forEach((n) => delete n.intersectionInfo);
    sourceAugmented.forEach((n) => delete n.intersectionInfo);
    const resultPolylines = [];
    for (let i = 0; i < targetAugmented.length; i++) {
        const startNode = targetAugmented[i];
        if (startNode.visited || startNode.isIntersection) {
            continue;
        }
        if (containsPoint(sourcePolylineCoordsInput, startNode.coordinates)) {
            continue;
        }
        const currentPathCoords = [];
        let currentNode = startNode;
        let onTargetList = true;
        let safetyBreak = 0;
        const maxIter = (targetAugmented.length + sourceAugmented.length) * 2;
        do {
            if (safetyBreak++ > maxIter) {
                cs3dLogger.warn('Subtraction: Max iterations reached, possible infinite loop.');
                break;
            }
            currentNode.visited = true;
            if (currentPathCoords.length === 0 ||
                !pointsAreEqual(currentPathCoords[currentPathCoords.length - 1], currentNode.coordinates)) {
                currentPathCoords.push(currentNode.coordinates);
            }
            if (currentNode.isIntersection) {
                if (onTargetList) {
                    if (currentNode.intersectionDir === IntersectionDirection.Entering &&
                        currentNode.partnerNode) {
                        currentNode = currentNode.partnerNode;
                        onTargetList = false;
                    }
                }
                else {
                    if (currentNode.partnerNode) {
                        currentNode = currentNode.partnerNode;
                        onTargetList = true;
                    }
                    else {
                        cs3dLogger.warn('Subtraction: Intersection on source without partner.');
                    }
                }
            }
            currentNode = currentNode.next;
        } while (currentNode !== startNode || !onTargetList);
        if (currentPathCoords.length >= 3) {
            if (pointsAreEqual(currentPathCoords[0], currentPathCoords[currentPathCoords.length - 1])) {
                currentPathCoords.pop();
            }
            if (currentPathCoords.length >= 3) {
                resultPolylines.push(currentPathCoords);
            }
        }
    }
    return resultPolylines;
}


},
3001(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _distanceToPoint_js__rspack_import_0 = __webpack_require__(47809);



__webpack_require__.d(__webpack_exports__, {
  distanceToPoint: () => (/* reexport safe */ _distanceToPoint_js__rspack_import_0.A)
});


},
24954(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function findClosestPoint(sourcePoints, targetPoint) {
    let minPoint = [0, 0];
    let minDistance = Number.MAX_SAFE_INTEGER;
    sourcePoints.forEach(function (sourcePoint) {
        const distance = _distanceBetween(targetPoint, sourcePoint);
        if (distance < minDistance) {
            minDistance = distance;
            minPoint = [...sourcePoint];
        }
    });
    return minPoint;
}
function _distanceBetween(p1, p2) {
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (findClosestPoint)
});


},
89340(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _findClosestPoint_js__rspack_import_0 = __webpack_require__(24954);
/* import */ var _liangBarksyClip_js__rspack_import_1 = __webpack_require__(34773);





},
5051(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

const { isEqual } = _cornerstonejs_core__rspack_import_0.utilities;
const acquisitionMapping = {
    toIJK: (ijkPrime) => ijkPrime,
    fromIJK: (ijk) => ijk,
    type: 'acquistion',
};
const jkMapping = {
    toIJK: ([j, k, i]) => [i, j, k],
    fromIJK: ([i, j, k]) => [j, k, i],
    type: 'jk',
};
const ikMapping = {
    toIJK: ([i, k, j]) => [i, j, k],
    fromIJK: ([i, j, k]) => [i, k, j],
    type: 'ik',
};
function normalizeViewportPlane(viewport, boundsIJK) {
    if (!(viewport instanceof _cornerstonejs_core__rspack_import_0.BaseVolumeViewport)) {
        return { ...acquisitionMapping, boundsIJKPrime: boundsIJK };
    }
    const { viewPlaneNormal } = viewport.getCamera();
    const mapping = (isEqual(Math.abs(viewPlaneNormal[0]), 1) && jkMapping) ||
        (isEqual(Math.abs(viewPlaneNormal[1]), 1) && ikMapping) ||
        (isEqual(Math.abs(viewPlaneNormal[2]), 1) && acquisitionMapping);
    if (!mapping) {
        return {
            toIJK: null,
            boundsIJKPrime: null,
            fromIJK: null,
            error: `Only mappings orthogonal to acquisition plane are permitted, but requested ${viewPlaneNormal}`,
        };
    }
    return { ...mapping, boundsIJKPrime: mapping.fromIJK(boundsIJK) };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (normalizeViewportPlane)
});


},
60566(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _cornerstonejs_core__rspack_import_1 = __webpack_require__(62721);


const { isEqual } = _cornerstonejs_core__rspack_import_1.utilities;
const { EPSILON } = _cornerstonejs_core__rspack_import_1.CONSTANTS;
const PARALLEL_THRESHOLD = 1 - EPSILON;
function filterAnnotationsWithinSlice(annotations, camera, spacingInNormalDirection) {
    const { viewPlaneNormal } = camera;
    const annotationsWithParallelNormals = annotations.filter((td) => {
        const { planeRestriction, referencedImageId } = td.metadata;
        let { viewPlaneNormal: annotationViewPlaneNormal } = td.metadata;
        if (planeRestriction) {
            const { inPlaneVector1, inPlaneVector2 } = planeRestriction;
            if (inPlaneVector1 &&
                !isEqual(0, gl_matrix__rspack_import_0.vec3.dot(viewPlaneNormal, inPlaneVector1))) {
                return false;
            }
            if (inPlaneVector2 &&
                !isEqual(0, gl_matrix__rspack_import_0.vec3.dot(viewPlaneNormal, inPlaneVector2))) {
                return false;
            }
            return true;
        }
        if (!td.metadata.referencedImageId &&
            !annotationViewPlaneNormal &&
            td.metadata.FrameOfReferenceUID) {
            for (const point of td.data.handles.points) {
                const vector = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), point, camera.focalPoint);
                const dotProduct = gl_matrix__rspack_import_0.vec3.dot(vector, viewPlaneNormal);
                if (!isEqual(dotProduct, 0)) {
                    return false;
                }
            }
            td.metadata.viewPlaneNormal = viewPlaneNormal;
            td.metadata.cameraFocalPoint = camera.focalPoint;
            return true;
        }
        if (!annotationViewPlaneNormal && referencedImageId) {
            const { imageOrientationPatient } = _cornerstonejs_core__rspack_import_1.metaData.get('imagePlaneModule', referencedImageId);
            const rowCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(imageOrientationPatient[0], imageOrientationPatient[1], imageOrientationPatient[2]);
            const colCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(imageOrientationPatient[3], imageOrientationPatient[4], imageOrientationPatient[5]);
            annotationViewPlaneNormal = gl_matrix__rspack_import_0.vec3.create();
            gl_matrix__rspack_import_0.vec3.cross(annotationViewPlaneNormal, rowCosineVec, colCosineVec);
            td.metadata.viewPlaneNormal = annotationViewPlaneNormal;
        }
        const isParallel = Math.abs(gl_matrix__rspack_import_0.vec3.dot(viewPlaneNormal, annotationViewPlaneNormal)) >
            PARALLEL_THRESHOLD;
        return annotationViewPlaneNormal && isParallel;
    });
    if (!annotationsWithParallelNormals.length) {
        return [];
    }
    const halfSpacingInNormalDirection = spacingInNormalDirection / 2 + EPSILON;
    const { focalPoint } = camera;
    const annotationsWithinSlice = [];
    for (const annotation of annotationsWithParallelNormals) {
        const { data, metadata, isVisible } = annotation;
        if (!isVisible) {
            continue;
        }
        const point = metadata.planeRestriction?.point ||
            data.handles?.points?.[0] ||
            data.contour?.polyline[0];
        if (!point) {
            annotationsWithinSlice.push(annotation);
            continue;
        }
        const dir = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), focalPoint, point);
        const dot = Math.abs(gl_matrix__rspack_import_0.vec3.dot(dir, viewPlaneNormal));
        if (dot < halfSpacingInNormalDirection) {
            annotationsWithinSlice.push(annotation);
        }
    }
    return annotationsWithinSlice;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (filterAnnotationsWithinSlice)
});


},
31969(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

function getWorldWidthAndHeightFromCorners(viewPlaneNormal, viewUp, topLeftWorld, bottomRightWorld) {
    const viewRight = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.cross(viewRight, viewUp, viewPlaneNormal);
    const pos1 = gl_matrix__rspack_import_0.vec3.fromValues(...topLeftWorld);
    const pos2 = gl_matrix__rspack_import_0.vec3.fromValues(...bottomRightWorld);
    const diagonal = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.subtract(diagonal, pos1, pos2);
    const diagonalLength = gl_matrix__rspack_import_0.vec3.length(diagonal);
    if (diagonalLength < 0.0001) {
        return { worldWidth: 0, worldHeight: 0 };
    }
    const cosTheta = gl_matrix__rspack_import_0.vec3.dot(diagonal, viewRight) / (diagonalLength * gl_matrix__rspack_import_0.vec3.length(viewRight));
    const sinTheta = Math.sqrt(1 - cosTheta * cosTheta);
    const worldWidth = sinTheta * diagonalLength;
    const worldHeight = cosTheta * diagonalLength;
    return { worldWidth, worldHeight };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getWorldWidthAndHeightFromCorners)
});


},
52424(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _algorithms_bspline_js__rspack_import_0 = __webpack_require__(24765);

function getContinuousUniformDistributionValues(minDistributionDistance, closedInterval) {
    const result = [];
    const [intervalIni, intervalEnd] = closedInterval;
    const intervalSize = intervalEnd - intervalIni + 1;
    const intensity = Math.floor(intervalSize / minDistributionDistance);
    let x = 0;
    let continuosDistributionValue = Math.round(((intervalSize - 1) / (intensity - 1)) * x) + intervalIni;
    while (continuosDistributionValue <= intervalEnd) {
        result.push(continuosDistributionValue);
        x++;
        continuosDistributionValue =
            Math.round(((intervalSize - 1) / (intensity - 1)) * x) + intervalIni;
    }
    return result;
}
function interpolateSegmentPoints(points, iniIndex, endIndex, knotsRatioPercentage) {
    const segmentSize = endIndex - iniIndex + 1;
    const amountOfKnots = Math.floor((knotsRatioPercentage / 100) * segmentSize) ?? 1;
    const minKnotDistance = Math.floor(segmentSize / amountOfKnots) ?? 1;
    if (isNaN(segmentSize) || !segmentSize || !minKnotDistance) {
        return points;
    }
    if (segmentSize / minKnotDistance < 2) {
        return points;
    }
    const interpolationIniIndex = Math.max(0, iniIndex);
    const interpolationEndIndex = Math.min(points.length - 1, endIndex);
    const segmentPointsUnchangedBeg = points.slice(0, interpolationIniIndex);
    const segmentPointsUnchangedEnd = points.slice(interpolationEndIndex + 1, points.length);
    const knotsIndexes = getContinuousUniformDistributionValues(minKnotDistance, [
        interpolationIniIndex,
        interpolationEndIndex,
    ]);
    const interpolatedPoints = (0,_algorithms_bspline_js__rspack_import_0/* .interpolatePoints */.H)(points, knotsIndexes);
    return [
        ...segmentPointsUnchangedBeg,
        ...interpolatedPoints,
        ...segmentPointsUnchangedEnd,
    ];
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (interpolateSegmentPoints)
});


},
54442(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _boundingBox_getBoundingBoxAroundShape_js__rspack_import_1 = __webpack_require__(51063);
/* import */ var _boundingBox_extend2DBoundingBoxInViewAxis_js__rspack_import_2 = __webpack_require__(40098);



function getBoundsIJKFromRectangleAnnotations(annotations, referenceVolume, options = {}) {
    const AllBoundsIJK = [];
    annotations.forEach((annotation) => {
        const { data } = annotation;
        const { points } = data.handles;
        const { imageData, dimensions } = referenceVolume;
        let pointsToUse = points;
        if (data.cachedStats?.projectionPoints) {
            const { projectionPoints } = data.cachedStats;
            pointsToUse = [].concat(...projectionPoints);
        }
        const rectangleCornersIJK = pointsToUse.map((world) => csUtils.transformWorldToIndex(imageData, world));
        let boundsIJK = getBoundingBoxAroundShapeIJK(rectangleCornersIJK, dimensions);
        if (options.numSlicesToProject && !data.cachedStats?.projectionPoints) {
            boundsIJK = extend2DBoundingBoxInViewAxis(boundsIJK, options.numSlicesToProject);
        }
        AllBoundsIJK.push(boundsIJK);
    });
    if (AllBoundsIJK.length === 1) {
        return AllBoundsIJK[0];
    }
    const boundsIJK = AllBoundsIJK.reduce((accumulator, currentValue) => {
        return {
            iMin: Math.min(accumulator.iMin, currentValue.iMin),
            jMin: Math.min(accumulator.jMin, currentValue.jMin),
            kMin: Math.min(accumulator.kMin, currentValue.kMin),
            iMax: Math.max(accumulator.iMax, currentValue.iMax),
            jMax: Math.max(accumulator.jMax, currentValue.jMax),
            kMax: Math.max(accumulator.kMax, currentValue.kMax),
        };
    }, {
        iMin: Infinity,
        jMin: Infinity,
        kMin: Infinity,
        iMax: -Infinity,
        jMax: -Infinity,
        kMax: -Infinity,
    });
    return boundsIJK;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (getBoundsIJKFromRectangleAnnotations)));


},
62076(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_annotation_index_js__rspack_import_1 = __webpack_require__(51236);
/* import */ var _contours_interpolation_getInterpolationDataCollection_js__rspack_import_2 = __webpack_require__(9141);
/* import */ var _contours_interpolation_interpolate_js__rspack_import_3 = __webpack_require__(81321);
/* import */ var _deleteRelatedAnnotations_js__rspack_import_4 = __webpack_require__(39941);
/* import */ var _enums_ChangeTypes_js__rspack_import_5 = __webpack_require__(25999);
/* import */ var _getViewportForAnnotation_js__rspack_import_6 = __webpack_require__(56946);
/* import */ var _contourSegmentation_addContourSegmentationAnnotation_js__rspack_import_7 = __webpack_require__(36988);
var _a;









const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.segmentation.InterpolationManager.InterpolationManager');
const { uuidv4 } = _cornerstonejs_core__rspack_import_0.utilities;
const ChangeTypesForInterpolation = [
    _enums_ChangeTypes_js__rspack_import_5/* ["default"].HandlesUpdated */.A.HandlesUpdated,
    _enums_ChangeTypes_js__rspack_import_5/* ["default"].InterpolationUpdated */.A.InterpolationUpdated,
];
class InterpolationManager {
    static addTool(toolName) {
        if (!this.toolNames.includes(toolName)) {
            this.toolNames.push(toolName);
        }
    }
    static removeTool(toolName) {
        if (this.toolNames.includes(toolName)) {
            this.toolNames = this.toolNames.filter((name) => name !== toolName);
        }
    }
    static acceptAutoGenerated(annotationGroupSelector, selector = {}) {
        const { toolNames, segmentationId, segmentIndex, sliceIndex } = selector;
        for (const toolName of toolNames || _a.toolNames) {
            const annotations = _stateManagement_annotation_index_js__rspack_import_1.state.getAnnotations(toolName, annotationGroupSelector);
            if (!annotations?.length) {
                continue;
            }
            for (const annotation of annotations) {
                const { interpolationUID, data, autoGenerated, metadata } = annotation;
                if (interpolationUID) {
                    annotation.interpolationCompleted = true;
                }
                if (!autoGenerated) {
                    continue;
                }
                if (segmentIndex && segmentIndex !== data.segmentation.segmentIndex) {
                    continue;
                }
                if (sliceIndex !== undefined &&
                    metadata &&
                    sliceIndex !== metadata.sliceIndex) {
                    continue;
                }
                if (segmentationId &&
                    segmentationId !== data.segmentation.segmentationId) {
                    continue;
                }
                (0,_contourSegmentation_addContourSegmentationAnnotation_js__rspack_import_7/* .addContourSegmentationAnnotation */.V)(annotation);
                annotation.autoGenerated = false;
            }
        }
    }
}
_a = InterpolationManager;
InterpolationManager.toolNames = [];
InterpolationManager.handleAnnotationCompleted = (evt) => {
    const annotation = evt.detail.annotation;
    if (!annotation?.metadata) {
        return;
    }
    const { toolName, originalToolName } = annotation.metadata;
    if (!_a.toolNames.includes(toolName) &&
        !_a.toolNames.includes(originalToolName)) {
        return;
    }
    const viewport = (0,_getViewportForAnnotation_js__rspack_import_6/* ["default"] */.A)(annotation);
    if (!viewport) {
        cs3dLogger.warn('Unable to find viewport for', annotation);
        return;
    }
    const sliceData = getSliceData(viewport);
    const viewportData = {
        viewport,
        sliceData,
        annotation,
        interpolationUID: annotation.interpolationUID,
    };
    const hasInterpolationUID = !!annotation.interpolationUID;
    annotation.autoGenerated = false;
    if (hasInterpolationUID) {
        (0,_deleteRelatedAnnotations_js__rspack_import_4/* ["default"] */.A)(viewportData);
        (0,_contours_interpolation_interpolate_js__rspack_import_3/* ["default"] */.A)(viewportData);
        return;
    }
    const filterData = [
        {
            key: 'segmentIndex',
            value: annotation.data.segmentation.segmentIndex,
            parentKey: (annotation) => annotation.data.segmentation,
        },
        {
            key: 'viewPlaneNormal',
            value: annotation.metadata.viewPlaneNormal,
            parentKey: (annotation) => annotation.metadata,
        },
        {
            key: 'viewUp',
            value: annotation.metadata.viewUp,
            parentKey: (annotation) => annotation.metadata,
        },
    ];
    let interpolationAnnotations = (0,_contours_interpolation_getInterpolationDataCollection_js__rspack_import_2/* ["default"] */.A)(viewportData, filterData);
    const { sliceIndex } = annotation.metadata;
    const skipUIDs = new Set();
    interpolationAnnotations.forEach((interpolationAnnotation) => {
        if (interpolationAnnotation.interpolationCompleted ||
            interpolationAnnotation.metadata.sliceIndex === sliceIndex) {
            const { interpolationUID } = interpolationAnnotation;
            skipUIDs.add(interpolationUID);
        }
    });
    interpolationAnnotations = interpolationAnnotations.filter((interpolationAnnotation) => !skipUIDs.has(interpolationAnnotation.interpolationUID));
    annotation.interpolationUID =
        interpolationAnnotations[0]?.interpolationUID || uuidv4();
    viewportData.interpolationUID = annotation.interpolationUID;
    (0,_contours_interpolation_interpolate_js__rspack_import_3/* ["default"] */.A)(viewportData);
};
InterpolationManager.handleAnnotationUpdate = (evt) => {
    const annotation = evt.detail.annotation;
    const { changeType = _enums_ChangeTypes_js__rspack_import_5/* ["default"].HandlesUpdated */.A.HandlesUpdated } = evt.detail;
    if (!annotation?.metadata) {
        return;
    }
    const { toolName, originalToolName } = annotation.metadata;
    if ((!_a.toolNames.includes(toolName) &&
        !_a.toolNames.includes(originalToolName)) ||
        !ChangeTypesForInterpolation.includes(changeType)) {
        return;
    }
    const viewport = (0,_getViewportForAnnotation_js__rspack_import_6/* ["default"] */.A)(annotation);
    if (!viewport) {
        cs3dLogger.warn('Unable to find matching viewport for annotation interpolation', annotation);
        return;
    }
    if (annotation.autoGenerated) {
        (0,_contourSegmentation_addContourSegmentationAnnotation_js__rspack_import_7/* .addContourSegmentationAnnotation */.V)(annotation);
        annotation.autoGenerated = false;
    }
    const sliceData = getSliceData(viewport);
    const viewportData = {
        viewport,
        sliceData,
        annotation,
        interpolationUID: annotation.interpolationUID,
        isInterpolationUpdate: changeType === _enums_ChangeTypes_js__rspack_import_5/* ["default"].InterpolationUpdated */.A.InterpolationUpdated,
    };
    (0,_contours_interpolation_interpolate_js__rspack_import_3/* ["default"] */.A)(viewportData);
};
InterpolationManager.handleAnnotationDelete = (evt) => {
    const annotation = evt.detail.annotation;
    if (!annotation?.metadata) {
        return;
    }
    const { toolName } = annotation.metadata;
    if (!_a.toolNames.includes(toolName) || annotation.autoGenerated) {
        return;
    }
    const viewport = (0,_getViewportForAnnotation_js__rspack_import_6/* ["default"] */.A)(annotation);
    if (!viewport) {
        cs3dLogger.warn("No viewport, can't delete interpolated results", annotation);
        return;
    }
    const sliceData = getSliceData(viewport);
    const viewportData = {
        viewport,
        sliceData,
        annotation,
        interpolationUID: annotation.interpolationUID,
    };
    annotation.autoGenerated = false;
    (0,_deleteRelatedAnnotations_js__rspack_import_4/* ["default"] */.A)(viewportData);
};
/* export default */ __webpack_exports__.A = (InterpolationManager);
function getSliceData(viewport) {
    const sliceData = {
        numberOfSlices: viewport.getNumberOfSlices(),
        imageIndex: viewport.getCurrentImageIdIndex(),
    };
    return sliceData;
}


},
9430(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _store_ToolGroupManager_index_js__rspack_import_0 = __webpack_require__(91893);
/* import */ var _triggerAnnotationRenderForViewportIds_js__rspack_import_1 = __webpack_require__(74128);
/* import */ var _getBrushToolInstances_js__rspack_import_2 = __webpack_require__(7373);



function setBrushSizeForToolGroup(toolGroupId, brushSize, toolName) {
    const toolGroup = getToolGroup(toolGroupId);
    if (toolGroup === undefined) {
        return;
    }
    const brushBasedToolInstances = getBrushToolInstances(toolGroupId, toolName);
    brushBasedToolInstances.forEach((tool) => {
        const minRadius = tool.configuration.minRadius;
        const maxRadius = tool.configuration.maxRadius;
        let newBrushSize = minRadius ? Math.max(brushSize, minRadius) : brushSize;
        newBrushSize = maxRadius ? Math.min(newBrushSize, maxRadius) : newBrushSize;
        tool.configuration.brushSize = newBrushSize;
        tool.invalidateBrushCursor();
    });
    const viewportIds = toolGroup.getViewportIds();
    triggerAnnotationRenderForViewportIds(viewportIds);
}
function getBrushSizeForToolGroup(toolGroupId, toolName) {
    const toolGroup = getToolGroup(toolGroupId);
    if (toolGroup === undefined) {
        return;
    }
    const toolInstances = toolGroup._toolInstances;
    if (!Object.keys(toolInstances).length) {
        return;
    }
    const brushBasedToolInstances = getBrushToolInstances(toolGroupId, toolName);
    const brushToolInstance = brushBasedToolInstances[0];
    if (!brushToolInstance) {
        return;
    }
    return brushToolInstance.configuration.brushSize;
}


},
21172(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _store_ToolGroupManager_index_js__rspack_import_0 = __webpack_require__(91893);
/* import */ var _triggerAnnotationRenderForViewportIds_js__rspack_import_1 = __webpack_require__(74128);
/* import */ var _getBrushToolInstances_js__rspack_import_2 = __webpack_require__(7373);



function setBrushThresholdForToolGroup(toolGroupId, threshold) {
    const toolGroup = getToolGroup(toolGroupId);
    if (toolGroup === undefined) {
        return;
    }
    const brushBasedToolInstances = getBrushToolInstances(toolGroupId);
    brushBasedToolInstances.forEach((tool) => {
        const activeStrategy = tool.configuration.activeStrategy;
        if (!activeStrategy.toLowerCase().includes('threshold')) {
            return;
        }
        tool.configuration = {
            ...tool.configuration,
            threshold: {
                ...tool.configuration.threshold,
                ...threshold,
            },
        };
    });
    const viewportsInfo = toolGroup.getViewportsInfo();
    if (!viewportsInfo.length) {
        return;
    }
    const viewportIds = toolGroup.getViewportIds();
    triggerAnnotationRenderForViewportIds(viewportIds);
}
function getBrushThresholdForToolGroup(toolGroupId) {
    const toolGroup = getToolGroup(toolGroupId);
    if (toolGroup === undefined) {
        return;
    }
    const toolInstances = toolGroup._toolInstances;
    if (!Object.keys(toolInstances).length) {
        return;
    }
    const brushBasedToolInstances = getBrushToolInstances(toolGroupId);
    const brushToolInstance = brushBasedToolInstances[0];
    if (!brushToolInstance) {
        return;
    }
    return brushToolInstance.configuration.threshold.range;
}


},
7851(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _utilsForWorker_js__rspack_import_1 = __webpack_require__(54605);
/* import */ var _enums_index_js__rspack_import_2 = __webpack_require__(36776);
/* import */ var _registerComputeWorker_js__rspack_import_3 = __webpack_require__(88172);
/* import */ var _createMergedLabelmapForIndex_js__rspack_import_4 = __webpack_require__(77838);
/* import */ var _stateManagement_segmentation_getSegmentation_js__rspack_import_5 = __webpack_require__(50115);
/* import */ var _getOrCreateSegmentationVolume_js__rspack_import_6 = __webpack_require__(95906);
/* import */ var _getReferenceVolumeForSegmentation_js__rspack_import_7 = __webpack_require__(63343);








async function computeMetabolicStats({ segmentationIds, segmentIndex, }) {
    registerComputeWorker();
    triggerWorkerProgress(WorkerTypes.COMPUTE_STATISTICS, 0);
    const segmentation = getSegmentation(segmentationIds[0]);
    const { imageIds: segImageIds } = segmentation.representationData
        .Labelmap;
    const isValidVolume = utilities.isValidVolume(segImageIds);
    if (!isValidVolume) {
        throw new Error('Invalid volume - TMTV cannot be calculated');
    }
    const stats = await calculateForVolume({
        segmentationIds,
        segmentIndex,
    });
    return stats;
}
async function calculateForVolume({ segmentationIds, segmentIndex }) {
    const labelmapVolumes = segmentationIds.map((id) => {
        return getOrCreateSegmentationVolume(id);
    });
    const mergedLabelmap = createMergedLabelmapForIndex(labelmapVolumes, segmentIndex);
    if (!mergedLabelmap) {
        throw new Error('Invalid volume - TMTV cannot be calculated');
    }
    const { imageData, dimensions, direction, origin, voxelManager } = mergedLabelmap;
    const spacing = imageData.getSpacing();
    const segmentationScalarData = voxelManager.getCompleteScalarDataArray();
    const segmentationInfo = {
        scalarData: segmentationScalarData,
        dimensions,
        spacing,
        origin,
        direction,
    };
    const referenceVolume = getReferenceVolumeForSegmentation(segmentationIds[0]);
    const imageInfo = {
        dimensions: referenceVolume.dimensions,
        spacing: referenceVolume.spacing,
        origin: referenceVolume.origin,
        direction: referenceVolume.direction,
        scalarData: referenceVolume.voxelManager.getCompleteScalarDataArray(),
    };
    if (imageInfo.scalarData.length === 0 ||
        segmentationInfo.scalarData.length === 0) {
        return {
            [segmentIndex]: {
                name: 'TMTV',
                value: 0,
            },
        };
    }
    const stats = await getWebWorkerManager().executeTask('compute', 'computeMetabolicStats', {
        segmentationInfo,
        imageInfo,
    });
    triggerWorkerProgress(WorkerTypes.COMPUTE_STATISTICS, 100);
    return stats;
}



},
94684(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _contours_index_js__rspack_import_0 = __webpack_require__(96854);
/* import */ var _findLargestBidirectional_js__rspack_import_1 = __webpack_require__(73031);
/* import */ var _getOrCreateSegmentationVolume_js__rspack_import_2 = __webpack_require__(95906);



async function contourAndFindLargestBidirectional(segmentation) {
    const contours = await generateContourSetsFromLabelmap({
        segmentations: segmentation,
    });
    if (!contours?.length || !contours[0].sliceContours.length) {
        return;
    }
    const { segments = [
        null,
        { label: 'Unspecified', color: null, containedSegmentIndices: null },
    ], } = segmentation;
    const vol = getOrCreateSegmentationVolume(segmentation.segmentationId);
    if (!vol) {
        return;
    }
    const segmentIndex = segments.findIndex((it) => !!it);
    if (segmentIndex === -1) {
        return;
    }
    segments[segmentIndex].segmentIndex = segmentIndex;
    return findLargestBidirectional(contours[0], vol.volumeId, segments[segmentIndex]);
}


},
77234() {
function createBidirectionalToolData(bidirectionalData, viewport) {
    const { majorAxis, minorAxis, label = '', sliceIndex } = bidirectionalData;
    const [major0, major1] = majorAxis;
    const [minor0, minor1] = minorAxis;
    const points = [major0, major1, minor0, minor1];
    const bidirectionalToolData = {
        highlighted: true,
        invalidated: true,
        metadata: {
            toolName: 'Bidirectional',
            ...viewport.getViewReference({ sliceIndex }),
        },
        data: {
            handles: {
                points,
                textBox: {
                    hasMoved: false,
                    worldPosition: [0, 0, 0],
                    worldBoundingBox: {
                        topLeft: [0, 0, 0],
                        topRight: [0, 0, 0],
                        bottomLeft: [0, 0, 0],
                        bottomRight: [0, 0, 0],
                    },
                },
                activeHandleIndex: null,
            },
            label,
            cachedStats: {},
        },
        isLocked: false,
        isVisible: true,
    };
    return bidirectionalToolData;
}


},
89725(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_segmentation_triggerSegmentationEvents_js__rspack_import_1 = __webpack_require__(11815);
/* import */ var _stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_2 = __webpack_require__(74136);



const { VoxelManager, RLEVoxelMap } = _cornerstonejs_core__rspack_import_0.utilities;
function createLabelmapMemo(segmentationId, segmentationVoxelManager) {
    return createRleMemo(segmentationId, segmentationVoxelManager);
}
function memoAsStep(memo) {
    return {
        undo: () => memo.restoreMemo(true),
        redo: () => memo.restoreMemo(false),
    };
}
function restoreMemo(isUndo) {
    const undo = isUndo !== false;
    const priorSteps = this.priorSteps ?? [];
    const postSteps = this.postSteps ?? [];
    const restoreVoxelChanges = () => {
        const { segmentationVoxelManager, undoVoxelManager, redoVoxelManager } = this;
        const useVoxelManager = undo ? undoVoxelManager : redoVoxelManager;
        if (!useVoxelManager) {
            return;
        }
        useVoxelManager.forEach(({ value, pointIJK }) => {
            segmentationVoxelManager.setAtIJKPoint(pointIJK, value);
        });
        const slices = useVoxelManager.getArrayOfModifiedSlices();
        const dimensionGroupNumber = (0,_stateManagement_segmentation_labelmapModel_dynamicLabelmapVolume_js__rspack_import_2/* .getVoxelManagerTimePoint */.Tj)(segmentationVoxelManager);
        if (dimensionGroupNumber) {
            (0,_stateManagement_segmentation_triggerSegmentationEvents_js__rspack_import_1.triggerSegmentationDataModified)(this.segmentationId, slices, undefined, {
                dimensionGroupNumber,
            });
        }
        else {
            (0,_stateManagement_segmentation_triggerSegmentationEvents_js__rspack_import_1.triggerSegmentationDataModified)(this.segmentationId, slices);
        }
    };
    if (undo) {
        for (let i = postSteps.length - 1; i >= 0; i--) {
            postSteps[i].undo();
        }
        restoreVoxelChanges();
        for (let i = priorSteps.length - 1; i >= 0; i--) {
            priorSteps[i].undo();
        }
    }
    else {
        for (const step of priorSteps) {
            step.redo();
        }
        restoreVoxelChanges();
        for (const step of postSteps) {
            step.redo();
        }
    }
}
function createRleMemo(segmentationId, segmentationVoxelManager) {
    const voxelManager = VoxelManager.createRLEHistoryVoxelManager(segmentationVoxelManager);
    const state = {
        segmentationId,
        restoreMemo,
        commitMemo,
        segmentationVoxelManager,
        voxelManager,
        id: _cornerstonejs_core__rspack_import_0.utilities.uuidv4(),
        operationType: 'labelmap',
    };
    return state;
}
function commitMemo() {
    if (this.redoVoxelManager) {
        return true;
    }
    const hasSteps = !!(this.priorSteps?.length || this.postSteps?.length);
    if (!this.voxelManager.modifiedSlices.size) {
        return hasSteps;
    }
    const { segmentationVoxelManager } = this;
    const undoVoxelManager = VoxelManager.createRLEHistoryVoxelManager(segmentationVoxelManager);
    RLEVoxelMap.copyMap(undoVoxelManager.map, this.voxelManager.map);
    for (const key of this.voxelManager.modifiedSlices.keys()) {
        undoVoxelManager.modifiedSlices.add(key);
    }
    this.undoVoxelManager = undoVoxelManager;
    const redoVoxelManager = VoxelManager.createRLEVolumeVoxelManager({
        dimensions: this.segmentationVoxelManager.dimensions,
    });
    this.redoVoxelManager = redoVoxelManager;
    undoVoxelManager.forEach(({ index, pointIJK, value }) => {
        const currentValue = segmentationVoxelManager.getAtIJKPoint(pointIJK);
        if (currentValue === value) {
            return;
        }
        redoVoxelManager.setAtIndex(index, currentValue);
    });
    return true;
}

__webpack_require__.d(__webpack_exports__, {
  createLabelmapMemo: () => (createLabelmapMemo),
  memoAsStep: () => (memoAsStep)
});


},
57044(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

async function createLabelmapVolumeForViewport(input) {
    const { viewportId, renderingEngineId, options } = input;
    let { segmentationId } = input;
    const enabledElement = getEnabledElementByIds(viewportId, renderingEngineId);
    if (!enabledElement) {
        throw new Error('element disabled');
    }
    const { viewport } = enabledElement;
    if (!(viewport instanceof VolumeViewport)) {
        throw new Error('Segmentation only supports VolumeViewport');
    }
    const { uid } = viewport.getDefaultActor();
    if (segmentationId === undefined) {
        segmentationId = `${uid}-based-segmentation-${options?.volumeId ?? csUtils.uuidv4().slice(0, 8)}`;
    }
    if (options) {
        const properties = csUtils.deepClone(options);
        await volumeLoader.createLocalVolume(segmentationId, properties);
    }
    else {
        const volumeId = viewport.getVolumeId();
        volumeLoader.createAndCacheDerivedLabelmapVolume(volumeId, {
            volumeId: segmentationId,
        });
    }
    return segmentationId;
}


},
77838(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

function createMergedLabelmapForIndex(labelmaps, segmentIndex = 1, volumeId = 'mergedLabelmap') {
    labelmaps.forEach(({ direction, dimensions, origin, spacing }) => {
        if (!csUtils.isEqual(dimensions, labelmaps[0].dimensions) ||
            !csUtils.isEqual(direction, labelmaps[0].direction) ||
            !csUtils.isEqual(spacing, labelmaps[0].spacing) ||
            !csUtils.isEqual(origin, labelmaps[0].origin)) {
            throw new Error('labelmaps must have the same size and shape');
        }
    });
    const labelmap = labelmaps[0];
    const arrayType = labelmap.voxelManager.getConstructor();
    const outputData = new arrayType(labelmap.voxelManager.getScalarDataLength());
    labelmaps.forEach((labelmap) => {
        const voxelManager = labelmap.voxelManager;
        const scalarDataLength = voxelManager.getScalarDataLength();
        for (let i = 0; i < scalarDataLength; i++) {
            if (voxelManager.getAtIndex(i) === segmentIndex) {
                outputData[i] = segmentIndex;
            }
        }
    });
    const options = {
        scalarData: outputData,
        metadata: labelmap.metadata,
        spacing: labelmap.spacing,
        origin: labelmap.origin,
        direction: labelmap.direction,
        dimensions: labelmap.dimensions,
    };
    const cachedVolume = cache.getVolume(volumeId);
    let mergedVolume;
    if (cachedVolume) {
        mergedVolume = cachedVolume;
        mergedVolume.voxelManager.setCompleteScalarDataArray(outputData);
    }
    else {
        mergedVolume = volumeLoader.createLocalVolume(volumeId, options);
    }
    return mergedVolume;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (createMergedLabelmapForIndex)));


},
63343(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_segmentation_getSegmentation_js__rspack_import_1 = __webpack_require__(50115);
/* import */ var _getOrCreateImageVolume_js__rspack_import_2 = __webpack_require__(14915);



function getReferenceVolumeForSegmentation(segmentationId) {
    const segmentation = getSegmentation(segmentationId);
    if (!segmentation) {
        return null;
    }
    let referenceImageIds;
    const labelmap = segmentation.representationData.Labelmap;
    if ('imageIds' in labelmap) {
        const { imageIds } = labelmap;
        const firstImage = cache.getImage(imageIds[0]);
        const volumeInfo = cache.getVolumeContainingImageId(firstImage.referencedImageId);
        if (volumeInfo?.volume) {
            return volumeInfo.volume;
        }
        referenceImageIds = imageIds.map((imageId) => cache.getImage(imageId).referencedImageId);
    }
    else if (labelmap.volumeId) {
        const { volumeId, referencedVolumeId } = labelmap;
        if (referencedVolumeId) {
            const refVolume = cache.getVolume(referencedVolumeId);
            if (refVolume) {
                return refVolume;
            }
        }
        const segVolume = cache.getVolume(volumeId);
        if (segVolume) {
            referenceImageIds = segVolume.imageIds.map((imageId) => cache.getImage(imageId).referencedImageId);
        }
    }
    return getOrCreateImageVolume(referenceImageIds);
}


},
20341(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(36776);
/* import */ var _registerComputeWorker_js__rspack_import_2 = __webpack_require__(88172);
/* import */ var _utilsForWorker_js__rspack_import_3 = __webpack_require__(54605);




async function getSegmentLargestBidirectional({ segmentationId, segmentIndices, mode = 'individual', }) {
    registerComputeWorker();
    triggerWorkerProgress(WorkerTypes.COMPUTE_LARGEST_BIDIRECTIONAL, 0);
    const segData = getSegmentationDataForWorker(segmentationId, segmentIndices);
    if (!segData) {
        return;
    }
    const { operationData, segImageIds, reconstructableVolume, indices } = segData;
    const bidirectionalData = reconstructableVolume
        ? await calculateVolumeBidirectional({
            operationData,
            indices,
            mode,
        })
        : await calculateStackBidirectional({
            segImageIds,
            indices,
            mode,
        });
    triggerWorkerProgress(WorkerTypes.COMPUTE_LARGEST_BIDIRECTIONAL, 100);
    return bidirectionalData;
}
async function calculateVolumeBidirectional({ operationData, indices, mode }) {
    const strategyData = prepareVolumeStrategyDataForWorker(operationData);
    const { segmentationVoxelManager, segmentationImageData } = strategyData;
    const segmentationScalarData = segmentationVoxelManager.getCompleteScalarDataArray();
    const segmentationInfo = {
        scalarData: segmentationScalarData,
        dimensions: segmentationImageData.getDimensions(),
        spacing: segmentationImageData.getSpacing(),
        origin: segmentationImageData.getOrigin(),
        direction: segmentationImageData.getDirection(),
    };
    const bidirectionalData = await getWebWorkerManager().executeTask('compute', 'getSegmentLargestBidirectionalInternal', {
        segmentationInfo,
        indices,
        mode,
    });
    return bidirectionalData;
}
async function calculateStackBidirectional({ segImageIds, indices, mode }) {
    const { segmentationInfo } = prepareStackDataForWorker(segImageIds);
    const bidirectionalData = await getWebWorkerManager().executeTask('compute', 'getSegmentLargestBidirectionalInternal', {
        segmentationInfo,
        indices,
        mode,
        isStack: true,
    });
    return bidirectionalData;
}


},
75267(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _stateManagement_annotation_index_js__rspack_import_0 = __webpack_require__(51236);
/* import */ var _tools_segmentation_RectangleROIStartEndThresholdTool_js__rspack_import_1 = __webpack_require__(61191);
/* import */ var _tools_segmentation_RectangleROIThresholdTool_js__rspack_import_2 = __webpack_require__(80336);
/* import */ var _thresholdVolumeByRange_js__rspack_import_3 = __webpack_require__(72966);
/* import */ var _rectangleROITool_getBoundsIJKFromRectangleAnnotations_js__rspack_import_4 = __webpack_require__(54442);





function rectangleROIThresholdVolumeByRange(annotationUIDs, segmentationVolume, thresholdVolumeInformation, options) {
    const annotations = annotationUIDs.map((annotationUID) => {
        return state.getAnnotation(annotationUID);
    });
    _validateAnnotations(annotations);
    let boundsIJK;
    for (let i = 0; i < thresholdVolumeInformation.length; i++) {
        const volumeSize = thresholdVolumeInformation[i].volume.voxelManager.getScalarDataLength();
        if (volumeSize === segmentationVolume.voxelManager.getScalarDataLength() ||
            i === 0) {
            boundsIJK = getBoundsIJKFromRectangleAnnotations(annotations, thresholdVolumeInformation[i].volume, options);
        }
    }
    const outputSegmentationVolume = thresholdVolumeByRange(segmentationVolume, thresholdVolumeInformation, { ...options, boundsIJK, segmentationId: options.segmentationId });
    outputSegmentationVolume.modified();
    return outputSegmentationVolume;
}
function _validateAnnotations(annotations) {
    const validToolNames = [
        RectangleROIThresholdTool.toolName,
        RectangleROIStartEndThresholdTool.toolName,
    ];
    for (const annotation of annotations) {
        const name = annotation.metadata.toolName;
        if (!validToolNames.includes(name)) {
            throw new Error('rectangleROIThresholdVolumeByRange only supports RectangleROIThreshold and RectangleROIStartEndThreshold annotations');
        }
    }
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (rectangleROIThresholdVolumeByRange)));


},
66816(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);
/* import */ var _stateManagement_annotation_index_js__rspack_import_1 = __webpack_require__(51236);
/* import */ var _contourAndFindLargestBidirectional_js__rspack_import_2 = __webpack_require__(94684);
/* import */ var _createBidirectionalToolData_js__rspack_import_3 = __webpack_require__(77234);
/* import */ var _tools_annotation_BidirectionalTool_js__rspack_import_4 = __webpack_require__(26832);
/* import */ var _stateManagement_segmentation_getSegmentations_js__rspack_import_5 = __webpack_require__(39046);
/* import */ var _stateManagement_segmentation_getActiveSegmentIndex_js__rspack_import_6 = __webpack_require__(72676);








const cs3dLogger = _cornerstonejs_core__rspack_import_0.utilities.logger.toolsLog.getLogger('utilities.segmentation.segmentContourAction');
async function segmentContourAction(element, configuration) {
    cs3dLogger.warn('Deprecation Alert: There is a new getSegmentLargestBidirectional function that handles volume, stack and individual segment cases properly. This function is deprecated and will be removed in a future version.');
    const { data: configurationData } = configuration;
    const enabledElement = getEnabledElement(element);
    const segment = (configurationData.getSegment || defaultGetSegment)(enabledElement, configurationData);
    if (!segment) {
        return;
    }
    const FrameOfReferenceUID = enabledElement.viewport.getFrameOfReferenceUID();
    const segmentationsList = getSegmentations();
    const { segmentIndex, segmentationId } = segment;
    const bidirectionals = annotationState.getAnnotations(this.toolName || BidirectionalTool.toolName, FrameOfReferenceUID);
    let hasExistingActiveSegment = false;
    const existingLargestBidirectionals = bidirectionals.filter((existingBidirectionalItem) => {
        const segment = existingBidirectionalItem.data.segment;
        if (!segment) {
            return false;
        }
        if (segment.segmentationId === segmentationId &&
            segment.segmentIndex === segmentIndex) {
            hasExistingActiveSegment = true;
            existingBidirectionalItem.data.segment = segment;
        }
        return true;
    });
    if (!hasExistingActiveSegment) {
        existingLargestBidirectionals.push({
            data: { segment },
        });
    }
    let newBidirectional;
    existingLargestBidirectionals.forEach(async (existingLargestBidirectional) => {
        const segments = [];
        const updateSegment = existingLargestBidirectional.data
            .segment;
        const { segmentIndex, segmentationId } = updateSegment;
        segments[segmentIndex] = updateSegment;
        annotationState.removeAnnotation(existingLargestBidirectional.annotationUID);
        const bidirectionalData = await contourAndFindLargestBidirectional({
            ...segmentationsList.find((segmentation) => segmentation.segmentationId === segmentationId),
            segments,
        });
        if (!bidirectionalData) {
            return;
        }
        const bidirectionalToolData = createBidirectionalToolData(bidirectionalData, enabledElement.viewport);
        bidirectionalToolData.annotationUID =
            existingLargestBidirectional.annotationUID;
        bidirectionalToolData.data.segment = updateSegment;
        const annotationUID = annotationState.addAnnotation(bidirectionalToolData, FrameOfReferenceUID);
        if (updateSegment.segmentIndex === segment.segmentIndex &&
            updateSegment.segmentationId === segment.segmentationId) {
            newBidirectional = bidirectionalData;
            const { style } = segment;
            if (style) {
                annotationConfig.style.setAnnotationStyles(annotationUID, style);
            }
        }
    });
    if (newBidirectional) {
        const { sliceIndex } = newBidirectional;
        const imageIds = enabledElement.viewport.getImageIds();
        utilities.jumpToSlice(element, {
            imageIndex: imageIds.length - 1 - sliceIndex,
        });
        enabledElement.viewport.render();
    }
    else {
        cs3dLogger.warn('No bidirectional found');
    }
    return newBidirectional;
}
function defaultGetSegment(enabledElement, configuration) {
    const segmentationsList = getSegmentations();
    if (!segmentationsList.length) {
        return;
    }
    const segmentationId = configuration.segmentationId || segmentationsList[0].segmentationId;
    const segmentIndex = configuration.segmentIndex ?? getActiveSegmentIndex(segmentationId);
    if (!segmentIndex) {
        return;
    }
    const segmentData = configuration.segmentData?.get(segmentIndex);
    return {
        label: `Segment ${segmentIndex}`,
        segmentIndex,
        segmentationId,
        ...segmentData,
    };
}


},
65866(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _stateManagement_segmentation_triggerSegmentationEvents_js__rspack_import_0 = __webpack_require__(11815);
/* import */ var _utilities_js__rspack_import_1 = __webpack_require__(57055);


function thresholdSegmentationByRange(segmentationVolume, segmentationIndex, thresholdVolumeInformation, overlapType, segmentationId) {
    if (!segmentationId) {
        throw new Error('Segmentation ID is required to be passed inside thresholdSegmentationByRange');
    }
    const { baseVolumeIdx, volumeInfoList } = processVolumes(segmentationVolume, thresholdVolumeInformation);
    const { voxelManager } = volumeInfoList[baseVolumeIdx];
    const refVoxelManager = voxelManager;
    const scalarDataLength = segmentationVolume.voxelManager.getScalarDataLength();
    const segVoxelManager = segmentationVolume.voxelManager;
    volumeInfoList.forEach((volumeInfo) => {
        const { volumeSize } = volumeInfo;
        if (volumeSize === scalarDataLength) {
            _handleSameSizeVolume(segVoxelManager, refVoxelManager, segmentationIndex, volumeInfo);
        }
        else {
            _handleDifferentSizeVolume(segVoxelManager, refVoxelManager, segmentationIndex, volumeInfo, volumeInfoList, baseVolumeIdx, overlapType);
        }
    });
    triggerSegmentationDataModified(segmentationId);
    return segmentationVolume;
}
function _handleDifferentSizeVolume(segVoxelManager, refVoxelManager, segmentationIndex, volumeInfo, volumeInfoList, baseVolumeIdx, overlapType) {
    const { imageData, lower, upper, dimensions } = volumeInfo;
    let total, overlaps, range;
    const segScalarDataLength = segVoxelManager.getScalarDataLength();
    for (let i = 0; i < segScalarDataLength; i++) {
        if (segScalarDataLength.getAtIndex(i) === segmentationIndex) {
            const overlapBounds = getVoxelOverlap(imageData, dimensions, volumeInfoList[baseVolumeIdx].spacing, volumeInfoList[baseVolumeIdx].imageData.getPoint(i));
            const callbackOverlap = ({ value }) => {
                total = total + 1;
                if (value >= range.lower && value <= range.upper) {
                    overlaps = overlaps + 1;
                }
            };
            total = 0;
            overlaps = 0;
            range = { lower, upper };
            let overlapTest = false;
            segVoxelManager.forEach(callbackOverlap, {
                imageData,
                boundsIJK: overlapBounds,
            });
            overlapTest = overlapType === 0 ? overlaps > 0 : overlaps === total;
            segVoxelManager.setAtIndex(i, overlapTest ? segmentationIndex : 0);
        }
    }
    return { total, range, overlaps };
}
function _handleSameSizeVolume(segVoxelManager, refVoxelManager, segmentationIndex, volumeInfo) {
    const { lower, upper } = volumeInfo;
    const scalarDataLength = segVoxelManager.getScalarDataLength();
    for (let i = 0; i < scalarDataLength; i++) {
        if (segVoxelManager.getAtIndex[i] === segmentationIndex) {
            const value = refVoxelManager.getAtIndex(i);
            segVoxelManager.setAtIndex(i, value >= lower && value <= upper ? segmentationIndex : 0);
        }
    }
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (thresholdSegmentationByRange)));


},
72966(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _stateManagement_segmentation_triggerSegmentationEvents_js__rspack_import_0 = __webpack_require__(11815);
/* import */ var _utilities_js__rspack_import_1 = __webpack_require__(57055);


function thresholdVolumeByRange(segmentationVolume, thresholdVolumeInformation, options) {
    const { imageData: segmentationImageData } = segmentationVolume;
    const { overwrite, boundsIJK, segmentationId } = options;
    if (!segmentationId) {
        throw new Error('Segmentation ID is required to be passed inside thresholdVolumeByRange as options');
    }
    const overlapType = options?.overlapType || 0;
    const segVoxelManager = segmentationVolume.voxelManager;
    const scalarDataLength = segmentationVolume.voxelManager.getScalarDataLength();
    if (overwrite) {
        for (let i = 0; i < scalarDataLength; i++) {
            segVoxelManager.setAtIndex(i, 0);
        }
    }
    const { baseVolumeIdx, volumeInfoList } = processVolumes(segmentationVolume, thresholdVolumeInformation);
    let overlaps, total, range;
    const testOverlapRange = (volumeInfo, voxelSpacing, voxelCenter) => {
        const callbackOverlap = ({ value }) => {
            total = total + 1;
            if (value >= range.lower && value <= range.upper) {
                overlaps = overlaps + 1;
            }
        };
        const { imageData, dimensions, lower, upper } = volumeInfo;
        const overlapBounds = getVoxelOverlap(imageData, dimensions, voxelSpacing, voxelCenter);
        total = 0;
        overlaps = 0;
        range = { lower, upper };
        let overlapTest = false;
        const { voxelManager } = imageData.get('voxelManager');
        voxelManager.forEach(callbackOverlap, {
            imageData,
            boundsIJK: overlapBounds,
        });
        if (overlapType === 0) {
            overlapTest = overlaps > 0;
        }
        else if (overlapType == 1) {
            overlapTest = overlaps === total;
        }
        return overlapTest;
    };
    const testRange = (volumeInfo, pointIJK) => {
        const { imageData, lower, upper } = volumeInfo;
        const voxelManager = imageData.get('voxelManager').voxelManager;
        const offset = voxelManager.toIndex(pointIJK);
        const value = voxelManager.getAtIndex(offset);
        if (value <= lower || value >= upper) {
            return false;
        }
        else {
            return true;
        }
    };
    const callback = ({ index, pointIJK, pointLPS }) => {
        let insert = volumeInfoList.length > 0;
        for (let i = 0; i < volumeInfoList.length; i++) {
            if (volumeInfoList[i].volumeSize === scalarDataLength) {
                insert = testRange(volumeInfoList[i], pointIJK);
            }
            else {
                insert = testOverlapRange(volumeInfoList[i], volumeInfoList[baseVolumeIdx].spacing, pointLPS);
            }
            if (!insert) {
                break;
            }
        }
        if (insert) {
            segVoxelManager.setAtIndex(index, options.segmentIndex || 1);
        }
    };
    const voxelManager = segmentationVolume.voxelManager;
    voxelManager.forEach(callback, {
        imageData: segmentationImageData,
        boundsIJK,
    });
    triggerSegmentationDataModified(options.segmentationId);
    return segmentationVolume;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (thresholdVolumeByRange)));


},
36097(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

function validateRepresentationData(segmentationRepresentationData) {
    if (segmentationRepresentationData.volumeId) {
        segmentationRepresentationData =
            segmentationRepresentationData;
        const cachedVolume = cache.getVolume(segmentationRepresentationData.volumeId);
        if (!cachedVolume) {
            throw new Error(`volumeId of ${segmentationRepresentationData.volumeId} not found in cache, you should load and cache volume before adding segmentation`);
        }
    }
    else if ('imageIds' in segmentationRepresentationData) {
        segmentationRepresentationData =
            segmentationRepresentationData;
        if (!segmentationRepresentationData.imageIds) {
            throw new Error('The segmentationInput.representationData.imageIds is undefined, please provide a valid representationData.imageIds for stack data');
        }
    }
    else {
        throw new Error('The segmentationInput.representationData is undefined, please provide a valid representationData');
    }
}
function validatePublic(segmentationInput) {
    if (!segmentationInput.representation.data) {
        throw new Error('The segmentationInput.representationData.data is undefined, please provide a valid representationData.data');
    }
    const representationData = segmentationInput.representation
        .data;
    validateRepresentationData(representationData);
}
function validate(segmentationRepresentationData) {
    validateRepresentationData(segmentationRepresentationData);
}


},
58142(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function filterViewportsWithFrameOfReferenceUID(viewports, FrameOfReferenceUID) {
    const numViewports = viewports.length;
    const viewportsWithFrameOfReferenceUID = [];
    for (let vp = 0; vp < numViewports; vp++) {
        const viewport = viewports[vp];
        if (viewport.getFrameOfReferenceUID() === FrameOfReferenceUID) {
            viewportsWithFrameOfReferenceUID.push(viewport);
        }
    }
    return viewportsWithFrameOfReferenceUID;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (filterViewportsWithFrameOfReferenceUID)
});


},
55546(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _getViewportICamera_js__rspack_import_1 = __webpack_require__(40196);


function filterViewportsWithParallelNormals(viewports, referenceViewport, EPS = 0.999) {
    const referenceCamera = (0,_getViewportICamera_js__rspack_import_1/* ["default"] */.A)(referenceViewport);
    const referenceNormal = referenceCamera.viewPlaneNormal;
    if (!referenceNormal) {
        return [];
    }
    return viewports.filter((viewport) => {
        const vpCamera = (0,_getViewportICamera_js__rspack_import_1/* ["default"] */.A)(viewport);
        if (!vpCamera.viewPlaneNormal) {
            return false;
        }
        const isParallel = Math.abs(gl_matrix__rspack_import_0.vec3.dot(vpCamera.viewPlaneNormal, referenceNormal)) > EPS;
        return isParallel;
    });
}
/* export default */ __webpack_exports__.A = (filterViewportsWithParallelNormals);


},
14124(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _enums_index_js__rspack_import_0 = __webpack_require__(36776);
/* import */ var _store_ToolGroupManager_index_js__rspack_import_1 = __webpack_require__(91893);


const { Active, Passive, Enabled } = _enums_index_js__rspack_import_0.ToolModes;
function filterViewportsWithToolEnabled(viewports, toolName) {
    const numViewports = viewports.length;
    const viewportsWithToolEnabled = [];
    for (let vp = 0; vp < numViewports; vp++) {
        const viewport = viewports[vp];
        const toolGroup = (0,_store_ToolGroupManager_index_js__rspack_import_1.getToolGroupForViewport)(viewport.id, viewport.renderingEngineId);
        if (!toolGroup) {
            continue;
        }
        const hasTool = _toolGroupHasActiveEnabledOrPassiveTool(toolGroup, toolName);
        if (hasTool) {
            viewportsWithToolEnabled.push(viewport);
        }
    }
    return viewportsWithToolEnabled;
}
function _toolGroupHasActiveEnabledOrPassiveTool(toolGroup, toolName) {
    const { toolOptions } = toolGroup;
    const tool = toolOptions[toolName];
    if (!tool) {
        return false;
    }
    const toolMode = tool.mode;
    return toolMode === Active || toolMode === Passive || toolMode === Enabled;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (filterViewportsWithToolEnabled)
});


},
20325(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _version_js__rspack_import_0 = __webpack_require__(88253);
/* import */ var _utilities_index_js__rspack_import_1 = __webpack_require__(28102);
/* import */ var _utilities_logging_index_js__rspack_import_2 = __webpack_require__(68272);
/* import */ var _utilities_object_index_js__rspack_import_3 = __webpack_require__(24132);
/* import */ var _utilities_dicom_index_js__rspack_import_4 = __webpack_require__(98440);
/* import */ var _utilities_math_index_js__rspack_import_5 = __webpack_require__(99511);







__webpack_require__.d(__webpack_exports__, {
  asArray: () => (/* reexport safe */ _utilities_object_index_js__rspack_import_3.asArray),
  asArrayFirst: () => (/* reexport safe */ _utilities_object_index_js__rspack_import_3.asArrayFirst),
  asMultiValueArray: () => (/* reexport safe */ _utilities_object_index_js__rspack_import_3.asMultiValueArray),
  asSingleOrArray: () => (/* reexport safe */ _utilities_object_index_js__rspack_import_3.asSingleOrArray),
  findPrivateTag: () => (/* reexport safe */ _utilities_dicom_index_js__rspack_import_4.findPrivateTag),
  getPrivateTagValue: () => (/* reexport safe */ _utilities_dicom_index_js__rspack_import_4.getPrivateTagValue),
  isEqual: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.isEqual),
  isEqualAbs: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.isEqualAbs),
  isEqualNegative: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.isEqualNegative),
  isNumber: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.isNumber),
  logging: () => (/* reexport module object */ _utilities_logging_index_js__rspack_import_2),
  toFiniteFirst: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.toFiniteFirst),
  toFiniteNumber: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.toFiniteNumber),
  toFiniteVector: () => (/* reexport safe */ _utilities_math_index_js__rspack_import_5.toFiniteVector)
});


},
98440(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  findPrivateTag: () => (/* reexport */ findPrivateTag),
  getPrivateTagValue: () => (/* reexport */ getPrivateTagValue)
});

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/utilities/dicom/privateTag.js
const BLOCK_KEY = /^([0-9A-Fa-f]{4}):(.+)$/s;
function toHex(value, digits) {
    if (typeof value === 'number') {
        return Number.isInteger(value) && value >= 0 && value < 16 ** digits
            ? value.toString(16).toUpperCase().padStart(digits, '0')
            : undefined;
    }
    return typeof value === 'string' &&
        new RegExp(`^[0-9A-Fa-f]{${digits}}$`).test(value)
        ? value.toUpperCase()
        : undefined;
}
function trimCreator(value) {
    const text = Array.isArray(value) ? value[0] : value;
    if (typeof text !== 'string') {
        return undefined;
    }
    let start = 0;
    let end = text.length;
    while (start < end && text[start] === ' ') {
        start++;
    }
    while (end > start && (text[end - 1] === ' ' || text[end - 1] === '\0')) {
        end--;
    }
    return text.slice(start, end);
}
function isBlock(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
}
function keyIn(object, key) {
    if (key in object) {
        return key;
    }
    const lower = key.toLowerCase();
    return lower in object ? lower : undefined;
}
function findBlock(dataset, group, creator) {
    const keyText = creator.replace(/\r/g, '\\r').replace(/\n/g, '\\n');
    const direct = dataset[`${group}:${keyText}`] ??
        dataset[`${group.toLowerCase()}:${keyText}`];
    if (isBlock(direct)) {
        return direct;
    }
    for (const key in dataset) {
        const match = BLOCK_KEY.exec(key);
        if (match &&
            match[1].toUpperCase() === group &&
            [keyText, creator].includes(trimCreator(match[2])) &&
            isBlock(dataset[key])) {
            return dataset[key];
        }
    }
    return undefined;
}
function findPrivateTag(dataset, group, creator, element) {
    const gggg = toHex(group, 4);
    const ee = toHex(element, 2);
    const wanted = trimCreator(creator);
    if (!dataset || typeof dataset !== 'object' || !gggg || !ee || !wanted) {
        return undefined;
    }
    const data = dataset;
    const block = findBlock(data, gggg, wanted);
    const elementKey = block && keyIn(block, `x${ee}`);
    if (elementKey) {
        return { container: block, key: elementKey };
    }
    for (let xx = 0x10; xx <= 0xff; xx++) {
        const xxHex = toHex(xx, 2);
        const creatorKey = keyIn(data, `${gggg}00${xxHex}`);
        if (creatorKey && trimCreator(data[creatorKey]) === wanted) {
            const key = keyIn(data, `${gggg}${xxHex}${ee}`);
            return key ? { container: data, key } : undefined;
        }
    }
    return undefined;
}
function getPrivateTagValue(dataset, group, creator, element) {
    const location = findPrivateTag(dataset, group, creator, element);
    return location
        ? location.container[location.key]
        : undefined;
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/utilities/dicom/index.js



},
99511(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  isEqual: () => (/* reexport */ isEqual),
  isEqualAbs: () => (/* reexport */ isEqualAbs),
  isEqualNegative: () => (/* reexport */ isEqualNegative),
  isNumber: () => (/* reexport */ isNumber),
  toFiniteFirst: () => (/* reexport */ toNumber/* .toFiniteFirst */.FL),
  toFiniteNumber: () => (/* reexport */ toNumber/* .toFiniteNumber */.IQ),
  toFiniteVector: () => (/* reexport */ toNumber/* .toFiniteVector */.w7)
});

// UNUSED EXPORTS: DEFAULT_EPSILON, areNumbersEqualWithTolerance, isEqualDefault, toNumber, toNumberDefault

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/utilities/math/toNumber.js
var toNumber = __webpack_require__(15801);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/utilities/math/isEqual.js
const DEFAULT_EPSILON = 1e-5;
function areNumbersEqualWithTolerance(num1, num2, tolerance) {
    return Math.abs(num1 - num2) <= tolerance;
}
function areArraysEqual(arr1, arr2, tolerance = DEFAULT_EPSILON) {
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (!areNumbersEqualWithTolerance(arr1[i], arr2[i], tolerance)) {
            return false;
        }
    }
    return true;
}
function isNumberType(value) {
    return typeof value === 'number';
}
function isNumberArrayLike(value) {
    return (value &&
        typeof value === 'object' &&
        'length' in value &&
        typeof value.length === 'number' &&
        value.length > 0 &&
        typeof value[0] === 'number');
}
function isEqual(v1, v2, tolerance = DEFAULT_EPSILON) {
    if (typeof v1 !== typeof v2 || v1 === null || v2 === null) {
        return false;
    }
    if (isNumberType(v1) && isNumberType(v2)) {
        return areNumbersEqualWithTolerance(v1, v2, tolerance);
    }
    if (isNumberArrayLike(v1) && isNumberArrayLike(v2)) {
        return areArraysEqual(v1, v2, tolerance);
    }
    return false;
}
const negative = (v) => typeof v === 'number' ? -v : v?.map ? v.map(negative) : !v;
const abs = (v) => typeof v === 'number' ? Math.abs(v) : v?.map ? v.map(abs) : v;
const isEqualNegative = (v1, v2, tolerance = undefined) => isEqual(v1, negative(v2), tolerance);
const isEqualAbs = (v1, v2, tolerance = undefined) => isEqual(abs(v1), abs(v2), tolerance);
function isNumber(n) {
    if (Array.isArray(n)) {
        return isNumber(n[0]);
    }
    return isFinite(n) && !isNaN(n);
}
/* export default */ var math_isEqual = ((/* unused pure expression or super */ null && (isEqual)));

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/utilities/math/index.js






},
31389(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function asArray(item) {
    if (Array.isArray(item)) {
        return item;
    }
    return [item];
}
function asArrayFirst(item) {
    return Array.isArray(item) ? item[0] : item;
}
function asSingleOrArray(item) {
    return Array.isArray(item) && item.length === 1 ? item[0] : item;
}
function asMultiValueArray(value) {
    if (value === undefined || value === null) {
        return [];
    }
    const items = Array.isArray(value) ? value : [value];
    const result = [];
    for (const item of items) {
        if (typeof item === 'string') {
            result.push(...item.split('\\'));
        }
        else {
            result.push(item);
        }
    }
    return result;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (asArray)));

__webpack_require__.d(__webpack_exports__, {
  BU: () => (asSingleOrArray),
  _j: () => (asArray),
  mm: () => (asArrayFirst),
  ug: () => (asMultiValueArray)
});


},
24132(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _asArray_js__rspack_import_0 = __webpack_require__(31389);



__webpack_require__.d(__webpack_exports__, {
  asArray: () => (/* reexport safe */ _asArray_js__rspack_import_0._j),
  asArrayFirst: () => (/* reexport safe */ _asArray_js__rspack_import_0.mm),
  asMultiValueArray: () => (/* reexport safe */ _asArray_js__rspack_import_0.ug),
  asSingleOrArray: () => (/* reexport safe */ _asArray_js__rspack_import_0.BU)
});


},
47695(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
const proxyMarker = Symbol("Comlink.proxy");
const createEndpoint = Symbol("Comlink.endpoint");
const releaseProxy = Symbol("Comlink.releaseProxy");
const finalizer = Symbol("Comlink.finalizer");
const throwMarker = Symbol("Comlink.thrown");
const isObject = (val) => (typeof val === "object" && val !== null) || typeof val === "function";
/**
 * Internal transfer handle to handle objects marked to proxy.
 */
const proxyTransferHandler = {
    canHandle: (val) => isObject(val) && val[proxyMarker],
    serialize(obj) {
        const { port1, port2 } = new MessageChannel();
        expose(obj, port1);
        return [port2, [port2]];
    },
    deserialize(port) {
        port.start();
        return wrap(port);
    },
};
/**
 * Internal transfer handler to handle thrown exceptions.
 */
const throwTransferHandler = {
    canHandle: (value) => isObject(value) && throwMarker in value,
    serialize({ value }) {
        let serialized;
        if (value instanceof Error) {
            serialized = {
                isError: true,
                value: {
                    message: value.message,
                    name: value.name,
                    stack: value.stack,
                },
            };
        }
        else {
            serialized = { isError: false, value };
        }
        return [serialized, []];
    },
    deserialize(serialized) {
        if (serialized.isError) {
            throw Object.assign(new Error(serialized.value.message), serialized.value);
        }
        throw serialized.value;
    },
};
/**
 * Allows customizing the serialization of certain values.
 */
const transferHandlers = new Map([
    ["proxy", proxyTransferHandler],
    ["throw", throwTransferHandler],
]);
function isAllowedOrigin(allowedOrigins, origin) {
    for (const allowedOrigin of allowedOrigins) {
        if (origin === allowedOrigin || allowedOrigin === "*") {
            return true;
        }
        if (allowedOrigin instanceof RegExp && allowedOrigin.test(origin)) {
            return true;
        }
    }
    return false;
}
function expose(obj, ep = globalThis, allowedOrigins = ["*"]) {
    ep.addEventListener("message", function callback(ev) {
        if (!ev || !ev.data) {
            return;
        }
        if (!isAllowedOrigin(allowedOrigins, ev.origin)) {
            console.warn(`Invalid origin '${ev.origin}' for comlink proxy`);
            return;
        }
        const { id, type, path } = Object.assign({ path: [] }, ev.data);
        const argumentList = (ev.data.argumentList || []).map(fromWireValue);
        let returnValue;
        try {
            const parent = path.slice(0, -1).reduce((obj, prop) => obj[prop], obj);
            const rawValue = path.reduce((obj, prop) => obj[prop], obj);
            switch (type) {
                case "GET" /* MessageType.GET */:
                    {
                        returnValue = rawValue;
                    }
                    break;
                case "SET" /* MessageType.SET */:
                    {
                        parent[path.slice(-1)[0]] = fromWireValue(ev.data.value);
                        returnValue = true;
                    }
                    break;
                case "APPLY" /* MessageType.APPLY */:
                    {
                        returnValue = rawValue.apply(parent, argumentList);
                    }
                    break;
                case "CONSTRUCT" /* MessageType.CONSTRUCT */:
                    {
                        const value = new rawValue(...argumentList);
                        returnValue = proxy(value);
                    }
                    break;
                case "ENDPOINT" /* MessageType.ENDPOINT */:
                    {
                        const { port1, port2 } = new MessageChannel();
                        expose(obj, port2);
                        returnValue = transfer(port1, [port1]);
                    }
                    break;
                case "RELEASE" /* MessageType.RELEASE */:
                    {
                        returnValue = undefined;
                    }
                    break;
                default:
                    return;
            }
        }
        catch (value) {
            returnValue = { value, [throwMarker]: 0 };
        }
        Promise.resolve(returnValue)
            .catch((value) => {
            return { value, [throwMarker]: 0 };
        })
            .then((returnValue) => {
            const [wireValue, transferables] = toWireValue(returnValue);
            ep.postMessage(Object.assign(Object.assign({}, wireValue), { id }), transferables);
            if (type === "RELEASE" /* MessageType.RELEASE */) {
                // detach and deactive after sending release response above.
                ep.removeEventListener("message", callback);
                closeEndPoint(ep);
                if (finalizer in obj && typeof obj[finalizer] === "function") {
                    obj[finalizer]();
                }
            }
        })
            .catch((error) => {
            // Send Serialization Error To Caller
            const [wireValue, transferables] = toWireValue({
                value: new TypeError("Unserializable return value"),
                [throwMarker]: 0,
            });
            ep.postMessage(Object.assign(Object.assign({}, wireValue), { id }), transferables);
        });
    });
    if (ep.start) {
        ep.start();
    }
}
function isMessagePort(endpoint) {
    return endpoint.constructor.name === "MessagePort";
}
function closeEndPoint(endpoint) {
    if (isMessagePort(endpoint))
        endpoint.close();
}
function wrap(ep, target) {
    const pendingListeners = new Map();
    ep.addEventListener("message", function handleMessage(ev) {
        const { data } = ev;
        if (!data || !data.id) {
            return;
        }
        const resolver = pendingListeners.get(data.id);
        if (!resolver) {
            return;
        }
        try {
            resolver(data);
        }
        finally {
            pendingListeners.delete(data.id);
        }
    });
    return createProxy(ep, pendingListeners, [], target);
}
function throwIfProxyReleased(isReleased) {
    if (isReleased) {
        throw new Error("Proxy has been released and is not useable");
    }
}
function releaseEndpoint(ep) {
    return requestResponseMessage(ep, new Map(), {
        type: "RELEASE" /* MessageType.RELEASE */,
    }).then(() => {
        closeEndPoint(ep);
    });
}
const proxyCounter = new WeakMap();
const proxyFinalizers = "FinalizationRegistry" in globalThis &&
    new FinalizationRegistry((ep) => {
        const newCount = (proxyCounter.get(ep) || 0) - 1;
        proxyCounter.set(ep, newCount);
        if (newCount === 0) {
            releaseEndpoint(ep);
        }
    });
function registerProxy(proxy, ep) {
    const newCount = (proxyCounter.get(ep) || 0) + 1;
    proxyCounter.set(ep, newCount);
    if (proxyFinalizers) {
        proxyFinalizers.register(proxy, ep, proxy);
    }
}
function unregisterProxy(proxy) {
    if (proxyFinalizers) {
        proxyFinalizers.unregister(proxy);
    }
}
function createProxy(ep, pendingListeners, path = [], target = function () { }) {
    let isProxyReleased = false;
    const proxy = new Proxy(target, {
        get(_target, prop) {
            throwIfProxyReleased(isProxyReleased);
            if (prop === releaseProxy) {
                return () => {
                    unregisterProxy(proxy);
                    releaseEndpoint(ep);
                    pendingListeners.clear();
                    isProxyReleased = true;
                };
            }
            if (prop === "then") {
                if (path.length === 0) {
                    return { then: () => proxy };
                }
                const r = requestResponseMessage(ep, pendingListeners, {
                    type: "GET" /* MessageType.GET */,
                    path: path.map((p) => p.toString()),
                }).then(fromWireValue);
                return r.then.bind(r);
            }
            return createProxy(ep, pendingListeners, [...path, prop]);
        },
        set(_target, prop, rawValue) {
            throwIfProxyReleased(isProxyReleased);
            // FIXME: ES6 Proxy Handler `set` methods are supposed to return a
            // boolean. To show good will, we return true asynchronously ¯\_(ツ)_/¯
            const [value, transferables] = toWireValue(rawValue);
            return requestResponseMessage(ep, pendingListeners, {
                type: "SET" /* MessageType.SET */,
                path: [...path, prop].map((p) => p.toString()),
                value,
            }, transferables).then(fromWireValue);
        },
        apply(_target, _thisArg, rawArgumentList) {
            throwIfProxyReleased(isProxyReleased);
            const last = path[path.length - 1];
            if (last === createEndpoint) {
                return requestResponseMessage(ep, pendingListeners, {
                    type: "ENDPOINT" /* MessageType.ENDPOINT */,
                }).then(fromWireValue);
            }
            // We just pretend that `bind()` didn’t happen.
            if (last === "bind") {
                return createProxy(ep, pendingListeners, path.slice(0, -1));
            }
            const [argumentList, transferables] = processArguments(rawArgumentList);
            return requestResponseMessage(ep, pendingListeners, {
                type: "APPLY" /* MessageType.APPLY */,
                path: path.map((p) => p.toString()),
                argumentList,
            }, transferables).then(fromWireValue);
        },
        construct(_target, rawArgumentList) {
            throwIfProxyReleased(isProxyReleased);
            const [argumentList, transferables] = processArguments(rawArgumentList);
            return requestResponseMessage(ep, pendingListeners, {
                type: "CONSTRUCT" /* MessageType.CONSTRUCT */,
                path: path.map((p) => p.toString()),
                argumentList,
            }, transferables).then(fromWireValue);
        },
    });
    registerProxy(proxy, ep);
    return proxy;
}
function myFlat(arr) {
    return Array.prototype.concat.apply([], arr);
}
function processArguments(argumentList) {
    const processed = argumentList.map(toWireValue);
    return [processed.map((v) => v[0]), myFlat(processed.map((v) => v[1]))];
}
const transferCache = new WeakMap();
function transfer(obj, transfers) {
    transferCache.set(obj, transfers);
    return obj;
}
function proxy(obj) {
    return Object.assign(obj, { [proxyMarker]: true });
}
function windowEndpoint(w, context = globalThis, targetOrigin = "*") {
    return {
        postMessage: (msg, transferables) => w.postMessage(msg, targetOrigin, transferables),
        addEventListener: context.addEventListener.bind(context),
        removeEventListener: context.removeEventListener.bind(context),
    };
}
function toWireValue(value) {
    for (const [name, handler] of transferHandlers) {
        if (handler.canHandle(value)) {
            const [serializedValue, transferables] = handler.serialize(value);
            return [
                {
                    type: "HANDLER" /* WireValueType.HANDLER */,
                    name,
                    value: serializedValue,
                },
                transferables,
            ];
        }
    }
    return [
        {
            type: "RAW" /* WireValueType.RAW */,
            value,
        },
        transferCache.get(value) || [],
    ];
}
function fromWireValue(value) {
    switch (value.type) {
        case "HANDLER" /* WireValueType.HANDLER */:
            return transferHandlers.get(value.name).deserialize(value.value);
        case "RAW" /* WireValueType.RAW */:
            return value.value;
    }
}
function requestResponseMessage(ep, pendingListeners, msg, transfers) {
    return new Promise((resolve) => {
        const id = generateUUID();
        pendingListeners.set(id, resolve);
        if (ep.start) {
            ep.start();
        }
        ep.postMessage(Object.assign({ id }, msg), transfers);
    });
}
function generateUUID() {
    return new Array(4)
        .fill(0)
        .map(() => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(16))
        .join("-");
}


//# sourceMappingURL=comlink.mjs.map

__webpack_require__.d(__webpack_exports__, {
  BX: () => (proxy),
  LV: () => (wrap),
  p: () => (expose)
}, {
  A2: releaseProxy
});


},
14039(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _bisect_js__rspack_import_0 = __webpack_require__(27153);
/* import */ var _ascending_js__rspack_import_1 = __webpack_require__(7017);
/* import */ var _bisector_js__rspack_import_2 = __webpack_require__(75080);
/* import */ var _blur_js__rspack_import_3 = __webpack_require__(6198);
/* import */ var _count_js__rspack_import_4 = __webpack_require__(33648);
/* import */ var _cross_js__rspack_import_5 = __webpack_require__(43595);
/* import */ var _cumsum_js__rspack_import_6 = __webpack_require__(69181);
/* import */ var _descending_js__rspack_import_7 = __webpack_require__(67457);
/* import */ var _deviation_js__rspack_import_8 = __webpack_require__(22804);
/* import */ var _extent_js__rspack_import_9 = __webpack_require__(71235);
/* import */ var _fsum_js__rspack_import_10 = __webpack_require__(15538);
/* import */ var _group_js__rspack_import_11 = __webpack_require__(90476);
/* import */ var _groupSort_js__rspack_import_12 = __webpack_require__(59508);
/* import */ var _bin_js__rspack_import_13 = __webpack_require__(96254);
/* import */ var _threshold_freedmanDiaconis_js__rspack_import_14 = __webpack_require__(31355);
/* import */ var _threshold_scott_js__rspack_import_15 = __webpack_require__(82056);
/* import */ var _threshold_sturges_js__rspack_import_16 = __webpack_require__(32230);
/* import */ var _max_js__rspack_import_17 = __webpack_require__(4989);
/* import */ var _maxIndex_js__rspack_import_18 = __webpack_require__(66649);
/* import */ var _mean_js__rspack_import_19 = __webpack_require__(72526);
/* import */ var _median_js__rspack_import_20 = __webpack_require__(14125);
/* import */ var _merge_js__rspack_import_21 = __webpack_require__(43223);
/* import */ var _min_js__rspack_import_22 = __webpack_require__(54743);
/* import */ var _minIndex_js__rspack_import_23 = __webpack_require__(10843);
/* import */ var _mode_js__rspack_import_24 = __webpack_require__(19196);
/* import */ var _nice_js__rspack_import_25 = __webpack_require__(35742);
/* import */ var _pairs_js__rspack_import_26 = __webpack_require__(68938);
/* import */ var _permute_js__rspack_import_27 = __webpack_require__(4941);
/* import */ var _quantile_js__rspack_import_28 = __webpack_require__(81014);
/* import */ var _quickselect_js__rspack_import_29 = __webpack_require__(81528);
/* import */ var _range_js__rspack_import_30 = __webpack_require__(45770);
/* import */ var _rank_js__rspack_import_31 = __webpack_require__(91485);
/* import */ var _least_js__rspack_import_32 = __webpack_require__(85502);
/* import */ var _leastIndex_js__rspack_import_33 = __webpack_require__(49464);
/* import */ var _greatest_js__rspack_import_34 = __webpack_require__(85800);
/* import */ var _greatestIndex_js__rspack_import_35 = __webpack_require__(81202);
/* import */ var _scan_js__rspack_import_36 = __webpack_require__(14358);
/* import */ var _shuffle_js__rspack_import_37 = __webpack_require__(32630);
/* import */ var _sum_js__rspack_import_38 = __webpack_require__(23684);
/* import */ var _ticks_js__rspack_import_39 = __webpack_require__(91121);
/* import */ var _transpose_js__rspack_import_40 = __webpack_require__(15408);
/* import */ var _variance_js__rspack_import_41 = __webpack_require__(85452);
/* import */ var _zip_js__rspack_import_42 = __webpack_require__(22448);
/* import */ var _every_js__rspack_import_43 = __webpack_require__(63308);
/* import */ var _some_js__rspack_import_44 = __webpack_require__(58651);
/* import */ var _filter_js__rspack_import_45 = __webpack_require__(50441);
/* import */ var _map_js__rspack_import_46 = __webpack_require__(64821);
/* import */ var _reduce_js__rspack_import_47 = __webpack_require__(34893);
/* import */ var _reverse_js__rspack_import_48 = __webpack_require__(48549);
/* import */ var _sort_js__rspack_import_49 = __webpack_require__(19175);
/* import */ var _difference_js__rspack_import_50 = __webpack_require__(98460);
/* import */ var _disjoint_js__rspack_import_51 = __webpack_require__(59107);
/* import */ var _intersection_js__rspack_import_52 = __webpack_require__(88810);
/* import */ var _subset_js__rspack_import_53 = __webpack_require__(12617);
/* import */ var _superset_js__rspack_import_54 = __webpack_require__(91126);
/* import */ var _union_js__rspack_import_55 = __webpack_require__(872);
/* import */ var internmap__rspack_import_56 = __webpack_require__(73326);













 // Deprecated; use bin.






















 // Deprecated; use leastIndex.





















__webpack_require__.d(__webpack_exports__, {
  Zc: () => (/* reexport safe */ _ticks_js__rspack_import_39.Ay),
  h1: () => (/* reexport safe */ _bisect_js__rspack_import_0.Ay),
  lq: () => (/* reexport safe */ _ticks_js__rspack_import_39.lq),
  sG: () => (/* reexport safe */ _ticks_js__rspack_import_39.sG),
  yU: () => (/* reexport safe */ _zip_js__rspack_import_42.A),
  yl: () => (/* reexport safe */ _bisector_js__rspack_import_2.A)
});


},
14965(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _value_js__rspack_import_0 = __webpack_require__(38004);
/* import */ var _array_js__rspack_import_1 = __webpack_require__(50860);
/* import */ var _basis_js__rspack_import_2 = __webpack_require__(2155);
/* import */ var _basisClosed_js__rspack_import_3 = __webpack_require__(32843);
/* import */ var _date_js__rspack_import_4 = __webpack_require__(44901);
/* import */ var _discrete_js__rspack_import_5 = __webpack_require__(67654);
/* import */ var _hue_js__rspack_import_6 = __webpack_require__(49591);
/* import */ var _number_js__rspack_import_7 = __webpack_require__(74720);
/* import */ var _numberArray_js__rspack_import_8 = __webpack_require__(85319);
/* import */ var _object_js__rspack_import_9 = __webpack_require__(73766);
/* import */ var _round_js__rspack_import_10 = __webpack_require__(23241);
/* import */ var _string_js__rspack_import_11 = __webpack_require__(61444);
/* import */ var _transform_index_js__rspack_import_12 = __webpack_require__(42234);
/* import */ var _zoom_js__rspack_import_13 = __webpack_require__(38998);
/* import */ var _rgb_js__rspack_import_14 = __webpack_require__(82266);
/* import */ var _hsl_js__rspack_import_15 = __webpack_require__(5150);
/* import */ var _lab_js__rspack_import_16 = __webpack_require__(3446);
/* import */ var _hcl_js__rspack_import_17 = __webpack_require__(80046);
/* import */ var _cubehelix_js__rspack_import_18 = __webpack_require__(84386);
/* import */ var _piecewise_js__rspack_import_19 = __webpack_require__(95847);
/* import */ var _quantize_js__rspack_import_20 = __webpack_require__(81906);






















__webpack_require__.d(__webpack_exports__, {
  Dj: () => (/* reexport safe */ _number_js__rspack_import_7.A),
  GW: () => (/* reexport safe */ _value_js__rspack_import_0.A),
  Qm: () => (/* reexport safe */ _basis_js__rspack_import_2.A),
  sH: () => (/* reexport safe */ _round_js__rspack_import_10.A),
  yd: () => (/* reexport safe */ _quantize_js__rspack_import_20.A)
});


},

}]);