"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[997], {
97540(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ cornerstone_dicom_rt_src),
  extensionCornerstoneDicomRtLog: () => (/* reexport */ extensionCornerstoneDicomRtLog)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-cornerstone-dicom-rt"}')
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/id.js

const id = package_namespaceObject.UU;
const SOPClassHandlerName = 'dicom-rt';
const SOPClassHandlerId = `${id}.sopClassHandlerModule.${SOPClassHandlerName}`;


// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/index.js
var dist_esm = __webpack_require__(20325);
// EXTERNAL MODULE: ../../node_modules/dcmjs/index.mjs
var dcmjs = __webpack_require__(60593);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/loadRTStruct.js


const { DicomMessage, DicomMetaDictionary } = dcmjs["default"].data;
const dicomlab2RGB = dcmjs["default"].data.Colors.dicomlab2RGB; /**
 * Checks and loads contour data for RT Structure Set, handling both inline and bulk data URIs.
 * Processes ROIContourSequence to extract contour data and resolve any bulk data references.
 *
 * @async
 * @function checkAndLoadContourData
 * @param {Object} params - Parameters object
 * @param {Object} params.instance - Initial RT Structure instance
 * @param {Object} params.dataSource - Data source for retrieving bulk data
 * @param {Object} params.extensionManager - OHIF extension manager
 * @param {Object} params.rtStructDisplaySet - RT Structure display set
 * @param {Object} params.headers - HTTP headers for requests
 * @returns {Promise<Object>} Promise that resolves to the processed RT Structure instance with loaded contour data
 * @throws {Promise<string>} Rejects with error message if instance is invalid or data retrieval fails
 */ 
async function checkAndLoadContourData({ instance: initialInstance, dataSource, extensionManager, rtStructDisplaySet, headers }) {
    let instance = initialInstance;
    if (!instance || !instance.ROIContourSequence) {
        instance = await getRTStructInstance({
            extensionManager,
            rtStructDisplaySet,
            headers
        });
        if (!instance || !instance.ROIContourSequence) {
            return Promise.reject('Invalid instance object or ROIContourSequence');
        }
    }
    const promisesMap = new Map();
    for (const ROIContour of (0,dist_esm.asArray)(instance.ROIContourSequence)){
        const referencedROINumber = ROIContour.ReferencedROINumber;
        if (!ROIContour || !ROIContour.ContourSequence) {
            promisesMap.set(referencedROINumber, [
                Promise.resolve([])
            ]);
            continue;
        }
        for (const Contour of (0,dist_esm.asArray)(ROIContour.ContourSequence)){
            if (!Contour || !Contour.ContourData) {
                return Promise.reject('Invalid Contour or ContourData');
            }
            const contourData = Contour.ContourData;
            if (Array.isArray(contourData)) {
                promisesMap.has(referencedROINumber) ? promisesMap.get(referencedROINumber).push(Promise.resolve(contourData)) : promisesMap.set(referencedROINumber, [
                    Promise.resolve(contourData)
                ]);
            } else if (contourData && contourData.BulkDataURI) {
                const bulkDataURI = contourData.BulkDataURI;
                if (!dataSource || !dataSource.retrieve || !dataSource.retrieve.bulkDataURI) {
                    return Promise.reject('Invalid dataSource object or retrieve function');
                }
                const bulkDataPromise = dataSource.retrieve.bulkDataURI({
                    BulkDataURI: bulkDataURI,
                    StudyInstanceUID: instance.StudyInstanceUID,
                    SeriesInstanceUID: instance.SeriesInstanceUID,
                    SOPInstanceUID: instance.SOPInstanceUID
                });
                promisesMap.has(referencedROINumber) ? promisesMap.get(referencedROINumber).push(bulkDataPromise) : promisesMap.set(referencedROINumber, [
                    bulkDataPromise
                ]);
            } else if (contourData && contourData.InlineBinary) {
                const base64String = contourData.InlineBinary;
                const decodedText = atob(base64String);
                const rawValues = decodedText.split('\\');
                const result = []; // Ensure strictly that we have a full set of 3 coordinates
                if (rawValues.length % 3 !== 0) {
                    return Promise.reject('ContourData raw values not divisible by 3');
                }
                for(let i = 0; i < rawValues.length; i += 3){
                    if (i + 2 < rawValues.length) {
                        const x = parseFloat(rawValues[i]);
                        const y = parseFloat(rawValues[i + 1]);
                        const z = parseFloat(rawValues[i + 2]); // Only push if all three are valid numbers (filters out trailing empty splits)
                        if (!isNaN(x) && !isNaN(y) && !isNaN(z)) {
                            result.push(x);
                            result.push(y);
                            result.push(z);
                        } else {
                            return Promise.reject('Error parsing contourData from InlineBinary format');
                        }
                    }
                }
                promisesMap.has(referencedROINumber) ? promisesMap.get(referencedROINumber).push(result) : promisesMap.set(referencedROINumber, [
                    result
                ]);
            } else {
                return Promise.reject(`Invalid ContourData: ${contourData}`);
            }
        }
    }
    const resolvedPromisesMap = new Map();
    for (const [key, promiseArray] of promisesMap.entries()){
        resolvedPromisesMap.set(key, await Promise.allSettled(promiseArray));
    }
    (0,dist_esm.asArray)(instance.ROIContourSequence).forEach((ROIContour)=>{
        try {
            const referencedROINumber = ROIContour.ReferencedROINumber;
            const resolvedPromises = resolvedPromisesMap.get(referencedROINumber);
            if (ROIContour.ContourSequence) {
                (0,dist_esm.asArray)(ROIContour.ContourSequence).forEach((Contour, index)=>{
                    const promise = resolvedPromises[index];
                    if (promise.status === 'fulfilled') {
                        if (Array.isArray(promise.value) && promise.value.every((it)=>Number.isFinite(Number(it)))) {
                            Contour.ContourData = promise.value.map(Number);
                        } else {
                            const uint8Array = new Uint8Array(promise.value);
                            const textDecoder = new TextDecoder();
                            const dataUint8Array = textDecoder.decode(uint8Array);
                            if (typeof dataUint8Array === 'string' && dataUint8Array.includes('\\')) {
                                Contour.ContourData = dataUint8Array.split('\\').map(parseFloat);
                            } else {
                                Contour.ContourData = [];
                            }
                        }
                    } else {
                        console.error(promise.reason);
                    }
                });
            }
        } catch (error) {
            console.error(error);
        }
    });
    return instance;
} /**
 * Retrieves and parses RT Structure Set instance from DICOM data.
 * Uses the cornerstone utility module to load DICOM data and converts it to a naturalized dataset.
 *
 * @async
 * @function getRTStructInstance
 * @param {Object} params - Parameters object
 * @param {Object} params.extensionManager - OHIF extension manager
 * @param {Object} params.rtStructDisplaySet - RT Structure display set
 * @param {Object} params.headers - HTTP headers for requests
 * @returns {Promise<Object>} Promise that resolves to the parsed RT Structure dataset
 */ 
