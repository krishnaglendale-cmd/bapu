"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[8833], {
5900(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_adapters__rspack_import_0 = __webpack_require__(98850);

const { CodeScheme: Cornerstone3DCodeScheme } = _cornerstonejs_adapters__rspack_import_0/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D;
const SCOORDTypes = {
    POINT: 'POINT',
    MULTIPOINT: 'MULTIPOINT',
    POLYLINE: 'POLYLINE',
    CIRCLE: 'CIRCLE',
    ELLIPSE: 'ELLIPSE'
};
const CodeNameCodeSequenceValues = {
    ImagingMeasurementReport: '126000',
    ImageLibrary: '111028',
    ImagingMeasurements: '126010',
    MeasurementGroup: '125007',
    ImageLibraryGroup: '126200',
    TrackingUniqueIdentifier: '112040',
    TrackingIdentifier: '112039',
    Finding: '121071',
    FindingSite: 'G-C0E3',
    FindingSiteSCT: '363698007' // SCT
};
const CodingSchemeDesignators = {
    SRT: 'SRT',
    SCT: 'SCT',
    CornerstoneCodeSchemes: [
        Cornerstone3DCodeScheme.CodingSchemeDesignator,
        'CST4'
    ]
};
const RelationshipType = {
    INFERRED_FROM: 'INFERRED FROM',
    CONTAINS: 'CONTAINS'
};
const enums = {
    CodeNameCodeSequenceValues,
    CodingSchemeDesignators,
    RelationshipType,
    SCOORDTypes
};
/* export default */ __webpack_exports__.Ay = (enums);

__webpack_require__.d(__webpack_exports__, {
}, {
  bY: CodingSchemeDesignators,
  n7: CodeNameCodeSequenceValues,
  sh: SCOORDTypes
});


},
83208(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Enums: () => (/* reexport */ enums/* ["default"] */.Ay),
  createReferencedImageDisplaySet: () => (/* reexport */ createReferencedImageDisplaySet/* ["default"] */.A),
  "default": () => (/* binding */ cornerstone_dicom_sr_src),
  extensionCornerstoneDicomSrLog: () => (/* reexport */ extensionCornerstoneDicomSrLog),
  hydrateStructuredReport: () => (/* reexport */ hydrateStructuredReport),
  srProtocol: () => (/* reexport */ srProtocol),
  toolNames: () => (/* reexport */ tools_toolNames)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/index.js + 80 modules
var esm = __webpack_require__(98850);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/utils/dist/esm/index.js
var dist_esm = __webpack_require__(20325);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var tools_dist_esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var core_dist_esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/gl-matrix/esm/index.js
var gl_matrix_esm = __webpack_require__(50341);
// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/enums.ts
var enums = __webpack_require__(5900);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/getRenderableData.ts



const EPSILON = 1e-4;
const getRenderableCoords = ({ GraphicData, ValueType, imageId })=>{
    const renderableData = [];
    if (ValueType === 'SCOORD3D') {
        for(let i = 0; i < GraphicData.length; i += 3){
            renderableData.push([
                GraphicData[i],
                GraphicData[i + 1],
                GraphicData[i + 2]
            ]);
        }
    } else {
        for(let i = 0; i < GraphicData.length; i += 2){
            const worldPos = core_dist_esm.utilities.imageToWorldCoords(imageId, [
                GraphicData[i],
                GraphicData[i + 1]
            ]);
            renderableData.push(worldPos);
        }
    }
    return renderableData;
};
function getRenderableData({ GraphicType, GraphicData, ValueType, imageId }) {
    let renderableData = [];
    switch(GraphicType){
        case enums/* .SCOORDTypes.POINT */.sh.POINT:
        case enums/* .SCOORDTypes.MULTIPOINT */.sh.MULTIPOINT:
        case enums/* .SCOORDTypes.POLYLINE */.sh.POLYLINE:
            {
                renderableData = getRenderableCoords({
                    GraphicData,
                    ValueType,
                    imageId
                });
                break;
            }
        case enums/* .SCOORDTypes.CIRCLE */.sh.CIRCLE:
            {
                const pointsWorld = getRenderableCoords({
                    GraphicData,
                    ValueType,
                    imageId
                });
                if (!imageId) {
                    // these calculations also do not seem to be needed, since everything works
                    // just fine when we skip them. At least for SCOORD3D annotations.
                    return pointsWorld;
                } // We do not have an explicit draw circle svg helper in Cornerstone3D at
                // this time, but we can use the ellipse svg helper to draw a circle, so
                // here we reshape the data for that purpose.
                const center = pointsWorld[0];
                const onPerimeter = pointsWorld[1];
                const radius = gl_matrix_esm.vec3.distance(center, onPerimeter);
                const imagePlaneModule = core_dist_esm.metaData.get('imagePlaneModule', imageId);
                if (!imagePlaneModule) {
                    throw new Error('No imagePlaneModule found');
                }
                const { columnCosines, rowCosines } = imagePlaneModule; // we need to get major/minor axis (which are both the same size major = minor)
                const firstAxisStart = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.scaleAndAdd(firstAxisStart, center, columnCosines, radius);
                const firstAxisEnd = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.scaleAndAdd(firstAxisEnd, center, columnCosines, -radius);
                const secondAxisStart = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.scaleAndAdd(secondAxisStart, center, rowCosines, radius);
                const secondAxisEnd = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.scaleAndAdd(secondAxisEnd, center, rowCosines, -radius);
                renderableData = [
                    firstAxisStart,
                    firstAxisEnd,
                    secondAxisStart,
                    secondAxisEnd
                ];
                break;
            }
        case enums/* .SCOORDTypes.ELLIPSE */.sh.ELLIPSE:
            {
                // But Cornerstone3D points are ordered as top, bottom, left, right for the
                // ellipse so we need to identify if the majorAxis is horizontal or vertical
                // and then choose the correct points to use for the ellipse.
                const pointsWorld = getRenderableCoords({
                    GraphicData,
                    ValueType,
                    imageId
                });
                if (!imageId) {
                    // these calculations also do not seem to be needed, since everything works
                    // just fine when we skip them. At least for SCOORD3D annotations.
                    return pointsWorld;
                }
                const majorAxisStart = gl_matrix_esm.vec3.fromValues(...pointsWorld[0]);
                const majorAxisEnd = gl_matrix_esm.vec3.fromValues(...pointsWorld[1]);
                const minorAxisStart = gl_matrix_esm.vec3.fromValues(...pointsWorld[2]);
                const minorAxisEnd = gl_matrix_esm.vec3.fromValues(...pointsWorld[3]);
                const majorAxisVec = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.sub(majorAxisVec, majorAxisEnd, majorAxisStart); // normalize majorAxisVec to avoid scaling issues
                gl_matrix_esm.vec3.normalize(majorAxisVec, majorAxisVec);
                const minorAxisVec = gl_matrix_esm.vec3.create();
                gl_matrix_esm.vec3.sub(minorAxisVec, minorAxisEnd, minorAxisStart);
                gl_matrix_esm.vec3.normalize(minorAxisVec, minorAxisVec);
                const imagePlaneModule = core_dist_esm.metaData.get('imagePlaneModule', imageId);
                if (!imagePlaneModule) {
                    throw new Error('imageId does not have imagePlaneModule metadata');
                }
                const { columnCosines } = imagePlaneModule; // find which axis is parallel to the columnCosines
                const columnCosinesVec = gl_matrix_esm.vec3.fromValues(...columnCosines);
                const projectedMajorAxisOnColVec = Math.abs(gl_matrix_esm.vec3.dot(columnCosinesVec, majorAxisVec));
                const projectedMinorAxisOnColVec = Math.abs(gl_matrix_esm.vec3.dot(columnCosinesVec, minorAxisVec));
                const absoluteOfMajorDotProduct = Math.abs(projectedMajorAxisOnColVec);
                const absoluteOfMinorDotProduct = Math.abs(projectedMinorAxisOnColVec);
                renderableData = [];
                if (Math.abs(absoluteOfMajorDotProduct - 1) < EPSILON) {
                    renderableData = [
                        pointsWorld[0],
                        pointsWorld[1],
                        pointsWorld[2],
                        pointsWorld[3]
                    ];
                } else if (Math.abs(absoluteOfMinorDotProduct - 1) < EPSILON) {
                    renderableData = [
                        pointsWorld[2],
                        pointsWorld[3],
                        pointsWorld[0],
                        pointsWorld[1]
                    ];
                } else {
                    console.warn('OBLIQUE ELLIPSE NOT YET SUPPORTED');
                }
                break;
            }
        default:
            console.warn('Unsupported GraphicType:', GraphicType);
    }
    return renderableData;
}
/* export default */ var utils_getRenderableData = (getRenderableData);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/tools/toolNames.ts
const toolNames = {
    DICOMSRDisplay: 'DICOMSRDisplay',
    SRLength: 'SRLength',
    SRBidirectional: 'SRBidirectional',
    SREllipticalROI: 'SREllipticalROI',
    SRCircleROI: 'SRCircleROI',
    SRArrowAnnotate: 'SRArrowAnnotate',
    SRAngle: 'SRAngle',
    SRCobbAngle: 'SRCobbAngle',
    SRRectangleROI: 'SRRectangleROI',
    SRPlanarFreehandROI: 'SRPlanarFreehandROI',
    SRPoint: 'SRPoint'
};
/* export default */ var tools_toolNames = (toolNames);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/addSRAnnotation.ts





const { MeasurementReport } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D; /**
 * Adds a DICOM SR (Structured Report) annotation to the annotation manager.
 * This function processes measurement data from DICOM SR and converts it into
 * a format suitable for display in the Cornerstone3D viewer.
 *
 * @param {Object} params - The parameters object
 * @param {Object} params.measurement - The DICOM SR measurement data containing coordinates, labels, and metadata
 * @param {Array} params.measurement.coords - Array of coordinate objects with GraphicType, ValueType, and other properties
 * @param {string} params.measurement.TrackingUniqueIdentifier - Unique identifier for the measurement
 * @param {string} params.measurement.TrackingIdentifier - Tracking identifier for adapter lookup
 * @param {Array} [params.measurement.labels] - Optional array of label objects
 * @param {string} [params.measurement.displayText] - Optional display text for the annotation
 * @param {Object} [params.measurement.textBox] - Optional text box configuration
 * @param {string|null} [params.imageId] - Optional image ID for the referenced image (defaults to null)
 * @param {number|null} [params.frameNumber] - Optional frame number for multi-frame images (defaults to null)
 * @param {Object} params.displaySet - The display set containing the image
 * @param {string} params.displaySet.displaySetInstanceUID - Unique identifier for the display set
 * @returns {void}
 *
 * @example
 * ```typescript
 * addSRAnnotation({
 *   measurement: {
 *     TrackingUniqueIdentifier: '1.2.3.4.5',
 *     TrackingIdentifier: 'POINT',
 *     coords: [{
 *       GraphicType: 'POINT',
 *       ValueType: 'SCOORD',
 *       // ... other coordinate properties
 *     }],
 *     labels: [{ value: 'Measurement Point' }],
 *     displayText: 'Point measurement'
 *   },
 *   imageId: 'wadouri:file://path/to/image.dcm', // Optional
 *   frameNumber: 0, // Optional
 *   displaySet: { displaySetInstanceUID: '1.2.3.4' }
 * });
 * ```
 */ 
function addSRAnnotation({ measurement, imageId = null, frameNumber = null, displaySet }) {
    let toolName = tools_toolNames.DICOMSRDisplay; /** 
   * @type {Object} Renderable data organized by graphic type
   * Groups coordinate data by GraphicType for efficient rendering
   */ 
    const renderableData = measurement.coords.reduce((acc, coordProps)=>{
        acc[coordProps.GraphicType] = acc[coordProps.GraphicType] || [];
        acc[coordProps.GraphicType].push(utils_getRenderableData({
            ...coordProps,
            imageId
        }));
        return acc;
    }, {});
    const { TrackingUniqueIdentifier } = measurement;
    const { ValueType: valueType, GraphicType: graphicType } = measurement.coords[0];
    const graphicTypePoints = renderableData[graphicType]; /**
   * TODO: Read the tool name from the DICOM SR identification type in the future.
   */ 
    let frameOfReferenceUID = null;
    let planeRestriction = null; /**
   * Store the view reference for use in initial navigation
   */ 
    if (imageId) {
        const imagePlaneModule = core_dist_esm.metaData.get('imagePlaneModule', imageId);
        frameOfReferenceUID = imagePlaneModule?.frameOfReferenceUID;
    } /**
   * Store the view reference for use in initial navigation
   */ 
    if (valueType === 'SCOORD3D') {
        frameOfReferenceUID = measurement.coords[0].ReferencedFrameOfReferenceSequence;
        planeRestriction = {
            FrameOfReferenceUID: frameOfReferenceUID,
            point: graphicTypePoints[0][0]
        };
    } /**
   * Store the view reference for use in initial navigation
   */ 
    measurement.viewReference = {
        planeRestriction,
        FrameOfReferenceUID: frameOfReferenceUID,
        referencedImageId: imageId
    }; /**
   * @type {Types.Annotation} The annotation object to be added to the annotation manager
   * Contains all necessary metadata and data for rendering the DICOM SR measurement
   */ 
    const SRAnnotation = {
        annotationUID: TrackingUniqueIdentifier,
        highlighted: false,
        isLocked: false,
        isPreview: toolName === tools_toolNames.DICOMSRDisplay,
        invalidated: false,
        metadata: {
            toolName,
            planeRestriction,
            valueType,
            graphicType,
            FrameOfReferenceUID: frameOfReferenceUID,
            referencedImageId: imageId,
            displaySetInstanceUID: displaySet.displaySetInstanceUID
        },
        data: {
            label: measurement.labels?.[0]?.value || undefined,
            displayText: measurement.displayText || undefined,
            handles: {
                textBox: measurement.textBox ?? {},
                points: graphicTypePoints[0]
            },
            cachedStats: {},
            frameNumber,
            renderableData,
            TrackingUniqueIdentifier,
            labels: measurement.labels
        }
    }; /**
   * Add the annotation to the annotation state manager.
   * Note: Using annotation.state.addAnnotation() instead of annotationManager.addAnnotation()
   * because the latter was not triggering annotation_added events properly.
   * 
   * @param {Types.Annotation} SRAnnotation - The annotation to add
   */ 
    tools_dist_esm.annotation.state.addAnnotation(SRAnnotation);
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/isRehydratable.ts

const { MeasurementReport: isRehydratable_MeasurementReport } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D; /**
 * Checks if the given `displaySet`can be rehydrated into the `measurementService`.
 *
 * @param {object} displaySet The SR `displaySet` to check.
 * @param {object[]} mappings The CornerstoneTools 4 mappings to the `measurementService`.
 * @returns {boolean} True if the SR can be rehydrated into the `measurementService`.
 */ 
function isRehydratable(displaySet, mappings) {
    if (!mappings || !mappings.length) {
        return false;
    }
    const mappingDefinitions = new Set();
    for (const m of mappings){
        mappingDefinitions.add(m.annotationType);
    }
    const { measurements } = displaySet;
    for(let i = 0; i < measurements.length; i++){
        const measurement = measurements[i];
        if (!measurement) {
            continue;
        }
        const { TrackingIdentifier = '', graphicType, graphicCode, pointsLength } = measurement;
        if (!TrackingIdentifier && !graphicType) {
            console.warn('No tracking identifier  or graphicType for measurement ', measurement);
            continue;
        }
        const adapter = isRehydratable_MeasurementReport.getAdapterForTrackingIdentifier(TrackingIdentifier);
        const adapters = isRehydratable_MeasurementReport.getAdaptersForTypes(graphicCode, graphicType, pointsLength);
        const hydratable = adapter && mappingDefinitions.has(adapter.toolType) || adapters && adapters.some((adapter)=>mappingDefinitions.has(adapter.toolType));
        if (hydratable) {
            return true;
        }
        console.log('Measurement is not rehydratable', TrackingIdentifier, measurements[i]);
    }
    console.log('No measurements found which were rehydratable');
    return false;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-cornerstone-dicom-sr"}')
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/id.js

const id = package_namespaceObject.UU;
const SOPClassHandlerName = 'dicom-sr';
const SOPClassHandlerId = `${id}.sopClassHandlerModule.${SOPClassHandlerName}`;
const SOPClassHandlerName3D = 'dicom-sr-3d';
const SOPClassHandlerId3D = `${id}.sopClassHandlerModule.${SOPClassHandlerName3D}`;


;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/getSopClassHandlerModule.ts









const { sopClassDictionary } = src.utils;
const { CORNERSTONE_3D_TOOLS_SOURCE_NAME, CORNERSTONE_3D_TOOLS_SOURCE_VERSION } = cornerstone_src.Enums;
const { MetadataProvider: metadataProvider } = src.classes;
const { TEXT_ANNOTATION_POSITION, COMMENT_CODE, CodeScheme: Cornerstone3DCodeScheme } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D; /**
 * TODO
 * - [ ] Add SR thumbnail
 * - [ ] Make viewport
 * - [ ] Get stacks from referenced displayInstanceUID and load into wrapped CornerStone viewport
 */ 
const sopClassUids = [
    sopClassDictionary.BasicTextSR,
    sopClassDictionary.EnhancedSR,
    sopClassDictionary.ComprehensiveSR,
    sopClassDictionary.Comprehensive3DSR,
    sopClassDictionary.XRayRadiationDoseSR
];
const validateSameStudyUID = (uid, instances)=>{
    instances.forEach((it)=>{
        if (it.StudyInstanceUID !== uid) {
            console.warn('Not all instances have the same UID', uid, it);
            throw new Error(`Instances ${it.SOPInstanceUID} does not belong to ${uid}`);
        }
    });
}; /**
 * Adds instances to the DICOM SR series, rather than creating a new
 * series, so that as SR's are saved, they append to the series, and the
 * key image display set gets updated as well, containing just the new series.
 * @param instances is a list of instances from THIS series that are not
 *     in this DICOM SR Display Set already.
 */ 
function addInstances(instances, _displaySetService) {
    this.instances.push(...instances);
    src.utils.sortStudyInstances(this.instances); // The last instance is the newest one, so is the one most interesting.
    // Eventually, the SR viewer should have the ability to choose which SR
    // gets loaded, and to navigate among them.
    this.instance = this.instances[this.instances.length - 1]; // The date/time of the display set is that of the instance it shows, so it
    // has to move with that instance.  The series level SeriesDate/SeriesTime
    // still hold those of the first report saved into the series, so leaving
    // them would show, and summarize by, a date older than the report shown and
    // older than the position the series list has just sorted this one into.
    const { SeriesDate, SeriesTime } = src.utils.getLatestInstanceDateTime(this.instance);
    this.SeriesDate = SeriesDate;
    this.SeriesTime = SeriesTime;
    this.isLoaded = false;
    return this;
} /**
 * DICOM SR SOP Class Handler
 * For all referenced images in the TID 1500/300 sections, add an image to the
 * display.
 * @param {InstanceMetadata[]} instances - A set of instances all from the same series
 * @param {AppTypes.ServicesManager} servicesManager - The services that can be used for creating
 * @param {AppTypes.ExtensionManager} extensionManager - The extension manager
 * @returns {Types.DisplaySet[]} The list of display sets created for the given instances object
 */ 
function _getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    if (!instances || !instances.length) {
        throw new Error('No instances were provided');
    }
    const displaySet = {
        displaySetInstanceUID: src.utils.guid(),
        instances
    };
    _extendDisplaySet(displaySet, {
        servicesManager,
        extensionManager
    });
    return [
        displaySet
    ];
} /**
 * Adds the SR fields to `displaySet`, for the newest of its instances. Shared
 * by the legacy builder and the split-rule path (the `structuredReport`
 * handler).
 */ 
function _extendDisplaySet(displaySet, { servicesManager, extensionManager }) {
    const { instances } = displaySet;
    src.utils.sortStudyInstances(instances); // The last instance is the newest one, so is the one most interesting.
    // Eventually, the SR viewer should have the ability to choose which SR
    // gets loaded, and to navigate among them.
    const instance = instances[instances.length - 1];
    const { StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SeriesDescription, SeriesNumber, ConceptNameCodeSequence, SOPClassUID, imageId: predecessorImageId } = instance;
    validateSameStudyUID(instance.StudyInstanceUID, instances); // The date/time of the display set is that of the instance it shows.  A
    // report saved into an existing series keeps the original SeriesDate, so only
    // the instance level content date/time places it as the newest one.
    const { SeriesDate, SeriesTime } = src.utils.getLatestInstanceDateTime(instance);
    const is3DSR = SOPClassUID === sopClassDictionary.Comprehensive3DSR;
    const conceptIsImagingMeasurementReport = ConceptNameCodeSequence?.CodeValue === enums/* .CodeNameCodeSequenceValues.ImagingMeasurementReport */.n7.ImagingMeasurementReport; // A report flagged as an Imaging Measurement Report but stored without its
    // report body (no ContentSequence / (0040,A730)) cannot be parsed or rendered
    // as one. Treat it as a plain SR so neither the loader nor the SR viewport
    // takes the measurement path (which calls `.find` on the missing content and
    // assumes at least one measurement exists), both of which would crash.
    const hasReportContent = !!instance.ContentSequence;
    const isImagingMeasurementReport = conceptIsImagingMeasurementReport && hasReportContent; // Surface the empty report through the standard display set message list, so
    // it is reported in the display set tray like any other display set problem.
    const messages = new src.DisplaySetMessageList();
    if (!hasReportContent) {
        messages.addMessage(src.DisplaySetMessage.CODES.MISSING_REPORT_CONTENT);
    }
    Object.assign(displaySet, {
        Modality: 'SR',
        SeriesDescription,
        SeriesNumber,
        SeriesDate,
        SeriesTime,
        SOPInstanceUID,
        SeriesInstanceUID,
        StudyInstanceUID,
        SOPClassHandlerId: is3DSR ? SOPClassHandlerId3D : SOPClassHandlerId,
        SOPClassUID,
        referencedImages: null,
        measurements: null,
        isDerivedDisplaySet: true,
        isLoaded: false,
        isImagingMeasurementReport,
        messages,
        sopClassUids,
        instance,
        predecessorImageId,
        addInstances,
        label: SeriesDescription || `${i18n_src["default"].t('Series')} ${SeriesNumber} - ${i18n_src["default"].t('SR')}`
    });
    displaySet.load = ()=>_load(displaySet, servicesManager, extensionManager);
} /**
 * Loads the display set with the given services and extension manager.
 * @param srDisplaySet - The display set to load.
 * @param servicesManager - The services manager containing displaySetService and measurementService.
 * @param extensionManager - The extension manager containing data sources.
 */ 
async function _load(srDisplaySet, servicesManager, extensionManager) {
    const { displaySetService, measurementService } = servicesManager.services;
    const dataSources = extensionManager.getDataSources();
    const dataSource = dataSources[0];
    const { ContentSequence } = srDisplaySet.instance;
    async function retrieveBulkData(obj, parentObj = null, key = null) {
        for(const prop in obj){
            if (typeof obj[prop] === 'object' && obj[prop] !== null) {
                await retrieveBulkData(obj[prop], obj, prop);
            } else if (Array.isArray(obj[prop])) {
                await Promise.all(obj[prop].map((item)=>retrieveBulkData(item, obj, prop)));
            } else if (prop === 'BulkDataURI') {
                const value = await dataSource.retrieve.bulkDataURI({
                    BulkDataURI: obj[prop],
                    StudyInstanceUID: srDisplaySet.instance.StudyInstanceUID,
                    SeriesInstanceUID: srDisplaySet.instance.SeriesInstanceUID,
                    SOPInstanceUID: srDisplaySet.instance.SOPInstanceUID
                });
                if (parentObj && key) {
                    parentObj[key] = new Float32Array(value);
                }
            }
        }
    }
    if (srDisplaySet.isLoaded !== true) {
        await retrieveBulkData(ContentSequence);
    }
    if (srDisplaySet.isImagingMeasurementReport) {
        srDisplaySet.referencedImages = _getReferencedImagesList(ContentSequence);
        srDisplaySet.measurements = _getMeasurements(ContentSequence);
    } else {
        srDisplaySet.referencedImages = [];
        srDisplaySet.measurements = [];
    }
    const { predecessorImageId } = srDisplaySet;
    for (const measurement of srDisplaySet.measurements){
        measurement.predecessorImageId = predecessorImageId;
    }
    const mappings = measurementService.getSourceMappings(CORNERSTONE_3D_TOOLS_SOURCE_NAME, CORNERSTONE_3D_TOOLS_SOURCE_VERSION);
    srDisplaySet.isHydrated = false;
    srDisplaySet.isRehydratable = isRehydratable(srDisplaySet, mappings);
    srDisplaySet.isLoaded = true; /** Check currently added displaySets and add measurements if the sources exist.
   *  Walk the SR's study first in default series order (not load order) so SCOORD3D
   *  FrameOfReference matching picks a stable series when several share FOR. */ 
    const displaySetsForSRPass = src.utils.sortDisplaySetsCopy(displaySetService.activeDisplaySets, {
        studyInstanceUIDFirst: srDisplaySet.StudyInstanceUID
    });
    displaySetsForSRPass.forEach((activeDisplaySet)=>{
        _checkIfCanAddMeasurementsToDisplaySet(srDisplaySet, activeDisplaySet, dataSource, servicesManager);
    }); /** Subscribe to new displaySets as the source may come in after */ 
    displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_ADDED, (data)=>{
        const { displaySetsAdded } = data; /**
     * If there are still some measurements that have not yet been loaded into cornerstone,
     * See if we can load them onto any of the new displaySets.
     */ 
        displaySetsAdded.forEach((newDisplaySet)=>{
            _checkIfCanAddMeasurementsToDisplaySet(srDisplaySet, newDisplaySet, dataSource, servicesManager);
        });
    });
}
function _measurementBelongsToDisplaySet({ measurement, displaySet }) {
    return measurement.coords[0].ReferencedFrameOfReferenceSequence === displaySet.FrameOfReferenceUID;
}
function _checkIfCanAddMeasurementsToDisplaySet(srDisplaySet, newDisplaySet, dataSource, servicesManager) {
    const { customizationService } = servicesManager.services;
    const unloadedMeasurements = srDisplaySet.measurements.filter((measurement)=>measurement.loaded === false); // An SR measurement references source images, never the images of a derived
    // display set, which is why hydration already leaves those out. Walking one
    // here is worse than useless: once a SEG is hydrated its display set carries the
    // labelmap's `derived:` image ids, which resolve to no UIDs (the destructure
    // below then throws), and a SEG shares its source's FrameOfReferenceUID, so a
    // SCOORD3D measurement could otherwise land on it. The three flags below all
    // mark a derived display set: a SEG loaded from the server sets
    // `isDerivedDisplaySet`, and one made in the client sets `isDerived` and
    // `isOverlayDisplaySet`.
    if (!unloadedMeasurements.length || newDisplaySet.unsupported || newDisplaySet.isDerivedDisplaySet || newDisplaySet.isDerived || newDisplaySet.isOverlayDisplaySet) {
        return;
    } // Create a Map to efficiently look up ImageIds by SOPInstanceUID and frame number
    const imageIdMap = new Map();
    const imageIds = dataSource.getImageIdsForDisplaySet(newDisplaySet);
    for (const imageId of imageIds){
        // know, for example an id of a custom SOP class handler or of a data source
        // that marks no derived flag. Skip that image id, and do not throw.
        const uids = metadataProvider.getUIDsFromImageID(imageId);
        if (!uids) {
            continue;
        }
        const { SOPInstanceUID, frameNumber } = uids;
        const key = `${SOPInstanceUID}:${frameNumber || 1}`;
        imageIdMap.set(key, imageId);
    }
    if (!unloadedMeasurements?.length) {
        return;
    }
    const is3DSR = srDisplaySet.SOPClassUID === sopClassDictionary.Comprehensive3DSR;
    for(let j = unloadedMeasurements.length - 1; j >= 0; j--){
        let measurement = unloadedMeasurements[j];
        const is3DMeasurement = measurement.coords?.[0]?.ValueType === 'SCOORD3D';
        const onBeforeSRAddMeasurement = customizationService.getCustomization('onBeforeSRAddMeasurement');
        if (typeof onBeforeSRAddMeasurement === 'function') {
            measurement = onBeforeSRAddMeasurement({
                measurement,
                StudyInstanceUID: srDisplaySet.StudyInstanceUID,
                SeriesInstanceUID: srDisplaySet.SeriesInstanceUID
            });
        } // if it is 3d SR we can just add the SR annotation
        if (is3DSR && is3DMeasurement && _measurementBelongsToDisplaySet({
            measurement,
            displaySet: newDisplaySet
        })) {
            addSRAnnotation({
                measurement,
                displaySet: newDisplaySet
            });
            measurement.loaded = true;
            measurement.displaySetInstanceUID = newDisplaySet.displaySetInstanceUID;
            unloadedMeasurements.splice(j, 1);
            continue;
        }
        const referencedSOPSequence = measurement.coords[0].ReferencedSOPSequence;
        if (!referencedSOPSequence) {
            continue;
        }
        const { ReferencedSOPInstanceUID } = referencedSOPSequence;
        const frame = _getReferencedFrameNumber(referencedSOPSequence);
        const key = `${ReferencedSOPInstanceUID}:${frame}`;
        const imageId = imageIdMap.get(key);
        if (imageId && _measurementReferencesSOPInstanceUID(measurement, ReferencedSOPInstanceUID, frame)) {
            addSRAnnotation({
                measurement,
                imageId,
                frameNumber: frame,
                displaySet: newDisplaySet
            });
            measurement.loaded = true;
            measurement.imageId = imageId;
            measurement.displaySetInstanceUID = newDisplaySet.displaySetInstanceUID;
            measurement.ReferencedSOPInstanceUID = ReferencedSOPInstanceUID;
            measurement.frameNumber = frame;
            unloadedMeasurements.splice(j, 1);
        }
    }
} /**
 * The first ReferencedFrameNumber of a ReferencedSOPSequence item, or 1.
 * dcmjs 1.0 gives a one-value IS 1-n as a list, and an empty element as `[]`
 * (an invalid but seen DICOM value), so both read as frame 1.
 */ 
function _getReferencedFrameNumber(referencedSOPSequence) {
    return Number((0,dist_esm.asArray)(referencedSOPSequence?.ReferencedFrameNumber)[0]) || 1;
} /**
 * Checks if a measurement references a specific SOP Instance UID.
 * @param {any} measurement - The measurement object.
 * @param {string} sopInstanceUID - The SOP Instance UID to check against.
 * @param {number} frameNumber - The frame number to check against (optional).
 * @returns {boolean} True if the measurement references the specified SOP Instance UID, false otherwise.
 */ 
function _measurementReferencesSOPInstanceUID(measurement, SOPInstanceUID, frameNumber) {
    const { coords } = measurement; /**
   * NOTE: The ReferencedFrameNumber can be multiple values according to the DICOM
   * Standard. But for now, we will support only one ReferenceFrameNumber.
   */ 
    const ReferencedFrameNumber = _getReferencedFrameNumber(measurement.coords[0].ReferencedSOPSequence);
    if (frameNumber && Number(frameNumber) !== ReferencedFrameNumber) {
        return false;
    }
    for(let j = 0; j < coords.length; j++){
        const coord = coords[j];
        const { ReferencedSOPInstanceUID } = coord.ReferencedSOPSequence;
        if (ReferencedSOPInstanceUID === SOPInstanceUID) {
            return true;
        }
    }
    return false;
} /**
 * Retrieves the SOP class handler module.
 *
 * @param {OhifTypes.Extensions.ExtensionParams} params - The extension parameters.
 * @returns {Array} An array containing the SOP class handler modules.
 */ 
function getSopClassHandlerModule(params) {
    const { servicesManager, extensionManager } = params;
    const getDisplaySetsFromSeries = (instances)=>{
        return _getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
    };
    return [
        {
            name: SOPClassHandlerName,
            sopClassUids,
            getDisplaySetsFromSeries,
            handlerNames: [
                'structuredReport'
            ],
            extendDisplaySet: _extendDisplaySet
        },
        {
            name: SOPClassHandlerName3D,
            sopClassUids: [
                sopClassDictionary.Comprehensive3DSR
            ],
            getDisplaySetsFromSeries,
            handlerNames: [
                'structuredReport'
            ],
            extendDisplaySet: _extendDisplaySet
        }
    ];
} /**
 * Retrieves the measurements from the ImagingMeasurementReportContentSequence.
 *
 * @param {any[]} imagingMeasurementReportContentSequence - The ImagingMeasurementReportContentSequence array.
 * @returns {any[]} The array of measurements.
 */ 
function _getMeasurements(ImagingMeasurementReportContentSequence) {
    const ImagingMeasurements = _getSequenceAsArray(ImagingMeasurementReportContentSequence).find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.ImagingMeasurements */.n7.ImagingMeasurements);
    if (!ImagingMeasurements) {
        return [];
    }
    const MeasurementGroups = _getSequenceAsArray(ImagingMeasurements.ContentSequence).filter((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.MeasurementGroup */.n7.MeasurementGroup);
    const mergedContentSequencesByTrackingUniqueIdentifiers = _getMergedContentSequencesByTrackingUniqueIdentifiers(MeasurementGroups);
    const measurements = [];
    Object.keys(mergedContentSequencesByTrackingUniqueIdentifiers).forEach((trackingUniqueIdentifier)=>{
        const mergedContentSequence = mergedContentSequencesByTrackingUniqueIdentifiers[trackingUniqueIdentifier];
        const measurement = _processMeasurement(mergedContentSequence);
        if (measurement) {
            measurements.push(measurement);
        }
    });
    return measurements;
} /**
 * Retrieves merged content sequences by tracking unique identifiers.
 *
 * @param {any[]} measurementGroups - The measurement groups.
 * @returns {Object} The merged content sequences by tracking unique identifiers.
 */ 
function _getMergedContentSequencesByTrackingUniqueIdentifiers(MeasurementGroups) {
    const mergedContentSequencesByTrackingUniqueIdentifiers = {};
    MeasurementGroups.forEach((MeasurementGroup)=>{
        const ContentSequence = _getSequenceAsArray(MeasurementGroup.ContentSequence);
        const TrackingUniqueIdentifierItem = ContentSequence.find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.TrackingUniqueIdentifier */.n7.TrackingUniqueIdentifier);
        if (!TrackingUniqueIdentifierItem) {
            console.warn('No Tracking Unique Identifier, skipping ambiguous measurement.');
        }
        const trackingUniqueIdentifier = TrackingUniqueIdentifierItem.UID;
        if (mergedContentSequencesByTrackingUniqueIdentifiers[trackingUniqueIdentifier] === undefined) {
            mergedContentSequencesByTrackingUniqueIdentifiers[trackingUniqueIdentifier] = [
                ...ContentSequence
            ];
        } else {
            // Information in the merged ContentSequence anyway.
            ContentSequence.forEach((item)=>{
                if (item.ConceptNameCodeSequence.CodeValue !== enums/* .CodeNameCodeSequenceValues.TrackingUniqueIdentifier */.n7.TrackingUniqueIdentifier) {
                    mergedContentSequencesByTrackingUniqueIdentifiers[trackingUniqueIdentifier].push(item);
                }
            });
        }
    });
    return mergedContentSequencesByTrackingUniqueIdentifiers;
} /**
 * Processes the measurement based on the merged content sequence.
 * If the merged content sequence contains SCOORD or SCOORD3D value types,
 * it calls the _processTID1410Measurement function.
 * Otherwise, it calls the _processNonGeometricallyDefinedMeasurement function.
 *
 * @param {any[]} mergedContentSequence - The merged content sequence to process.
 * @returns {any} The processed measurement result.
 */ 
