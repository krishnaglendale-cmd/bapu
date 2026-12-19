(globalThis["rspackChunk_ohif_app"] ||= []).push([[6255], {
39907(module) {
// shim for using process in browser
var process = module.exports = {};

// cached from whatever global is present so that test runners that stub it
// don't break things.  But we need to wrap it in a try catch in case it is
// wrapped in strict mode code which doesn't define any globals.  It's inside a
// function because try/catches deoptimize in certain engines.

var cachedSetTimeout;
var cachedClearTimeout;

function defaultSetTimout() {
    throw new Error('setTimeout has not been defined');
}
function defaultClearTimeout () {
    throw new Error('clearTimeout has not been defined');
}
(function () {
    try {
        if (typeof setTimeout === 'function') {
            cachedSetTimeout = setTimeout;
        } else {
            cachedSetTimeout = defaultSetTimout;
        }
    } catch (e) {
        cachedSetTimeout = defaultSetTimout;
    }
    try {
        if (typeof clearTimeout === 'function') {
            cachedClearTimeout = clearTimeout;
        } else {
            cachedClearTimeout = defaultClearTimeout;
        }
    } catch (e) {
        cachedClearTimeout = defaultClearTimeout;
    }
} ())
function runTimeout(fun) {
    if (cachedSetTimeout === setTimeout) {
        //normal enviroments in sane situations
        return setTimeout(fun, 0);
    }
    // if setTimeout wasn't available but was latter defined
    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
        cachedSetTimeout = setTimeout;
        return setTimeout(fun, 0);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedSetTimeout(fun, 0);
    } catch(e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
            return cachedSetTimeout.call(null, fun, 0);
        } catch(e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
            return cachedSetTimeout.call(this, fun, 0);
        }
    }


}
function runClearTimeout(marker) {
    if (cachedClearTimeout === clearTimeout) {
        //normal enviroments in sane situations
        return clearTimeout(marker);
    }
    // if clearTimeout wasn't available but was latter defined
    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
        cachedClearTimeout = clearTimeout;
        return clearTimeout(marker);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedClearTimeout(marker);
    } catch (e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
            return cachedClearTimeout.call(null, marker);
        } catch (e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
            return cachedClearTimeout.call(this, marker);
        }
    }



}
var queue = [];
var draining = false;
var currentQueue;
var queueIndex = -1;

function cleanUpNextTick() {
    if (!draining || !currentQueue) {
        return;
    }
    draining = false;
    if (currentQueue.length) {
        queue = currentQueue.concat(queue);
    } else {
        queueIndex = -1;
    }
    if (queue.length) {
        drainQueue();
    }
}

function drainQueue() {
    if (draining) {
        return;
    }
    var timeout = runTimeout(cleanUpNextTick);
    draining = true;

    var len = queue.length;
    while(len) {
        currentQueue = queue;
        queue = [];
        while (++queueIndex < len) {
            if (currentQueue) {
                currentQueue[queueIndex].run();
            }
        }
        queueIndex = -1;
        len = queue.length;
    }
    currentQueue = null;
    draining = false;
    runClearTimeout(timeout);
}

process.nextTick = function (fun) {
    var args = new Array(arguments.length - 1);
    if (arguments.length > 1) {
        for (var i = 1; i < arguments.length; i++) {
            args[i - 1] = arguments[i];
        }
    }
    queue.push(new Item(fun, args));
    if (queue.length === 1 && !draining) {
        runTimeout(drainQueue);
    }
};

// v8 likes predictible objects
function Item(fun, array) {
    this.fun = fun;
    this.array = array;
}
Item.prototype.run = function () {
    this.fun.apply(null, this.array);
};
process.title = 'browser';
process.browser = true;
process.env = {};
process.argv = [];
process.version = ''; // empty string to avoid regexp issues
process.versions = {};

function noop() {}

process.on = noop;
process.addListener = noop;
process.once = noop;
process.off = noop;
process.removeListener = noop;
process.removeAllListeners = noop;
process.emit = noop;
process.prependListener = noop;
process.prependOnceListener = noop;

process.listeners = function (name) { return [] }

process.binding = function (name) {
    throw new Error('process.binding is not supported');
};