const getRTStructInstance = async ({ extensionManager, rtStructDisplaySet, headers })=>{
    const utilityModule = extensionManager.getModuleEntry('@ohif/extension-cornerstone.utilityModule.common');
    const { dicomLoaderService } = utilityModule.exports;
    const segArrayBuffer = await dicomLoaderService.findDicomDataPromise(rtStructDisplaySet, null, headers);
    const dicomData = DicomMessage.readFile(segArrayBuffer);
    const rtStructDataset = DicomMetaDictionary.naturalizeDataset(dicomData.dict);
    rtStructDataset._meta = DicomMetaDictionary.namifyDataset(dicomData.meta);
    return rtStructDataset;
}; /**
 * Main function to load and process RT Structure Set data.
 * Creates a structure set object with ROI contours, metadata, and visualization properties.
 * Handles both bulk data URI and inline contour data scenarios.
 *
 * @async
 * @function loadRTStruct
 * @param {Object} extensionManager - OHIF extension manager
 * @param {Object} rtStructDisplaySet - RT Structure display set to process
 * @param {Object} headers - HTTP headers for data requests
 * @returns {Promise<Object>} Promise that resolves to a structure set object containing:
 *   - StructureSetLabel: Label of the structure set
 *   - SeriesInstanceUID: Series instance UID
 *   - ROIContours: Array of ROI contour data with points and metadata
 *   - visible: Visibility state
 *   - ReferencedSOPInstanceUIDsSet: Set of referenced SOP instance UIDs
 */ 