function _processMeasurement(mergedContentSequence) {
    if (mergedContentSequence.some((group)=>isScoordOr3d(group) && !isTextPosition(group))) {
        return _processTID1410Measurement(mergedContentSequence);
    }
    return _processNonGeometricallyDefinedMeasurement(mergedContentSequence);
} /**
 * Processes TID 1410 style measurements from the mergedContentSequence.
 * TID 1410 style measurements have a SCOORD or SCOORD3D at the top level,
 * and non-geometric representations where each NUM has "INFERRED FROM" SCOORD/SCOORD3D.
 *
 * @param {any[]} mergedContentSequence - The merged content sequence containing the measurements.
 * @returns {any} The measurement object containing the loaded status, labels, coordinates, tracking unique identifier, and tracking identifier.
 */ 
function _processTID1410Measurement(mergedContentSequence) {
    // And non-geometric representations where each NUM has "INFERRED FROM" SCOORD/SCOORD3D
    const graphicItem = mergedContentSequence.find((group)=>group.ValueType === 'SCOORD' || group.ValueType === 'SCOORD3D');
    const UIDREFContentItem = mergedContentSequence.find((group)=>group.ValueType === 'UIDREF');
    const TrackingIdentifierContentItem = mergedContentSequence.find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.TrackingIdentifier */.n7.TrackingIdentifier);
    if (!graphicItem) {
        console.warn(`graphic ValueType ${graphicItem.ValueType} not currently supported, skipping annotation.`);
        return;
    }
    const NUMContentItems = mergedContentSequence.filter((group)=>group.ValueType === 'NUM');
    const { ConceptNameCodeSequence: conceptNameItem } = graphicItem;
    const { CodeValue: graphicValue, CodingSchemeDesignator: graphicDesignator } = conceptNameItem;
    const graphicCode = `${graphicDesignator}:${graphicValue}`;
    const pointDataItem = _getCoordsFromSCOORDOrSCOORD3D(graphicItem);
    const is3DMeasurement = pointDataItem.ValueType === 'SCOORD3D';
    const pointLength = is3DMeasurement ? 3 : 2;
    const pointsLength = pointDataItem.GraphicData.length / pointLength;
    const measurement = {
        loaded: false,
        labels: [],
        coords: [
            pointDataItem
        ],
        TrackingUniqueIdentifier: UIDREFContentItem.UID,
        TrackingIdentifier: TrackingIdentifierContentItem.TextValue,
        graphicCode,
        is3DMeasurement,
        pointsLength,
        graphicType: pointDataItem.GraphicType
    };
    NUMContentItems.forEach((item)=>{
        const { ConceptNameCodeSequence, MeasuredValueSequence } = item; // An unavailable measurement has an empty MeasuredValueSequence: no label.
        const measuredValue = (0,dist_esm.asArrayFirst)(MeasuredValueSequence);
        if (measuredValue) {
            measurement.labels.push(_getLabelFromMeasuredValueSequence(ConceptNameCodeSequence, measuredValue));
        }
    });
    const findingSites = mergedContentSequence.filter((item)=>item.ConceptNameCodeSequence.CodingSchemeDesignator === enums/* .CodingSchemeDesignators.SCT */.bY.SCT && item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.FindingSiteSCT */.n7.FindingSiteSCT);
    if (findingSites.length) {
        measurement.labels.push({
            label: enums/* .CodeNameCodeSequenceValues.FindingSiteSCT */.n7.FindingSiteSCT,
            value: findingSites[0].ConceptCodeSequence.CodeMeaning
        });
    }
    return measurement;
} /**
 * Processes the non-geometrically defined measurement from the merged content sequence.
 *
 * @param {any[]} mergedContentSequence The merged content sequence containing the measurement data.
 * @returns {any} The processed measurement object.
 */ 
