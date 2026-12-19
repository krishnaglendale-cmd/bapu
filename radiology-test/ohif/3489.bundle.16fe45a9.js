"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[3489], {
26212(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ cornerstone_dicom_seg_src),
  extensionCornerstoneDicomSegLog: () => (/* reexport */ extensionCornerstoneDicomSegLog)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-cornerstone-dicom-seg"}')
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/id.js

const id_id = package_namespaceObject.UU;
const SOPClassHandlerName = 'dicom-seg';
const SOPClassHandlerId = `${id_id}.sopClassHandlerModule.${SOPClassHandlerName}`;


// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var dist_esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/index.js + 80 modules
var adapters_dist_esm = __webpack_require__(98850);
// EXTERNAL MODULE: ../../node_modules/dcmjs/index.mjs
var dcmjs = __webpack_require__(60593);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/dicomlabToRGB.ts
 /**
 * Converts a CIELAB color to an RGB color using the dcmjs library.
 * @param cielab - The CIELAB color to convert.
 * @returns The RGB color as an array of three integers between 0 and 255.
 */ 
function dicomlabToRGB(cielab) {
    const rgb = dcmjs["default"].data.Colors.dicomlab2RGB(cielab).map((x)=>Math.round(x * 255));
    return rgb;
}


;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/segmentationConfig.ts
const LABELMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.7';
const BITMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.4'; /** RLE Lossless — OHIF default SEG store transfer syntax. */ 
const DEFAULT_SEG_STORE_TRANSFER_SYNTAX_UID = '1.2.840.10008.1.2.5'; /** OHIF default SEG store mode (Label Map Segmentation SOP Class). */ 
const DEFAULT_SEG_STORE_MODE = 'labelmap'; /**
 * Per-data-source overrides for the SEG store defaults. A data source may set
 * these under `configuration.segmentation.store` to override the values coming
 * from the `segmentation.store.*` customizations. Different back ends support
 * different SEG encodings, so the data source is allowed to win over the
 * app-wide customization default.
 */ 
function getStoreDefaultMode(customizationService, override) {
    const mode = override?.defaultMode ?? customizationService?.getCustomization('segmentation.store.defaultMode') ?? DEFAULT_SEG_STORE_MODE;
    return mode === 'bitmap' ? 'bitmap' : 'labelmap';
}
function getStoreTransferSyntaxUID(customizationService, override) {
    return override?.transferSyntaxUID ?? customizationService?.getCustomization('segmentation.store.transferSyntaxUID') ?? DEFAULT_SEG_STORE_TRANSFER_SYNTAX_UID;
} /**
 * Resolves the parser type for loading a DICOM SEG instance.
 * Uses the instance SOP Class UID when it is a known SEG class; otherwise falls back to store defaultMode.
 */ 
function getSegmentationParserType(sopClassUID, customizationService) {
    if (sopClassUID === LABELMAP_SEG_SOP_CLASS_UID) {
        return 'labelmap';
    }
    if (sopClassUID === BITMAP_SEG_SOP_CLASS_UID) {
        return 'bitmap';
    }
    return getStoreDefaultMode(customizationService);
} /**
 * Options passed to @cornerstonejs/adapters generateSegmentation when exporting or storing SEG.
 *
 * Defaults to **Label Map + RLE Lossless**. Customizations (or per-data-source
 * `configuration.segmentation.store`) are only needed to opt into bitmap and/or
 * uncompressed Explicit VR Little Endian.
 */ 
