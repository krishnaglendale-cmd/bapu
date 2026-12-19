(() => {
"use strict";
var __webpack_modules__ = ({
92257(__unused_rspack_module, __unused_rspack___webpack_exports__, __webpack_require__) {
/* import */ var comlink__rspack_import_0 = __webpack_require__(47695);
/* import */ var _kitware_vtk_js_Common_DataModel_ImageData__rspack_import_1 = __webpack_require__(41698);
/* import */ var _kitware_vtk_js_Common_Core_DataArray__rspack_import_2 = __webpack_require__(84472);


 /**
 * This object simulates a heavy task by implementing a sleep function and a recursive Fibonacci function.
 * It's used for testing or demonstrating purposes where a heavy or time-consuming task is needed.
 */ 
const obj = {
    getRange: ({ dimensions, origin, direction, spacing, scalarData })=>{
        const imageData = _kitware_vtk_js_Common_DataModel_ImageData__rspack_import_1/* ["default"].newInstance */.Ay.newInstance();
        imageData.setDimensions(dimensions);
        imageData.setOrigin(origin);
        imageData.setDirection(direction);
        imageData.setSpacing(spacing);
        const scalarArray = _kitware_vtk_js_Common_Core_DataArray__rspack_import_2/* ["default"].newInstance */.Ay.newInstance({
            name: 'Pixels',
            numberOfComponents: 1,
            values: scalarData
        });
        imageData.getPointData().setScalars(scalarArray);
        imageData.modified();
        const range = imageData.computeHistogram(imageData.getBounds());
        return range;
    },
    calcHistogram: ({ data, options })=>{
        if (options === undefined) {
            options = {};
        }
        const histogram = {
            numBins: options.numBins || 256,
            range: {
                min: 0,
                max: 0
            },
            bins: new Int32Array(1),
            maxBin: 0,
            maxBinValue: 0
        };
        let minToUse = options.min;
        let maxToUse = options.max;
        if (minToUse === undefined || maxToUse === undefined) {
            let min = Infinity;
            let max = -Infinity;
            let index = data.length;
            while(index--){
                const value = data[index];
                if (value < min) {
                    min = value;
                }
                if (value > max) {
                    max = value;
                }
            }
            minToUse = min;
            maxToUse = max;
        }
        histogram.range = {
            min: minToUse,
            max: maxToUse
        };
        const bins = new Int32Array(histogram.numBins);
        const binScale = histogram.numBins / (maxToUse - minToUse);
        for(let index = 0; index < data.length; index++){
            const value = data[index];
            if (value < minToUse) {
                continue;
            }
            if (value > maxToUse) {
                continue;
            }
            const bin = Math.floor((value - minToUse) * binScale);
            bins[bin] += 1;
        }
        histogram.bins = bins;
        histogram.maxBin = 0;
        histogram.maxBinValue = 0;
        for(let bin = 0; bin < histogram.numBins; bin++){
            if (histogram.bins[bin] > histogram.maxBinValue) {
                histogram.maxBin = bin;
                histogram.maxBinValue = histogram.bins[bin];
            }
        }
        return histogram;
    }
};
(0,comlink__rspack_import_0/* .expose */.p)(obj);


},
40350() {
/* (ignored) */

},

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// expose the modules object (__webpack_modules__)
__webpack_require__.m = __webpack_modules__;

// the startup function
__webpack_require__.x = () => {
// Load entry module and return exports
var __webpack_exports__ = __webpack_require__.O(undefined, ["2103", "9385", "3723", "899"], () => __webpack_require__(92257));
__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
return __webpack_exports__
};

// webpack/runtime/define_property_getters
(() => {
__webpack_require__.d = (exports, getters, values) => {
	var define = (defs, kind) => {
		for(var key in defs) {
			if(__webpack_require__.o(defs, key) && !__webpack_require__.o(exports, key)) {
				Object.defineProperty(exports, key, { enumerable: true, [kind]: defs[key] });
			}
		}
	};
	define(getters, "get");
	define(values, "value");
};
})();
// webpack/runtime/ensure_chunk
(() => {
__webpack_require__.f = {};
// This file contains only the entry chunk.
// The chunk loading function for additional chunks
__webpack_require__.e = (chunkId) => {
	return Promise.all(
		Object.keys(__webpack_require__.f).reduce((promises, key) => {
			__webpack_require__.f[key](chunkId, promises);
			return promises;
		}, [])
	);
};
})();
// webpack/runtime/get javascript chunk filename
(() => {
// This function allow to reference chunks
__webpack_require__.u = (chunkId) => {
  // return url for filenames not based on template
  if (chunkId === 2103) return "2103.bundle.1cf348e8.js";
if (chunkId === 9385) return "9385.bundle.fb0bbf4a.js";
if (chunkId === 3723) return "3723.bundle.43ff1971.js";
if (chunkId === 899) return "899.bundle.4e1aee7f.js";
  // return url for filenames based on template
  return "" + chunkId + ".javascript"
}
})();
// webpack/runtime/get mini-css chunk filename
(() => {
// This function allow to reference chunks
__webpack_require__.miniCssF = (chunkId) => {
  // return url for filenames not based on template
  
  // return url for filenames based on template
  return "" + chunkId + ".css"
}
})();
// webpack/runtime/has_own_property
(() => {
__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
})();
// webpack/runtime/node_module_decorator
(() => {
__webpack_require__.nmd = (module) => {
  module.paths = [];
  if (!module.children) module.children = [];
  return module;
};
})();
// webpack/runtime/on_chunk_loaded
(() => {
var deferred = [];
__webpack_require__.O = (result, chunkIds, fn, priority) => {
	if (chunkIds) {
		priority = priority || 0;
		for (var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--)
			deferred[i] = deferred[i - 1];
		deferred[i] = [chunkIds, fn, priority];
		return;
	}
	var notFulfilled = Infinity;
	for (var i = 0; i < deferred.length; i++) {
		var [chunkIds, fn, priority] = deferred[i];
		var fulfilled = true;
		for (var j = 0; j < chunkIds.length; j++) {
			if (
				(priority & (1 === 0) || notFulfilled >= priority) &&
				Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))
			) {
				chunkIds.splice(j--, 1);
			} else {
				fulfilled = false;
				if (priority < notFulfilled) notFulfilled = priority;
			}
		}
		if (fulfilled) {
			deferred.splice(i--, 1);
			var r = fn();
			if (r !== undefined) result = r;
		}
	}
	return result;
};

})();
// webpack/runtime/public_path
(() => {
__webpack_require__.p = "/bapu/radiology-test/ohif/";
})();
// webpack/runtime/startup_chunk_dependencies
(() => {
var next = __webpack_require__.x
__webpack_require__.x = () => {
  return Promise.all([2103,9385,3723,899].map(__webpack_require__.e, __webpack_require__)).then(next);
}
})();
// webpack/runtime/import_scripts_chunk_loading
(() => {
var importScriptsInstalledChunks = {6915: 1,};
// importScripts chunk loading
var importScriptsInstallChunk = (data) => {
    var [chunkIds, moreModules, runtime] = data;
    for (var moduleId in moreModules) {
        if (__webpack_require__.o(moreModules, moduleId)) {
            __webpack_require__.m[moduleId] = moreModules[moduleId];
        }
    }
    if (runtime) runtime(__webpack_require__);
    while (chunkIds.length) importScriptsInstalledChunks[chunkIds.pop()] = 1;
    importScriptsParentChunkLoadingFunction(data);
};

var importScriptsChunkLoadingGlobal = globalThis["rspackChunk_ohif_app"] ||= [];
var importScriptsParentChunkLoadingFunction = importScriptsChunkLoadingGlobal.push.bind(importScriptsChunkLoadingGlobal);
importScriptsChunkLoadingGlobal.push = importScriptsInstallChunk;
__webpack_require__.f.i = (chunkId, promises) => {
    
    // "1" is the signal for "already loaded
    if (!importScriptsInstalledChunks[chunkId]) {
        if (true) {
            
            importScripts(__webpack_require__.p + __webpack_require__.u(chunkId));
            
        }
    }
    
};

})();
// module factories are used so entry inlining is disabled
// run startup
var __webpack_exports__ = __webpack_require__.x();
})()
;