function _processNonGeometricallyDefinedMeasurement(mergedContentSequence) {
    const NUMContentItems = mergedContentSequence.filter((group)=>group.ValueType === 'NUM');
    const UIDREFContentItem = mergedContentSequence.find((group)=>group.ValueType === 'UIDREF');
    const TrackingIdentifierContentItem = mergedContentSequence.find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.TrackingIdentifier */.n7.TrackingIdentifier);
    const finding = mergedContentSequence.find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.Finding */.n7.Finding);
    const findingSites = mergedContentSequence.filter((item)=>item.ConceptNameCodeSequence.CodingSchemeDesignator === enums/* .CodingSchemeDesignators.SRT */.bY.SRT && item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.FindingSite */.n7.FindingSite);
    const commentSites = mergedContentSequence.filter((item)=>item.ConceptNameCodeSequence.CodingSchemeDesignator === COMMENT_CODE.schemeDesignator && item.ConceptNameCodeSequence.CodeValue === COMMENT_CODE.value);
    const measurement = {
        loaded: false,
        labels: [],
        coords: [],
        TrackingUniqueIdentifier: UIDREFContentItem.UID,
        TrackingIdentifier: TrackingIdentifierContentItem.TextValue
    };
    if (commentSites) {
        for (const group of commentSites){
            if (group.TextValue) {
                measurement.labels.push({
                    label: group.TextValue,
                    value: ''
                });
            }
        }
    }
    if (finding && enums/* .CodingSchemeDesignators.CornerstoneCodeSchemes.includes */.bY.CornerstoneCodeSchemes.includes(finding.ConceptCodeSequence.CodingSchemeDesignator) && finding.ConceptCodeSequence.CodeValue === Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT) {
        measurement.labels.push({
            label: Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT,
            value: finding.ConceptCodeSequence.CodeMeaning
        });
    } // TODO -> Eventually hopefully support SNOMED or some proper code library, just free text for now.
    if (findingSites.length) {
        const cornerstoneFreeTextFindingSite = findingSites.find((FindingSite)=>enums/* .CodingSchemeDesignators.CornerstoneCodeSchemes.includes */.bY.CornerstoneCodeSchemes.includes(FindingSite.ConceptCodeSequence.CodingSchemeDesignator) && FindingSite.ConceptCodeSequence.CodeValue === Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT);
        if (cornerstoneFreeTextFindingSite) {
            measurement.labels.push({
                label: Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT,
                value: cornerstoneFreeTextFindingSite.ConceptCodeSequence.CodeMeaning
            });
        }
    }
    NUMContentItems.forEach((item)=>{
        const { ConceptNameCodeSequence, ContentSequence, MeasuredValueSequence } = item; // ContentSequence can hold the geometry, named SCOORDs (control points) and
        // HAS CONCEPT MOD items (calibration). Prefer the SCOORD without a concept name.
        // A NUM without a SCOORD (Area, Radius) still gives its label.
        const scoords = ContentSequence ? (0,dist_esm.asArray)(ContentSequence).filter((cs)=>cs.ValueType === 'SCOORD' || cs.ValueType === 'SCOORD3D') : [];
        const scoordItem = scoords.find((cs)=>!cs.ConceptNameCodeSequence) ?? scoords[0];
        if (scoordItem) {
            measurement.coords.push(_getCoordsFromSCOORDOrSCOORD3D(scoordItem));
        } // An unavailable measurement has an empty MeasuredValueSequence: no label.
        const measuredValue = (0,dist_esm.asArrayFirst)(MeasuredValueSequence);
        if (measuredValue) {
            measurement.labels.push(_getLabelFromMeasuredValueSequence(ConceptNameCodeSequence, measuredValue));
        }
    });
    return measurement;
} /**
 * Extracts coordinates from a graphic item of type SCOORD or SCOORD3D.
 * @param {any} graphicItem - The graphic item containing the coordinates.
 * @returns {any} The extracted coordinates.
 */ 