function getSegmentationSaveOptions(customizationService, override) {
    const defaultMode = getStoreDefaultMode(customizationService, override);
    const sopClassUID = defaultMode === 'bitmap' ? BITMAP_SEG_SOP_CLASS_UID : LABELMAP_SEG_SOP_CLASS_UID;
    const transferSyntaxUID = getStoreTransferSyntaxUID(customizationService, override);
    return {
        sopClassUID,
        transferSyntaxUID,
        transferSyntaxUid: transferSyntaxUID
    };
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/hasPerFrameFunctionalGroups.ts
/**
 * True when the instance metadata holds PerFrameFunctionalGroupsSequence items.
 * A BulkDataURI in place of the items does not count. `length` also covers the
 * dcmjs 1.x form of a one-item sequence, which is an object and not an array.
 */ function hasPerFrameFunctionalGroups(instance) {
    const perFrame = instance?.PerFrameFunctionalGroupsSequence;
    return !!perFrame && !perFrame.BulkDataURI && (perFrame.length ?? 0) > 0;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/segLocalImageIds.ts
function isLocalSchemeImageId(imageId) {
    return /^(wadouri:|dicomfile:|dicomweb:)/.test(imageId);
}
function stripFrameFromImageId(imageId) {
    const queryIndex = imageId.indexOf('?');
    if (queryIndex === -1) {
        return imageId;
    }
    const basePath = imageId.slice(0, queryIndex);
    const rebuiltQuery = imageId.slice(queryIndex + 1).split('&').filter((param)=>param.split('=')[0] !== 'frame').join('&');
    return rebuiltQuery ? `${basePath}?${rebuiltQuery}` : basePath;
}
function appendFrameToImageId(baseImageId, frame) {
    const withoutFrame = stripFrameFromImageId(baseImageId);
    const separator = withoutFrame.includes('?') ? '&' : '?';
    return `${withoutFrame}${separator}frame=${frame}`;
}
function getFrameIndexFromImageId(imageId) {
    const frameMatch = imageId.match(/(?:&|\?)frame=(\d+)/);
    return frameMatch ? Number(frameMatch[1]) : 1;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/getSopClassHandlerModule.ts










const sopClassUids = [
    '1.2.840.10008.5.1.4.1.1.66.4',
    '1.2.840.10008.5.1.4.1.1.66.7'
];
const getSopClassHandlerModule_LABELMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.7';
const loadPromises = {};
const SEG_LOAD_LOG_PREFIX = '[SEG load]'; // Max number of SEG frames fetched/decoded concurrently by the segmentation
// loader. Hard-coded to 16 for now; intended to become configurable (and to
// pair with the full-instance prefetch capability) in a follow-up.
const SEG_FRAME_DECODE_CONCURRENCY = 16;
function _normalizeImageId(imageId) {
    if (imageId == null) {
        return undefined;
    }
    return Array.isArray(imageId) ? imageId[0] : imageId;
} /**
 * Expands a WADO-RS frame imageId (…/frames/1) into one imageId per frame.
 * Multiframe SEG is stored as separate /frames/N resources on the server.
 */ 
function getFrameImageIds(segImageId, numberOfFrames) {
    const frameMatch = segImageId.match(/(.*\/frames\/)(\d+)(.*)$/);
    if (!frameMatch || numberOfFrames <= 1) {
        return [
            segImageId
        ];
    }
    const prefix = frameMatch[1];
    const suffix = frameMatch[3] || '';
    const frameImageIds = [];
    for(let frameNumber = 1; frameNumber <= numberOfFrames; frameNumber++){
        frameImageIds.push(`${prefix}${frameNumber}${suffix}`);
    }
    return frameImageIds;
}
function _getSegNumberOfFrames(instance) {
    const fromTag = Number(instance.NumberOfFrames);
    if (fromTag > 0) {
        return fromTag;
    }
    const perFrame = instance.PerFrameFunctionalGroupsSequence;
    if (Array.isArray(perFrame) && perFrame.length > 0) {
        return perFrame.length;
    }
    return 1;
}
function _ensureSegImageIdMetadataRegistered(imageId, instance) {
    if (!imageId) {
        return;
    }
    const metadataProvider = src.classes.MetadataProvider;
    const StudyInstanceUID = instance.StudyInstanceUID;
    const SeriesInstanceUID = instance.SeriesInstanceUID;
    const SOPInstanceUID = instance.SOPInstanceUID || instance.SopInstanceUID;
    if (!StudyInstanceUID || !SeriesInstanceUID || !SOPInstanceUID) {
        return;
    }
    metadataProvider.addImageIdToUIDs(imageId, {
        StudyInstanceUID,
        SeriesInstanceUID,
        SOPInstanceUID,
        frameNumber: getFrameIndexFromImageId(imageId)
    });
} /** Ensures metadataProvider.get('instance', imageId) resolves for frame-qualified local SEG ids. */ 
function _ensureSegInstanceMetadataAvailable(imageId, instance) {
    if (!imageId) {
        return;
    }
    _ensureSegImageIdMetadataRegistered(imageId, instance);
    if (esm.metaData.get('instance', imageId)) {
        return;
    }
    const StudyInstanceUID = instance.StudyInstanceUID;
    const SeriesInstanceUID = instance.SeriesInstanceUID;
    const SOPInstanceUID = instance.SOPInstanceUID || instance.SopInstanceUID;
    const storedInstance = StudyInstanceUID && SeriesInstanceUID && SOPInstanceUID ? src.DicomMetadataStore.getInstance(StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID) : undefined;
    src.classes.MetadataProvider.addCustomMetadata(imageId, 'instance', storedInstance || instance);
}
function _getSegDataSource(extensionManager, instance) {
    const StudyInstanceUID = instance.StudyInstanceUID;
    const SeriesInstanceUID = instance.SeriesInstanceUID;
    const SOPInstanceUID = instance.SOPInstanceUID || instance.SopInstanceUID;
    let localUrl;
    if (StudyInstanceUID && SeriesInstanceUID && SOPInstanceUID) {
        const storedInstance = src.DicomMetadataStore.getInstance(StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID);
        localUrl = storedInstance?.url;
    }
    localUrl = localUrl || instance.url;
    if (localUrl && isLocalSchemeImageId(localUrl)) {
        const dicomLocal = extensionManager.getDataSources('dicomlocal');
        if (dicomLocal?.[0]) {
            return dicomLocal[0];
        }
    }
    return extensionManager.getActiveDataSource()[0];
}
function _getSegImageIdFromInstance(instance, dataSource) {
    const numberOfFrames = _getSegNumberOfFrames(instance);
    const frame = numberOfFrames > 1 ? 1 : undefined;
    return _normalizeImageId(dataSource.getImageIdsForInstance?.({
        instance,
        frame
    }));
}
function _resolveFrameImageIds(segImageIdStr, instance, dataSource) {
    const numberOfFrames = _getSegNumberOfFrames(instance);
    const fromFrameUrl = getFrameImageIds(segImageIdStr, numberOfFrames);
    if (fromFrameUrl.length > 1) {
        return fromFrameUrl;
    }
    if (numberOfFrames <= 1) {
        return [
            segImageIdStr
        ];
    }
    const frameImageIds = [];
    for(let frame = 1; frame <= numberOfFrames; frame++){
        const frameImageId = _normalizeImageId(dataSource.getImageIdsForInstance?.({
            instance,
            frame
        }));
        if (frameImageId) {
            frameImageIds.push(frameImageId);
        }
    }
    return frameImageIds.length ? frameImageIds : [
        segImageIdStr
    ];
}
function _logSegImageIds({ segDisplaySet, segImageIdStr, frameImageIds, referencedImageIds }) {
    const instance = segDisplaySet.instance;
    const numberOfFrames = Number(instance?.NumberOfFrames) || 1;
    src.log.debug(SEG_LOAD_LOG_PREFIX, 'Loading SEG pixel data', {
        SOPInstanceUID: segDisplaySet.SOPInstanceUID,
        SeriesInstanceUID: segDisplaySet.SeriesInstanceUID,
        SOPClassUID: segDisplaySet.SOPClassUID,
        NumberOfFrames: numberOfFrames,
        segmentCount: Object.keys(segDisplaySet.segments || {}).length,
        referencedDisplaySetInstanceUID: segDisplaySet.referencedDisplaySetInstanceUID,
        referencedImageIdCount: referencedImageIds.length,
        referencedImageIds,
        segImageIdForMetadata: segImageIdStr,
        frameImageIds,
        loadSegFramesIndividually: frameImageIds.length > 1
    });
} /**
 * Adds the SEG fields to `displaySet`, for the newest of its instances, and
 * finds the referenced display set. Shared by the legacy builder and the
 * split-rule path (the `segmentation` handler).
 *
 * @returns false when the SEG has no ReferencedSeriesSequence.
 */ 
function _extendDisplaySet(displaySet, { servicesManager, extensionManager }) {
    const { instances } = displaySet;
    src.utils.sortStudyInstances(instances); // Choose the LAST instance in the list as the most recently created one.
    const instance = instances[instances.length - 1];
    const { StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SeriesDescription = '', SeriesNumber, SOPClassUID, FrameOfReferenceUID, wadoRoot, wadoUri, wadoUriRoot, imageId: predecessorImageId } = instance; // The date/time of a display set is the date/time of the instance it shows,
    // chosen from all the attributes that instance carries - for a SEG that is
    // typically the content or structure set date/time rather than the series
    // one, and for a SEG saved into an existing series only the instance level
    // date/time reflects the save.
    const { SeriesDate, SeriesTime } = src.utils.getLatestInstanceDateTime(instance);
    Object.assign(displaySet, {
        Modality: 'SEG',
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
        FrameOfReferenceUID,
        referencedImages: null,
        referencedSeriesInstanceUID: null,
        referencedDisplaySetInstanceUID: null,
        isDerivedDisplaySet: true,
        isLoaded: false,
        isHydrated: false,
        segments: {},
        sopClassUids,
        instance,
        predecessorImageId,
        wadoRoot,
        wadoUriRoot,
        wadoUri,
        isOverlayDisplaySet: true,
        label: SeriesDescription || `${i18n_src["default"].t('Series')} ${SeriesNumber} - ${i18n_src["default"].t('SEG')}`
    });
    const referencedSeriesSequence = instance.ReferencedSeriesSequence;
    if (!referencedSeriesSequence) {
        console.error('ReferencedSeriesSequence is missing for the SEG');
        return false;
    }
    const referencedSeries = referencedSeriesSequence[0] || referencedSeriesSequence;
    displaySet.referencedImages = instance.ReferencedSeriesSequence.ReferencedInstanceSequence;
    displaySet.referencedSeriesInstanceUID = referencedSeries.SeriesInstanceUID;
    const { displaySetService } = servicesManager.services;
    const referencedDisplaySets = displaySetService.getDisplaySetsForReferences(instance.ReferencedSeriesSequence);
    if (referencedDisplaySets?.length > 1) {
        console.warn('Segmentation does not currently handle references to multiple series, defaulting to first series');
    }
    const referencedDisplaySet = referencedDisplaySets[0];
    if (!referencedDisplaySet) {
        const { unsubscribe } = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SETS_ADDED, ({ displaySetsAdded })=>{
            // does not contain the referenced display set uid , and we can just
            // see which of the display sets added is more similar and assign it
            // to the referencedDisplaySet
            const addedDisplaySet = displaySetsAdded[0];
            if (addedDisplaySet.SeriesInstanceUID === displaySet.referencedSeriesInstanceUID) {
                displaySet.referencedDisplaySetInstanceUID = addedDisplaySet.displaySetInstanceUID;
                displaySet.isReconstructable = addedDisplaySet.isReconstructable;
                displaySet.FrameOfReferenceUID = addedDisplaySet.FrameOfReferenceUID;
                unsubscribe();
            }
        });
    } else {
        displaySet.referencedDisplaySetInstanceUID = referencedDisplaySet.displaySetInstanceUID;
        displaySet.isReconstructable = referencedDisplaySet.isReconstructable;
        displaySet.FrameOfReferenceUID = referencedDisplaySet.FrameOfReferenceUID;
    }
    displaySet.load = async ({ headers })=>await _load(displaySet, servicesManager, extensionManager, headers);
    return true;
}
function _getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    src.utils.sortStudyInstances(instances);
    const displaySet = {
        displaySetInstanceUID: src.utils.guid(),
        instances: [
            instances[instances.length - 1]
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
function _load(segDisplaySet, servicesManager, extensionManager, headers) {
    const { SOPInstanceUID } = segDisplaySet;
    const { segmentationService } = servicesManager.services;
    if ((segDisplaySet.loading || segDisplaySet.isLoaded) && loadPromises[SOPInstanceUID] && _segmentationExists(segDisplaySet)) {
        return loadPromises[SOPInstanceUID];
    }
    segDisplaySet.loading = true; // We don't want to fire multiple loads, so we'll wait for the first to finish
    // and also return the same promise to any other callers.
    loadPromises[SOPInstanceUID] = new Promise(async (resolve, reject)=>{
        if (!segDisplaySet.segments || Object.keys(segDisplaySet.segments).length === 0) {
            try {
                await _loadSegments({
                    extensionManager,
                    servicesManager,
                    segDisplaySet,
                    headers
                });
            } catch (e) {
                segDisplaySet.loading = false;
                return reject(e);
            }
        }
        segmentationService.createSegmentationForSEGDisplaySet(segDisplaySet).then(()=>{
            segDisplaySet.loading = false;
            resolve();
        }).catch((error)=>{
            segDisplaySet.loading = false;
            reject(error);
        });
    }); // Expose the in-flight load promise so observers (e.g. the viewport service
    // waiting to attach the representation) can react to a load failure without
    // re-invoking load().
    segDisplaySet.loadingPromise = loadPromises[SOPInstanceUID];
    return loadPromises[SOPInstanceUID];
}
async function _loadSegments({ extensionManager, servicesManager, segDisplaySet }) {
    const { segmentationService, uiNotificationService, customizationService } = servicesManager.services;
    const instance = segDisplaySet.instance;
    const dataSource = _getSegDataSource(extensionManager, instance);
    const segImageIdStr = _getSegImageIdFromInstance(instance, dataSource);
    if (!segImageIdStr) {
        throw new Error('Could not get imageId for SEG instance (no local wadouri url and getImageIdsForInstance returned nothing).');
    }
    const referencedDisplaySet = servicesManager.services.displaySetService.getDisplaySetByUID(segDisplaySet.referencedDisplaySetInstanceUID);
    if (!referencedDisplaySet) {
        throw new Error('referencedDisplaySet is missing for SEG');
    } // Prefer cached stack imageIds (multiframe SEG fix #4890), then data source expansion.
    let { imageIds } = referencedDisplaySet;
    if (!imageIds?.length) {
        imageIds = dataSource.getImageIdsForDisplaySet?.(referencedDisplaySet);
    }
    if (!imageIds?.length) {
        imageIds = referencedDisplaySet.images?.map((img)=>img.imageId);
    }
    if (!imageIds?.length) {
        throw new Error('referencedDisplaySet has no imageIds');
    }
    segDisplaySet.referencedImageIds = imageIds;
    if (!referencedDisplaySet.imageIds?.length) {
        referencedDisplaySet.imageIds = imageIds;
    }
    const frameImageIds = _resolveFrameImageIds(segImageIdStr, segDisplaySet.instance, dataSource);
    const segImageIdForMetadata = isLocalSchemeImageId(segImageIdStr) ? stripFrameFromImageId(segImageIdStr) : segImageIdStr;
    _logSegImageIds({
        segDisplaySet,
        segImageIdStr: segImageIdForMetadata,
        frameImageIds,
        referencedImageIds: imageIds
    });
    _ensureSegInstanceMetadataAvailable(segImageIdForMetadata, instance);
    frameImageIds.forEach((id)=>_ensureSegInstanceMetadataAvailable(id, instance));
    const tolerance = 0.001;
    const onProgress = (evt)=>{
        const { percentComplete } = evt.detail;
        segmentationService._broadcastEvent(segmentationService.EVENTS.SEGMENT_LOADING_COMPLETE, {
            percentComplete
        });
    };
    esm.eventTarget.addEventListener(adapters_dist_esm/* .Enums.Events.SEGMENTATION_LOAD_PROGRESS */.fX.s.SEGMENTATION_LOAD_PROGRESS, onProgress); // Fetch the whole SEG instance as a single Part 10 object and register its
    // per-frame compressed pixels into the Cornerstone3D frame registry, so the
    // per-frame loads below are served locally instead of one network request
    // per frame: SEG frames are so small and numerous that one bulk fetch beats
    // hundreds of tiny requests. Enabled by default; per-frame loading is the
    // exception (loadMultiframeAsPart10: false in the data source config, or the
    // cornerstone.segmentation.loadMultiframeAsPart10 customization). The
    // prefetch is awaited until it completes OR fails — deliberately no timeout:
    // a failed/unsupported instance fetch resolves quickly and falls back to
    // per-frame, while a slow large fetch is still the fastest way to all frames.
    const loadMultiframeAsPart10 = dataSource?.getConfig?.()?.loadMultiframeAsPart10 ?? customizationService?.getCustomization?.('cornerstone.segmentation.loadMultiframeAsPart10') ?? true; // A non-conformant DICOMweb server can leave PerFrameFunctionalGroupsSequence
    // out of the JSON metadata.
    // The Part 10 prefetch is then the only source of the sequence.
    const hasPerFrame = hasPerFrameFunctionalGroups(instance);
    let prefetch;
    if (loadMultiframeAsPart10 || !hasPerFrame) {
        prefetch = dataSource.retrieve?.prefetchInstanceFrames?.({
            instance,
            imageId: segImageIdForMetadata
        });
        const prefetched = prefetch?.done ? await prefetch.done : false;
        if (!hasPerFrame && prefetched) {
            const part10 = esm.metaData.get('naturalized', segImageIdForMetadata);
            if (part10?.PerFrameFunctionalGroupsSequence) {
                instance.PerFrameFunctionalGroupsSequence = part10.PerFrameFunctionalGroupsSequence; // Rebuild the cached frame views (dcmjs frameDataset) with the new items.
                delete instance._frameDatasets;
            }
        }
    }
    if (!hasPerFrameFunctionalGroups(instance)) {
        esm.eventTarget.removeEventListener(adapters_dist_esm/* .Enums.Events.SEGMENTATION_LOAD_PROGRESS */.fX.s.SEGMENTATION_LOAD_PROGRESS, onProgress);
        throw new Error(`SEG ${instance.SOPInstanceUID} has no PerFrameFunctionalGroupsSequence in its metadata, ` + 'and the Part 10 fetch did not supply it (loadMultiframeAsPart10: false or a failed fetch).');
    }
    let results;
    try {
        results = await adapters_dist_esm/* .adaptersSEG.Cornerstone3D.Segmentation.createFromDicomSegImageId */.ql.Cornerstone3D.Segmentation.createFromDicomSegImageId(imageIds, segImageIdForMetadata, {
            metadataProvider: esm.metaData,
            tolerance,
            parserType: getSegmentationParserType(segDisplaySet.SOPClassUID, customizationService),
            frameImageIds,
            concurrency: SEG_FRAME_DECODE_CONCURRENCY
        });
    } finally{
        esm.eventTarget.removeEventListener(adapters_dist_esm/* .Enums.Events.SEGMENTATION_LOAD_PROGRESS */.fX.s.SEGMENTATION_LOAD_PROGRESS, onProgress);
        prefetch?.cancel?.();
    }
    let usedRecommendedDisplayCIELabValue = true;
    const resultsTyped = results;
    resultsTyped.segMetadata.data.forEach((data, i)=>{
        if (i > 0) {
            data.rgba = data.RecommendedDisplayCIELabValue;
            if (data.rgba) {
                data.rgba = dicomlabToRGB(data.rgba);
            } else {
                usedRecommendedDisplayCIELabValue = false;
                data.rgba = dist_esm.CONSTANTS.COLOR_LUT[i % dist_esm.CONSTANTS.COLOR_LUT.length];
            }
        }
    });
    if (!usedRecommendedDisplayCIELabValue) {
        uiNotificationService.show({
            title: 'DICOM SEG import',
            message: 'RecommendedDisplayCIELabValue not found for one or more segments. The default color was used instead.',
            type: 'warning',
            duration: 5000
        });
    }
    Object.assign(segDisplaySet, results);
    const labelMapImageIds = results.labelMapImages?.flat().map((image)=>image.imageId);
    src.log.debug(SEG_LOAD_LOG_PREFIX, 'SEG parse complete', {
        SOPInstanceUID: segDisplaySet.SOPInstanceUID,
        labelMapImageCount: labelMapImageIds?.length ?? 0,
        labelMapImageIds,
        segmentIndices: Object.keys(segDisplaySet.segments || {})
    });
}
function _segmentationExists(segDisplaySet) {
    return dist_esm.segmentation.state.getSegmentation(segDisplaySet.displaySetInstanceUID);
}
function getSopClassHandlerModule(params) {
    const { servicesManager, extensionManager } = params;
    const getDisplaySetsFromSeries = (instances)=>{
        return _getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
    };
    return [
        {
            name: 'dicom-seg',
            sopClassUids,
            getDisplaySetsFromSeries,
            handlerNames: [
                'segmentation'
            ],
            extendDisplaySet: (displaySet, options)=>_extendDisplaySet(displaySet, options)
        }
    ];
}
/* export default */ var src_getSopClassHandlerModule = (getSopClassHandlerModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/getHangingProtocolModule.ts
const segProtocol = {
    id: '@ohif/seg',
    // display set by default
    // cacheId: null,
    name: 'Segmentations',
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
            allowUnmatchedView: true,
            syncGroups: [
                {
                    type: 'hydrateseg',
                    id: 'sameFORId',
                    source: true,
                    target: true // options: {
                }
            ]
        },
        displaySets: [
            {
                id: 'segDisplaySetId',
                matchedDisplaySetsIndex: -1
            }
        ]
    },
    displaySetSelectors: {
        segDisplaySetId: {
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: 'SEG'
                    }
                }
            ]
        }
    },
    stages: [
        {
            name: 'Segmentations',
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
                        allowUnmatchedView: true,
                        syncGroups: [
                            {
                                type: 'hydrateseg',
                                id: 'sameFORId',
                                source: true,
                                target: true // options: {
                            }
                        ]
                    },
                    displaySets: [
                        {
                            id: 'segDisplaySetId'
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
            name: segProtocol.id,
            protocol: segProtocol
        }
    ];
}
/* export default */ var src_getHangingProtocolModule = (getHangingProtocolModule);


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/version.js
var version = __webpack_require__(69544);
// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var default_src = __webpack_require__(8575);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
// EXTERNAL MODULE: ../../extensions/default/src/utils/_shared/PROMPT_RESPONSES.ts
var PROMPT_RESPONSES = __webpack_require__(73204);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/labelmapLayerSegmentIndices.ts
/** The map from a label value in the voxels of a labelmap layer to the segment index. */ /**
 * Gets the label values of one labelmap slice that the SEG export includes, in
 * one pass. The result is the `segmentsOnLabelmap` of a labelmap2D, which the
 * SEG adapter reads as label values.
 *
 * cs3D stores a segment in a private overlap layer under a label value that is
 * not its segment index (usually 1), and keeps the map in `labelToSegmentIndex`
 * of each layer. A label value that has no entry in that map belongs to no
 * segment: it is not returned, and it is added to `unboundLabels`. Without a
 * map, every label value is its own segment index.
 *
 * @param pixelData - The voxel values of the labelmap slice.
 * @param labelToSegmentIndex - The label map of the layer, or undefined.
 * @param unboundLabels - Gets each label value that has no entry in the map.
 */ function getExportedLabelValues(pixelData, labelToSegmentIndex, unboundLabels) {
    const labelValues = new Set();
    for(let i = 0; i < pixelData.length; i++){
        const labelValue = pixelData[i];
        if (labelValue !== 0) {
            labelValues.add(labelValue);
        }
    }
    if (!labelToSegmentIndex) {
        return Array.from(labelValues);
    }
    return Array.from(labelValues).filter((labelValue)=>{
        if (labelToSegmentIndex[labelValue]) {
            return true;
        }
        unboundLabels?.add(labelValue);
        return false;
    });
} /**
 * Gets the `labelToSegmentIndex` of a labelmap3D for the SEG adapter.
 *
 * The adapter reads a label value that is not in the map as its own segment
 * index. The export must not include a label value that has no segment, so the
 * map gives segment index 0 (no segment) to each such label value.
 */ 
function getExportLabelToSegmentIndex(labelToSegmentIndex, unboundLabels) {
    if (!labelToSegmentIndex) {
        return undefined;
    }
    const exportMap = {
        ...labelToSegmentIndex
    };
    unboundLabels.forEach((labelValue)=>{
        exportMap[labelValue] = 0;
    });
    return exportMap;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/commandsModule.ts











const getTargetViewport = ({ viewportId, viewportGridService })=>{
    const { viewports, activeViewportId } = viewportGridService.getState();
    const targetViewportId = viewportId || activeViewportId;
    const viewport = viewports.get(targetViewportId);
    return viewport;
};
const { Cornerstone3D: { Segmentation: { generateSegmentation } } } = adapters_dist_esm/* .adaptersSEG */.ql;
const { Cornerstone3D: { RTSS: { generateRTSSFromRepresentation } } } = adapters_dist_esm/* .adaptersRT */.f_;
const commandsModule = ({ servicesManager, extensionManager, commandsManager })=>{
    const { segmentationService, displaySetService, viewportGridService, customizationService } = servicesManager.services;
    const actions = {
        loadSegmentationsForViewport: async ({ segmentations, viewportId })=>{
            const viewport = getTargetViewport({
                viewportId,
                viewportGridService
            });
            const displaySetInstanceUID = viewport.displaySetInstanceUIDs[0];
            const segmentation = segmentations[0];
            const segmentationId = segmentation.segmentationId;
            const label = segmentation.config.label;
            const segments = segmentation.config.segments;
            const displaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
            await segmentationService.createLabelmapForDisplaySet(displaySet, {
                segmentationId,
                segments,
                label
            });
            segmentationService.addOrUpdateSegmentation(segmentation);
            await segmentationService.addSegmentationRepresentation(viewport.viewportId, {
                segmentationId
            });
            return segmentationId;
        },
        /**
     * Generates a segmentation from a given segmentation ID.
     * This function retrieves the associated segmentation and
     * its referenced volume, extracts label maps from the
     * segmentation volume, and produces segmentation data
     * alongside associated metadata.
     *
     * @param {Object} params - Parameters for the function.
     * @param params.segmentationId - ID of the segmentation to be generated.
     * @param params.options - Optional configuration for the generation process.
     *
     * @returns Returns the generated segmentation data.
     */ generateSegmentation: ({ segmentationId, options = {} })=>{
            // overrides; it must not be forwarded to the adapter's generateSegmentation.
            const { dataSource: dataSourceName, ...generateOptions } = options;
            const segmentation = dist_esm.segmentation.state.getSegmentation(segmentationId);
            const predecessorImageId = generateOptions.predecessorImageId ?? segmentation.predecessorImageId; // A data source may override the app-wide `segmentation.store.*` defaults
            // via `configuration.segmentation.store` (different back ends support
            // different SEG encodings). Use the named target data source when storing,
            // otherwise the active one (e.g. download).
            const dataSourceDefinition = dataSourceName ? extensionManager.getDataSourceDefinition(dataSourceName) : extensionManager.getActiveDataSourceDefinition();
            const dataSourceStoreOverride = dataSourceDefinition?.configuration?.segmentation?.store;
            const labelmapData = segmentation.representationData.Labelmap; // Build a labelmap3D (one labelmaps2D entry per source slice) from a list of
            // derived labelmap image ids. The voxels keep their label values, and the
            // adapter maps them with `labelToSegmentIndex`. When `referencedImageIds` is
            // supplied (the multi-layer/overlap path) each frame is indexed by its source
            // slice so the layers align to the same frames; otherwise frames are sequential.
            const buildLabelmap3D = (segImageIds, metadata, referencedImageIds, labelToSegmentIndex)=>{
                const segImages = segImageIds.map((imageId)=>esm.cache.getImage(imageId));
                const labelmaps2D = []; // Map each source imageId to its frame index once (O(n)) so the per-slice lookup
                // below is O(1) — avoids the O(slices^2) indexOf scan on the multi-layer path.
                const referencedFrameIndexById = referencedImageIds ? new Map(referencedImageIds.map((imageId, index)=>[
                        imageId,
                        index
                    ])) : undefined;
                let z = 0;
                const unboundLabels = new Set();
                for (const segImage of segImages){
                    const frameIndex = referencedFrameIndexById ? referencedFrameIndexById.get(segImage.referencedImageId) ?? -1 : z++;
                    if (frameIndex < 0) {
                        continue;
                    }
                    const pixelData = segImage.getPixelData();
                    const segmentsOnLabelmap = getExportedLabelValues(pixelData, labelToSegmentIndex, unboundLabels); // A slice with only unbound label values would give an empty LABELMAP frame.
                    if (!segmentsOnLabelmap.length) {
                        continue;
                    }
                    const { rows, columns } = segImage;
                    labelmaps2D[frameIndex] = {
                        segmentsOnLabelmap,
                        pixelData,
                        rows,
                        columns
                    };
                }
                unboundLabels.forEach((labelValue)=>console.warn(`Label value ${labelValue} of segmentation ${segmentationId} has no segment. The SEG export does not include its voxels.`));
                const allSegmentsOnLabelmap = labelmaps2D.filter(Boolean).map((labelmap)=>labelmap.segmentsOnLabelmap);
                return {
                    segmentsOnLabelmap: Array.from(new Set(allSegmentsOnLabelmap.flat())),
                    metadata,
                    labelmaps2D,
                    labelToSegmentIndex: getExportLabelToSegmentIndex(labelToSegmentIndex, unboundLabels)
                };
            }; // Segment metadata (shared across all layers).
            const segmentationInOHIF = segmentationService.getSegmentation(segmentationId);
            const representations = segmentationService.getRepresentationsForSegmentation(segmentationId);
            const metadata = [];
            Object.entries(segmentationInOHIF.segments).forEach(([segmentIndex, segment])=>{
                if (!segment) {
                    return;
                }
                const { label } = segment;
                const firstRepresentation = representations[0];
                const color = segmentationService.getSegmentColor(firstRepresentation.viewportId, segmentationId, segment.segmentIndex);
                const RecommendedDisplayCIELabValue = dcmjs["default"].data.Colors.rgb2DICOMLAB(color.slice(0, 3).map((value)=>value / 255)).map((value)=>Math.round(value));
                metadata[segmentIndex] = {
                    SegmentNumber: segmentIndex.toString(),
                    SegmentLabel: label,
                    SegmentAlgorithmType: segment?.algorithmType || 'MANUAL',
                    SegmentAlgorithmName: segment?.algorithmName || 'OHIF Brush',
                    RecommendedDisplayCIELabValue,
                    SegmentedPropertyCategoryCodeSequence: {
                        CodeValue: 'T-D0050',
                        CodingSchemeDesignator: 'SRT',
                        CodeMeaning: 'Tissue'
                    },
                    SegmentedPropertyTypeCodeSequence: {
                        CodeValue: 'T-D0050',
                        CodingSchemeDesignator: 'SRT',
                        CodeMeaning: 'Tissue'
                    }
                };
            }); // Multi-layer (overlapping) SEGs register one labelmap layer per conflict-free
            // group. Export each layer as its own labelmap3D against the UNIQUE referenced
            // source series, so cornerstone writes overlapping segments as separate frames
            // that reference the same source slice (the DICOM SEG overlap encoding). The
            // cs3D adapter's fillSegmentation accepts an array of labelmap3D for exactly
            // this. A single-layer SEG uses one labelmap3D with sequential frames.
            const layers = labelmapData.labelmaps ? Object.values(labelmapData.labelmaps) : undefined; // The referenced source images must be fully loaded (in cache) before we can
            // build the SEG dataset against them; fail loudly rather than passing undefined
            // frames to the adapter.
            const resolveReferencedImage = (referencedImageId, sliceIndex)=>{
                const referencedImage = esm.cache.getImage(referencedImageId);
                if (!referencedImage) {
                    throw new Error(`Referenced source image not in cache for segmentation slice ${sliceIndex} ` + `(referencedImageId: ${referencedImageId}). Ensure the referenced series is fully loaded before storing.`);
                }
                return referencedImage;
            };
            let referencedImages;
            let labelmaps3D;
            if (layers && layers.length > 1) {
                const referencedImageIds = layers[0].referencedImageIds ?? labelmapData.referencedImageIds ?? [];
                referencedImages = referencedImageIds.map(resolveReferencedImage);
                labelmaps3D = layers.map((layer)=>buildLabelmap3D(layer.imageIds ?? [], metadata, referencedImageIds, layer.labelToSegmentIndex));
            } else {
                const { imageIds, labelToSegmentIndex, layerWithoutImageIds } = cornerstone_src.utils.getSingleLayerExportSource(labelmapData);
                if (layerWithoutImageIds) {
                    console.warn(`Labelmap layer ${layerWithoutImageIds.labelmapId} has no image ids. The SEG export uses the segmentation image ids with the label map of that layer.`);
                }
                const segImages = imageIds.map((imageId)=>esm.cache.getImage(imageId));
                referencedImages = segImages.map((image, sliceIndex)=>resolveReferencedImage(image.referencedImageId, sliceIndex));
                labelmaps3D = buildLabelmap3D(imageIds, metadata, undefined, labelToSegmentIndex);
            } // `...generateOptions` has the last word on the predecessor: the store
            // dialog sets it to `undefined` to say "a new series", which overrides the
            // one the segmentation itself was loaded from.
            const storeIntoSeriesImageId = 'predecessorImageId' in generateOptions ? generateOptions.predecessorImageId : predecessorImageId; // dcmjs stamps every date/time of the object it derives in UTC, which is
            // the wrong wall clock reading anywhere else and, around midnight, the
            // wrong day - DICOM DA and TM are displayed as they are stored.  So they
            // are supplied in the local zone instead.  The content date/time say when
            // this instance was created whichever series it goes into, whereas a
            // segmentation added to an existing series takes that series' date and
            // time, which the adapter copies from the predecessor instance.
            const { date: creationDate, time: creationTime } = src.utils.getCurrentDicomDateTime();
            const saveOptions = {
                predecessorImageId,
                ContentDate: creationDate,
                ContentTime: creationTime,
                ...storeIntoSeriesImageId ? {} : {
                    SeriesDate: creationDate,
                    SeriesTime: creationTime
                },
                ...getSegmentationSaveOptions(customizationService, dataSourceStoreOverride),
                ...generateOptions,
                ...src.utils.getOhifWriterHeader('@cornerstonejs/adapters', 'CS3D', (/* inlined export .version */"5.29.8"), generateOptions)
            }; // A LABELMAP SEG frame stores a single label per voxel, so the labelmap
            // encoder cannot represent overlapping segments — it keeps only the last
            // layer written to each voxel. Overlapping segmentations arrive here as
            // multiple layers, so switch those to the binary SEG encoding, which
            // writes overlapping segments as separate frames referencing the same
            // source slice.
            const hasOverlappingLayers = Boolean(layers && layers.length > 1);
            if (hasOverlappingLayers && saveOptions.sopClassUID === LABELMAP_SEG_SOP_CLASS_UID) {
                console.warn('generateSegmentation: overlapping segments cannot be stored as a LABELMAP SEG; ' + 'switching to the binary SEG encoding for this store.');
                saveOptions.sopClassUID = BITMAP_SEG_SOP_CLASS_UID;
            }
            const generatedSegmentation = generateSegmentation(referencedImages, labelmaps3D, esm.metaData, saveOptions);
            return generatedSegmentation;
        },
        /**
     * Downloads a segmentation based on the provided segmentation ID.
     * This function retrieves the associated segmentation and
     * uses it to generate the corresponding DICOM dataset, which
     * is then downloaded with an appropriate filename.
     *
     * @param {Object} params - Parameters for the function.
     * @param params.segmentationId - ID of the segmentation to be downloaded.
     *
     */ downloadSegmentation: ({ segmentationId })=>{
            const segmentationInOHIF = segmentationService.getSegmentation(segmentationId);
            const generatedSegmentation = actions.generateSegmentation({
                segmentationId
            });
            const storeFn = commandsManager.runCommand('createStoreFunction', {
                dataSource: 'download',
                defaultFileName: `${segmentationInOHIF.label}.dcm`
            });
            storeFn(generatedSegmentation.dataset);
        },
        /**
     * Stores a segmentation based on the provided segmentationId into a specified data source.
     * The SeriesDescription is derived from user input or defaults to the segmentation label,
     * and in its absence, defaults to 'Research Derived Series'.
     *
     * @param {Object} params - Parameters for the function.
     * @param params.segmentationId - ID of the segmentation to be stored.
     * @param params.dataSource - Data source where the generated segmentation will be stored.
     *
     * @returns {Object|void} Returns the naturalized report if successfully stored,
     * otherwise throws an error.
     */ storeSegmentation: async ({ segmentationId, dataSource, modality = 'SEG' })=>{
            const segmentation = segmentationService.getSegmentation(segmentationId);
            if (!segmentation) {
                throw new Error('No segmentation found');
            }
            const { label, predecessorImageId, labelIsGenerated } = segmentation; // Only a name the user chose goes to `itemName`, which the dialog offers
            // first; a generated one goes to `defaultSeriesDescription`, offered last.
            const chosenLabel = labelIsGenerated ? '' : label || '';
            const defaultSeriesDescription = labelIsGenerated && label || (modality === 'RTSTRUCT' ? 'Contours' : 'Segmentation');
            const { value: reportName, dataSourceName, series, seriesNumber, action } = await (0,default_src.createReportDialogPrompt)({
                servicesManager,
                extensionManager,
                predecessorImageId,
                title: modality === 'RTSTRUCT' ? 'Save Contours' : 'Save Segmentation',
                modality,
                itemName: chosenLabel,
                defaultSeriesDescription,
                enableDownload: true
            });
            if (action !== PROMPT_RESPONSES/* ["default"].CREATE_REPORT */.A.CREATE_REPORT) {
                return;
            }
            const defaultFileName = modality === 'RTSTRUCT' ? `rtss-${segmentationId}.dcm` : `${label || 'segmentation'}.dcm`;
            const storeFn = commandsManager.runCommand('createStoreFunction', {
                dataSource: dataSourceName,
                defaultFileName
            });
            if (!storeFn) {
                throw new Error(`No valid store for dataSource: ${dataSourceName}`);
            }
            try {
                const args = {
                    segmentationId,
                    options: {
                        dataSource: dataSourceName,
                        SeriesDescription: series ? undefined : reportName || label || defaultSeriesDescription,
                        SeriesNumber: series ? undefined : seriesNumber,
                        predecessorImageId: series
                    }
                };
                const generatedDataAsync = modality === 'SEG' && actions.generateSegmentation(args) || modality === 'RTSTRUCT' && actions.generateContour(args);
                const generatedData = await generatedDataAsync;
                if (!generatedData?.dataset) {
                    throw new Error('Error during segmentation generation');
                }
                const { dataset: naturalizedReport } = generatedData; // After the generation, which is what names the series numbered here.
                src.utils.updateNewInstanceMetadata(naturalizedReport); // DCMJS assigns a dummy study id during creation, and this can cause problems, so clearing it out
                if (naturalizedReport.StudyID === 'No Study ID') {
                    naturalizedReport.StudyID = '';
                }
                await storeFn(naturalizedReport, {});
                return naturalizedReport;
            } catch (error) {
                console.debug('Error storing segmentation:', error);
                throw error;
            }
        },
        generateContour: async (args)=>{
            const { segmentationId, options } = args; // `dataSource` is only used by the SEG store path; keep it out of the RTSS options.
            const { dataSource: _dataSource, ...contourOptions } = options ?? {};
            const segmentations = segmentationService.getSegmentation(segmentationId); // inject colors to the segmentIndex
            const firstRepresentation = segmentationService.getRepresentationsForSegmentation(segmentationId)[0];
            Object.entries(segmentations.segments).forEach(([segmentIndex, segment])=>{
                segment.color = segmentationService.getSegmentColor(firstRepresentation.viewportId, segmentationId, Number(segmentIndex));
            });
            const predecessorImageId = contourOptions.predecessorImageId ?? segmentations.predecessorImageId; // The adapter stamps the structure set date/time in UTC, which is the
            // wrong wall clock reading anywhere else and, around midnight, the wrong
            // day - DICOM DA and TM are displayed as they are stored.  This is the
            // creation date/time of the structure set itself, so it is stamped
            // whichever series it is stored into.  There is no series date/time to
            // supply alongside it: an RTSTRUCT gets one only from the series it is
            // added to, which the adapter copies from the predecessor instance.
            const { date: structureSetDate, time: structureSetTime } = src.utils.getCurrentDicomDateTime();
            const dataset = await generateRTSSFromRepresentation(segmentations, {
                predecessorImageId,
                StructureSetDate: structureSetDate,
                StructureSetTime: structureSetTime,
                ...contourOptions,
                ...src.utils.getOhifWriterHeader('@cornerstonejs/adapters', 'CS3D', (/* inlined export .version */"5.29.8"), contourOptions)
            });
            return {
                dataset
            };
        },
        /**
     * Downloads an RTSS instance from a segmentation or contour
     * representation.
     */ downloadRTSS: async (args)=>{
            const { dataset } = await actions.generateContour(args);
            const { InstanceNumber: instanceNumber = 1, SeriesInstanceUID: seriesUID } = dataset;
            const storeFn = commandsManager.runCommand('createStoreFunction', {
                dataSource: 'download',
                defaultFileName: `rtss-${seriesUID}-${instanceNumber}.dcm`
            });
            await storeFn(dataset);
        },
        toggleActiveSegmentationUtility: ({ itemId: buttonId })=>{
            const { uiState, setUIState } = default_src.useUIStateStore.getState();
            const isButtonActive = uiState['activeSegmentationUtility'] === buttonId;
            console.log('toggleActiveSegmentationUtility', isButtonActive, buttonId); // if the button is active, clear the active segmentation utility
            if (isButtonActive) {
                setUIState('activeSegmentationUtility', null);
            } else {
                setUIState('activeSegmentationUtility', buttonId);
            }
        }
    };
    const definitions = {
        loadSegmentationsForViewport: actions.loadSegmentationsForViewport,
        generateSegmentation: actions.generateSegmentation,
        downloadSegmentation: actions.downloadSegmentation,
        storeSegmentation: actions.storeSegmentation,
        downloadRTSS: actions.downloadRTSS,
        toggleActiveSegmentationUtility: actions.toggleActiveSegmentationUtility
    };
    return {
        actions,
        definitions,
        defaultContext: 'SEGMENTATION'
    };
};
/* export default */ var src_commandsModule = (commandsModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/customizations/segmentationCustomization.ts
 /** Extension-registered defaults: Label Map SEG + RLE Lossless. */ 
const segmentationCustomization = {
    'segmentation.store.defaultMode': DEFAULT_SEG_STORE_MODE,
    'segmentation.store.transferSyntaxUID': DEFAULT_SEG_STORE_TRANSFER_SYNTAX_UID,
    'segmentation.segmentLabel': {
        enabledByDefault: false,
        hoverTimeout: 1
    }
};
/* export default */ var customizations_segmentationCustomization = (segmentationCustomization);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/getCustomizationModule.ts

function getCustomizationModule() {
    return [
        {
            name: 'default',
            value: customizations_segmentationCustomization
        }
    ];
}

// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/utilities/index.js
var utilities = __webpack_require__(98628);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/utils/logicalContourOperation.ts
/**
 * A logical contour operation combines segment A with segment B, so both have
 * to be selected and still exist in the segmentation. An empty selection or
 * segment index 0 (no segment) is not a segment.
 */ function hasOperandSegments(segmentA, segmentB, segmentIndices) {
    return [
        segmentA,
        segmentB
    ].every((segment)=>Number(segment) > 0 && segmentIndices.includes(Number(segment)));
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/components/LogicalContourOperationsOptions.tsx










const { LogicalOperation } = utilities.contourSegmentation;
const LogicalContourOperationsOptions_options = [
    {
        value: 'merge',
        logicalOperation: LogicalOperation.Union,
        label: 'Merge',
        icon: 'actions-combine-merge',
        helperIcon: 'helper-combine-merge'
    },
    {
        value: 'intersect',
        logicalOperation: LogicalOperation.Intersect,
        label: 'Intersect',
        icon: 'actions-combine-intersect',
        helperIcon: 'helper-combine-intersect'
    },
    {
        value: 'subtract',
        logicalOperation: LogicalOperation.Subtract,
        label: 'Subtract',
        icon: 'actions-combine-subtract',
        helperIcon: 'helper-combine-subtract'
    }
]; // Shared component for segment selection
function SegmentSelector(t0) {
    const $ = (0,compiler_runtime.c)(25);
    const { label, value, onValueChange, segments, placeholder: t1 } = t0;
    const placeholder = t1 === undefined ? "Select a segment" : t1;
    const { t } = (0,es.useTranslation)("SegmentationPanel");
    let t2;
    if ($[0] !== label) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: label
        });
        $[0] = label;
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const t3 = `select-segment-${label}`;
    let t4;
    if ($[2] !== label) {
        t4 = label.toLowerCase();
        $[2] = label;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const t5 = `logical-contour-segment-${t4}-trigger`;
    let t6;
    if ($[4] !== placeholder || $[5] !== t) {
        t6 = t(placeholder);
        $[4] = placeholder;
        $[5] = t;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    let t7;
    if ($[7] !== t6) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectValue, {
            placeholder: t6
        });
        $[7] = t6;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] !== t5 || $[10] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectTrigger, {
            className: "overflow-hidden",
            "data-cy": t5,
            children: t7
        });
        $[9] = t5;
        $[10] = t7;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== segments) {
        t9 = segments.map(_temp);
        $[12] = segments;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== t9) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectContent, {
            children: t9
        });
        $[14] = t9;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] !== onValueChange || $[17] !== t10 || $[18] !== t3 || $[19] !== t8 || $[20] !== value) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Select, {
            onValueChange: onValueChange,
            value: value,
            children: [
                t8,
                t10
            ]
        }, t3);
        $[16] = onValueChange;
        $[17] = t10;
        $[18] = t3;
        $[19] = t8;
        $[20] = value;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== t11 || $[23] !== t2) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex justify-between gap-6",
            children: [
                t2,
                t11
            ]
        });
        $[22] = t11;
        $[23] = t2;
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    return t12;
}
function _temp(segment) {
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SelectItem, {
        value: segment.segmentIndex.toString(),
        children: segment.label
    }, segment.segmentIndex);
}
function LogicalContourOperationOptions() {
    const $ = (0,compiler_runtime.c)(78);
    const { servicesManager } = (0,src.useSystem)();
    const { segmentationService } = servicesManager.services;
    const { t } = (0,es.useTranslation)("SegmentationPanel");
    const { segmentationsWithRepresentations } = (0,cornerstone_src.useActiveViewportSegmentationRepresentations)();
    const activeRepresentation = segmentationsWithRepresentations?.find(_temp2);
    const segments = activeRepresentation ? Object.values(activeRepresentation.segmentation.segments) : [];
    const nextSegmentIndex = activeRepresentation ? segmentationService.getNextAvailableSegmentIndex(activeRepresentation.segmentation.segmentationId) : 1;
    const segmentationId = activeRepresentation?.segmentation?.segmentationId;
    const activeSegment = segments.find(_temp3);
    const activeSegmentIndex = activeSegment?.segmentIndex || 0;
    const [operation, setOperation] = (0,react.useState)(LogicalContourOperationsOptions_options[0]);
    const [segmentA, setSegmentA] = (0,react.useState)(activeSegmentIndex?.toString() || "");
    const [segmentB, setSegmentB] = (0,react.useState)("");
    const [createNewSegment, setCreateNewSegment] = (0,react.useState)(false);
    const [newSegmentName, setNewSegmentName] = (0,react.useState)("");
    (0,react.useEffect)(()=>{
        setSegmentA(activeSegmentIndex?.toString() || null);
    }, [
        activeSegmentIndex
    ]);
    (0,react.useEffect)(()=>{
        setNewSegmentName(`Segment ${nextSegmentIndex}`);
    }, [
        nextSegmentIndex
    ]);
    const runCommand = (0,src.useRunCommand)();
    const canApplyOperation = hasOperandSegments(segmentA, segmentB, segments.map(_temp4));
    let t0;
    if ($[0] !== canApplyOperation || $[1] !== createNewSegment || $[2] !== newSegmentName || $[3] !== nextSegmentIndex || $[4] !== operation.logicalOperation || $[5] !== runCommand || $[6] !== segmentA || $[7] !== segmentB || $[8] !== segmentationId) {
        t0 = ()=>{
            if (!canApplyOperation) {
                return;
            }
            let resultSegmentIndex = segmentA;
            if (createNewSegment) {
                resultSegmentIndex = nextSegmentIndex.toString();
                runCommand("addSegment", {
                    segmentationId,
                    config: {
                        label: newSegmentName,
                        segmentIndex: nextSegmentIndex
                    }
                });
            }
            runCommand("applyLogicalContourOperation", {
                segmentAInfo: {
                    segmentationId,
                    segmentIndex: parseInt(segmentA)
                },
                segmentBInfo: {
                    segmentationId,
                    segmentIndex: parseInt(segmentB)
                },
                resultSegmentInfo: {
                    segmentationId,
                    segmentIndex: parseInt(resultSegmentIndex)
                },
                logicalOperation: operation.logicalOperation
            });
        };
        $[0] = canApplyOperation;
        $[1] = createNewSegment;
        $[2] = newSegmentName;
        $[3] = nextSegmentIndex;
        $[4] = operation.logicalOperation;
        $[5] = runCommand;
        $[6] = segmentA;
        $[7] = segmentB;
        $[8] = segmentationId;
        $[9] = t0;
    } else {
        t0 = $[9];
    }
    const applyLogicalContourOperation = t0;
    const t1 = operation.value;
    let t2;
    if ($[10] !== setOperation) {
        t2 = LogicalContourOperationsOptions_options.map((option)=>{
            const { value, icon } = option;
            return /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
                value: value,
                onClick: ()=>setOperation(option),
                "data-cy": `logical-contour-operation-${value}`,
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                    name: icon
                })
            }, `logical-contour-operation-${value}`);
        });
        $[10] = setOperation;
        $[11] = t2;
    } else {
        t2 = $[11];
    }
    let t3;
    if ($[12] !== t2) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsList, {
            className: "inline-flex space-x-1",
            children: t2
        });
        $[12] = t2;
        $[13] = t3;
    } else {
        t3 = $[13];
    }
    let t4;
    if ($[14] !== operation.value || $[15] !== t3) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Tabs, {
            value: t1,
            children: t3
        });
        $[14] = operation.value;
        $[15] = t3;
        $[16] = t4;
    } else {
        t4 = $[16];
    }
    let t5;
    if ($[17] !== operation.label || $[18] !== t) {
        t5 = t(operation.label);
        $[17] = operation.label;
        $[18] = t;
        $[19] = t5;
    } else {
        t5 = $[19];
    }
    let t6;
    if ($[20] !== t5) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t5
        });
        $[20] = t5;
        $[21] = t6;
    } else {
        t6 = $[21];
    }
    let t7;
    if ($[22] !== t4 || $[23] !== t6) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col items-center gap-2 text-base font-normal leading-none",
            children: [
                t4,
                t6
            ]
        });
        $[22] = t4;
        $[23] = t6;
        $[24] = t7;
    } else {
        t7 = $[24];
    }
    let t8;
    if ($[25] !== operation.helperIcon) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "bg-muted flex h-[62px] w-[88px] items-center justify-center rounded-lg",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                name: operation.helperIcon
            })
        });
        $[25] = operation.helperIcon;
        $[26] = t8;
    } else {
        t8 = $[26];
    }
    let t9;
    if ($[27] !== t7 || $[28] !== t8) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-start justify-between",
            children: [
                t7,
                t8
            ]
        });
        $[27] = t7;
        $[28] = t8;
        $[29] = t9;
    } else {
        t9 = $[29];
    }
    let t10;
    if ($[30] !== segmentA || $[31] !== segments || $[32] !== setSegmentA) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)(SegmentSelector, {
            label: "A",
            value: segmentA,
            onValueChange: setSegmentA,
            segments: segments
        });
        $[30] = segmentA;
        $[31] = segments;
        $[32] = setSegmentA;
        $[33] = t10;
    } else {
        t10 = $[33];
    }
    let t11;
    if ($[34] !== segmentB || $[35] !== segments || $[36] !== setSegmentB) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(SegmentSelector, {
            label: "B",
            value: segmentB,
            onValueChange: setSegmentB,
            segments: segments
        });
        $[34] = segmentB;
        $[35] = segments;
        $[36] = setSegmentB;
        $[37] = t11;
    } else {
        t11 = $[37];
    }
    const t12 = !canApplyOperation;
    let t13;
    if ($[38] !== applyLogicalContourOperation) {
        t13 = ()=>{
            applyLogicalContourOperation();
        };
        $[38] = applyLogicalContourOperation;
        $[39] = t13;
    } else {
        t13 = $[39];
    }
    let t14;
    if ($[40] !== operation.label || $[41] !== t) {
        t14 = t(operation.label);
        $[40] = operation.label;
        $[41] = t;
        $[42] = t14;
    } else {
        t14 = $[42];
    }
    let t15;
    if ($[43] !== t12 || $[44] !== t13 || $[45] !== t14) {
        t15 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex justify-end pl-[34px]",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
                "data-cy": "apply-logical-contour-operation",
                className: "border-primary/60 grow border",
                variant: "ghost",
                disabled: t12,
                onClick: t13,
                children: t14
            })
        });
        $[43] = t12;
        $[44] = t13;
        $[45] = t14;
        $[46] = t15;
    } else {
        t15 = $[46];
    }
    let t16;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
            className: "bg-input mt-2 h-[1px]"
        });
        $[47] = t16;
    } else {
        t16 = $[47];
    }
    let t17;
    if ($[48] !== setCreateNewSegment) {
        t17 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Switch, {
            id: "logical-contour-operations-create-new-segment-switch",
            "data-cy": "logical-contour-create-new-segment-switch",
            onCheckedChange: setCreateNewSegment
        });
        $[48] = setCreateNewSegment;
        $[49] = t17;
    } else {
        t17 = $[49];
    }
    let t18;
    if ($[50] !== t) {
        t18 = t("Create a new segment");
        $[50] = t;
        $[51] = t18;
    } else {
        t18 = $[51];
    }
    let t19;
    if ($[52] !== t18) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
            htmlFor: "logical-contour-operations-create-new-segment-switch",
            children: t18
        });
        $[52] = t18;
        $[53] = t19;
    } else {
        t19 = $[53];
    }
    let t20;
    if ($[54] !== t17 || $[55] !== t19) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-start gap-2",
            children: [
                t17,
                t19
            ]
        });
        $[54] = t17;
        $[55] = t19;
        $[56] = t20;
    } else {
        t20 = $[56];
    }
    const t21 = createNewSegment ? "visible" : "hidden";
    let t22;
    if ($[57] !== t21) {
        t22 = (0,ui_next_src.cn)(t21);
        $[57] = t21;
        $[58] = t22;
    } else {
        t22 = $[58];
    }
    const t23 = !createNewSegment;
    let t24;
    if ($[59] !== t) {
        t24 = t("New segment name");
        $[59] = t;
        $[60] = t24;
    } else {
        t24 = $[60];
    }
    let t25;
    if ($[61] !== setNewSegmentName) {
        t25 = (e)=>setNewSegmentName(e.target.value);
        $[61] = setNewSegmentName;
        $[62] = t25;
    } else {
        t25 = $[62];
    }
    let t26;
    if ($[63] !== newSegmentName || $[64] !== t22 || $[65] !== t23 || $[66] !== t24 || $[67] !== t25) {
        t26 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "pl-9",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
                className: t22,
                disabled: t23,
                id: "logical-contour-operations-create-new-segment-input",
                type: "text",
                placeholder: t24,
                value: newSegmentName,
                onChange: t25
            })
        });
        $[63] = newSegmentName;
        $[64] = t22;
        $[65] = t23;
        $[66] = t24;
        $[67] = t25;
        $[68] = t26;
    } else {
        t26 = $[68];
    }
    let t27;
    if ($[69] !== t20 || $[70] !== t26) {
        t27 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex flex-col gap-2",
            children: [
                t20,
                t26
            ]
        });
        $[69] = t20;
        $[70] = t26;
        $[71] = t27;
    } else {
        t27 = $[71];
    }
    let t28;
    if ($[72] !== t10 || $[73] !== t11 || $[74] !== t15 || $[75] !== t27 || $[76] !== t9) {
        t28 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-[245px] flex-col gap-4",
            children: [
                t9,
                t10,
                t11,
                t15,
                t16,
                t27
            ]
        });
        $[72] = t10;
        $[73] = t11;
        $[74] = t15;
        $[75] = t27;
        $[76] = t9;
        $[77] = t28;
    } else {
        t28 = $[77];
    }
    return t28;
}
function _temp4(segment_0) {
    return segment_0.segmentIndex;
}
function _temp3(segment) {
    return segment.active;
}
function _temp2(t0) {
    const { representation } = t0;
    return representation?.active;
}
/* export default */ var LogicalContourOperationsOptions = (LogicalContourOperationOptions);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/components/SimplifyContourOptions.tsx