async function loadRTStruct(extensionManager, rtStructDisplaySet, headers) {
    const dataSource = extensionManager.getActiveDataSource()[0];
    const { bulkDataURI } = dataSource.getConfig?.() || {}; // Set here is loading is asynchronous.
    // If this function throws its set back to false.
    rtStructDisplaySet.isLoaded = true;
    let instance = rtStructDisplaySet.instance;
    if (!bulkDataURI || !bulkDataURI.enabled) {
        instance = await getRTStructInstance({
            extensionManager,
            rtStructDisplaySet,
            headers
        });
    } else {
        instance = await checkAndLoadContourData({
            instance,
            dataSource,
            extensionManager,
            rtStructDisplaySet,
            headers
        });
    }
    const { StructureSetROISequence, ROIContourSequence, RTROIObservationsSequence } = instance; // Define our structure set entry and add it to the rtstruct module state.
    const structureSet = {
        StructureSetLabel: instance.StructureSetLabel,
        SeriesInstanceUID: instance.SeriesInstanceUID,
        ROIContours: [],
        visible: true,
        ReferencedSOPInstanceUIDsSet: new Set()
    };
    for (const ROIContour of (0,dist_esm.asArray)(ROIContourSequence)){
        const { ContourSequence } = ROIContour;
        if (!ContourSequence) {
            continue;
        }
        const contourPoints = [];
        for (const ContourSequenceItem of (0,dist_esm.asArray)(ContourSequence)){
            const { ContourData, NumberOfContourPoints, ContourGeometricType, ContourImageSequence } = ContourSequenceItem;
            const points = [];
            for(let p = 0; p < NumberOfContourPoints * 3; p += 3){
                points.push({
                    x: ContourData[p],
                    y: ContourData[p + 1],
                    z: ContourData[p + 2]
                });
            }
            const supportedContourTypesMap = new Map([
                [
                    'CLOSED_PLANAR',
                    false
                ],
                [
                    'OPEN_NONPLANAR',
                    false
                ],
                [
                    'OPEN_PLANAR',
                    false
                ],
                [
                    'POINT',
                    true
                ]
            ]);
            contourPoints.push({
                numberOfPoints: NumberOfContourPoints,
                points,
                type: ContourGeometricType,
                isSupported: supportedContourTypesMap.get(ContourGeometricType) ?? false
            });
            if (ContourImageSequence?.ReferencedSOPInstanceUID) {
                structureSet.ReferencedSOPInstanceUIDsSet.add(ContourImageSequence?.ReferencedSOPInstanceUID);
            }
        }
        _setROIContourMetadata(structureSet, StructureSetROISequence, RTROIObservationsSequence, ROIContour, contourPoints);
    }
    return structureSet;
} /**
 * Sets metadata for ROI contour data and adds it to the structure set.
 * Extracts ROI information from StructureSetROISequence and RTROIObservationsSequence,
 * then creates a complete ROI contour data object with visualization properties.
 *
 * @function _setROIContourMetadata
 * @param {Object} structureSet - The structure set object to add ROI contour to
 * @param {Array} StructureSetROISequence - Array of structure set ROI definitions
 * @param {Array} RTROIObservationsSequence - Array of RT ROI observations
 * @param {Object} ROIContour - ROI contour object containing contour data
 * @param {Array} contourPoints - Array of processed contour points
 */ 
function _setROIContourMetadata(structureSet, StructureSetROISequence, RTROIObservationsSequence, ROIContour, contourPoints) {
    const StructureSetROI = (0,dist_esm.asArray)(StructureSetROISequence ?? []).find((structureSetROI)=>structureSetROI.ROINumber === ROIContour.ReferencedROINumber);
    const ROIContourData = {
        ROINumber: StructureSetROI.ROINumber,
        ROIName: StructureSetROI.ROIName,
        ROIGenerationAlgorithm: StructureSetROI.ROIGenerationAlgorithm,
        ROIDescription: StructureSetROI.ROIDescription,
        contourPoints,
        visible: true,
        colorArray: []
    };
    _setROIContourDataColor(ROIContour, ROIContourData);
    if (RTROIObservationsSequence) {
        _setROIContourRTROIObservations(ROIContourData, RTROIObservationsSequence, ROIContour.ReferencedROINumber);
    }
    structureSet.ROIContours.push(ROIContourData);
} /**
 * Sets the display color for ROI contour data.
 * Uses ROIDisplayColor if available, otherwise converts RecommendedDisplayCIELabValue to RGB.
 *
 * @function _setROIContourDataColor
 * @param {Object} ROIContour - ROI contour object containing color information
 * @param {Object} ROIContourData - ROI contour data object to set color on
 */ 
