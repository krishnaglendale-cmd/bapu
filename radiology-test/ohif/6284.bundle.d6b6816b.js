"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[6284], {
37887(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ cornerstone_dicom_pmap_src),
  extensionCornerstoneDicomPmapLog: () => (/* reexport */ extensionCornerstoneDicomPmapLog)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-pmap/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-cornerstone-dicom-pmap"}')
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-pmap/src/id.js

const id = package_namespaceObject.UU;
const SOPClassHandlerName = 'dicom-pmap';
const SOPClassHandlerId = `${id}.sopClassHandlerModule.${SOPClassHandlerName}`;


// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/index.js + 80 modules
var dist_esm = __webpack_require__(98850);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-pmap/src/getSopClassHandlerModule.ts






const sopClassUids = [
    '1.2.840.10008.5.1.4.1.1.30'
]; /**
 * Adds the parametric map fields to `displaySet`, for the first of its
 * instances. Shared by the legacy builder and the split-rule path (the
 * `parametricMap` handler).
 *
 * @returns false when the map has no ReferencedSeriesSequence.
 */ 
function _extendDisplaySet(displaySet, { servicesManager, extensionManager }) {
    const instance = displaySet.instances[0];
    const { StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SeriesDescription, SeriesNumber, SOPClassUID, wadoRoot, wadoUri, wadoUriRoot } = instance; // The date/time of a display set is the date/time of the instance it shows,
    // chosen from all the attributes that instance carries.
    const { SeriesDate, SeriesTime } = src.utils.getLatestInstanceDateTime(instance);
    Object.assign(displaySet, {
        // "PMAP" is used in the viewer even though this is not a valid DICOM modality
        Modality: 'PMAP',
        isReconstructable: true,
        SeriesDescription,
        SeriesNumber,
        SeriesDate,
        SeriesTime,
        SOPInstanceUID,
        SeriesInstanceUID,
        StudyInstanceUID,
        SOPClassHandlerId: SOPClassHandlerId,
        SOPClassUID,
        referencedImages: null,
        referencedSeriesInstanceUID: null,
        referencedDisplaySetInstanceUID: null,
        referencedVolumeURI: null,
        referencedVolumeId: null,
        isDerivedDisplaySet: true,
        loadStatus: {
            loading: false,
            loaded: false
        },
        sopClassUids,
        instance,
        wadoRoot,
        wadoUriRoot,
        wadoUri,
        supportsWindowLevel: true,
        label: SeriesDescription || `${i18n_src["default"].t('Series')} ${SeriesNumber} - ${i18n_src["default"].t('PMAP')}`
    });
    const referencedSeriesSequence = instance.ReferencedSeriesSequence;
    if (!referencedSeriesSequence) {
        console.error('ReferencedSeriesSequence is missing for the parametric map');
        return false;
    }
    const referencedSeries = referencedSeriesSequence[0] || referencedSeriesSequence;
    displaySet.referencedImages = instance.ReferencedSeriesSequence.ReferencedInstanceSequence;
    displaySet.referencedSeriesInstanceUID = referencedSeries.SeriesInstanceUID; // Does not get the referenced displaySet during parametric displaySet creation
    // because it is still not available (getDisplaySetByUID returns `undefined`).
    displaySet.getReferenceDisplaySet = ()=>{
        const { displaySetService } = servicesManager.services;
        if (displaySet.referencedDisplaySetInstanceUID) {
            return displaySetService.getDisplaySetByUID(displaySet.referencedDisplaySetInstanceUID);
        }
        const referencedDisplaySets = displaySetService.getDisplaySetsForSeries(displaySet.referencedSeriesInstanceUID);
        if (!referencedDisplaySets || referencedDisplaySets.length === 0) {
            throw new Error('Referenced displaySet is missing for the parametric map');
        }
        const referencedDisplaySet = referencedDisplaySets[0];
        displaySet.referencedDisplaySetInstanceUID = referencedDisplaySet.displaySetInstanceUID;
        return referencedDisplaySet;
    }; // Does not get the referenced volumeId during parametric displaySet creation because the
    // referenced displaySet is still not available  (getDisplaySetByUID returns `undefined`).
    displaySet.getReferencedVolumeId = ()=>{
        if (displaySet.referencedVolumeId) {
            return displaySet.referencedVolumeId;
        }
        const referencedDisplaySet = displaySet.getReferenceDisplaySet();
        const referencedVolumeURI = referencedDisplaySet.displaySetInstanceUID;
        const referencedVolumeId = `${cornerstone_src.VOLUME_LOADER_SCHEME}:${referencedVolumeURI}`;
        displaySet.referencedVolumeURI = referencedVolumeURI;
        displaySet.referencedVolumeId = referencedVolumeId;
        return referencedVolumeId;
    };
    displaySet.load = async ({ headers })=>await _load(displaySet, servicesManager, extensionManager, headers);
    return true;
}
function _getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    const displaySet = {
        displaySetInstanceUID: `pmap.${src.utils.guid()}`,
        instances: [
            instances[0]
        ]
    };
    if (!_extendDisplaySet(displaySet, {
        servicesManager,
        extensionManager
    })) {
        return;
    }
    return [
        displaySet
    ];
}
const getRangeFromPixelData = (pixelData)=>{
    let lowest = pixelData[0];
    let highest = pixelData[0];
    for(let i = 1; i < pixelData.length; i++){
        if (pixelData[i] < lowest) {
            lowest = pixelData[i];
        }
        if (pixelData[i] > highest) {
            highest = pixelData[i];
        }
    }
    return [
        lowest,
        highest
    ];
};
async function _load(displaySet, servicesManager, extensionManager, headers) {
    const volumeId = `${cornerstone_src.VOLUME_LOADER_SCHEME}:${displaySet.displaySetInstanceUID}`;
    const volumeLoadObject = esm.cache.getVolumeLoadObject(volumeId);
    if (volumeLoadObject) {
        return volumeLoadObject.promise;
    }
    displaySet.loading = true;
    displaySet.isLoaded = false; // We don't want to fire multiple loads, so we'll wait for the first to finish
    // and also return the same promise to any other callers.
    const promise = _loadParametricMap({
        extensionManager,
        displaySet,
        headers
    });
    esm.cache.putVolumeLoadObject(volumeId, {
        promise
    }).catch((err)=>{
        throw err;
    });
    promise.then(()=>{
        displaySet.loading = false;
        displaySet.isLoaded = true; // Broadcast that loading is complete
        servicesManager.services.segmentationService._broadcastEvent(servicesManager.services.segmentationService.EVENTS.SEGMENTATION_LOADING_COMPLETE, {
            pmapDisplaySet: displaySet
        });
    }).catch((err)=>{
        displaySet.loading = false;
        displaySet.isLoaded = false;
        throw err;
    });
    return promise;
}
async function _loadParametricMap({ displaySet, headers }) {
    const arrayBuffer = await cornerstone_src.dicomLoaderService.findDicomDataPromise(displaySet, null, headers);
    const referencedVolumeId = displaySet.getReferencedVolumeId();
    const cachedReferencedVolume = esm.cache.getVolume(referencedVolumeId); // Parametric map can be loaded only if its referenced volume exists otherwise it will fail
    if (!cachedReferencedVolume) {
        throw new Error('Referenced Volume is missing for the PMAP, and stack viewport PMAP is not supported yet');
    }
    const { imageIds } = cachedReferencedVolume;
    const results = await dist_esm/* .adaptersPMAP.Cornerstone3D.ParametricMap.generateToolState */.X6.Cornerstone3D.ParametricMap.generateToolState(imageIds, arrayBuffer, esm.metaData);
    const { pixelData } = results;
    const TypedArrayConstructor = pixelData.constructor;
    const paramMapId = displaySet.displaySetInstanceUID;
    const derivedVolume = await esm.volumeLoader.createAndCacheDerivedVolume(referencedVolumeId, {
        volumeId: paramMapId,
        targetBuffer: {
            type: TypedArrayConstructor.name
        }
    });
    const newPixelData = new TypedArrayConstructor(pixelData.length);
    for(let i = 0; i < pixelData.length; i++){
        newPixelData[i] = pixelData[i] * 100;
    }
    derivedVolume.voxelManager.setCompleteScalarDataArray(newPixelData);
    const range = getRangeFromPixelData(newPixelData);
    const windowLevel = esm.utilities.windowLevel.toWindowLevel(range[0], range[1]);
    derivedVolume.metadata.voiLut = [
        windowLevel
    ];
    derivedVolume.loadStatus = {
        loaded: true
    };
    return derivedVolume;
}
function getSopClassHandlerModule(params) {
    const { servicesManager, extensionManager } = params;
    const getDisplaySetsFromSeries = (instances)=>{
        return _getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
    };
    return [
        {
            name: 'dicom-pmap',
            sopClassUids,
            getDisplaySetsFromSeries,
            handlerNames: [
                'parametricMap'
            ],
            extendDisplaySet: (displaySet, options)=>_extendDisplaySet(displaySet, options)
        }
    ];
}
/* export default */ var src_getSopClassHandlerModule = (getSopClassHandlerModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-pmap/src/log.ts
 /** The `ohif.extensionCornerstoneDicomPmap` logger of `@ohif/extension-cornerstone-dicom-pmap`. Call `getLogger(...)` for an area. */ 
const extensionCornerstoneDicomPmapLog = src.ohifLog.getLogger('extensionCornerstoneDicomPmap');

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-pmap/src/index.tsx





const Component = /*#__PURE__*/ react.lazy(()=>{
    return __webpack_require__.e(/* import() */ 1862).then(__webpack_require__.bind(__webpack_require__, 21653));
});
const OHIFCornerstonePMAPViewport = (props)=>{
    const $ = (0,compiler_runtime.c)(3);
    let t0;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: "Loading..."
        });
        $[0] = t0;
    } else {
        t0 = $[0];
    }
    let t1;
    if ($[1] !== props) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(react.Suspense, {
            fallback: t0,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(Component, {
                ...props
            })
        });
        $[1] = props;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}; /**
 * You can remove any of the following modules if you don't need them.
 */ 
const extension = {
    id: id,
    getViewportModule ({ servicesManager, extensionManager, commandsManager }) {
        const ExtendedOHIFCornerstonePMAPViewport = (props)=>{
            const $ = (0,compiler_runtime.c)(2);
            let t0;
            if ($[0] !== props) {
                t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstonePMAPViewport, {
                    servicesManager: servicesManager,
                    extensionManager: extensionManager,
                    commandsManager: commandsManager,
                    ...props
                });
                $[0] = props;
                $[1] = t0;
            } else {
                t0 = $[1];
            }
            return t0;
        };
        return [
            {
                name: 'dicom-pmap',
                component: ExtendedOHIFCornerstonePMAPViewport
            }
        ];
    },
    getSopClassHandlerModule: src_getSopClassHandlerModule
};
/* export default */ var cornerstone_dicom_pmap_src = (extension);



},

}]);