function SimplifyContourOptions() {
    const $ = (0,compiler_runtime.c)(60);
    const [areaThreshold, setAreaThreshold] = (0,react.useState)(10);
    const runCommand = (0,src.useRunCommand)();
    const { t } = (0,es.useTranslation)("SegmentationPanel");
    let t0;
    if ($[0] !== t) {
        t0 = t("Fill contour holes");
        $[0] = t;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== t0) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t0
        });
        $[2] = t0;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== runCommand) {
        t2 = ()=>{
            runCommand("removeContourHoles");
        };
        $[4] = runCommand;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== t) {
        t3 = t("Fill Holes");
        $[6] = t;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== t2 || $[9] !== t3) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            className: "border-primary/60 border",
            variant: "ghost",
            onClick: t2,
            children: t3
        });
        $[8] = t2;
        $[9] = t3;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
            className: "bg-input mt-[20px] h-[1px]"
        });
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] !== t1 || $[13] !== t4) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col gap-[10px] text-base font-normal leading-none",
            children: [
                t1,
                t4,
                t5
            ]
        });
        $[12] = t1;
        $[13] = t4;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    let t7;
    if ($[15] !== t) {
        t7 = t("Remove Small Contours");
        $[15] = t;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t8;
    if ($[17] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t7
        });
        $[17] = t7;
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] !== t) {
        t9 = t("Area Threshold");
        $[19] = t;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    let t10;
    if ($[21] !== t9) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Label, {
            htmlFor: "simplify-contour-options",
            className: "text-muted-foreground",
            children: t9
        });
        $[21] = t9;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = (e)=>setAreaThreshold(Number(e.target.value));
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    let t12;
    if ($[24] !== areaThreshold) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Input, {
            id: "simplify-contour-options",
            className: "w-20",
            type: "number",
            value: areaThreshold,
            onChange: t11
        });
        $[24] = areaThreshold;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    let t13;
    if ($[26] !== t10 || $[27] !== t12) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2 self-end",
            children: [
                t10,
                t12
            ]
        });
        $[26] = t10;
        $[27] = t12;
        $[28] = t13;
    } else {
        t13 = $[28];
    }
    let t14;
    if ($[29] !== areaThreshold || $[30] !== runCommand) {
        t14 = ()=>{
            runCommand("removeSmallContours", {
                areaThreshold
            });
        };
        $[29] = areaThreshold;
        $[30] = runCommand;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] !== t) {
        t15 = t("Remove Small Contours");
        $[32] = t;
        $[33] = t15;
    } else {
        t15 = $[33];
    }
    let t16;
    if ($[34] !== t14 || $[35] !== t15) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            className: "border-primary/60 border",
            variant: "ghost",
            onClick: t14,
            children: t15
        });
        $[34] = t14;
        $[35] = t15;
        $[36] = t16;
    } else {
        t16 = $[36];
    }
    let t17;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
            className: "bg-input mt-[20px] h-[1px]"
        });
        $[37] = t17;
    } else {
        t17 = $[37];
    }
    let t18;
    if ($[38] !== t13 || $[39] !== t16 || $[40] !== t8) {
        t18 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col gap-[10px] text-base font-normal leading-none",
            children: [
                t8,
                t13,
                t16,
                t17
            ]
        });
        $[38] = t13;
        $[39] = t16;
        $[40] = t8;
        $[41] = t18;
    } else {
        t18 = $[41];
    }
    let t19;
    if ($[42] !== t) {
        t19 = t("Create New Segment from Holes");
        $[42] = t;
        $[43] = t19;
    } else {
        t19 = $[43];
    }
    let t20;
    if ($[44] !== t19) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t19
        });
        $[44] = t19;
        $[45] = t20;
    } else {
        t20 = $[45];
    }
    let t21;
    if ($[46] !== runCommand) {
        t21 = ()=>{
            runCommand("convertContourHoles");
        };
        $[46] = runCommand;
        $[47] = t21;
    } else {
        t21 = $[47];
    }
    let t22;
    if ($[48] !== t) {
        t22 = t("Create New Segment");
        $[48] = t;
        $[49] = t22;
    } else {
        t22 = $[49];
    }
    let t23;
    if ($[50] !== t21 || $[51] !== t22) {
        t23 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            className: "border-primary/60 border",
            variant: "ghost",
            onClick: t21,
            children: t22
        });
        $[50] = t21;
        $[51] = t22;
        $[52] = t23;
    } else {
        t23 = $[52];
    }
    let t24;
    if ($[53] !== t20 || $[54] !== t23) {
        t24 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col gap-[10px] text-base font-normal leading-none",
            children: [
                t20,
                t23
            ]
        });
        $[53] = t20;
        $[54] = t23;
        $[55] = t24;
    } else {
        t24 = $[55];
    }
    let t25;
    if ($[56] !== t18 || $[57] !== t24 || $[58] !== t6) {
        t25 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto w-[252px] flex-col gap-[8px] text-base font-normal leading-none",
            children: [
                t6,
                t18,
                t24
            ]
        });
        $[56] = t18;
        $[57] = t24;
        $[58] = t6;
        $[59] = t25;
    } else {
        t25 = $[59];
    }
    return t25;
}
/* export default */ var components_SimplifyContourOptions = (SimplifyContourOptions);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/components/SmoothContoursOptions.tsx