const _getCoordsFromSCOORDOrSCOORD3D = (graphicItem)=>{
    const { ValueType, GraphicType, GraphicData } = graphicItem;
    const coords = {
        ValueType,
        GraphicType,
        GraphicData
    };
    coords.ReferencedSOPSequence = graphicItem.ContentSequence?.ReferencedSOPSequence;
    coords.ReferencedFrameOfReferenceSequence = graphicItem.ReferencedFrameOfReferenceUID || graphicItem.ContentSequence?.ReferencedFrameOfReferenceSequence;
    return coords;
}; /**
 * Retrieves the label and value from the provided ConceptNameCodeSequence and MeasuredValueSequence.
 * @param {any} conceptNameCodeSequence - The ConceptNameCodeSequence object.
 * @param {any} measuredValueSequence - The MeasuredValueSequence object.
 * @returns {Object} An object containing the label and value.
 *                    The label represents the CodeMeaning from the ConceptNameCodeSequence.
 *                    The value represents the formatted NumericValue and CodeValue from the MeasuredValueSequence.
 *                    Example: { label: 'Long Axis', value: '31.00 mm' }
 */ 
function _getLabelFromMeasuredValueSequence(ConceptNameCodeSequence, MeasuredValueSequence) {
    const { CodeMeaning } = ConceptNameCodeSequence;
    const { NumericValue, MeasurementUnitsCodeSequence } = MeasuredValueSequence;
    const { CodeValue } = MeasurementUnitsCodeSequence; // dcmjs 1.x gives a list: [] has no value, and an RGB statistic has three values.
    const formatedNumericValue = (0,dist_esm.asArray)(NumericValue).filter((value)=>value != null && value !== '').map((value)=>Number(value).toFixed(2)).join(', ');
    return {
        label: CodeMeaning,
        value: `${formatedNumericValue} ${CodeValue}`
    }; // E.g. Long Axis: 31.0 mm
} /**
 * Retrieves a list of referenced images from the Imaging Measurement Report Content Sequence.
 *
 * @param {any[]} imagingMeasurementReportContentSequence - The Imaging Measurement Report Content Sequence.
 * @returns {any[]} The list of referenced images.
 */ 
function _getReferencedImagesList(ImagingMeasurementReportContentSequence) {
    const ImageLibrary = _getSequenceAsArray(ImagingMeasurementReportContentSequence).find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.ImageLibrary */.n7.ImageLibrary);
    if (!ImageLibrary) {
        return [];
    }
    const ImageLibraryGroup = _getSequenceAsArray(ImageLibrary.ContentSequence).find((item)=>item.ConceptNameCodeSequence.CodeValue === enums/* .CodeNameCodeSequenceValues.ImageLibraryGroup */.n7.ImageLibraryGroup);
    if (!ImageLibraryGroup) {
        return [];
    }
    const referencedImages = [];
    _getSequenceAsArray(ImageLibraryGroup.ContentSequence).forEach((item)=>{
        const { ReferencedSOPSequence } = item;
        if (!ReferencedSOPSequence) {
            return;
        }
        for (const ref of _getSequenceAsArray(ReferencedSOPSequence)){
            if (ref.ReferencedSOPClassUID) {
                const { ReferencedSOPClassUID, ReferencedSOPInstanceUID } = ref;
                referencedImages.push({
                    ReferencedSOPClassUID,
                    ReferencedSOPInstanceUID
                });
            }
        }
    });
    return referencedImages;
} /**
 * Converts a DICOM sequence to an array.
 * If the sequence is null or undefined, an empty array is returned.
 * If the sequence is already an array, it is returned as is.
 * Otherwise, the sequence is wrapped in an array and returned.
 *
 * @param {any} sequence - The DICOM sequence to convert.
 * @returns {any[]} The converted array.
 */ 
function _getSequenceAsArray(sequence) {
    if (!sequence) {
        return [];
    }
    return Array.isArray(sequence) ? sequence : [
        sequence
    ];
}
function isScoordOr3d(group) {
    return group.ValueType === 'SCOORD' || group.ValueType === 'SCOORD3D';
}
function isTextPosition(group) {
    const concept = group.ConceptNameCodeSequence[0];
    return concept && concept.CodeValue === TEXT_ANNOTATION_POSITION.value && concept.CodingSchemeDesignator === TEXT_ANNOTATION_POSITION.schemeDesignator;
}

/* export default */ var src_getSopClassHandlerModule = (getSopClassHandlerModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/getHangingProtocolModule.ts
const srProtocol = {
    id: '@ohif/sr',
    // display set by default
    // cacheId: null,
    name: 'SR Key Images',
    protocolMatchingRules: [],
    toolGroupIds: [
        'default'
    ],
    // the number of required priors referenced - so 0 means active with
    // 0 or more priors.
    numberOfPriorsReferenced: 0,
    // additional viewports are added using the layout tool
    defaultViewport: {
        viewportOptions: {
            viewportType: 'stack',
            toolGroupId: 'default',
            allowUnmatchedView: true
        },
        displaySets: [
            {
                id: 'srDisplaySetId',
                matchedDisplaySetsIndex: -1
            }
        ]
    },
    displaySetSelectors: {
        srDisplaySetId: {
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: 'SR'
                    }
                }
            ]
        }
    },
    stages: [
        {
            name: 'SR Key Images',
            viewportStructure: {
                layoutType: 'grid',
                properties: {
                    rows: 1,
                    columns: 1
                }
            },
            viewports: [
                {
                    viewportOptions: {
                        allowUnmatchedView: true
                    },
                    displaySets: [
                        {
                            id: 'srDisplaySetId'
                        }
                    ]
                }
            ]
        }
    ]
};
function getHangingProtocolModule() {
    return [
        {
            name: srProtocol.id,
            protocol: srProtocol
        }
    ];
}
/* export default */ var src_getHangingProtocolModule = ((/* unused pure expression or super */ null && (getHangingProtocolModule)));


;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/onModeEnter.tsx