function _setROIContourDataColor(ROIContour, ROIContourData) {
    let { ROIDisplayColor, RecommendedDisplayCIELabValue } = ROIContour;
    if (!ROIDisplayColor && RecommendedDisplayCIELabValue) {
        ROIDisplayColor = dicomlab2RGB(RecommendedDisplayCIELabValue);
    }
    if (ROIDisplayColor) {
        ROIContourData.colorArray = [
            ...ROIDisplayColor
        ];
    }
} /**
 * Sets RT ROI observations metadata for ROI contour data.
 * Finds matching RTROIObservations by ROINumber and adds observation details to contour data.
 *
 * @function _setROIContourRTROIObservations
 * @param {Object} ROIContourData - ROI contour data object to add observations to
 * @param {Array} RTROIObservationsSequence - Array of RT ROI observations
 * @param {number} ROINumber - ROI number to match observations
 */ 
function _setROIContourRTROIObservations(ROIContourData, RTROIObservationsSequence, ROINumber) {
    const RTROIObservations = (0,dist_esm.asArray)(RTROIObservationsSequence ?? []).find((RTROIObservations)=>RTROIObservations.ReferencedROINumber === ROINumber);
    if (RTROIObservations) {
        const { ObservationNumber, ROIObservationDescription, RTROIInterpretedType, ROIInterpreter } = RTROIObservations;
        ROIContourData.RTROIObservations = {
            ObservationNumber,
            ROIObservationDescription,
            RTROIInterpretedType,
            ROIInterpreter
        };
    }
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/getSopClassHandlerModule.ts






const { sopClassDictionary } = src.utils;
const sopClassUids = [
    sopClassDictionary.RTStructureSetStorage
];
const loadPromises = {}; /**
 * Adds the RTSTRUCT fields to `displaySet`, for the newest of its instances,
 * and finds the referenced display set. Shared by the legacy builder and the
 * split-rule path (the `rtStructureSet` handler).
 *
 * @returns false when the RTSTRUCT has no ReferencedSeriesSequence.
 */ 
function _extendDisplaySet(displaySet, { servicesManager, extensionManager }) {
    const { instances } = displaySet;
    src.utils.sortStudyInstances(instances); // Choose the LAST instance in the list as the most recently created one.
    const instance = instances[instances.length - 1];
    const { StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SeriesDescription = '', SeriesNumber, SOPClassUID, wadoRoot, wadoUri, wadoUriRoot, imageId: predecessorImageId } = instance; /**
   * The "SeriesDate" for a display set is really the display set date, which
   * should be the date of the instance being used - for a structure set that is
   * usually the structure set date/time, and for one saved into an existing
   * series only the instance level date/time reflects the save.
   */ 
    const { SeriesDate, SeriesTime } = src.utils.getLatestInstanceDateTime(instance);
    Object.assign(displaySet, {
        Modality: 'RTSTRUCT',
        loading: false,
        isReconstructable: false,
        SeriesDescription,
        SeriesNumber,
        SeriesDate,
        SeriesTime,
        SOPInstanceUID,
        SeriesInstanceUID,
        StudyInstanceUID,
        SOPClassHandlerId: SOPClassHandlerId,
        SOPClassUID,
        FrameOfReferenceUID: null,
        referencedImages: null,
        referencedSeriesInstanceUID: null,
        referencedDisplaySetInstanceUID: null,
        isDerivedDisplaySet: true,
        isLoaded: false,
        isHydrated: false,
        structureSet: null,
        sopClassUids,
        instance,
        predecessorImageId,
        wadoRoot,
        wadoUriRoot,
        wadoUri,
        isOverlayDisplaySet: true,
        label: SeriesDescription || `${i18n_src["default"].t('Series')} ${SeriesNumber} - ${i18n_src["default"].t('RTSTRUCT')}`
    });
    let referencedSeriesSequence = instance.ReferencedSeriesSequence;
    if (instance.ReferencedFrameOfReferenceSequence?.RTReferencedStudySequence && !instance.ReferencedSeriesSequence) {
        instance.ReferencedSeriesSequence = _deriveReferencedSeriesSequenceFromFrameOfReferenceSequence(instance.ReferencedFrameOfReferenceSequence);
        referencedSeriesSequence = instance.ReferencedSeriesSequence;
    }
    if (!referencedSeriesSequence) {
        console.error('ReferencedSeriesSequence is missing for the RTSTRUCT');
        return false;
    }
    const referencedSeries = (0,dist_esm.asArrayFirst)(referencedSeriesSequence);
    displaySet.referencedImages = (0,dist_esm.asArray)(referencedSeriesSequence).flatMap((series)=>(0,dist_esm.asArray)(series.ReferencedInstanceSequence ?? []));
    displaySet.referencedSeriesInstanceUID = referencedSeries.SeriesInstanceUID;
    displaySet.FrameOfReferenceUID = instance.ReferencedFrameOfReferenceSequence?.[0]?.FrameOfReferenceUID;
    const { displaySetService } = servicesManager.services;
    const referencedDisplaySets = displaySetService.getDisplaySetsForReferences(referencedSeriesSequence);
    if (referencedDisplaySets?.length > 1) {
        console.warn('Reference applies to more than 1 display set for Contours, applying only to first display set');
    }
    if (!referencedDisplaySets || referencedDisplaySets.length === 0) {
        const { unsubscribe } = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_ADDED, ({ displaySetsAdded })=>{
            const addedDisplaySet = displaySetsAdded[0];
            if (addedDisplaySet.SeriesInstanceUID === displaySet.referencedSeriesInstanceUID) {
                displaySet.referencedDisplaySetInstanceUID = addedDisplaySet.displaySetInstanceUID;
                displaySet.isReconstructable = addedDisplaySet.isReconstructable;
                displaySet.FrameOfReferenceUID = addedDisplaySet.FrameOfReferenceUID;
                unsubscribe();
            }
        });
    } else {
        const [referencedDisplaySet] = referencedDisplaySets;
        displaySet.referencedDisplaySetInstanceUID = referencedDisplaySet.displaySetInstanceUID;
        displaySet.isReconstructable = referencedDisplaySet.isReconstructable;
        displaySet.FrameOfReferenceUID = referencedDisplaySet.FrameOfReferenceUID;
    }
    displaySet.load = ({ headers, createSegmentation = true })=>_load(displaySet, servicesManager, extensionManager, headers, createSegmentation);
    return true;
}
function _getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    const displaySet = {
        displaySetInstanceUID: src.utils.guid(),
        instances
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
function _load(rtDisplaySet, servicesManager, extensionManager, headers, createSegmentation = true) {
    const { SOPInstanceUID } = rtDisplaySet;
    const { segmentationService } = servicesManager.services;
    if ((rtDisplaySet.loading || rtDisplaySet.isLoaded) && loadPromises[SOPInstanceUID] && _segmentationExists(rtDisplaySet)) {
        return loadPromises[SOPInstanceUID];
    }
    rtDisplaySet.loading = true; // We don't want to fire multiple loads, so we'll wait for the first to finish
    // and also return the same promise to any other callers.
    loadPromises[SOPInstanceUID] = new Promise(async (resolve, reject)=>{
        try {
            if (!rtDisplaySet.structureSet) {
                const structureSet = await loadRTStruct(extensionManager, rtDisplaySet, headers);
                rtDisplaySet.structureSet = structureSet;
            }
            if (createSegmentation) {
                await segmentationService.createSegmentationForRTDisplaySet(rtDisplaySet);
            }
            resolve();
        } catch (error) {
            reject(error);
        } finally{
            rtDisplaySet.loading = false;
        }
    });
    return loadPromises[SOPInstanceUID];
}
function _deriveReferencedSeriesSequenceFromFrameOfReferenceSequence(ReferencedFrameOfReferenceSequence) {
    const ReferencedSeriesSequence = [];
    (0,dist_esm.asArray)(ReferencedFrameOfReferenceSequence).forEach((referencedFrameOfReference)=>{
        const { RTReferencedStudySequence } = referencedFrameOfReference;
        (0,dist_esm.asArray)(RTReferencedStudySequence ?? []).forEach((rtReferencedStudy)=>{
            const { RTReferencedSeriesSequence } = rtReferencedStudy;
            (0,dist_esm.asArray)(RTReferencedSeriesSequence ?? []).forEach((rtReferencedSeries)=>{
                const ReferencedInstanceSequence = [];
                const { ContourImageSequence, SeriesInstanceUID } = rtReferencedSeries;
                (0,dist_esm.asArray)(ContourImageSequence ?? []).forEach((contourImage)=>{
                    ReferencedInstanceSequence.push({
                        ReferencedSOPInstanceUID: contourImage.ReferencedSOPInstanceUID,
                        ReferencedSOPClassUID: contourImage.ReferencedSOPClassUID
                    });
                });
                const referencedSeries = {
                    SeriesInstanceUID,
                    ReferencedInstanceSequence
                };
                ReferencedSeriesSequence.push(referencedSeries);
            });
        });
    });
    return ReferencedSeriesSequence;
}
function _segmentationExists(segDisplaySet) {
    return !!esm.segmentation.state.getSegmentation(segDisplaySet.displaySetInstanceUID);
}
function getSopClassHandlerModule(params) {
    const { servicesManager, extensionManager } = params;
    return [
        {
            name: 'dicom-rt',
            sopClassUids,
            getDisplaySetsFromSeries: (instances)=>{
                return _getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
            },
            handlerNames: [
                'rtStructureSet'
            ],
            extendDisplaySet: (displaySet, options)=>_extendDisplaySet(displaySet, options)
        }
    ];
}
/* export default */ var src_getSopClassHandlerModule = (getSopClassHandlerModule);

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/enums/index.js + 3 modules
var enums = __webpack_require__(36776);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/getCommandsModule.ts

const commandsModule = ({ commandsManager, servicesManager })=>{
    const services = servicesManager.services;
    const { displaySetService, viewportGridService } = services;
    const actions = {
        hydrateRTSDisplaySet: ({ displaySet, viewportId })=>{
            if (displaySet.Modality !== 'RTSTRUCT') {
                throw new Error('Display set is not an RTSTRUCT');
            }
            const referencedDisplaySet = displaySetService.getDisplaySetByUID(displaySet.referencedDisplaySetInstanceUID); // update the previously stored segmentationPresentation with the new viewportId
            // presentation so that when we put the referencedDisplaySet back in the viewport
            // it will have the correct segmentation representation hydrated
            commandsManager.runCommand('updateStoredSegmentationPresentation', {
                displaySet: displaySet,
                type: enums.SegmentationRepresentations.Contour
            }); // update the previously stored positionPresentation with the new viewportId
            // presentation so that when we put the referencedDisplaySet back in the viewport
            // it will be in the correct position zoom and pan
            commandsManager.runCommand('updateStoredPositionPresentation', {
                viewportId,
                displaySetInstanceUIDs: [
                    referencedDisplaySet.displaySetInstanceUID
                ]
            });
            viewportGridService.setDisplaySetsForViewport({
                viewportId,
                displaySetInstanceUIDs: [
                    referencedDisplaySet.displaySetInstanceUID
                ]
            });
        }
    };
    const definitions = {
        hydrateRTSDisplaySet: {
            commandFn: actions.hydrateRTSDisplaySet,
            storeContexts: [],
            options: {}
        }
    };
    return {
        actions,
        definitions,
        defaultContext: 'cornerstone-dicom-rt'
    };
};
/* export default */ var getCommandsModule = (commandsModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/log.ts
 /** The `ohif.extensionCornerstoneDicomRt` logger of `@ohif/extension-cornerstone-dicom-rt`. Call `getLogger(...)` for an area. */ 
const extensionCornerstoneDicomRtLog = src.ohifLog.getLogger('extensionCornerstoneDicomRt');

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-rt/src/index.tsx






const Component = /*#__PURE__*/ react.lazy(()=>{
    return Promise.all(/* import() */ [__webpack_require__.e(8868), __webpack_require__.e(924), __webpack_require__.e(9948)]).then(__webpack_require__.bind(__webpack_require__, 37999));
});
const OHIFCornerstoneRTViewport = (props)=>{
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
    getCommandsModule: getCommandsModule,
    /**
   * PanelModule should provide a list of panels that will be available in OHIF
   * for Modes to consume and render. Each panel is defined by a {name,
   * iconName, iconLabel, label, component} object. Example of a panel module
   * is the StudyBrowserPanel that is provided by the default extension in OHIF.
   */ getViewportModule ({ servicesManager, extensionManager, commandsManager }) {
        const ExtendedOHIFCornerstoneRTViewport = (props)=>{
            const $ = (0,compiler_runtime.c)(2);
            let t0;
            if ($[0] !== props) {
                t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneRTViewport, {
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
                name: 'dicom-rt',
                component: ExtendedOHIFCornerstoneRTViewport
            }
        ];
    },
    /**
   * SopClassHandlerModule should provide a list of sop class handlers that will be
   * available in OHIF for Modes to consume and use to create displaySets from Series.
   * Each sop class handler is defined by a { name, sopClassUids, getDisplaySetsFromSeries}.
   * Examples include the default sop class handler provided by the default extension
   */ getSopClassHandlerModule: src_getSopClassHandlerModule
};
/* export default */ var cornerstone_dicom_rt_src = (extension);



},

}]);