function SmoothContoursOptions() {
    const $ = (0,compiler_runtime.c)(32);
    const runCommand = (0,src.useRunCommand)();
    const { t } = (0,es.useTranslation)("SegmentationPanel");
    let t0;
    if ($[0] !== t) {
        t0 = t("Smooth all edges");
        $[0] = t;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== t0) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t0
        });
        $[2] = t0;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== runCommand) {
        t2 = ()=>{
            runCommand("smoothContours");
        };
        $[4] = runCommand;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== t) {
        t3 = t("Smooth Edges");
        $[6] = t;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== t2 || $[9] !== t3) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            className: "border-primary/60 border",
            variant: "ghost",
            onClick: t2,
            children: t3
        });
        $[8] = t2;
        $[9] = t3;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Separator, {
            className: "bg-input mt-[20px] h-[1px]"
        });
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] !== t1 || $[13] !== t4) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col gap-[10px] text-base font-normal leading-none",
            children: [
                t1,
                t4,
                t5
            ]
        });
        $[12] = t1;
        $[13] = t4;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    let t7;
    if ($[15] !== t) {
        t7 = t("Remove extra points");
        $[15] = t;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t8;
    if ($[17] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: t7
        });
        $[17] = t7;
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] !== runCommand) {
        t9 = ()=>{
            runCommand("decimateContours");
        };
        $[19] = runCommand;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    let t10;
    if ($[21] !== t) {
        t10 = t("Remove Points");
        $[21] = t;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] !== t10 || $[24] !== t9) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            className: "border-primary/60 border",
            variant: "ghost",
            onClick: t9,
            children: t10
        });
        $[23] = t10;
        $[24] = t9;
        $[25] = t11;
    } else {
        t11 = $[25];
    }
    let t12;
    if ($[26] !== t11 || $[27] !== t8) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto flex-col gap-[10px] text-base font-normal leading-none",
            children: [
                t8,
                t11
            ]
        });
        $[26] = t11;
        $[27] = t8;
        $[28] = t12;
    } else {
        t12 = $[28];
    }
    let t13;
    if ($[29] !== t12 || $[30] !== t6) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex w-auto w-[245px] flex-col gap-[8px] text-base font-normal leading-none",
            children: [
                t6,
                t12
            ]
        });
        $[29] = t12;
        $[30] = t6;
        $[31] = t13;
    } else {
        t13 = $[31];
    }
    return t13;
}
/* export default */ var components_SmoothContoursOptions = (SmoothContoursOptions);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/getToolbarModule.ts