process.cwd = function () { return '/' };
process.chdir = function (dir) {
    throw new Error('process.chdir is not supported');
};
process.umask = function() { return 0; };


},
96640(__unused_rspack___webpack_module__, __unused_rspack___webpack_exports__, __webpack_require__) {
"use strict";
/* import */ var _shared_scaling_bilinear_js__rspack_import_0 = __webpack_require__(13788);
/* import */ var _shared_scaling_replicate_js__rspack_import_1 = __webpack_require__(38441);
/* import */ var comlink__rspack_import_2 = __webpack_require__(47695);
/* import */ var _shared_decoders_decodeLittleEndian_js__rspack_import_3 = __webpack_require__(26743);
/* import */ var _shared_decoders_decodeBigEndian_js__rspack_import_4 = __webpack_require__(88579);
/* import */ var _shared_decoders_decodeRLE_js__rspack_import_5 = __webpack_require__(5043);
/* import */ var _shared_decoders_decodeJPEGBaseline8Bit_js__rspack_import_6 = __webpack_require__(17210);
/* import */ var _shared_decoders_decodeJPEGBaseline12Bit_js_js__rspack_import_7 = __webpack_require__(30871);
/* import */ var _shared_decoders_decodeJPEGLossless_js__rspack_import_8 = __webpack_require__(14392);
/* import */ var _shared_decoders_decodeJPEGLS_js__rspack_import_9 = __webpack_require__(96799);
/* import */ var _shared_decoders_decodeJPEG2000_js__rspack_import_10 = __webpack_require__(24756);
/* import */ var _shared_decoders_decodeHTJ2K_js__rspack_import_11 = __webpack_require__(27655);
/* import */ var _shared_decoders_decodeEncapsulatedUncompressed_js__rspack_import_12 = __webpack_require__(36501);
/* import */ var _shared_decoders_decodeDeflatedFrame_js__rspack_import_13 = __webpack_require__(35128);
/* import */ var _shared_decoders_decodeJPEGXL_js__rspack_import_14 = __webpack_require__(4073);
/* import */ var _shared_scaling_scaleArray_js__rspack_import_15 = __webpack_require__(84239);
/* import */ var _shared_wasmBasePath_js__rspack_import_16 = __webpack_require__(64792);
/* import */ var _shared_getMinMax_js__rspack_import_17 = __webpack_require__(4362);
/* import */ var _shared_getPixelDataTypeFromMinMax_js__rspack_import_18 = __webpack_require__(62560);
/* import */ var _shared_scaling_getScalingMode_js__rspack_import_19 = __webpack_require__(54138);
/* import */ var _shared_isColorImage_js__rspack_import_20 = __webpack_require__(20682);





















const imageUtils = {
    bilinear: _shared_scaling_bilinear_js__rspack_import_0/* ["default"] */.A,
    replicate: _shared_scaling_replicate_js__rspack_import_1/* ["default"] */.A,
};
const typedArrayConstructors = {
    Uint8Array,
    Uint16Array,
    Int16Array,
    Float32Array,
    Uint32Array,
};
function postProcessDecodedPixels(imageFrame, options, start, decodeConfig) {
    const shouldShift = imageFrame.pixelRepresentation !== undefined &&
        imageFrame.pixelRepresentation === 1;
    const shift = shouldShift && imageFrame.bitsStored !== undefined
        ? 32 - imageFrame.bitsStored
        : undefined;
    if (shouldShift && shift !== undefined) {
        for (let i = 0; i < imageFrame.pixelData.length; i++) {
            imageFrame.pixelData[i] = (imageFrame.pixelData[i] << shift) >> shift;
        }
    }
    let pixelDataArray = imageFrame.pixelData;
    imageFrame.pixelDataLength = imageFrame.pixelData.length;
    const { min: minBeforeScale, max: maxBeforeScale } = (0,_shared_getMinMax_js__rspack_import_17/* ["default"] */.A)(imageFrame.pixelData);
    const canRenderFloat = typeof options.allowFloatRendering !== 'undefined'
        ? options.allowFloatRendering
        : true;
    let invalidType = (0,_shared_isColorImage_js__rspack_import_20/* ["default"] */.A)(imageFrame.photometricInterpretation) &&
        options.targetBuffer?.offset === undefined;
    const willScale = options.preScale?.enabled;
    const hasFloatRescale = willScale && (0,_shared_scaling_getScalingMode_js__rspack_import_19/* .hasNonIntegerScaling */.H)(options.preScale.scalingParameters);
    const disableScale = !options.preScale.enabled || (!canRenderFloat && hasFloatRescale);
    const type = options.targetBuffer?.type;
    if (type && options.preScale.enabled && !disableScale) {
        const scalingParameters = options.preScale.scalingParameters;
        const scaledValues = _calculateScaledMinMax(minBeforeScale, maxBeforeScale, scalingParameters);
        const isFloatTarget = typedArrayConstructors[type] === Float32Array;
        invalidType =
            (hasFloatRescale && !isFloatTarget) ||
                !(0,_shared_getPixelDataTypeFromMinMax_js__rspack_import_18/* .validatePixelDataType */.r)(scaledValues.min, scaledValues.max, typedArrayConstructors[type]);
    }
    if (type && !invalidType) {
        pixelDataArray = _handleTargetBuffer(options, imageFrame, typedArrayConstructors, pixelDataArray);
    }
    else if (options.preScale.enabled && !disableScale) {
        pixelDataArray = _handlePreScaleSetup(options, minBeforeScale, maxBeforeScale, imageFrame, hasFloatRescale);
    }
    else {
        pixelDataArray = _getDefaultPixelDataArray(minBeforeScale, maxBeforeScale, imageFrame);
    }
    let minAfterScale = minBeforeScale;
    let maxAfterScale = maxBeforeScale;
    if (options.preScale.enabled && !disableScale) {
        const scalingParameters = options.preScale.scalingParameters;
        _validateScalingParameters(scalingParameters);
        const isRequiredScaling = _isRequiredScaling(scalingParameters);
        if (isRequiredScaling) {
            (0,_shared_scaling_scaleArray_js__rspack_import_15/* ["default"] */.A)(pixelDataArray, scalingParameters);
            imageFrame.preScale = {
                ...options.preScale,
                scaled: true,
            };
            const scaledValues = _calculateScaledMinMax(minBeforeScale, maxBeforeScale, scalingParameters);
            minAfterScale = scaledValues.min;
            maxAfterScale = scaledValues.max;
        }
    }
    else if (disableScale) {
        minAfterScale = minBeforeScale;
        maxAfterScale = maxBeforeScale;
    }
    imageFrame.pixelData = pixelDataArray;
    imageFrame.smallestPixelValue = minAfterScale;
    imageFrame.largestPixelValue = maxAfterScale;
    const end = new Date().getTime();
    imageFrame.decodeTimeInMS = end - start;
    return imageFrame;
}
function _isRequiredScaling(scalingParameters) {
    const { rescaleSlope, rescaleIntercept, modality, doseGridScaling, suvbw } = scalingParameters;
    const hasRescaleValues = typeof rescaleSlope === 'number' && typeof rescaleIntercept === 'number';
    const isRTDOSEWithScaling = modality === 'RTDOSE' && typeof doseGridScaling === 'number';
    const isPTWithSUV = modality === 'PT' && typeof suvbw === 'number';
    return hasRescaleValues || isRTDOSEWithScaling || isPTWithSUV;
}
function _handleTargetBuffer(options, imageFrame, typedArrayConstructors, pixelDataArray) {
    const { arrayBuffer, type, offset: rawOffset = 0, length: rawLength, rows, } = options.targetBuffer;
    const TypedArrayConstructor = typedArrayConstructors[type];
    if (!TypedArrayConstructor) {
        throw new Error(`target array ${type} is not supported, or doesn't exist.`);
    }
    if (rows && rows != imageFrame.rows) {
        scaleImageFrame(imageFrame, options.targetBuffer, TypedArrayConstructor);
    }
    const imageFrameLength = imageFrame.pixelDataLength;
    const offset = rawOffset;
    const length = rawLength !== null && rawLength !== undefined
        ? rawLength
        : imageFrameLength - offset;
    const imageFramePixelData = imageFrame.pixelData;
    if (length !== imageFramePixelData.length) {
        throw new Error(`target array for image does not have the same length (${length}) as the decoded image length (${imageFramePixelData.length}).`);
    }
    const typedArray = arrayBuffer
        ? new TypedArrayConstructor(arrayBuffer, offset, length)
        : new TypedArrayConstructor(length);
    typedArray.set(imageFramePixelData, 0);
    pixelDataArray = typedArray;
    return pixelDataArray;
}
function _handlePreScaleSetup(options, minBeforeScale, maxBeforeScale, imageFrame, hasFloatRescale) {
    const scalingParameters = options.preScale.scalingParameters;
    _validateScalingParameters(scalingParameters);
    if (hasFloatRescale) {
        const typedArray = new Float32Array(imageFrame.pixelData.length);
        typedArray.set(imageFrame.pixelData, 0);
        return typedArray;
    }
    const scaledValues = _calculateScaledMinMax(minBeforeScale, maxBeforeScale, scalingParameters);
    return _getDefaultPixelDataArray(scaledValues.min, scaledValues.max, imageFrame);
}
function _getDefaultPixelDataArray(min, max, imageFrame) {
    const TypedArrayConstructor = (0,_shared_getPixelDataTypeFromMinMax_js__rspack_import_18/* ["default"] */.A)(min, max);
    const typedArray = new TypedArrayConstructor(imageFrame.pixelData.length);
    typedArray.set(imageFrame.pixelData, 0);
    return typedArray;
}
function _calculateScaledMinMax(minValue, maxValue, scalingParameters) {
    const { rescaleSlope, rescaleIntercept, doseGridScaling, suvbw } = scalingParameters;
    switch ((0,_shared_scaling_getScalingMode_js__rspack_import_19/* .getScalingMode */.R)(scalingParameters)) {
        case 'PT_SUV':
            return {
                min: suvbw * (minValue * rescaleSlope + rescaleIntercept),
                max: suvbw * (maxValue * rescaleSlope + rescaleIntercept),
            };
        case 'RTDOSE':
            return {
                min: minValue * doseGridScaling,
                max: maxValue * doseGridScaling,
            };
        case 'RESCALE':
            return {
                min: rescaleSlope * minValue + rescaleIntercept,
                max: rescaleSlope * maxValue + rescaleIntercept,
            };
        default:
            return {
                min: minValue,
                max: maxValue,
            };
    }
}
function _validateScalingParameters(scalingParameters) {
    if (!scalingParameters) {
        throw new Error('options.preScale.scalingParameters must be defined if preScale.enabled is true, and scalingParameters cannot be derived from the metadata providers.');
    }
}
function createDestinationImage(imageFrame, targetBuffer, TypedArrayConstructor) {
    const { samplesPerPixel } = imageFrame;
    const { rows, columns } = targetBuffer;
    const typedLength = rows * columns * samplesPerPixel;
    const pixelData = new TypedArrayConstructor(typedLength);
    const bytesPerPixel = pixelData.byteLength / typedLength;
    return {
        pixelData,
        rows,
        columns,
        frameInfo: {
            ...imageFrame.frameInfo,
            rows,
            columns,
        },
        imageInfo: {
            ...imageFrame.imageInfo,
            rows,
            columns,
            bytesPerPixel,
        },
    };
}
function scaleImageFrame(imageFrame, targetBuffer, TypedArrayConstructor) {
    const dest = createDestinationImage(imageFrame, targetBuffer, TypedArrayConstructor);
    const { scalingType = 'replicate' } = targetBuffer;
    imageUtils[scalingType](imageFrame, dest);
    Object.assign(imageFrame, dest);
    imageFrame.pixelDataLength = imageFrame.pixelData.length;
    return imageFrame;
}
async function decodeImageFrame(imageFrame, transferSyntax, pixelData, decodeConfig, options, callbackFn) {
    const start = new Date().getTime();
    (0,_shared_wasmBasePath_js__rspack_import_16/* .setWasmBasePathFromConfig */.hn)(decodeConfig);
    let decodePromise = null;
    let opts;
    switch (transferSyntax) {
        case '1.2.840.10008.1.2':
        case '1.2.840.10008.1.2.1':
            decodePromise = (0,_shared_decoders_decodeLittleEndian_js__rspack_import_3/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.2':
            decodePromise = (0,_shared_decoders_decodeBigEndian_js__rspack_import_4/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.1.99':
            decodePromise = (0,_shared_decoders_decodeLittleEndian_js__rspack_import_3/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.1.98':
            decodePromise = (0,_shared_decoders_decodeEncapsulatedUncompressed_js__rspack_import_12/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.8.1':
            decodePromise = (0,_shared_decoders_decodeDeflatedFrame_js__rspack_import_13/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.5':
            decodePromise = (0,_shared_decoders_decodeRLE_js__rspack_import_5/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.4.50':
            opts = {
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEGBaseline8Bit_js__rspack_import_6/* ["default"] */.A)(pixelData, opts);
            break;
        case '1.2.840.10008.1.2.4.51':
        case '1.2.840.10008.1.2.4.53':
        case '1.2.840.10008.1.2.4.55':
            decodePromise = (0,_shared_decoders_decodeJPEGBaseline12Bit_js_js__rspack_import_7/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.4.57':
            decodePromise = (0,_shared_decoders_decodeJPEGLossless_js__rspack_import_8/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.4.70':
            decodePromise = (0,_shared_decoders_decodeJPEGLossless_js__rspack_import_8/* ["default"] */.A)(imageFrame, pixelData);
            break;
        case '1.2.840.10008.1.2.4.80':
            opts = {
                signed: imageFrame.pixelRepresentation === 1,
                bytesPerPixel: imageFrame.bitsAllocated <= 8 ? 1 : 2,
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEGLS_js__rspack_import_9/* ["default"] */.A)(pixelData, opts);
            break;
        case '1.2.840.10008.1.2.4.81':
            opts = {
                signed: imageFrame.pixelRepresentation === 1,
                bytesPerPixel: imageFrame.bitsAllocated <= 8 ? 1 : 2,
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEGLS_js__rspack_import_9/* ["default"] */.A)(pixelData, opts);
            break;
        case '1.2.840.10008.1.2.4.90':
            opts = {
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEG2000_js__rspack_import_10/* ["default"] */.A)(pixelData, opts);
            break;
        case '1.2.840.10008.1.2.4.91':
            opts = {
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEG2000_js__rspack_import_10/* ["default"] */.A)(pixelData, opts);
            break;
        case '3.2.840.10008.1.2.4.96':
        case '1.2.840.10008.1.2.4.201':
        case '1.2.840.10008.1.2.4.202':
        case '1.2.840.10008.1.2.4.203':
            opts = {
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeHTJ2K_js__rspack_import_11/* ["default"] */.A)(pixelData, opts);
            break;
        case '1.2.840.10008.1.2.4.110':
        case '1.2.840.10008.1.2.4.111':
        case '1.2.840.10008.1.2.4.112':
            opts = {
                signed: imageFrame.pixelRepresentation === 1,
                bytesPerPixel: imageFrame.bitsAllocated <= 8 ? 1 : 2,
                ...imageFrame,
            };
            decodePromise = (0,_shared_decoders_decodeJPEGXL_js__rspack_import_14/* ["default"] */.A)(pixelData, opts);
            break;
        default:
            throw new Error(`no decoder for transfer syntax ${transferSyntax}`);
    }
    if (!decodePromise) {
        throw new Error('decodePromise not defined');
    }
    const decodedFrame = await decodePromise;
    const postProcessed = postProcessDecodedPixels(decodedFrame, options, start, decodeConfig);
    callbackFn?.(postProcessed);
    return postProcessed;
}
const obj = {
    decodeTask({ imageFrame, transferSyntax, decodeConfig, options, pixelData, callbackFn, }) {
        return decodeImageFrame(imageFrame, transferSyntax, pixelData, decodeConfig, options, callbackFn);
    },
};
const workerEndpoint = typeof self !== 'undefined' &&
    typeof self.addEventListener === 'function' &&
    typeof self.postMessage === 'function' &&
    typeof self.document === 'undefined'
    ? self
    : undefined;
if (workerEndpoint) {
    (0,comlink__rspack_import_2/* .expose */.p)(obj, workerEndpoint);
}


},
27655(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
/* import */ var _cornerstonejs_codec_openjph_wasmjs__rspack_import_0 = __webpack_require__(62155);
/* import */ var _getPixelData_js__rspack_import_1 = __webpack_require__(75878);
/* import */ var _wasmBasePath_js__rspack_import_2 = __webpack_require__(64792);

const openjphWasm = new URL(/* asset import */__webpack_require__(45647), __webpack_require__.b);


const local = {
    codec: undefined,
    decodeConfig: {},
};
function calculateSizeAtDecompositionLevel(decompositionLevel, frameWidth, frameHeight) {
    const result = { width: frameWidth, height: frameHeight };
    while (decompositionLevel > 0) {
        result.width = Math.ceil(result.width / 2);
        result.height = Math.ceil(result.height / 2);
        decompositionLevel--;
    }
    return result;
}
function initialize(decodeConfig) {
    local.decodeConfig = decodeConfig;
    (0,_wasmBasePath_js__rspack_import_2/* .setWasmBasePathFromConfig */.hn)(decodeConfig);
    if (local.codec) {
        return Promise.resolve();
    }
    const openJphModule = _cornerstonejs_codec_openjph_wasmjs__rspack_import_0({
        locateFile: (f) => {
            if (f.endsWith('.wasm')) {
                return (0,_wasmBasePath_js__rspack_import_2/* .resolveWasmUrl */.Sq)('openjphjs.wasm', openjphWasm);
            }
            return f;
        },
    });
    return openJphModule.then((instance) => {
        local.codec = instance;
    });
}
async function decodeAsync(compressedImageFrame, imageInfo) {
    await initialize();
    const decoder = new local.codec.HTJ2KDecoder();
    try {
        const encodedBufferInWASM = decoder.getEncodedBuffer(compressedImageFrame.length);
        encodedBufferInWASM.set(compressedImageFrame);
        const decodeLevel = imageInfo.decodeLevel || 0;
        decoder.decodeSubResolution(decodeLevel);
        const frameInfo = decoder.getFrameInfo();
        if (imageInfo.decodeLevel > 0) {
            const { width, height } = calculateSizeAtDecompositionLevel(imageInfo.decodeLevel, frameInfo.width, frameInfo.height);
            frameInfo.width = width;
            frameInfo.height = height;
        }
        const decodedBuffer = decoder.getDecodedBuffer();
        const imageOffset = `x: ${decoder.getImageOffset().x}, y: ${decoder.getImageOffset().y}`;
        const numDecompositions = decoder.getNumDecompositions();
        const numLayers = decoder.getNumLayers();
        const progessionOrder = ['unknown', 'LRCP', 'RLCP', 'RPCL', 'PCRL', 'CPRL'][decoder.getProgressionOrder() + 1];
        const reversible = decoder.getIsReversible();
        const blockDimensions = `${decoder.getBlockDimensions().width} x ${decoder.getBlockDimensions().height}`;
        const tileSize = `${decoder.getTileSize().width} x ${decoder.getTileSize().height}`;
        const tileOffset = `${decoder.getTileOffset().x}, ${decoder.getTileOffset().y}`;
        const decodedSize = `${decodedBuffer.length.toLocaleString()} bytes`;
        const compressionRatio = `${(decodedBuffer.length / encodedBufferInWASM.length).toFixed(2)}:1`;
        const encodedImageInfo = {
            columns: frameInfo.width,
            rows: frameInfo.height,
            bitsPerPixel: frameInfo.bitsPerSample,
            signed: frameInfo.isSigned,
            bytesPerPixel: imageInfo.bytesPerPixel,
            componentsPerPixel: frameInfo.componentCount,
        };
        const pixelData = (0,_getPixelData_js__rspack_import_1/* ["default"] */.A)(frameInfo, decodedBuffer);
        const encodeOptions = {
            imageOffset,
            numDecompositions,
            numLayers,
            progessionOrder,
            reversible,
            blockDimensions,
            tileSize,
            tileOffset,
            decodedSize,
            compressionRatio,
        };
        return {
            ...imageInfo,
            pixelData,
            imageInfo: encodedImageInfo,
            encodeOptions,
            ...encodeOptions,
            ...encodedImageInfo,
        };
    }
    finally {
        decoder.delete();
    }
}
/* export default */ __webpack_exports__.A = (decodeAsync);


},
24756(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
/* import */ var _cornerstonejs_codec_openjpeg_decodewasmjs__rspack_import_0 = __webpack_require__(30605);
/* import */ var _getPixelData_js__rspack_import_1 = __webpack_require__(75878);
/* import */ var _wasmBasePath_js__rspack_import_2 = __webpack_require__(64792);

const openjpegWasm = new URL(/* asset import */__webpack_require__(14231), __webpack_require__.b);


const local = {
    codec: undefined,
    decoder: undefined,
    decodeConfig: {},
};
function initialize(decodeConfig) {
    local.decodeConfig = decodeConfig;
    (0,_wasmBasePath_js__rspack_import_2/* .setWasmBasePathFromConfig */.hn)(decodeConfig);
    if (local.codec) {
        return Promise.resolve();
    }
    const openJpegModule = _cornerstonejs_codec_openjpeg_decodewasmjs__rspack_import_0({
        locateFile: (f) => {
            if (f.endsWith('.wasm')) {
                return (0,_wasmBasePath_js__rspack_import_2/* .resolveWasmUrl */.Sq)('openjpegwasm_decode.wasm', openjpegWasm);
            }
            return f;
        },
    });
    return new Promise((resolve, reject) => {
        openJpegModule.then((instance) => {
            local.codec = instance;
            local.decoder = new instance.J2KDecoder();
            resolve();
        }, reject);
    });
}
async function decodeAsync(compressedImageFrame, imageInfo) {
    await initialize();
    const decoder = local.decoder;
    const encodedBufferInWASM = decoder.getEncodedBuffer(compressedImageFrame.length);
    encodedBufferInWASM.set(compressedImageFrame);
    decoder.decode();
    const frameInfo = decoder.getFrameInfo();
    const decodedBufferInWASM = decoder.getDecodedBuffer();
    const imageOffset = `x: ${decoder.getImageOffset().x}, y: ${decoder.getImageOffset().y}`;
    const numDecompositions = decoder.getNumDecompositions();
    const numLayers = decoder.getNumLayers();
    const progessionOrder = ['unknown', 'LRCP', 'RLCP', 'RPCL', 'PCRL', 'CPRL'][decoder.getProgressionOrder() + 1];
    const reversible = decoder.getIsReversible();
    const blockDimensions = `${decoder.getBlockDimensions().width} x ${decoder.getBlockDimensions().height}`;
    const tileSize = `${decoder.getTileSize().width} x ${decoder.getTileSize().height}`;
    const tileOffset = `${decoder.getTileOffset().x}, ${decoder.getTileOffset().y}`;
    const colorTransform = decoder.getColorSpace();
    const decodedSize = `${decodedBufferInWASM.length.toLocaleString()} bytes`;
    const compressionRatio = `${(decodedBufferInWASM.length / encodedBufferInWASM.length).toFixed(2)}:1`;
    const encodedImageInfo = {
        columns: frameInfo.width,
        rows: frameInfo.height,
        bitsPerPixel: frameInfo.bitsPerSample,
        signed: frameInfo.isSigned,
        bytesPerPixel: imageInfo.bytesPerPixel,
        componentsPerPixel: frameInfo.componentCount,
    };
    const pixelData = (0,_getPixelData_js__rspack_import_1/* ["default"] */.A)(frameInfo, decodedBufferInWASM);
    const encodeOptions = {
        imageOffset,
        numDecompositions,
        numLayers,
        progessionOrder,
        reversible,
        blockDimensions,
        tileSize,
        tileOffset,
        colorTransform,
        decodedSize,
        compressionRatio,
    };
    return {
        ...imageInfo,
        pixelData,
        imageInfo: encodedImageInfo,
        encodeOptions,
        ...encodeOptions,
        ...encodedImageInfo,
    };
}
/* export default */ __webpack_exports__.A = (decodeAsync);


},
30871(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
const local = {
    JpegImage: undefined,
    decodeConfig: {},
};
function initialize(decodeConfig) {
    local.decodeConfig = decodeConfig;
    if (local.JpegImage) {
        return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
        __webpack_require__.e(/* import() */ 4051).then(__webpack_require__.bind(__webpack_require__, 1950))
            .then((module) => {
            local.JpegImage = module.default;
            resolve();
        })
            .catch(reject);
    });
}
async function decodeJPEGBaseline12BitAsync(imageFrame, pixelData) {
    await initialize();
    if (typeof local.JpegImage === 'undefined') {
        throw new Error('No JPEG Baseline decoder loaded');
    }
    const jpeg = new local.JpegImage();
    jpeg.parse(pixelData);
    jpeg.colorTransform = false;
    if (imageFrame.bitsAllocated === 8) {
        imageFrame.pixelData = jpeg.getData(imageFrame.columns, imageFrame.rows);
        return imageFrame;
    }
    else if (imageFrame.bitsAllocated === 16) {
        imageFrame.pixelData = jpeg.getData16(imageFrame.columns, imageFrame.rows);
        return imageFrame;
    }
}
/* export default */ __webpack_exports__.A = (decodeJPEGBaseline12BitAsync);


},
17210(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
/* import */ var _cornerstonejs_codec_libjpeg_turbo_8bit_decodewasmjs__rspack_import_0 = __webpack_require__(15864);
/* import */ var _getPixelData_js__rspack_import_1 = __webpack_require__(75878);
/* import */ var _wasmBasePath_js__rspack_import_2 = __webpack_require__(64792);

const libjpegTurboWasm = new URL(/* asset import */__webpack_require__(58674), __webpack_require__.b);


const local = {
    codec: undefined,
    decoder: undefined,
};
function initLibjpegTurbo(decodeConfig) {
    (0,_wasmBasePath_js__rspack_import_2/* .setWasmBasePathFromConfig */.hn)(decodeConfig);
    if (local.codec) {
        return Promise.resolve();
    }
    const libjpegTurboModule = _cornerstonejs_codec_libjpeg_turbo_8bit_decodewasmjs__rspack_import_0({
        locateFile: (f) => {
            if (f.endsWith('.wasm')) {
                return (0,_wasmBasePath_js__rspack_import_2/* .resolveWasmUrl */.Sq)('libjpegturbowasm_decode.wasm', libjpegTurboWasm);
            }
            return f;
        },
    });
    return new Promise((resolve, reject) => {
        libjpegTurboModule.then((instance) => {
            local.codec = instance;
            local.decoder = new instance.JPEGDecoder();
            resolve();
        }, reject);
    });
}
async function decodeAsync(compressedImageFrame, imageInfo) {
    await initLibjpegTurbo();
    const decoder = local.decoder;
    const encodedBufferInWASM = decoder.getEncodedBuffer(compressedImageFrame.length);
    encodedBufferInWASM.set(compressedImageFrame);
    decoder.decode();
    const frameInfo = decoder.getFrameInfo();
    const decodedPixelsInWASM = decoder.getDecodedBuffer();
    const encodedImageInfo = {
        columns: frameInfo.width,
        rows: frameInfo.height,
        bitsPerPixel: frameInfo.bitsPerSample,
        signed: imageInfo.signed,
        bytesPerPixel: imageInfo.bytesPerPixel,
        componentsPerPixel: frameInfo.componentCount,
    };
    const pixelData = (0,_getPixelData_js__rspack_import_1/* ["default"] */.A)(frameInfo, decodedPixelsInWASM);
    const encodeOptions = {
        frameInfo,
    };
    return {
        ...imageInfo,
        pixelData,
        imageInfo: encodedImageInfo,
        encodeOptions,
        ...encodeOptions,
        ...encodedImageInfo,
    };
}
const initialize = (/* unused pure expression or super */ null && (initLibjpegTurbo));

/* export default */ __webpack_exports__.A = (decodeAsync);


},
96799(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
/* import */ var _cornerstonejs_codec_charls_decodewasmjs__rspack_import_0 = __webpack_require__(79637);
/* import */ var _getPixelData_js__rspack_import_1 = __webpack_require__(75878);
/* import */ var _wasmBasePath_js__rspack_import_2 = __webpack_require__(64792);

const charlsWasm = new URL(/* asset import */__webpack_require__(28807), __webpack_require__.b);


const local = {
    codec: undefined,
    decoder: undefined,
    decodeConfig: {},
};
function getExceptionMessage(exception) {
    return typeof exception === 'number'
        ? local.codec.getExceptionMessage(exception)
        : exception;
}
function initialize(decodeConfig) {
    local.decodeConfig = decodeConfig;
    (0,_wasmBasePath_js__rspack_import_2/* .setWasmBasePathFromConfig */.hn)(decodeConfig);
    if (local.codec) {
        return Promise.resolve();
    }
    const charlsModule = _cornerstonejs_codec_charls_decodewasmjs__rspack_import_0({
        locateFile: (f) => {
            if (f.endsWith('.wasm')) {
                return (0,_wasmBasePath_js__rspack_import_2/* .resolveWasmUrl */.Sq)('charlswasm_decode.wasm', charlsWasm);
            }
            return f;
        },
    });
    return new Promise((resolve, reject) => {
        charlsModule.then((instance) => {
            local.codec = instance;
            local.decoder = new instance.JpegLSDecoder();
            resolve();
        }, reject);
    });
}
async function decodeAsync(compressedImageFrame, imageInfo) {
    try {
        await initialize();
        const decoder = local.decoder;
        const encodedBufferInWASM = decoder.getEncodedBuffer(compressedImageFrame.length);
        encodedBufferInWASM.set(compressedImageFrame);
        decoder.decode();
        const frameInfo = decoder.getFrameInfo();
        const interleaveMode = decoder.getInterleaveMode();
        const nearLossless = decoder.getNearLossless();
        const decodedPixelsInWASM = decoder.getDecodedBuffer();
        const encodedImageInfo = {
            columns: frameInfo.width,
            rows: frameInfo.height,
            bitsPerPixel: frameInfo.bitsPerSample,
            signed: imageInfo.signed,
            bytesPerPixel: imageInfo.bytesPerPixel,
            componentsPerPixel: frameInfo.componentCount,
        };
        const pixelData = (0,_getPixelData_js__rspack_import_1/* ["default"] */.A)(frameInfo, decodedPixelsInWASM, imageInfo.signed);
        const encodeOptions = {
            nearLossless,
            interleaveMode,
            frameInfo,
        };
        return {
            ...imageInfo,
            pixelData,
            imageInfo: encodedImageInfo,
            encodeOptions,
            ...encodeOptions,
            ...encodedImageInfo,
        };
    }
    catch (error) {
        throw getExceptionMessage(error);
    }
}
/* export default */ __webpack_exports__.A = (decodeAsync);


},
14392(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
const local = {
    DecoderClass: undefined,
    decodeConfig: {},
};
function initialize(decodeConfig) {
    local.decodeConfig = decodeConfig;
    if (local.DecoderClass) {
        return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
        __webpack_require__.e(/* import() */ 1558).then(__webpack_require__.bind(__webpack_require__, 65733)).then(({ Decoder }) => {
            local.DecoderClass = Decoder;
            resolve();
        }, reject);
    });
}
async function decodeJPEGLossless(imageFrame, pixelData) {
    await initialize();
    if (typeof local.DecoderClass === 'undefined') {
        throw new Error('No JPEG Lossless decoder loaded');
    }
    const decoder = new local.DecoderClass();
    const byteOutput = imageFrame.bitsAllocated <= 8 ? 1 : 2;
    const buffer = pixelData.buffer;
    const decompressedData = decoder.decode(buffer, pixelData.byteOffset, pixelData.length, byteOutput);
    imageFrame.planarConfiguration = 0;
    if (imageFrame.pixelRepresentation === 0) {
        if (imageFrame.bitsAllocated === 16) {
            imageFrame.pixelData = new Uint16Array(decompressedData.buffer);
            return imageFrame;
        }
        imageFrame.pixelData = new Uint8Array(decompressedData.buffer);
        return imageFrame;
    }
    imageFrame.pixelData = new Int16Array(decompressedData.buffer);
    return imageFrame;
}
/* export default */ __webpack_exports__.A = (decodeJPEGLossless);


},
47695(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";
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
  p: () => (expose)
});


},

}]);