function onModeEnter({ servicesManager }) {
    const { displaySetService } = servicesManager.services;
    const displaySetCache = displaySetService.getDisplaySetCache();
    const srDisplaySets = [
        ...displaySetCache.values()
    ].filter((ds)=>ds.SOPClassHandlerId === SOPClassHandlerId || ds.SOPClassHandlerId === SOPClassHandlerId3D);
    srDisplaySets.forEach((ds)=>{
        ds.isHydrated = false;
    });
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/version.js
var version = __webpack_require__(69544);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/getFilteredCornerstoneToolState.ts

 /** SR display sub-types have no SR adapter of their own; export them as the base tool. */ 
const EXPORT_TOOL_TYPE = {
    SRPoint: 'Probe',
    SRRectangleROI: 'RectangleROI'
};
function getFilteredCornerstoneToolState(measurementData, additionalFindingTypes) {
    const filteredToolState = {};
    function addToFilteredToolState(annotation, toolType) {
        const imageId = annotation.metadata?.referencedImageId ?? esm/* .NO_IMAGE_ID */.W6;
        if (!filteredToolState[imageId]) {
            filteredToolState[imageId] = {};
        }
        const imageIdSpecificToolState = filteredToolState[imageId];
        if (!imageIdSpecificToolState[toolType]) {
            imageIdSpecificToolState[toolType] = {
                data: []
            };
        }
        const measurementDataI = measurementData.find((md)=>md.uid === annotation.annotationUID);
        const toolData = imageIdSpecificToolState[toolType].data;
        let { finding } = measurementDataI;
        const findingSites = []; // NOTE -> We use the CORNERSTONEJS coding schemeDesignator which we have
        // defined in the @cornerstonejs/adapters
        if (measurementDataI.label) {
            if (additionalFindingTypes.includes(toolType)) {
                finding = {
                    CodeValue: 'CORNERSTONEFREETEXT',
                    CodingSchemeDesignator: 'CORNERSTONEJS',
                    CodeMeaning: measurementDataI.label
                };
            } else {
                findingSites.push({
                    CodeValue: 'CORNERSTONEFREETEXT',
                    CodingSchemeDesignator: 'CORNERSTONEJS',
                    CodeMeaning: measurementDataI.label
                });
            }
        }
        if (measurementDataI.findingSites) {
            findingSites.push(...measurementDataI.findingSites);
        }
        const measurement = Object.assign({}, annotation, {
            finding,
            findingSites
        });
        toolData.push(measurement);
    }
    const uidFilter = measurementData.map((md)=>md.uid);
    const uids = uidFilter.slice();
    const annotationManager = tools_dist_esm.annotation.state.getAnnotationManager();
    const framesOfReference = annotationManager.getFramesOfReference();
    for(let i = 0; i < framesOfReference.length; i++){
        const frameOfReference = framesOfReference[i];
        const frameOfReferenceAnnotations = annotationManager.getAnnotations(frameOfReference);
        const toolTypes = Object.keys(frameOfReferenceAnnotations);
        for(let j = 0; j < toolTypes.length; j++){
            const toolType = toolTypes[j];
            const annotations = frameOfReferenceAnnotations[toolType];
            if (annotations) {
                for(let k = 0; k < annotations.length; k++){
                    const annotation = annotations[k];
                    const uidIndex = uids.findIndex((uid)=>uid === annotation.annotationUID);
                    if (uidIndex !== -1) {
                        addToFilteredToolState(annotation, EXPORT_TOOL_TYPE[toolType] ?? toolType);
                        uids.splice(uidIndex, 1);
                        if (!uids.length) {
                            return filteredToolState;
                        }
                    }
                }
            }
        }
    }
    return filteredToolState;
}
/* export default */ var utils_getFilteredCornerstoneToolState = (getFilteredCornerstoneToolState);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/generateReport.ts





const { MeasurementReport: generateReport_MeasurementReport } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D; /**
 * Builds the naturalized SR dataset of the given measurements.
 *
 * @param measurementData An array of measurements from the measurements service
 * that you wish to serialize.
 * @param additionalFindingTypes toolTypes that should be stored with labels as Findings
 * @param options Naturalized DICOM JSON headers to merge into the displaySet.
 * The writer header (`Manufacturer`, `ManufacturerModelName`, `SoftwareVersions`)
 * defaults to OHIF and the adapters version; a value in `options` wins.
 */ 
function generateReport(measurementData, additionalFindingTypes, options = {}) {
    const filteredToolState = utils_getFilteredCornerstoneToolState(measurementData, additionalFindingTypes);
    const report = generateReport_MeasurementReport.generateReport(filteredToolState, core_dist_esm.metaData, {
        ...options,
        ...src.utils.getOhifWriterHeader('@cornerstonejs/adapters', 'CS3D', (/* inlined export .version */"5.29.8"), options)
    });
    const { dataset } = report; // Set the default character set as UTF-8
    // https://dicom.innolitics.com/ciods/nm-image/sop-common/00080005
    if (typeof dataset.SpecificCharacterSet === 'undefined') {
        dataset.SpecificCharacterSet = 'ISO_IR 192';
    }
    return dataset;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/getLabelFromDCMJSImportedToolData.js

const { CodeScheme: getLabelFromDCMJSImportedToolData_Cornerstone3DCodeScheme } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D; /**
 * Extracts the label from the toolData imported from dcmjs. We need to do this
 * as dcmjs does not depeend on OHIF/the measurementService, it just produces data for cornestoneTools.
 * This optional data is available for the consumer to process if they wish to.
 * @param {object} toolData The tooldata relating to the
 *
 * @returns {string} The extracted label.
 */ 
function getLabelFromDCMJSImportedToolData(toolData) {
    const { findingSites = [], finding, annotation } = toolData;
    if (annotation.data.label) {
        return annotation.data.label;
    }
    let freeTextLabel = findingSites.find((fs)=>fs.CodeValue === getLabelFromDCMJSImportedToolData_Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT);
    if (freeTextLabel) {
        return freeTextLabel.CodeMeaning;
    }
    if (finding && finding.CodeValue === getLabelFromDCMJSImportedToolData_Cornerstone3DCodeScheme.codeValues.CORNERSTONEFREETEXT) {
        return finding.CodeMeaning;
    }
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/hydrateStructuredReport.ts







const { locking } = tools_dist_esm.annotation;
const { guid } = src["default"].utils;
const { MeasurementReport: hydrateStructuredReport_MeasurementReport } = esm/* .adaptersSR.Cornerstone3D */.QX.Cornerstone3D;
const { CORNERSTONE_3D_TOOLS_SOURCE_NAME: hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_NAME, CORNERSTONE_3D_TOOLS_SOURCE_VERSION: hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_VERSION } = cornerstone_src.Enums;
const convertCode = (codingValues, code)=>{
    if (!code || code.CodingSchemeDesignator === 'CORNERSTONEJS') {
        return;
    }
    const ref = `${code.CodingSchemeDesignator}:${code.CodeValue}`;
    const ret = {
        ...codingValues[ref],
        ref,
        ...code,
        text: code.CodeMeaning
    };
    return ret;
};
const convertSites = (codingValues, sites)=>{
    if (!sites || !sites.length) {
        return;
    }
    const ret = []; // Do as a loop to convert away from Proxy instances
    for(let i = 0; i < sites.length; i++){
        const site = convertCode(codingValues, sites[i][0] || sites[i]);
        if (site) {
            ret.push(site);
        }
    }
    return ret.length && ret || undefined;
}; /**
 * Hydrates a structured report
 * Handles 2d and 3d hydration from SCOORD and SCOORD3D points
 * For 3D hydration, chooses a volume display set to display with
 * FOr 2D hydration, chooses the (first) display set containing the referenced image.
 */ 
function hydrateStructuredReport({ servicesManager, extensionManager, commandsManager }, displaySetInstanceUID) {
    const dataSource = extensionManager.getActiveDataSource()[0];
    const { measurementService, displaySetService, customizationService } = servicesManager.services;
    const codingValues = customizationService.getCustomization('codingValues');
    const disableEditing = customizationService.getCustomization('panelMeasurement.disableEditing');
    const displaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    const { StudyInstanceUID: studyUID, SeriesInstanceUID: seriesUID, instance: { SOPInstanceUID: sopUID } } = displaySet; // TODO -> We should define a strict versioning somewhere.
    const mappings = measurementService.getSourceMappings(hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_NAME, hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_VERSION);
    if (!mappings || !mappings.length) {
        throw new Error(`Attempting to hydrate measurements service when no mappings present. This shouldn't be reached.`);
    }
    const instance = src.DicomMetadataStore.getInstance(studyUID, seriesUID, sopUID);
    const sopInstanceUIDToImageId = {};
    displaySet.measurements.forEach((measurement)=>{
        const { ReferencedSOPInstanceUID, imageId, frameNumber = 1 } = measurement;
        const key = `${ReferencedSOPInstanceUID}:${frameNumber}`;
        if (imageId && !sopInstanceUIDToImageId[key]) {
            sopInstanceUIDToImageId[key] = imageId;
        }
    }); // Mapping of legacy datasets is now directly handled by adapters module
    const datasetToUse = instance; // Use CS3D adapters to generate toolState.
    let storedMeasurementByAnnotationType = hydrateStructuredReport_MeasurementReport.generateToolState(datasetToUse, // for the imageToWorld transformation. The following assumes that the order
    // that measurements were added to the display set are the same order as
    // the measurementGroups in the instance.
    sopInstanceUIDToImageId, core_dist_esm.metaData);
    const onBeforeSRHydration = customizationService.getCustomization('onBeforeSRHydration')?.value;
    if (typeof onBeforeSRHydration === 'function') {
        storedMeasurementByAnnotationType = onBeforeSRHydration({
            storedMeasurementByAnnotationType,
            displaySet
        });
    } // Filter what is found by DICOM SR to measurements we support.
    const mappingDefinitions = mappings.map((m)=>m.annotationType);
    const hydratableMeasurementsInSR = {};
    Object.keys(storedMeasurementByAnnotationType).forEach((key)=>{
        if (mappingDefinitions.includes(key)) {
            hydratableMeasurementsInSR[key] = storedMeasurementByAnnotationType[key];
        }
    });
    let targetStudyInstanceUID;
    const SeriesInstanceUIDs = []; // Set the series touched as tracked.
    const imageIds = getImageIds(hydratableMeasurementsInSR, sopInstanceUIDToImageId);
    for (const imageId of imageIds){
        const { SeriesInstanceUID, StudyInstanceUID } = core_dist_esm.metaData.get('instance', imageId);
        if (!SeriesInstanceUIDs.includes(SeriesInstanceUID)) {
            SeriesInstanceUIDs.push(SeriesInstanceUID);
        }
        if (!targetStudyInstanceUID) {
            targetStudyInstanceUID = StudyInstanceUID;
        } else if (targetStudyInstanceUID !== StudyInstanceUID) {
            console.warn('NO SUPPORT FOR SRs THAT HAVE MEASUREMENTS FROM MULTIPLE STUDIES.');
        }
    } // For 3d annotations there are no image IDs,
    // so we need to find the display sets by frame of reference to get the SeriesInstanceUIDs
    const frameOfReferenceUIDs = getFrameOfReferenceUIDs(hydratableMeasurementsInSR, sopInstanceUIDToImageId);
    const displaySetsByFrameOfReferenceUID = new Map();
    for (const FrameOfReferenceUID of frameOfReferenceUIDs){
        const displaySetsFOR = displaySetService.getDisplaySetsBy((ds)=>ds.FrameOfReferenceUID === FrameOfReferenceUID && !ds.isDerivedDisplaySet);
        const ds = getReferencedDisplaySet(displaySet, displaySetsFOR, FrameOfReferenceUID, displaySetService);
        if (!ds) {
            continue;
        }
        displaySetsByFrameOfReferenceUID.set(FrameOfReferenceUID, ds);
        if (!SeriesInstanceUIDs.includes(ds.SeriesInstanceUID)) {
            SeriesInstanceUIDs.push(ds.SeriesInstanceUID);
        }
        if (!targetStudyInstanceUID) {
            targetStudyInstanceUID = ds.StudyInstanceUID;
        } else if (targetStudyInstanceUID !== ds.StudyInstanceUID) {
            console.warn('NO SUPPORT FOR SRs THAT HAVE MEASUREMENTS FROM MULTIPLE STUDIES.');
        }
    } /**
   * Gets reference data for what frame of reference and the referenced
   * image id, or for 3d measurements, the volumeId to apply this annotation to.
   */ 
    function getReferenceData(toolData) {
        // dcmjs and Cornerstone3D has structural defect in supporting multi-frame
        // files, and looking up the imageId from sopInstanceUIDToImageId results
        // in the wrong value.
        const frameNumber = toolData.annotation.data && toolData.annotation.data.frameNumber || 1;
        const imageId = sopInstanceUIDToImageId[`${toolData.sopInstanceUid}:${frameNumber}`];
        if (!imageId) {
            return getReferenceData3D(toolData, servicesManager, displaySetsByFrameOfReferenceUID);
        }
        const instance = core_dist_esm.metaData.get('instance', imageId);
        const { FrameOfReferenceUID// SOPInstanceUID,
         } = instance;
        return {
            referencedImageId: imageId,
            FrameOfReferenceUID
        };
    }
    Object.keys(hydratableMeasurementsInSR).forEach((annotationType)=>{
        const toolDataForAnnotationType = hydratableMeasurementsInSR[annotationType];
        toolDataForAnnotationType.forEach((toolData)=>{
            toolData.uid = guid();
            const referenceData = getReferenceData(toolData);
            const { referencedImageId } = referenceData;
            const annotation = {
                annotationUID: toolData.annotation.annotationUID,
                data: toolData.annotation.data,
                predecessorImageId: toolData.predecessorImageId,
                metadata: {
                    ...referenceData,
                    toolName: annotationType
                }
            };
            core_dist_esm.utilities.updatePlaneRestriction(annotation.data.handles.points, annotation.metadata);
            const source = measurementService.getSource(hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_NAME, hydrateStructuredReport_CORNERSTONE_3D_TOOLS_SOURCE_VERSION);
            annotation.data.label = getLabelFromDCMJSImportedToolData(toolData);
            annotation.data.finding = convertCode(codingValues, toolData.finding?.[0]);
            annotation.data.findingSites = convertSites(codingValues, toolData.findingSites);
            annotation.data.findingSites?.forEach((site)=>{
                if (site.type) {
                    annotation.data[site.type] = site;
                }
            });
            const matchingMapping = mappings.find((m)=>m.annotationType === annotationType);
            const newAnnotationUID = measurementService.addRawMeasurement(source, annotationType, {
                annotation
            }, matchingMapping.toMeasurementSchema, dataSource);
            commandsManager.runCommand('updateMeasurement', {
                uid: newAnnotationUID,
                code: annotation.data.finding
            });
            if (disableEditing) {
                locking.setAnnotationLocked(newAnnotationUID, true);
            }
            if (referencedImageId && !imageIds.includes(referencedImageId)) {
                imageIds.push(referencedImageId);
            }
        });
    });
    displaySet.isHydrated = true;
    return {
        StudyInstanceUID: targetStudyInstanceUID,
        SeriesInstanceUIDs
    };
} /**
 * Gets the unique imageIds from hydratable measurements that have an imageId reference
 * (i.e., 2D/SCOORD annotations).
 */ 
function getImageIds(hydratableMeasurementsInSR, sopInstanceUIDToImageId) {
    const imageIds = [];
    Object.keys(hydratableMeasurementsInSR).forEach((annotationType)=>{
        const toolDataForAnnotationType = hydratableMeasurementsInSR[annotationType];
        toolDataForAnnotationType.forEach((toolData)=>{
            // dcmjs and Cornerstone3D has structural defect in supporting multi-frame
            // files, and looking up the imageId from sopInstanceUIDToImageId results
            // in the wrong value.
            const frameNumber = toolData.annotation.data?.frameNumber || 1;
            const imageId = sopInstanceUIDToImageId[`${toolData.sopInstanceUid}:${frameNumber}`];
            if (imageId && !imageIds.includes(imageId)) {
                imageIds.push(imageId);
            }
        });
    });
    return imageIds;
} /**
 * Gets the unique FrameOfReferenceUIDs from hydratable measurements that have no imageId reference
 * (i.e., 3D/SCOORD3D annotations). This excludes annotations handled by the getImageIds function.
 */ 
function getFrameOfReferenceUIDs(hydratableMeasurementsInSR, sopInstanceUIDToImageId) {
    const frameOfReferenceUIDs = [];
    Object.keys(hydratableMeasurementsInSR).forEach((annotationType)=>{
        const toolDataForAnnotationType = hydratableMeasurementsInSR[annotationType];
        toolDataForAnnotationType.forEach((toolData)=>{
            const frameNumber = toolData.annotation.data?.frameNumber || 1;
            const imageId = sopInstanceUIDToImageId[`${toolData.sopInstanceUid}:${frameNumber}`];
            if (!imageId) {
                const { FrameOfReferenceUID } = toolData.annotation.metadata;
                if (FrameOfReferenceUID && !frameOfReferenceUIDs.includes(FrameOfReferenceUID)) {
                    frameOfReferenceUIDs.push(FrameOfReferenceUID);
                }
            }
        });
    });
    return frameOfReferenceUIDs;
} /**
 * For 3d annotations, there are often several display sets which could
 * be used to display the annotation.  Choose the first annotation with the
 * same frame of reference that is reconstructable, or the first display set
 * otherwise.
 */ 
function chooseDisplaySet(displaySets, reference) {
    if (!displaySets?.length) {
        console.warn('No display set found for', reference);
        return;
    }
    const sortedDisplaySets = src["default"].utils.sortDisplaySetsCopy(displaySets);
    if (sortedDisplaySets.length === 1) {
        return sortedDisplaySets[0];
    }
    const volumeDs = sortedDisplaySets.find((ds)=>ds.isReconstructable);
    if (volumeDs) {
        return volumeDs;
    }
    return sortedDisplaySets[0];
} /**
 * SCOORD3D only identifies a frame of reference, so many series can be valid
 * candidates. The SR loader has already selected and recorded a stable display
 * set for each measurement. Reuse that selection during hydration so the
 * viewport series and annotation volume cannot depend on display-set load order.
 */ 
function getReferencedDisplaySet(srDisplaySet, displaySets, FrameOfReferenceUID, displaySetService) {
    const referencedDisplaySetInstanceUID = srDisplaySet.measurements?.find((measurement)=>measurement.coords?.some((coord)=>coord.ValueType === 'SCOORD3D' && coord.ReferencedFrameOfReferenceSequence === FrameOfReferenceUID))?.displaySetInstanceUID;
    const referencedDisplaySet = referencedDisplaySetInstanceUID ? displaySetService.getDisplaySetByUID(referencedDisplaySetInstanceUID) : undefined;
    if (referencedDisplaySet?.FrameOfReferenceUID === FrameOfReferenceUID && !referencedDisplaySet.isDerivedDisplaySet) {
        return referencedDisplaySet;
    }
    return chooseDisplaySet(displaySets, FrameOfReferenceUID);
} /**
 * Gets the additional reference data appropriate for a 3d reference.
 * This will choose a volume id, frame of reference and a plane restriction.
 */ 
function getReferenceData3D(toolData, servicesManager, displaySetsByFrameOfReferenceUID = new Map()) {
    const { FrameOfReferenceUID } = toolData.annotation.metadata;
    const { points } = toolData.annotation.data.handles;
    const { displaySetService } = servicesManager.services;
    const displaySetsFOR = displaySetService.getDisplaySetsBy((ds)=>ds.FrameOfReferenceUID === FrameOfReferenceUID);
    if (!displaySetsFOR.length || !points?.length) {
        return {
            FrameOfReferenceUID
        };
    }
    const ds = displaySetsByFrameOfReferenceUID.get(FrameOfReferenceUID) || chooseDisplaySet(displaySetsFOR, toolData.annotation);
    const cameraView = chooseCameraView(ds, points);
    const viewReference = {
        ...cameraView,
        volumeId: ds.displaySetInstanceUID,
        FrameOfReferenceUID
    };
    core_dist_esm.utilities.updatePlaneRestriction(points, viewReference);
    return viewReference;
} /**
 * Chooses a possible camera view - right now this is fairly basic,
 * just setting the unknowns to null.
 */ 
function chooseCameraView(_ds, points) {
    const selectedPoints = choosePoints(points);
    const cameraFocalPoint = centerOf(selectedPoints); // These are sufficient to be null for now and can be set on first view
    let viewPlaneNormal = null;
    let viewUp = null;
    return {
        cameraFocalPoint,
        viewPlaneNormal,
        viewUp
    };
}
function centerOf(points) {
    const scale = 1 / points.length;
    const center = gl_matrix_esm.vec3.create();
    for (const point of points){
        gl_matrix_esm.vec3.scaleAndAdd(center, center, point, scale);
    }
    return center;
}
function choosePoints(points) {
    if (points.length === 1 || points.length === 2) {
        return points;
    }
    const firstIndex = 0;
    const secondIndex = Math.ceil(points.length / 4);
    const thirdIndex = Math.ceil(points.length / 2); // TODO - check if colinear, if so try to find another 3 points.
    const newPoints = [
        points[firstIndex],
        points[secondIndex],
        points[thirdIndex]
    ];
    return newPoints;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/commandsModule.ts



const { log } = src["default"];
const commandsModule = (props)=>{
    const { servicesManager, extensionManager, commandsManager } = props;
    const { customizationService } = servicesManager.services;
    const actions = {
        changeColorMeasurement: ({ uid })=>{
            throw new Error('Unsupported operation: changeColorMeasurement'); // const { color } = measurementService.getMeasurement(uid);
        // const rgbaColor = {
        //   r: color[0],
        //   g: color[1],
        //   b: color[2],
        //   a: color[3] / 255.0,
        // };
        // colorPickerDialog(uiDialogService, rgbaColor, (newRgbaColor, actionId) => {
        //   if (actionId === 'cancel') {
        //     return;
        //   }
        //   const color = [newRgbaColor.r, newRgbaColor.g, newRgbaColor.b, newRgbaColor.a * 255.0];
        // segmentationService.setSegmentColor(viewportId, segmentationId, segmentIndex, color);
        // });
        },
        /**
     *
     * @param measurementData An array of measurements from the measurements service
     * that you wish to serialize.
     * @param dataSource The data source name ('download', 'copyToClipboard', or a named data source).
     * @param additionalFindingTypes toolTypes that should be stored with labels as Findings
     * @param options Naturalized DICOM JSON headers to merge into the displaySet.
     * @return The naturalized report
     */ storeMeasurements: async ({ measurementData, dataSource, additionalFindingTypes, options = {} })=>{
            log.info('[DICOMSR] storeMeasurements');
            const storeFn = commandsManager.runCommand('createStoreFunction', {
                dataSource,
                defaultFileName: 'dicom-sr.dcm'
            });
            if (!storeFn) {
                log.error('[DICOMSR] No valid store for dataSource:', dataSource);
                return Promise.reject({});
            }
            try {
                // which is the wrong wall clock reading anywhere else and, around
                // midnight, the wrong day - DICOM DA and TM are displayed as they are
                // stored.  So the series being created here is given the current
                // date/time in its own zone instead.  A report added to an existing
                // series takes that series' date and time, which the adapter copies
                // from the predecessor instance.
                const { date, time } = src.utils.getCurrentDicomDateTime();
                const naturalizedReport = generateReport(measurementData, additionalFindingTypes, {
                    ...options.predecessorImageId ? {} : {
                        SeriesDate: date,
                        SeriesTime: time
                    },
                    ...options
                }); // A report saved into an existing series inherits that series' date and
                // time, and its instance number is derived from the one predecessor
                // instance, which is not necessarily the highest in the series.  Stamp
                // both so this report is identifiable as the most recent instance.
                src.utils.updateNewInstanceMetadata(naturalizedReport);
                const { ContentSequence } = naturalizedReport; // The content sequence has 5 or more elements, of which
                // the `[4]` element contains the annotation data, so this is
                // checking that there is some annotation data present.
                if (!ContentSequence?.[4]?.ContentSequence?.length) {
                    console.log('naturalizedReport missing imaging content', naturalizedReport);
                    throw new Error('Invalid report, no content');
                }
                if (!naturalizedReport.SOPClassUID) {
                    throw new Error('No sop class uid');
                }
                const onBeforeDicomStore = customizationService.getCustomization('onBeforeDicomStore');
                let dicomDict;
                if (typeof onBeforeDicomStore === 'function') {
                    dicomDict = onBeforeDicomStore({
                        dicomDict,
                        measurementData,
                        naturalizedReport
                    });
                }
                await storeFn(naturalizedReport, {
                    measurementData,
                    dicomDict
                });
                return naturalizedReport;
            } catch (error) {
                console.warn(error);
                log.error(`[DICOMSR] Error while saving the measurements: ${error.message}`);
                throw new Error(error.message || 'Error while saving the measurements.');
            }
        },
        /**
     * Loads measurements by hydrating and loading the SR for the given display set instance UID
     * and displays it in the active viewport.
     */ hydrateStructuredReport: ({ displaySetInstanceUID })=>{
            return hydrateStructuredReport({
                servicesManager,
                extensionManager,
                commandsManager
            }, displaySetInstanceUID);
        }
    };
    const definitions = {
        storeMeasurements: actions.storeMeasurements,
        hydrateStructuredReport: actions.hydrateStructuredReport
    };
    return {
        actions,
        definitions,
        defaultContext: 'CORNERSTONE_STRUCTURED_REPORT'
    };
};
/* export default */ var src_commandsModule = (commandsModule);

// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/tools/modules/dicomSRModule.js
var dicomSRModule = __webpack_require__(10931);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/tools/DICOMSRDisplayTool.ts





class DICOMSRDisplayTool extends tools_dist_esm.AnnotationTool {
    static toolName = tools_toolNames.DICOMSRDisplay;
    constructor(toolProps = {}, defaultToolProps = {
        configuration: {}
    }){
        super(toolProps, defaultToolProps);
    }
    _getTextBoxLinesFromLabels(labels) {
        const labelLength = Math.min(labels.length, 5);
        const lines = [];
        for(let i = 0; i < labelLength; i++){
            const labelEntry = labels[i];
            lines.push(`${_labelToShorthand(labelEntry.label)}: ${labelEntry.value}`);
        }
        return lines;
    }
    // to add the following lines.
    isPointNearTool = ()=>null;
    getHandleNearImagePoint = ()=>null;
    renderAnnotation = (enabledElement, svgDrawingHelper)=>{
        const { viewport } = enabledElement;
        const { element } = viewport;
        let annotations = tools_dist_esm.annotation.state.getAnnotations(this.getToolName(), element); // Todo: We don't need this anymore, filtering happens in triggerAnnotationRender
        if (!annotations?.length) {
            return;
        }
        annotations = this.filterInteractableAnnotationsForElement(element, annotations);
        if (!annotations?.length) {
            return;
        }
        const trackingUniqueIdentifiersForElement = (0,dicomSRModule/* .getTrackingUniqueIdentifiersForElement */.eF)(element);
        const { activeIndex, trackingUniqueIdentifiers } = trackingUniqueIdentifiersForElement;
        const activeTrackingUniqueIdentifier = trackingUniqueIdentifiers[activeIndex]; // Filter toolData to only render the data for the active SR.
        const filteredAnnotations = annotations.filter((annotation)=>trackingUniqueIdentifiers.includes(annotation.data?.TrackingUniqueIdentifier));
        const hasActors = typeof viewport.getActors === 'function' ? viewport.getActors().length > 0 : Boolean(viewport._actors?.size);
        if (!hasActors) {
            return;
        }
        const styleSpecifier = {
            toolGroupId: this.toolGroupId,
            toolName: this.getToolName(),
            viewportId: enabledElement.viewport.id
        };
        const { style: annotationStyle } = tools_dist_esm.annotation.config;
        for(let i = 0; i < filteredAnnotations.length; i++){
            const annotation = filteredAnnotations[i];
            const annotationUID = annotation.annotationUID;
            const { renderableData, TrackingUniqueIdentifier } = annotation.data;
            const { referencedImageId } = annotation.metadata;
            styleSpecifier.annotationUID = annotationUID;
            const groupStyle = annotationStyle.getToolGroupToolStyles(this.toolGroupId)[this.getToolName()];
            const lineWidth = this.getStyle('lineWidth', styleSpecifier, annotation);
            const lineDash = this.getStyle('lineDash', styleSpecifier, annotation);
            const color = TrackingUniqueIdentifier === activeTrackingUniqueIdentifier ? 'rgb(0, 255, 0)' : this.getStyle('color', styleSpecifier, annotation);
            const options = {
                color,
                lineDash,
                lineWidth,
                ...groupStyle
            };
            Object.keys(renderableData).forEach((GraphicType)=>{
                const renderableDataForGraphicType = renderableData[GraphicType];
                let renderMethod;
                let canvasCoordinatesAdapter;
                switch(GraphicType){
                    case enums/* .SCOORDTypes.POINT */.sh.POINT:
                        renderMethod = this.renderPoint;
                        break;
                    case enums/* .SCOORDTypes.MULTIPOINT */.sh.MULTIPOINT:
                        renderMethod = this.renderMultipoint;
                        break;
                    case enums/* .SCOORDTypes.POLYLINE */.sh.POLYLINE:
                        renderMethod = this.renderPolyLine;
                        break;
                    case enums/* .SCOORDTypes.CIRCLE */.sh.CIRCLE:
                        renderMethod = this.renderEllipse;
                        break;
                    case enums/* .SCOORDTypes.ELLIPSE */.sh.ELLIPSE:
                        renderMethod = this.renderEllipse;
                        canvasCoordinatesAdapter = tools_dist_esm.utilities.math.ellipse.getCanvasEllipseCorners;
                        break;
                    default:
                        throw new Error(`Unsupported GraphicType: ${GraphicType}`);
                }
                const canvasCoordinates = renderMethod(svgDrawingHelper, viewport, renderableDataForGraphicType, annotationUID, referencedImageId, options);
                this.renderTextBox(svgDrawingHelper, viewport, canvasCoordinates, canvasCoordinatesAdapter, annotation, styleSpecifier, options);
            });
        }
    };
    renderPolyLine(svgDrawingHelper, viewport, renderableData, annotationUID, referencedImageId, options) {
        const drawingOptions = {
            color: options.color,
            width: options.lineWidth,
            lineDash: options.lineDash
        };
        let allCanvasCoordinates = [];
        renderableData.map((data, index)=>{
            const canvasCoordinates = data.map((p)=>viewport.worldToCanvas(p));
            const lineUID = `${index}`;
            if (canvasCoordinates.length === 2) {
                tools_dist_esm.drawing.drawLine(svgDrawingHelper, annotationUID, lineUID, canvasCoordinates[0], canvasCoordinates[1], drawingOptions);
            } else {
                tools_dist_esm.drawing.drawPolyline(svgDrawingHelper, annotationUID, lineUID, canvasCoordinates, drawingOptions);
            }
            allCanvasCoordinates = allCanvasCoordinates.concat(canvasCoordinates);
        });
        return allCanvasCoordinates; // used for drawing textBox
    }
    renderMultipoint(svgDrawingHelper, viewport, renderableData, annotationUID, referencedImageId, options) {
        let canvasCoordinates;
        renderableData.map((data, index)=>{
            canvasCoordinates = data.map((p)=>viewport.worldToCanvas(p));
            const handleGroupUID = '0';
            tools_dist_esm.drawing.drawHandles(svgDrawingHelper, annotationUID, handleGroupUID, canvasCoordinates, {
                color: options.color
            });
        });
    }
    renderPoint(svgDrawingHelper, viewport, renderableData, annotationUID, referencedImageId, options) {
        const canvasCoordinates = [];
        renderableData.map((data, index)=>{
            const point = data[0]; // This gives us one point for arrow
            canvasCoordinates.push(viewport.worldToCanvas(point));
            if (data[1] !== undefined) {
                canvasCoordinates.push(viewport.worldToCanvas(data[1]));
            } else {
                const imagePixelModule = core_dist_esm.metaData.get('imagePixelModule', referencedImageId);
                let xOffset = 10;
                let yOffset = 10;
                if (imagePixelModule) {
                    const { columns, rows } = imagePixelModule;
                    xOffset = columns / 10;
                    yOffset = rows / 10;
                }
                const imagePoint = core_dist_esm.utilities.worldToImageCoords(referencedImageId, point);
                const arrowEnd = core_dist_esm.utilities.imageToWorldCoords(referencedImageId, [
                    imagePoint[0] + xOffset,
                    imagePoint[1] + yOffset
                ]);
                canvasCoordinates.push(viewport.worldToCanvas(arrowEnd));
            }
            const arrowUID = `${index}`; // Todo: handle drawing probe as probe, currently we are drawing it as an arrow
            tools_dist_esm.drawing.drawArrow(svgDrawingHelper, annotationUID, arrowUID, canvasCoordinates[1], canvasCoordinates[0], {
                color: options.color,
                width: options.lineWidth
            });
        });
        return canvasCoordinates; // used for drawing textBox
    }
    renderEllipse(svgDrawingHelper, viewport, renderableData, annotationUID, referencedImageId, options) {
        let canvasCoordinates;
        renderableData.map((data, index)=>{
            if (data.length === 0) {
                // we just return
                return;
            }
            const ellipsePointsWorld = data;
            const rotation = viewport.getRotation();
            canvasCoordinates = ellipsePointsWorld.map((p)=>viewport.worldToCanvas(p));
            let canvasCorners;
            if (rotation == 90 || rotation == 270) {
                canvasCorners = tools_dist_esm.utilities.math.ellipse.getCanvasEllipseCorners([
                    canvasCoordinates[2],
                    canvasCoordinates[3],
                    canvasCoordinates[0],
                    canvasCoordinates[1]
                ]);
            } else {
                canvasCorners = tools_dist_esm.utilities.math.ellipse.getCanvasEllipseCorners(canvasCoordinates);
            }
            const lineUID = `${index}`;
            tools_dist_esm.drawing.drawEllipse(svgDrawingHelper, annotationUID, lineUID, canvasCorners[0], canvasCorners[1], {
                color: options.color,
                width: options.lineWidth,
                lineDash: options.lineDash
            });
        });
        return canvasCoordinates;
    }
    renderTextBox(svgDrawingHelper, viewport, canvasCoordinates, canvasCoordinatesAdapter, annotation, styleSpecifier, options = {}) {
        if (!canvasCoordinates || !annotation) {
            return;
        }
        const { annotationUID, data = {} } = annotation;
        const { labels } = data;
        const { color } = options;
        let adaptedCanvasCoordinates = canvasCoordinates; // adapt coordinates if there is an adapter
        if (typeof canvasCoordinatesAdapter === 'function') {
            adaptedCanvasCoordinates = canvasCoordinatesAdapter(canvasCoordinates);
        }
        const textLines = this._getTextBoxLinesFromLabels(labels);
        const canvasTextBoxCoords = tools_dist_esm.utilities.drawing.getTextBoxCoordsCanvas(adaptedCanvasCoordinates);
        if (!annotation.data?.handles?.textBox?.worldPosition) {
            annotation.data.handles.textBox.worldPosition = viewport.canvasToWorld(canvasTextBoxCoords);
        }
        const textBoxPosition = viewport.worldToCanvas(annotation.data.handles.textBox.worldPosition);
        const textBoxUID = '1';
        const textBoxOptions = this.getLinkedTextBoxStyle(styleSpecifier, annotation);
        const boundingBox = tools_dist_esm.drawing.drawLinkedTextBox(svgDrawingHelper, annotationUID, textBoxUID, textLines, textBoxPosition, canvasCoordinates, {}, {
            ...textBoxOptions,
            color
        });
        const { x: left, y: top, width, height } = boundingBox;
        annotation.data.handles.textBox.worldBoundingBox = {
            topLeft: viewport.canvasToWorld([
                left,
                top
            ]),
            topRight: viewport.canvasToWorld([
                left + width,
                top
            ]),
            bottomLeft: viewport.canvasToWorld([
                left,
                top + height
            ]),
            bottomRight: viewport.canvasToWorld([
                left + width,
                top + height
            ])
        };
    }
}
const SHORT_HAND_MAP = {
    'Short Axis': 'W: ',
    'Long Axis': 'L: ',
    AREA: 'Area: ',
    Length: '',
    CORNERSTONEFREETEXT: ''
};
function _labelToShorthand(label) {
    const shortHand = SHORT_HAND_MAP[label];
    if (shortHand !== undefined) {
        return shortHand;
    }
    return label;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/srToolGetTextLines.ts
/**
 * getTextLines for SR subtypes (SRPoint, SRRectangleROI). Shows semantic label from Finding concept
 * (e.g. "Lesion") instead of intensity/coordinates or area/stats. Sub-types per maintainer so
 * base Probe/RectangleROI remain unchanged.
 */ function getSRPointTextLines(data, _targetId) {
    if (data.label && typeof data.label === 'string') {
        return [
            data.label
        ];
    }
    return undefined;
}
function getSRRectangleROITextLines(data, _targetId) {
    if (data.label && typeof data.label === 'string') {
        return [
            data.label
        ];
    }
    return undefined;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/tools/SRPointTool.ts


const { drawPath, drawTextBox } = tools_dist_esm.drawing;
const { getAnnotations } = tools_dist_esm.annotation.state;
const { isAnnotationVisible } = tools_dist_esm.annotation.visibility;
const CROSS_SIZE = 6; /**
 * SRPoint: sub-type of Probe for hydrated DICOM SR SCOORD/SCOORD3D points.
 * Renders a cross (plus) marker per medical imaging convention;
 * shows label only, no intensity/coordinates.
 */ 
class SRPointTool extends tools_dist_esm.ProbeTool {
    static toolName = 'SRPoint';
    constructor(toolProps, defaultToolProps){
        super(toolProps, {
            ...defaultToolProps,
            configuration: {
                ...defaultToolProps?.configuration,
                getTextLines: getSRPointTextLines,
                handleRadius: 6,
                textCanvasOffset: {
                    x: 4,
                    y: 4
                }
            }
        });
    }
    renderAnnotation = (enabledElement, svgDrawingHelper)=>{
        let renderStatus = false;
        const { viewport } = enabledElement;
        const { element } = viewport;
        const annotations = getAnnotations(this.getToolName(), element);
        if (!annotations?.length) {
            return renderStatus;
        }
        const filteredAnnotations = this.filterInteractableAnnotationsForElement(element, annotations);
        if (!filteredAnnotations?.length) {
            return renderStatus;
        }
        const styleSpecifier = {
            toolGroupId: this.toolGroupId,
            toolName: this.getToolName(),
            viewportId: enabledElement.viewport.id
        };
        for (const annotation of filteredAnnotations){
            const annotationUID = annotation.annotationUID;
            const data = annotation.data;
            const point = data.handles.points[0];
            const [canvasX, canvasY] = viewport.worldToCanvas(point);
            if (!isAnnotationVisible(annotationUID)) {
                continue;
            }
            styleSpecifier.annotationUID = annotationUID;
            const { color, lineWidth, lineDash } = this.getAnnotationStyle({
                annotation,
                styleSpecifier
            });
            const size = Number(this.configuration?.handleRadius) || CROSS_SIZE;
            const cx = Number(canvasX);
            const cy = Number(canvasY);
            const crossPaths = [
                [
                    [
                        cx,
                        cy - size
                    ],
                    [
                        cx,
                        cy + size
                    ]
                ],
                [
                    [
                        cx - size,
                        cy
                    ],
                    [
                        cx + size,
                        cy
                    ]
                ]
            ];
            drawPath(svgDrawingHelper, annotationUID, 'cross', crossPaths, {
                color,
                lineWidth: lineWidth || 2,
                lineDash
            });
            renderStatus = true;
            const options = this.getLinkedTextBoxStyle(styleSpecifier, annotation);
            if (options?.visibility !== false) {
                const targetId = this.getTargetId(viewport, data);
                const textLines = this.configuration.getTextLines(data, targetId);
                if (textLines?.length) {
                    const textCanvasCoordinates = [
                        cx + (this.configuration?.textCanvasOffset?.x ?? 4),
                        cy + (this.configuration?.textCanvasOffset?.y ?? 4)
                    ];
                    drawTextBox(svgDrawingHelper, annotationUID, '0', textLines, [
                        textCanvasCoordinates[0],
                        textCanvasCoordinates[1]
                    ], {
                        ...options,
                        padding: options.padding ?? 4
                    });
                }
            }
        }
        return renderStatus;
    };
}
/* export default */ var tools_SRPointTool = (SRPointTool);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/addToolInstance.ts

function addToolInstance(name, toolClass, configuration = {}) {
    class InstanceClass extends toolClass {
        static toolName = name;
        constructor(toolProps, defaultToolProps){
            toolProps.configuration = toolProps.configuration ? {
                ...toolProps.configuration,
                ...configuration
            } : configuration;
            super(toolProps, defaultToolProps);
        }
    }
    (0,tools_dist_esm.addTool)(InstanceClass);
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/init.ts





 /**
 * @param {object} configuration
 */ 
function init({ configuration = {}, servicesManager }) {
    addToolInstance(tools_toolNames.DICOMSRDisplay, DICOMSRDisplayTool);
    addToolInstance(tools_toolNames.SRLength, tools_dist_esm.LengthTool);
    addToolInstance(tools_toolNames.SRBidirectional, tools_dist_esm.BidirectionalTool);
    addToolInstance(tools_toolNames.SREllipticalROI, tools_dist_esm.EllipticalROITool);
    addToolInstance(tools_toolNames.SRCircleROI, tools_dist_esm.CircleROITool);
    addToolInstance(tools_toolNames.SRArrowAnnotate, tools_dist_esm.ArrowAnnotateTool);
    addToolInstance(tools_toolNames.SRAngle, tools_dist_esm.AngleTool);
    addToolInstance(tools_toolNames.SRPlanarFreehandROI, tools_dist_esm.PlanarFreehandROITool); /** SR subtypes: show label (e.g. Lesion) instead of intensity/stats */ 
    (0,tools_dist_esm.addTool)(tools_SRPointTool);
    addToolInstance(tools_toolNames.SRRectangleROI, tools_dist_esm.RectangleROITool, {
        getTextLines: getSRRectangleROITextLines
    }); /** TODO - fix the SR display of Cobb Angle, as it joins the two lines */ 
    addToolInstance(tools_toolNames.SRCobbAngle, tools_dist_esm.CobbAngleTool); // Modify annotation tools to use dashed lines on SR
    const dashedLine = {
        lineDash: '4,4'
    };
    tools_dist_esm.annotation.config.style.setToolGroupToolStyles('SRToolGroup', {
        [tools_toolNames.DICOMSRDisplay]: dashedLine,
        [tools_toolNames.SRPoint]: dashedLine,
        SRLength: dashedLine,
        SRBidirectional: dashedLine,
        SREllipticalROI: dashedLine,
        SRCircleROI: dashedLine,
        SRArrowAnnotate: dashedLine,
        SRCobbAngle: dashedLine,
        SRAngle: dashedLine,
        SRPlanarFreehandROI: dashedLine,
        SRRectangleROI: dashedLine,
        global: {}
    });
}

// EXTERNAL MODULE: ../../extensions/cornerstone-dicom-sr/src/utils/createReferencedImageDisplaySet.ts
var createReferencedImageDisplaySet = __webpack_require__(97226);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/log.ts
 /** The `ohif.extensionCornerstoneDicomSr` logger of `@ohif/extension-cornerstone-dicom-sr`. Call `getLogger(...)` for an area. */ 
const extensionCornerstoneDicomSrLog = src.ohifLog.getLogger('extensionCornerstoneDicomSr');

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-sr/src/index.tsx













const Component = /*#__PURE__*/ react.lazy(()=>{
    return __webpack_require__.e(/* import() */ 3771).then(__webpack_require__.bind(__webpack_require__, 96390));
});
const OHIFCornerstoneSRViewport = (props)=>{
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
 *
 */ 
const dicomSRExtension = {
    id: id,
    onModeEnter: onModeEnter,
    preRegistration: init,
    /**
   *
   *
   * @param {object} [configuration={}]
   * @param {object|array} [configuration.csToolsConfig] - Passed directly to `initCornerstoneTools`
   */ getViewportModule ({ servicesManager, extensionManager }) {
        const ExtendedOHIFCornerstoneSRViewport = (props)=>{
            const $ = (0,compiler_runtime.c)(2);
            let t0;
            if ($[0] !== props) {
                t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneSRViewport, {
                    servicesManager: servicesManager,
                    extensionManager: extensionManager,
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
                name: 'dicom-sr',
                component: ExtendedOHIFCornerstoneSRViewport
            }
        ];
    },
    getCommandsModule: src_commandsModule,
    getSopClassHandlerModule: src_getSopClassHandlerModule,
    getUtilityModule ({ servicesManager }) {
        return [
            {
                name: 'tools',
                exports: {
                    toolNames: tools_toolNames
                }
            }
        ];
    }
};
/* export default */ var cornerstone_dicom_sr_src = (dicomSRExtension); // Put static exports here so they can be type checked




},
10931(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_core__rspack_import_0 = __webpack_require__(62721);

const state = {
    TrackingUniqueIdentifier: null,
    trackingIdentifiersByViewportId: {}
}; /**
 * This file is being used to store the per-viewport state of the SR tools,
 * Since, all the toolStates are added to the cornerstoneTools, when displaying the SRTools,
 * if there are two viewports rendering the same imageId, we don't want to show
 * the same SR annotation twice on irrelevant viewport, hence, we are storing the state
 * of the SR tools in state here, so that we can filter them later.
 *
 * Each lookup below tolerates a disabled element: switching display sets in a
 * viewport tears the old one down while callers may still hold a reference to
 * it, and getEnabledElement returns undefined for it rather than throwing.
 */ 
function setTrackingUniqueIdentifiersForElement(element, trackingUniqueIdentifiers, activeIndex = 0) {
    const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element); // The element may have been disabled since the caller captured it.
    if (!enabledElement) {
        return;
    }
    const { viewport } = enabledElement;
    state.trackingIdentifiersByViewportId[viewport.id] = {
        trackingUniqueIdentifiers,
        activeIndex
    };
}
function setActiveTrackingUniqueIdentifierForElement(element, TrackingUniqueIdentifier) {
    const enabledElement = getEnabledElement(element); // The element may have been disabled since the caller captured it.
    if (!enabledElement) {
        return;
    }
    const { viewport } = enabledElement;
    const trackingIdentifiersForElement = state.trackingIdentifiersByViewportId[viewport.id];
    if (trackingIdentifiersForElement) {
        const activeIndex = trackingIdentifiersForElement.trackingUniqueIdentifiers.findIndex((tuid)=>tuid === TrackingUniqueIdentifier);
        trackingIdentifiersForElement.activeIndex = activeIndex;
    }
}
function getTrackingUniqueIdentifiersForElement(element) {
    const enabledElement = (0,_cornerstonejs_core__rspack_import_0.getEnabledElement)(element); // The element may have been disabled since the caller captured it.
    if (!enabledElement) {
        return {
            trackingUniqueIdentifiers: []
        };
    }
    const { viewport } = enabledElement;
    if (state.trackingIdentifiersByViewportId[viewport.id]) {
        return state.trackingIdentifiersByViewportId[viewport.id];
    }
    return {
        trackingUniqueIdentifiers: []
    };
}


__webpack_require__.d(__webpack_exports__, {
  eF: () => (getTrackingUniqueIdentifiersForElement),
  m1: () => (setTrackingUniqueIdentifiersForElement)
});


},
97226(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/* import */ var _ohif_core__rspack_import_0 = __webpack_require__(83047);

const ImageSet = _ohif_core__rspack_import_0.classes.ImageSet;
const findInstance = (measurement, displaySetService)=>{
    const { displaySetInstanceUID, ReferencedSOPInstanceUID: sopUid } = measurement;
    const referencedDisplaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
    if (!referencedDisplaySet.images) {
        return;
    }
    return referencedDisplaySet.images.find((it)=>it.SOPInstanceUID === sopUid);
}; /** Finds references to display sets inside the measurements
 * contained within the provided display set.
 * @return an array of instances referenced.
 */ 
const findReferencedInstances = (displaySetService, displaySet)=>{
    const instances = [];
    const instanceById = {};
    for (const measurement of displaySet.measurements){
        const { imageId } = measurement;
        if (!imageId) {
            continue;
        }
        if (instanceById[imageId]) {
            continue;
        }
        const instance = findInstance(measurement, displaySetService);
        if (!instance) {
            console.log('Measurement', measurement, 'had no instances found');
            continue;
        }
        instanceById[imageId] = instance;
        instances.push(instance);
    }
    return instances;
}; /**
 * Creates a new display set containing a single image instance for each
 * referenced image.
 *
 * @param displaySetService
 * @param displaySet - containing measurements referencing images.
 * @returns A new (registered/active) display set containing the referenced images
 */ 
const createReferencedImageDisplaySet = (displaySetService, displaySet)=>{
    const instances = findReferencedInstances(displaySetService, displaySet); // This will be a  member function of the created image set
    const updateInstances = function() {
        this.images.splice(0, this.images.length, ...findReferencedInstances(displaySetService, displaySet));
        this.numImageFrames = this.images.length;
    };
    const imageSet = new ImageSet(instances);
    const instance = instances[0];
    if (!instance) {
        return;
    }
    imageSet.setAttributes({
        displaySetInstanceUID: imageSet.uid,
        SeriesDate: instance.SeriesDate,
        SeriesTime: instance.SeriesTime,
        SeriesInstanceUID: imageSet.uid,
        StudyInstanceUID: instance.StudyInstanceUID,
        SeriesNumber: instance.SeriesNumber || 0,
        SOPClassUID: instance.SOPClassUID,
        SeriesDescription: `${displaySet.SeriesDescription} KO ${displaySet.instance.SeriesNumber}`,
        Modality: 'KO',
        isMultiFrame: false,
        numImageFrames: instances.length,
        SOPClassHandlerId: `@ohif/extension-default.sopClassHandlerModule.stack`,
        isReconstructable: false,
        isCompositeStack: true,
        madeInClient: true,
        excludeFromThumbnailBrowser: true,
        updateInstances
    });
    displaySetService.addDisplaySets(imageSet);
    return imageSet;
};
/* export default */ __webpack_exports__.A = (createReferencedImageDisplaySet);


},

}]);