function getToolbarModule({ servicesManager }) {
    const { segmentationService, toolbarService, toolGroupService } = servicesManager.services;
    return [
        {
            name: 'cornerstone.SimplifyContourOptions',
            defaultComponent: components_SimplifyContourOptions
        },
        {
            name: 'cornerstone.LogicalContourOperationsOptions',
            defaultComponent: LogicalContourOperationsOptions
        },
        {
            name: 'cornerstone.SmoothContoursOptions',
            defaultComponent: components_SmoothContoursOptions
        },
        {
            name: 'cornerstone.isActiveSegmentationUtility',
            evaluate: ({ button })=>{
                const { uiState } = default_src.useUIStateStore.getState();
                return {
                    isActive: uiState[`activeSegmentationUtility`] === button.id
                };
            }
        },
        {
            name: 'evaluate.cornerstone.hasSegmentation',
            evaluate: ({ viewportId })=>{
                const segmentations = segmentationService.getSegmentationRepresentations(viewportId);
                return {
                    disabled: !segmentations?.length
                };
            }
        },
        {
            name: 'evaluate.cornerstone.hasSegmentationOfType',
            evaluate: ({ viewportId, segmentationRepresentationType })=>{
                const segmentations = segmentationService.getSegmentationRepresentations(viewportId);
                if (!segmentations?.length) {
                    return {
                        disabled: true,
                        disabledText: i18n_src["default"].t('SegmentationPanel:No segmentations available')
                    };
                }
                if (!segmentations.some((segmentation)=>Boolean(segmentation.type === segmentationRepresentationType))) {
                    return {
                        disabled: true,
                        disabledText: `No ${segmentationRepresentationType} segmentations available`
                    };
                }
            }
        },
        {
            name: 'evaluate.cornerstone.segmentation',
            evaluate: ({ viewportId, button, toolNames, disabledText })=>{
                // forcing the button to have black background since initially
                // it is designed for the toolbox not the toolbar on top
                // we should then branch the buttonSectionId to have different styles
                const segmentations = segmentationService.getSegmentationRepresentations(viewportId);
                if (!segmentations?.length) {
                    return {
                        disabled: true,
                        disabledText: disabledText ?? i18n_src["default"].t('SegmentationPanel:No segmentations available')
                    };
                }
                const activeSegmentation = segmentationService.getActiveSegmentation(viewportId);
                if (!Object.keys(activeSegmentation.segments).length) {
                    return {
                        disabled: true,
                        disabledText: i18n_src["default"].t('SegmentationPanel:Add segment to enable this tool')
                    };
                }
                const toolGroup = toolGroupService.getToolGroupForViewport(viewportId);
                if (!toolGroup) {
                    return {
                        disabled: true,
                        disabledText: disabledText ?? i18n_src["default"].t('SegmentationPanel:Not available on the current viewport')
                    };
                }
                if (!toolNames) {
                    return {
                        disabled: false // isActive: false,
                    };
                }
                const toolName = toolbarService.getToolNameForButton(button);
                if (!toolGroup.hasTool(toolName) && !toolNames) {
                    return {
                        disabled: true,
                        disabledText: disabledText ?? i18n_src["default"].t('SegmentationPanel:Not available on the current viewport')
                    };
                }
                const isPrimaryActive = toolNames ? toolNames.includes(toolGroup.getActivePrimaryMouseButtonTool()) : toolGroup.getActivePrimaryMouseButtonTool() === toolName;
                return {
                    disabled: false,
                    isActive: isPrimaryActive
                };
            }
        },
        {
            name: 'evaluate.cornerstone.segmentation.synchronizeDrawingRadius',
            evaluate: ({ button, radiusOptionId })=>{
                const toolGroupIds = toolGroupService.getToolGroupIds();
                if (!toolGroupIds?.length) {
                    return;
                }
                for (const toolGroupId of toolGroupIds){
                    const brushSize = dist_esm.utilities.segmentation.getBrushSizeForToolGroup(toolGroupId);
                    if (brushSize) {
                        const option = toolbarService.getOptionById(button, radiusOptionId);
                        option.value = brushSize;
                    }
                }
            }
        }
    ];
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/log.ts
 /** The `ohif.extensionCornerstoneDicomSeg` logger of `@ohif/extension-cornerstone-dicom-seg`. Call `getLogger(...)` for an area. */ 
const extensionCornerstoneDicomSegLog = src.ohifLog.getLogger('extensionCornerstoneDicomSeg');

;// CONCATENATED MODULE: ../../extensions/cornerstone-dicom-seg/src/index.tsx









const Component = /*#__PURE__*/ react.lazy(()=>{
    return __webpack_require__.e(/* import() */ 9886).then(__webpack_require__.bind(__webpack_require__, 36218));
});
const OHIFCornerstoneSEGViewport = (props)=>{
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
    id: id_id,
    getCommandsModule: src_commandsModule,
    getCustomizationModule: getCustomizationModule,
    getToolbarModule: getToolbarModule,
    getViewportModule ({ servicesManager, extensionManager, commandsManager }) {
        const ExtendedOHIFCornerstoneSEGViewport = (props)=>{
            const $ = (0,compiler_runtime.c)(2);
            let t0;
            if ($[0] !== props) {
                t0 = /*#__PURE__*/ (0,jsx_runtime.jsx)(OHIFCornerstoneSEGViewport, {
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
                name: 'dicom-seg',
                component: ExtendedOHIFCornerstoneSEGViewport
            }
        ];
    },
    /**
   * SopClassHandlerModule should provide a list of sop class handlers that will be
   * available in OHIF for Modes to consume and use to create displaySets from Series.
   * Each sop class handler is defined by a { name, sopClassUids, getDisplaySetsFromSeries}.
   * Examples include the default sop class handler provided by the default extension
   */ getSopClassHandlerModule: src_getSopClassHandlerModule,
    getHangingProtocolModule: src_getHangingProtocolModule
};
/* export default */ var cornerstone_dicom_seg_src = (extension);



},

}]);