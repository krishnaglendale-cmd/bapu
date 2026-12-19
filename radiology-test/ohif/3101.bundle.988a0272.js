"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[3101], {
39888(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ dynamicVolumeExtension),
  extensionCornerstoneDynamicVolumeLog: () => (/* reexport */ extensionCornerstoneDynamicVolumeLog)
});
// NAMESPACE OBJECT: ../../extensions/cornerstone-dynamic-volume/src/actions/index.ts
var actions_namespaceObject = {};
__webpack_require__.r(actions_namespaceObject);
__webpack_require__.d(actions_namespaceObject, { 
  updateSegmentationsChartDisplaySet: () => (updateSegmentationsChartDisplaySet) });


;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-cornerstone-dynamic-volume"}')
;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/id.js

const id = package_namespaceObject.UU;
const SOPClassHandlerName = 'dynamic-volume';


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var dist_esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/actions/updateSegmentationsChartDisplaySet.ts



const CHART_MODALITY = 'CHT';
const SEG_CHART_INSTANCE_UID = src.utils.guid(); // Private SOPClassUid for chart data
const ChartDataSOPClassUid = '1.9.451.13215.7.3.2.7.6.1';
const { utilities: csToolsUtils } = esm;
function _getDateTimeStr() {
    const now = new Date();
    const date = now.getFullYear() + ('0' + now.getUTCMonth()).slice(-2) + ('0' + now.getUTCDate()).slice(-2);
    const time = ('0' + now.getUTCHours()).slice(-2) + ('0' + now.getUTCMinutes()).slice(-2) + ('0' + now.getUTCSeconds()).slice(-2);
    return {
        date,
        time
    };
}
function _getTimePointsDataByTagName(volume, timePointsTag) {
    const uniqueTimePoints = volume.imageIds.reduce((timePoints, imageId)=>{
        const instance = src.DicomMetadataStore.getInstanceByImageId(imageId);
        const timePointValue = instance[timePointsTag];
        if (timePointValue !== undefined) {
            timePoints.add(timePointValue);
        }
        return timePoints;
    }, new Set());
    return Array.from(uniqueTimePoints).sort((a, b)=>a - b);
}
function _convertTimePointsUnit(timePoints, timePointsUnit) {
    const validUnits = [
        'ms',
        's',
        'm',
        'h'
    ];
    const divisors = [
        1000,
        60,
        60
    ];
    const currentUnitIndex = validUnits.indexOf(timePointsUnit);
    let divisor = 1;
    if (currentUnitIndex !== -1) {
        for(let i = currentUnitIndex; i < validUnits.length - 1; i++){
            const newDivisor = divisor * divisors[i];
            const greaterThanDivisorCount = timePoints.filter((timePoint)=>timePoint > newDivisor).length; // Change the scale only if more than 50% of the time points are
            // greater than the new divisor.
            if (greaterThanDivisorCount <= timePoints.length / 2) {
                break;
            }
            divisor = newDivisor;
            timePointsUnit = validUnits[i + 1];
        }
        if (divisor > 1) {
            timePoints = timePoints.map((timePoint)=>timePoint / divisor);
        }
    }
    return {
        timePoints,
        timePointsUnit
    };
} // It currently supports only one tag but a few other will be added soon
// Supported 4D Tags
//   (0018,1060) Trigger Time                   [NOK]
//   (0018,0081) Echo Time                      [NOK]
//   (0018,0086) Echo Number                    [NOK]
//   (0020,0100) Temporal Position Identifier   [NOK]
//   (0054,1300) FrameReferenceTime             [OK]
function _getTimePointsData(volume) {
    const timePointsTags = {
        FrameReferenceTime: {
            unit: 'ms'
        }
    };
    const timePointsTagNames = Object.keys(timePointsTags);
    let timePoints;
    let timePointsUnit;
    for(let i = 0; i < timePointsTagNames.length; i++){
        const tagName = timePointsTagNames[i];
        const curTimePoints = _getTimePointsDataByTagName(volume, tagName);
        if (curTimePoints.length) {
            timePoints = curTimePoints;
            timePointsUnit = timePointsTags[tagName].unit;
            break;
        }
    }
    if (!timePoints.length) {
        const concatTagNames = timePointsTagNames.join(', ');
        throw new Error(`Could not extract time points data for the following tags: ${concatTagNames}`);
    }
    const convertedTimePoints = _convertTimePointsUnit(timePoints, timePointsUnit);
    timePoints = convertedTimePoints.timePoints;
    timePointsUnit = convertedTimePoints.timePointsUnit;
    return {
        timePoints,
        timePointsUnit
    };
}
function _getSegmentationData(segmentation, volumesTimePointsCache, { servicesManager }) {
    const { displaySetService, segmentationService, viewportGridService } = servicesManager.services;
    const displaySets = displaySetService.getActiveDisplaySets();
    const dynamic4DDisplaySet = displaySets.find((displaySet)=>{
        const anInstance = displaySet.instances?.[0];
        if (anInstance) {
            return anInstance.FrameReferenceTime !== undefined || anInstance.NumberOfTimeSlices !== undefined;
        }
        return false;
    }); // const referencedDynamicVolume = cs.cache.getVolume(dynamic4DDisplaySet.displaySetInstanceUID);
    let volumeCacheKey;
    const volumeId = dynamic4DDisplaySet.displaySetInstanceUID;
    for (const [key] of dist_esm.cache._volumeCache){
        if (key.includes(volumeId)) {
            volumeCacheKey = key;
            break;
        }
    }
    let referencedDynamicVolume;
    if (volumeCacheKey) {
        referencedDynamicVolume = dist_esm.cache.getVolume(volumeCacheKey);
    }
    const { StudyInstanceUID, StudyDescription } = src.DicomMetadataStore.getInstanceByImageId(referencedDynamicVolume.imageIds[0]); // Labelmaps are image (stack) based by default, so they may not have a cached
    // volume with a volumeId. getOrCreateSegmentationVolume returns the cached mask
    // volume when one exists or builds it from the labelmap imageIds, which is what
    // getDataInTime needs to sample the segment across the dynamic volume time points.
    const segmentationVolume = csToolsUtils.segmentation.getOrCreateSegmentationVolume(segmentation.segmentationId);
    const maskVolumeId = segmentationVolume?.volumeId;
    const [timeData, _] = csToolsUtils.dynamicVolume.getDataInTime(referencedDynamicVolume, {
        maskVolumeId
    });
    const pixelCount = timeData.length;
    if (pixelCount === 0) {
        return [];
    } // Todo: this is useless we should be able to grab color with just segRepUID and segmentIndex
    // const color = csTools.segmentation.config.color.getSegmentIndexColor(
    //   segmentationRepresentationUID,
    //   1 // segmentIndex
    // );
    const viewportId = viewportGridService.getActiveViewportId();
    const color = segmentationService.getSegmentColor(viewportId, segmentation.segmentationId, 1);
    const hexColor = dist_esm.utilities.color.rgbToHex(color[0], color[1], color[2]);
    let timePointsData = volumesTimePointsCache.get(referencedDynamicVolume);
    if (!timePointsData) {
        timePointsData = _getTimePointsData(referencedDynamicVolume);
        volumesTimePointsCache.set(referencedDynamicVolume, timePointsData);
    }
    const { timePoints, timePointsUnit } = timePointsData;
    if (timePoints.length !== timeData[0].length) {
        throw new Error('Invalid number of time points returned');
    }
    const timepointsCount = timePoints.length;
    const chartSeriesData = new Array(timepointsCount);
    for(let i = 0; i < timepointsCount; i++){
        const average = timeData.reduce((acc, cur)=>acc + cur[i] / pixelCount, 0);
        chartSeriesData[i] = [
            timePoints[i],
            average
        ];
    }
    return {
        StudyInstanceUID,
        StudyDescription,
        chartData: {
            series: {
                label: segmentation.label,
                points: chartSeriesData,
                color: hexColor
            },
            axis: {
                x: {
                    label: `Time (${timePointsUnit})`
                },
                y: {
                    label: `Vl (Bq/ml)`
                }
            }
        }
    };
}
function _getInstanceFromSegmentations(segmentations, { servicesManager }) {
    if (!segmentations.length) {
        return;
    }
    const volumesTimePointsCache = new WeakMap();
    const segmentationsData = segmentations.map((segmentation)=>_getSegmentationData(segmentation, volumesTimePointsCache, {
            servicesManager
        }));
    const { date: seriesDate, time: seriesTime } = _getDateTimeStr();
    const series = segmentationsData.reduce((allSeries, curSegData)=>{
        return [
            ...allSeries,
            curSegData.chartData.series
        ];
    }, []);
    const instance = {
        SOPClassUID: ChartDataSOPClassUid,
        Modality: CHART_MODALITY,
        SOPInstanceUID: src.utils.guid(),
        SeriesDate: seriesDate,
        SeriesTime: seriesTime,
        SeriesInstanceUID: SEG_CHART_INSTANCE_UID,
        StudyInstanceUID: segmentationsData[0].StudyInstanceUID,
        StudyDescription: segmentationsData[0].StudyDescription,
        SeriesNumber: 100,
        SeriesDescription: 'Segmentation chart series data',
        chartData: {
            series,
            axis: {
                ...segmentationsData[0].chartData.axis
            }
        }
    };
    const seriesMetadata = {
        StudyInstanceUID: instance.StudyInstanceUID,
        StudyDescription: instance.StudyDescription,
        SeriesInstanceUID: instance.SeriesInstanceUID,
        SeriesDescription: instance.SeriesDescription,
        SeriesNumber: instance.SeriesNumber,
        SeriesTime: instance.SeriesTime,
        SOPClassUID: instance.SOPClassUID,
        Modality: instance.Modality
    };
    return {
        seriesMetadata,
        instance
    };
}
function updateSegmentationsChartDisplaySet({ servicesManager }) {
    const { segmentationService, displaySetService, hangingProtocolService } = servicesManager.services;
    const segmentations = segmentationService.getSegmentations();
    const { seriesMetadata, instance } = _getInstanceFromSegmentations(segmentations, {
        servicesManager
    }) ?? {};
    if (seriesMetadata && instance) {
        src.DicomMetadataStore.addSeriesMetadata([
            seriesMetadata
        ], true);
        src.DicomMetadataStore.addInstances([
            instance
        ], true); // The hanging protocol seeds its display-set list once at study load (a copy),
        // and does not refresh it when derived display sets are created later. This
        // command runs on the Kinetic Analysis onEnter, right before the hanging
        // protocol stage is applied, so make the protocol aware of the freshly created
        // chart display set(s); otherwise the chart viewport has nothing to match.
        const chartDisplaySets = displaySetService.getActiveDisplaySets().filter((ds)=>ds.Modality === CHART_MODALITY);
        chartDisplaySets.forEach((ds)=>{
            const alreadyKnown = hangingProtocolService.displaySets.some((knownDs)=>knownDs.displaySetInstanceUID === ds.displaySetInstanceUID);
            if (!alreadyKnown) {
                hangingProtocolService.displaySets.push(ds);
            }
        });
    }
}


;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/actions/index.ts



;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/commandsModule.ts




const { downloadCsv } = src.utils;
const commandsModule = ({ commandsManager, servicesManager })=>{
    const services = servicesManager.services;
    const { displaySetService, viewportGridService, segmentationService } = services;
    const actions = {
        ...actions_namespaceObject,
        getDynamic4DDisplaySet: ()=>{
            const displaySets = displaySetService.getActiveDisplaySets();
            const dynamic4DDisplaySet = displaySets.find((displaySet)=>{
                const anInstance = displaySet.instances?.[0];
                if (anInstance) {
                    return anInstance.FrameReferenceTime !== undefined || anInstance.NumberOfTimeSlices !== undefined || anInstance.TemporalPositionIdentifier !== undefined;
                }
                return false;
            });
            return dynamic4DDisplaySet;
        },
        getComputedDisplaySets: ()=>{
            return [
                ...displaySetService.getDisplaySetCache().values()
            ].filter((displaySet)=>displaySet.isDerived);
        },
        exportTimeReportCSV: ({ segmentations, summaryStats })=>{
            const dynamic4DDisplaySet = actions.getDynamic4DDisplaySet();
            const volumeId = dynamic4DDisplaySet?.displaySetInstanceUID; // cache._volumeCache is a map that has a key that includes the volumeId
            // it is not exactly the volumeId, but it is the key that includes the volumeId
            // so we can't do cache._volumeCache.get(volumeId) we should iterate
            // over the keys and find the one that includes the volumeId
            let volumeCacheKey;
            for (const [key] of dist_esm.cache._volumeCache){
                if (key.includes(volumeId)) {
                    volumeCacheKey = key;
                    break;
                }
            }
            let dynamicVolume;
            if (volumeCacheKey) {
                dynamicVolume = dist_esm.cache.getVolume(volumeCacheKey);
            }
            const instance = dynamic4DDisplaySet.instances[0];
            const csv = []; // CSV header information with placeholder empty values for the metadata lines
            csv.push(`Patient ID,${instance.PatientID},`);
            csv.push(`Study Date,${instance.StudyDate},`);
            csv.push(`StudyInstanceUID,${instance.StudyInstanceUID},`);
            csv.push(`StudyDescription,${instance.StudyDescription},`);
            csv.push(`SeriesInstanceUID,${instance.SeriesInstanceUID},`); // empty line
            csv.push('');
            csv.push(''); // Helper function to calculate standard deviation
            function calculateStandardDeviation(data) {
                const n = data.length;
                const mean = data.reduce((acc, value)=>acc + value, 0) / n;
                const squaredDifferences = data.map((value)=>(value - mean) ** 2);
                const variance = squaredDifferences.reduce((acc, value)=>acc + value, 0) / n;
                const stdDeviation = Math.sqrt(variance);
                return stdDeviation;
            } // Iterate through each segmentation to get the timeData and ijkCoords
            segmentations.forEach((segmentation)=>{
                const volume = segmentationService.getLabelmapVolume(segmentation.segmentationId);
                const [timeData, ijkCoords] = esm.utilities.dynamicVolume.getDataInTime(dynamicVolume, {
                    maskVolumeId: volume.volumeId
                });
                if (summaryStats) {
                    let headers = 'Operation,Segmentation Label ID';
                    const maxLength = dynamicVolume.numTimePoints;
                    for(let t = 0; t < maxLength; t++){
                        headers += `,Time Point ${t}`;
                    }
                    csv.push(headers); // // perform summary statistics on the timeData including for each time point, mean, median, min, max, and standard deviation for
                    // // all the voxels in the ROI
                    const mean = [];
                    const min = [];
                    const minIJK = [];
                    const max = [];
                    const maxIJK = [];
                    const std = [];
                    const numVoxels = timeData.length; // Helper function to calculate standard deviation
                    for(let timeIndex = 0; timeIndex < maxLength; timeIndex++){
                        const voxelValues = [];
                        let sum = 0;
                        let minValue = Infinity;
                        let maxValue = -Infinity;
                        let minIndex = 0;
                        let maxIndex = 0; // Single pass through the data to collect all needed values
                        for(let voxelIndex = 0; voxelIndex < numVoxels; voxelIndex++){
                            const value = timeData[voxelIndex][timeIndex];
                            voxelValues.push(value);
                            sum += value;
                            if (value < minValue) {
                                minValue = value;
                                minIndex = voxelIndex;
                            }
                            if (value > maxValue) {
                                maxValue = value;
                                maxIndex = voxelIndex;
                            }
                        }
                        mean.push(sum / numVoxels);
                        min.push(minValue);
                        minIJK.push(ijkCoords[minIndex]);
                        max.push(maxValue);
                        maxIJK.push(ijkCoords[maxIndex]);
                        std.push(calculateStandardDeviation(voxelValues));
                    }
                    let row = `Mean,${segmentation.label}`; // Generate separate rows for each statistic
                    for(let t = 0; t < maxLength; t++){
                        row += `,${mean[t]}`;
                    }
                    csv.push(row);
                    row = `Standard Deviation,${segmentation.label}`;
                    for(let t = 0; t < maxLength; t++){
                        row += `,${std[t]}`;
                    }
                    csv.push(row);
                    row = `Min,${segmentation.label}`;
                    for(let t = 0; t < maxLength; t++){
                        row += `,${min[t]}`;
                    }
                    csv.push(row);
                    row = `Max,${segmentation.label}`;
                    for(let t = 0; t < maxLength; t++){
                        row += `,${max[t]}`;
                    }
                    csv.push(row);
                } else {
                    let headers = 'Pixel Identifier (IJK),Segmentation Label ID';
                    const maxLength = dynamicVolume.numTimePoints;
                    for(let t = 0; t < maxLength; t++){
                        headers += `,Time Point ${t}`;
                    }
                    csv.push(headers); // Assuming timeData and ijkCoords are of the same length
                    for(let i = 0; i < timeData.length; i++){
                        const pixelIdentifier = `${ijkCoords[i][0]}_${ijkCoords[i][1]}_${ijkCoords[i][2]}`; // Start a new row for the current pixel
                        let row = `${pixelIdentifier},${segmentation.label}`; // Add time data points for this pixel
                        for(let t = 0; t < timeData[i].length; t++){
                            row += `,${timeData[i][t]}`;
                        } // Append the row to the CSV array
                        csv.push(row);
                    }
                }
            }); // Convert to CSV string
            const csvContent = csv.join('\n'); // Generate filename and trigger download
            const filename = `${instance.PatientID}.csv`;
            downloadCsv(csvContent, {
                filename
            });
        },
        swapDynamicWithComputedDisplaySet: ({ displaySet })=>{
            const computedDisplaySet = displaySet;
            const { displaySetInstanceUID } = computedDisplaySet; // Store only, as on master: the computed volume is not a new series.
            if (!displaySetService.getDisplaySetByUID(displaySetInstanceUID)) {
                displaySetService._addDisplaySetsToCache([
                    computedDisplaySet
                ]);
            } // Get all viewports and their corresponding indices
            const { viewports } = viewportGridService.getState(); // get the viewports in the grid
            // iterate over them and find the ones that are showing a dynamic
            // volume (displaySet), and replace that exact displaySet with the
            // computed displaySet
            const dynamic4DDisplaySet = actions.getDynamic4DDisplaySet();
            const viewportsToUpdate = [];
            for (const [key, value] of viewports){
                const viewport = value;
                const viewportOptions = viewport.viewportOptions;
                const { displaySetInstanceUIDs } = viewport;
                const displaySetInstanceUIDIndex = displaySetInstanceUIDs.indexOf(dynamic4DDisplaySet.displaySetInstanceUID);
                if (displaySetInstanceUIDIndex !== -1) {
                    const newViewport = {
                        viewportId: viewport.viewportId,
                        displaySetInstanceUIDs: [
                            ...displaySetInstanceUIDs.slice(0, displaySetInstanceUIDIndex),
                            displaySetInstanceUID,
                            ...displaySetInstanceUIDs.slice(displaySetInstanceUIDIndex + 1)
                        ],
                        viewportOptions: {
                            initialImageOptions: viewportOptions.initialImageOptions,
                            viewportType: 'volume',
                            orientation: viewportOptions.orientation,
                            background: viewportOptions.background
                        }
                    };
                    viewportsToUpdate.push(newViewport);
                }
            }
            commandsManager.run('setDisplaySetsForViewports', {
                viewportsToUpdate
            });
        },
        swapComputedWithDynamicDisplaySet: ()=>{
            const dynamicDisplaySet = actions.getDynamic4DDisplaySet();
            const { displaySetInstanceUID } = dynamicDisplaySet;
            if (!displaySetService.getDisplaySetByUID(displaySetInstanceUID)) {
                displaySetService._addDisplaySetsToCache([
                    dynamicDisplaySet
                ]);
            } // Get all viewports and their corresponding indices
            const { viewports } = viewportGridService.getState(); // Get the computed 4D display set
            const computed4DDisplaySet = actions.getComputedDisplaySets()[0];
            const viewportsToUpdate = [];
            for (const [key, value] of viewports){
                const viewport = value;
                const viewportOptions = viewport.viewportOptions;
                const { displaySetInstanceUIDs } = viewport;
                const displaySetInstanceUIDIndex = displaySetInstanceUIDs.indexOf(computed4DDisplaySet.displaySetInstanceUID);
                if (displaySetInstanceUIDIndex !== -1) {
                    const newViewport = {
                        viewportId: viewport.viewportId,
                        displaySetInstanceUIDs: [
                            ...displaySetInstanceUIDs.slice(0, displaySetInstanceUIDIndex),
                            displaySetInstanceUID,
                            ...displaySetInstanceUIDs.slice(displaySetInstanceUIDIndex + 1)
                        ],
                        viewportOptions: {
                            initialImageOptions: viewportOptions.initialImageOptions,
                            viewportType: 'volume',
                            orientation: viewportOptions.orientation,
                            background: viewportOptions.background
                        }
                    };
                    viewportsToUpdate.push(newViewport);
                }
            }
            commandsManager.run('setDisplaySetsForViewports', {
                viewportsToUpdate
            });
        },
        createNewLabelMapForDynamicVolume: async ({ label })=>{
            const { viewports, activeViewportId } = viewportGridService.getState(); // get the dynamic 4D display set
            const dynamic4DDisplaySet = actions.getDynamic4DDisplaySet();
            const dynamic4DDisplaySetInstanceUID = dynamic4DDisplaySet.displaySetInstanceUID; // check if the dynamic 4D display set is in the display, if not we might have
            // the computed volumes and we should choose them for the segmentation
            // creation
            let referenceDisplaySet;
            const activeViewport = viewports.get(activeViewportId);
            const activeDisplaySetInstanceUIDs = activeViewport.displaySetInstanceUIDs;
            const dynamicIsInActiveViewport = activeDisplaySetInstanceUIDs.includes(dynamic4DDisplaySetInstanceUID);
            if (dynamicIsInActiveViewport) {
                referenceDisplaySet = dynamic4DDisplaySet;
            }
            if (!referenceDisplaySet) {
                // which is referencing the dynamic 4D display set
                // Todo: this is wrong but I don't have time to fix it now
                const cachedDisplaySets = displaySetService.getDisplaySetCache();
                for (const [key, displaySet] of cachedDisplaySets){
                    if (displaySet.referenceDisplaySetUID === dynamic4DDisplaySetInstanceUID) {
                        referenceDisplaySet = displaySet;
                        break;
                    }
                }
            }
            if (!referenceDisplaySet) {
                throw new Error('No reference display set found based on the dynamic data');
            }
            const displaySet = displaySetService.getDisplaySetByUID(referenceDisplaySet.displaySetInstanceUID);
            const segmentationId = await segmentationService.createLabelmapForDisplaySet(displaySet, {
                label
            });
            const firstViewport = viewports.values().next().value;
            await segmentationService.addSegmentationRepresentation(firstViewport.viewportId, {
                segmentationId
            });
            return segmentationId;
        }
    };
    const definitions = {
        updateSegmentationsChartDisplaySet: {
            commandFn: actions.updateSegmentationsChartDisplaySet,
            storeContexts: [],
            options: {}
        },
        exportTimeReportCSV: {
            commandFn: actions.exportTimeReportCSV,
            storeContexts: [],
            options: {}
        },
        swapDynamicWithComputedDisplaySet: {
            commandFn: actions.swapDynamicWithComputedDisplaySet,
            storeContexts: [],
            options: {}
        },
        createNewLabelMapForDynamicVolume: {
            commandFn: actions.createNewLabelMapForDynamicVolume,
            storeContexts: [],
            options: {}
        },
        swapComputedWithDynamicDisplaySet: {
            commandFn: actions.swapComputedWithDynamicDisplaySet,
            storeContexts: [],
            options: {}
        }
    };
    return {
        actions,
        definitions,
        defaultContext: 'DYNAMIC-VOLUME:CORNERSTONE'
    };
};
/* export default */ var src_commandsModule = (commandsModule);

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/DynamicVolumeControls.tsx




 // Helper function to safely convert any value to uppercase string
const toUpperCaseString = (value)=>{
    if (value === null || value === undefined) {
        return '';
    }
    return String(value).toUpperCase();
};
const Header = (t0)=>{
    const $ = (0,compiler_runtime.c)(8);
    const { title, tooltip } = t0;
    let t1;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TooltipTrigger, {
            asChild: true,
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
                    name: "info-link",
                    className: "text-primary h-3 w-3"
                })
            })
        });
        $[0] = t1;
    } else {
        t1 = $[0];
    }
    let t2;
    if ($[1] !== tooltip) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Tooltip, {
            children: [
                t1,
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TooltipContent, {
                    sideOffset: 4,
                    className: "max-w-xs",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        children: tooltip
                    })
                })
            ]
        });
        $[1] = tooltip;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== title) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: "text-muted-foreground text-xs uppercase tracking-wide",
            children: title
        });
        $[3] = title;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== t2 || $[6] !== t3) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex items-center space-x-1",
            children: [
                t2,
                t3
            ]
        });
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    return t4;
};
const DynamicVolumeControls = (t0)=>{
    const $ = (0,compiler_runtime.c)(49);
    const { isPlaying, onPlayPauseChange, fps, onFpsChange, minFps, maxFps, currentDimensionGroupNumber, onDimensionGroupChange, numDimensionGroups, onGenerate, onDoubleRangeChange, rangeValues, onDynamicClick } = t0;
    const [computedView, setComputedView] = (0,react.useState)(false);
    const [computeViewMode, setComputeViewMode] = (0,react.useState)(dist_esm.Enums.DynamicOperatorType.SUM);
    let t1;
    if ($[0] !== computeViewMode || $[1] !== onGenerate) {
        t1 = ()=>{
            ;
            try {
                if (typeof onGenerate === "function") {
                    onGenerate(computeViewMode);
                } else {
                    console.error("onGenerate is not a function", onGenerate);
                }
            } catch (t2) {
                const error = t2;
                console.error("Error in onGenerate:", error);
            }
        };
        $[0] = computeViewMode;
        $[1] = onGenerate;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const handleGenerate = t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.PanelSection.Header, {
            children: "Controls"
        });
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(Header, {
            title: "View",
            tooltip: "Select the view mode, 4D to view the dynamic volume or Computed to view the computed volume"
        });
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const t4 = computedView ? "computed" : "4d";
    let t5;
    if ($[5] !== onDynamicClick) {
        t5 = (value)=>{
            const isComputed = value === "computed";
            setComputedView(isComputed);
            if (!isComputed && typeof onDynamicClick === "function") {
                onDynamicClick();
            }
        };
        $[5] = onDynamicClick;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.TabsList, {
            className: "w-full",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
                    value: "4d",
                    className: "w-1/2",
                    children: "4D"
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
                    value: "computed",
                    className: "w-1/2",
                    children: "Computed"
                })
            ]
        });
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== t4 || $[9] !== t5) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "mb-4",
            children: [
                t3,
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Tabs, {
                    value: t4,
                    onValueChange: t5,
                    className: "my-2 w-full",
                    children: t6
                })
            ]
        });
        $[8] = t4;
        $[9] = t5;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== computedView || $[12] !== currentDimensionGroupNumber || $[13] !== fps || $[14] !== isPlaying || $[15] !== maxFps || $[16] !== minFps || $[17] !== numDimensionGroups || $[18] !== onDimensionGroupChange || $[19] !== onFpsChange || $[20] !== onPlayPauseChange) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(DimensionGroupControls, {
                onPlayPauseChange: onPlayPauseChange,
                isPlaying: isPlaying,
                computedView: computedView,
                fps: fps,
                onFpsChange: onFpsChange,
                minFps: minFps,
                maxFps: maxFps,
                numDimensionGroups: numDimensionGroups,
                onDimensionGroupChange: onDimensionGroupChange,
                currentDimensionGroupNumber: currentDimensionGroupNumber
            })
        });
        $[11] = computedView;
        $[12] = currentDimensionGroupNumber;
        $[13] = fps;
        $[14] = isPlaying;
        $[15] = maxFps;
        $[16] = minFps;
        $[17] = numDimensionGroups;
        $[18] = onDimensionGroupChange;
        $[19] = onFpsChange;
        $[20] = onPlayPauseChange;
        $[21] = t8;
    } else {
        t8 = $[21];
    }
    const t9 = `mt-3 flex flex-col ${computedView ? "" : "ohif-disabled"}`;
    let t10;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)("br", {});
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(Header, {
            title: "Computed Operation",
            tooltip: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                children: [
                    "Operation Buttons (SUM, AVERAGE, SUBTRACT): Select the mathematical operation to be applied to the data set.",
                    t10,
                    " Range Slider: Choose the numeric range of dimension groups within which the operation will be performed.",
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("br", {}),
                    "Generate Button: Execute the chosen operation on the specified range of data."
                ]
            })
        });
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    const t12 = String(computeViewMode);
    let t13;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = (value_0)=>{
            setComputeViewMode(value_0);
        };
        $[24] = t13;
    } else {
        t13 = $[24];
    }
    let t14;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
            value: String(dist_esm.Enums.DynamicOperatorType.SUM),
            className: "w-1/3",
            children: toUpperCaseString(dist_esm.Enums.DynamicOperatorType.SUM)
        });
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    let t15;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
            value: String(dist_esm.Enums.DynamicOperatorType.AVERAGE),
            className: "w-1/3",
            children: toUpperCaseString(dist_esm.Enums.DynamicOperatorType.AVERAGE)
        });
        $[26] = t15;
    } else {
        t15 = $[26];
    }
    let t16;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.TabsList, {
            className: "w-full gap-1",
            children: [
                " ",
                t14,
                t15,
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.TabsTrigger, {
                    value: String(dist_esm.Enums.DynamicOperatorType.SUBTRACT),
                    className: "w-1/3",
                    children: toUpperCaseString(dist_esm.Enums.DynamicOperatorType.SUBTRACT)
                })
            ]
        });
        $[27] = t16;
    } else {
        t16 = $[27];
    }
    let t17;
    if ($[28] !== t12) {
        t17 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Tabs, {
            value: t12,
            onValueChange: t13,
            className: "mt-2 w-full",
            children: t16
        });
        $[28] = t12;
        $[29] = t17;
    } else {
        t17 = $[29];
    }
    const t18 = numDimensionGroups || 1;
    let t19;
    if ($[30] !== numDimensionGroups || $[31] !== rangeValues) {
        t19 = rangeValues || [
            1,
            numDimensionGroups || 1
        ];
        $[30] = numDimensionGroups;
        $[31] = rangeValues;
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    const t20 = onDoubleRangeChange || _temp;
    let t21;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.DoubleRange, {
            showNumberInputs: true
        });
        $[33] = t21;
    } else {
        t21 = $[33];
    }
    let t22;
    if ($[34] !== t18 || $[35] !== t19 || $[36] !== t20) {
        t22 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "mt-2 w-full",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.Container, {
                mode: "doubleRange",
                min: 1,
                max: t18,
                values: t19,
                onChange: t20,
                children: t21
            })
        });
        $[34] = t18;
        $[35] = t19;
        $[36] = t20;
        $[37] = t22;
    } else {
        t22 = $[37];
    }
    let t23;
    if ($[38] !== handleGenerate) {
        t23 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            variant: "default",
            size: "sm",
            className: "mt-2 h-[26px] w-[115px] self-start p-0",
            onClick: handleGenerate,
            children: "Generate"
        });
        $[38] = handleGenerate;
        $[39] = t23;
    } else {
        t23 = $[39];
    }
    let t24;
    if ($[40] !== t17 || $[41] !== t22 || $[42] !== t23 || $[43] !== t9) {
        t24 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: t9,
            children: [
                t11,
                t17,
                t22,
                t23
            ]
        });
        $[40] = t17;
        $[41] = t22;
        $[42] = t23;
        $[43] = t9;
        $[44] = t24;
    } else {
        t24 = $[44];
    }
    let t25;
    if ($[45] !== t24 || $[46] !== t7 || $[47] !== t8) {
        t25 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex select-none flex-col",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection, {
                defaultOpen: true,
                children: [
                    t2,
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.PanelSection.Content, {
                        className: "bg-muted space-y-4 px-5 pt-2 pb-4",
                        children: [
                            t7,
                            t8,
                            t24
                        ]
                    })
                ]
            })
        });
        $[45] = t24;
        $[46] = t7;
        $[47] = t8;
        $[48] = t25;
    } else {
        t25 = $[48];
    }
    return t25;
};
/* export default */ var panels_DynamicVolumeControls = (DynamicVolumeControls);
function DimensionGroupControls(t0) {
    const $ = (0,compiler_runtime.c)(30);
    const { isPlaying, onPlayPauseChange, fps, minFps, maxFps, onFpsChange, numDimensionGroups, onDimensionGroupChange, currentDimensionGroupNumber, computedView } = t0;
    let t1;
    if ($[0] !== isPlaying) {
        t1 = ()=>isPlaying ? "icon-pause" : "icon-play";
        $[0] = isPlaying;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const getPlayPauseIconName = t1;
    const t2 = computedView ? "ohif-disabled" : "";
    let t3;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)("br", {});
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)(Header, {
            title: "4D Controls",
            tooltip: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                children: [
                    "Play/Pause Button: Begin or pause the animation of the 4D visualization. ",
                    t3,
                    "Dimension Group Selector: Navigate through individual dimension groups of the 4D data.",
                    " ",
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("br", {}),
                    "FPS (Frames Per Second) Selector: Adjust the playback speed of the animation."
                ]
            })
        });
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== isPlaying || $[5] !== onPlayPauseChange) {
        t5 = ()=>{
            if (typeof onPlayPauseChange === "function") {
                onPlayPauseChange(!isPlaying);
            }
        };
        $[4] = isPlaying;
        $[5] = onPlayPauseChange;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const t6 = getPlayPauseIconName();
    let t7;
    if ($[7] !== t6) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.ByName, {
            name: t6,
            className: "text-foreground h-[24px] w-[24px]"
        });
        $[7] = t6;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] !== t5 || $[10] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Button, {
            id: "play-pause-button",
            variant: "secondary",
            size: "default",
            className: "w-[58px]",
            onClick: t5,
            children: t7
        });
        $[9] = t5;
        $[10] = t7;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    const t9 = currentDimensionGroupNumber || 1;
    const t10 = onDimensionGroupChange || _temp2;
    const t11 = numDimensionGroups || 1;
    let t12;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex flex-col items-center",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.NumberStepper, {
                    className: "h-[28px] w-[58px]",
                    direction: "horizontal"
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.Label, {
                    className: "text-muted-foreground mt-1 text-sm",
                    children: "Frame"
                })
            ]
        });
        $[12] = t12;
    } else {
        t12 = $[12];
    }
    let t13;
    if ($[13] !== t10 || $[14] !== t11 || $[15] !== t9) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.Container, {
            mode: "stepper",
            value: t9,
            onChange: t10,
            min: 1,
            max: t11,
            step: 1,
            children: t12
        });
        $[13] = t10;
        $[14] = t11;
        $[15] = t9;
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    const t14 = fps || 1;
    const t15 = onFpsChange || _temp3;
    const t16 = minFps || 1;
    const t17 = maxFps || 30;
    let t18;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex flex-col items-center",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.NumberStepper, {
                    className: "h-[28px] w-[58px]",
                    direction: "horizontal"
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.Label, {
                    className: "text-muted-foreground mt-1 text-sm",
                    children: "FPS"
                })
            ]
        });
        $[17] = t18;
    } else {
        t18 = $[17];
    }
    let t19;
    if ($[18] !== t14 || $[19] !== t15 || $[20] !== t16 || $[21] !== t17) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Numeric.Container, {
            mode: "stepper",
            value: t14,
            onChange: t15,
            min: t16,
            max: t17,
            step: 1,
            children: t18
        });
        $[18] = t14;
        $[19] = t15;
        $[20] = t16;
        $[21] = t17;
        $[22] = t19;
    } else {
        t19 = $[22];
    }
    let t20;
    if ($[23] !== t13 || $[24] !== t19 || $[25] !== t8) {
        t20 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "mt-3 flex justify-between",
            children: [
                t8,
                t13,
                t19
            ]
        });
        $[23] = t13;
        $[24] = t19;
        $[25] = t8;
        $[26] = t20;
    } else {
        t20 = $[26];
    }
    let t21;
    if ($[27] !== t2 || $[28] !== t20) {
        t21 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: t2,
            children: [
                t4,
                t20
            ]
        });
        $[27] = t2;
        $[28] = t20;
        $[29] = t21;
    } else {
        t21 = $[29];
    }
    return t21;
}
function _temp3() {}
function _temp2() {}
function _temp() {}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/PanelGenerateImage.tsx








const SOPClassHandlerId = '@ohif/extension-default.sopClassHandlerModule.stack'; /**
 * Sets the displayed dimension group (time point) on a dynamic volume.
 *
 * Module scope on purpose: writing to a value the render produced - dynamicVolume
 * is held in state - is a mutation the React Compiler cannot account for, and it
 * refuses to optimize the whole component. Passing the volume to a named helper
 * keeps the operation explicit and lets the compiler key the callback on the
 * volume reference rather than on a dereferenced property of it.
 */ 
function setDimensionGroup(volume, dimensionGroupNumber) {
    if (!volume) {
        return;
    }
    volume.dimensionGroupNumber = dimensionGroupNumber;
}
function PanelGenerateImage(t0) {
    const $ = (0,compiler_runtime.c)(56);
    const { servicesManager, commandsManager } = t0;
    const { cornerstoneViewportService, viewportGridService, displaySetService } = servicesManager.services;
    const [t1, cineService] = (0,ui_next_src.useCine)();
    const { isCineEnabled } = t1;
    const [t2] = (0,ui_next_src.useViewportGrid)();
    const { activeViewportId } = t2;
    let t3;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            1,
            1
        ];
        $[0] = t3;
    } else {
        t3 = $[0];
    }
    const [dimensionGroupRange, setDimensionGroupRange] = (0,react.useState)(t3);
    const [computedDisplaySet, setComputedDisplaySet] = (0,react.useState)(null);
    const [dynamicVolume, setDynamicVolume] = (0,react.useState)(null);
    const [frameRate, setFrameRate] = (0,react.useState)(20);
    const [isPlaying, setIsPlaying] = (0,react.useState)(isCineEnabled);
    const [dimensionGroupNumberRendered, setDimensionGroupNumberRendered] = (0,react.useState)(null);
    const [displayingComputed, setDisplayingComputed] = (0,react.useState)(false);
    const [uuidComputedVolume] = (0,react.useState)(PanelGenerateImage_temp);
    const uuidDynamicVolume = (0,react.useRef)(null);
    const computedVolumeId = `cornerstoneStreamingImageVolume:${uuidComputedVolume}`;
    let t4;
    if ($[1] !== cornerstoneViewportService || $[2] !== servicesManager.services.cineService) {
        t4 = ()=>{
            const viewportDataChangedEvt = cornerstoneViewportService.EVENTS.VIEWPORT_DATA_CHANGED;
            const cineStateChangedEvt = servicesManager.services.cineService.EVENTS.CINE_STATE_CHANGED;
            const viewportDataChangedCallback = (evtDetails)=>{
                evtDetails.viewportData.data.forEach((volumeData)=>{
                    if (volumeData.volume?.isDynamicVolume()) {
                        setDynamicVolume(volumeData.volume);
                        uuidDynamicVolume.current = volumeData.displaySetInstanceUID;
                        const newRange = [
                            1,
                            volumeData.volume.numDimensionGroups
                        ];
                        setDimensionGroupRange(newRange);
                    }
                });
            };
            const cineStateChangedCallback = (evt)=>{
                setIsPlaying(evt.isPlaying);
            };
            const { unsubscribe: unsubscribeViewportData } = cornerstoneViewportService.subscribe(viewportDataChangedEvt, viewportDataChangedCallback);
            const { unsubscribe: unsubscribeCineState } = servicesManager.services.cineService.subscribe(cineStateChangedEvt, cineStateChangedCallback);
            return ()=>{
                unsubscribeViewportData();
                unsubscribeCineState();
            };
        };
        $[1] = cornerstoneViewportService;
        $[2] = servicesManager.services.cineService;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== cineService || $[5] !== cornerstoneViewportService || $[6] !== servicesManager.services.cineService) {
        t5 = [
            cornerstoneViewportService,
            cineService,
            servicesManager.services.cineService
        ];
        $[4] = cineService;
        $[5] = cornerstoneViewportService;
        $[6] = servicesManager.services.cineService;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    let t7;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ()=>{
            const evt_0 = dist_esm.Enums.Events.DYNAMIC_VOLUME_DIMENSION_GROUP_CHANGED;
            const callback = (evt_1)=>{
                setDimensionGroupNumberRendered(evt_1.detail.dimensionGroupNumber);
            };
            dist_esm.eventTarget.addEventListener(evt_0, callback);
            return ()=>{
                dist_esm.eventTarget.removeEventListener(evt_0, callback);
            };
        };
        t7 = [];
        $[8] = t6;
        $[9] = t7;
    } else {
        t6 = $[8];
        t7 = $[9];
    }
    (0,react.useEffect)(t6, t7);
    let t8;
    if ($[10] !== activeViewportId || $[11] !== displaySetService || $[12] !== viewportGridService) {
        t8 = ()=>{
            const displaySetUIDs = viewportGridService.getDisplaySetsUIDsForViewport(activeViewportId);
            if (!displaySetUIDs?.length) {
                return;
            }
            const displaySets = displaySetUIDs.map(displaySetService.getDisplaySetByUID);
            const dynamicVolumeDisplaySet = displaySets.find(PanelGenerateImage_temp2);
            if (!dynamicVolumeDisplaySet) {
                return;
            }
            const dynamicVolume_0 = dist_esm.cache.getVolumes().find((volume)=>volume.volumeId.includes(dynamicVolumeDisplaySet.displaySetInstanceUID));
            if (!dynamicVolume_0) {
                return;
            }
            setDynamicVolume(dynamicVolume_0);
            uuidDynamicVolume.current = dynamicVolumeDisplaySet.displaySetInstanceUID;
            setDimensionGroupRange([
                1,
                dynamicVolume_0.numDimensionGroups
            ]);
        };
        $[10] = activeViewportId;
        $[11] = displaySetService;
        $[12] = viewportGridService;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== activeViewportId || $[15] !== cineService || $[16] !== cornerstoneViewportService || $[17] !== displaySetService || $[18] !== viewportGridService) {
        t9 = [
            activeViewportId,
            viewportGridService,
            displaySetService,
            cornerstoneViewportService,
            cineService
        ];
        $[14] = activeViewportId;
        $[15] = cineService;
        $[16] = cornerstoneViewportService;
        $[17] = displaySetService;
        $[18] = viewportGridService;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    (0,react.useEffect)(t8, t9);
    let t10;
    if ($[20] !== commandsManager) {
        t10 = function renderGeneratedImage(displaySet_0) {
            commandsManager.runCommand("swapDynamicWithComputedDisplaySet", {
                displaySet: displaySet_0
            });
            setDisplayingComputed(true);
        };
        $[20] = commandsManager;
        $[21] = t10;
    } else {
        t10 = $[21];
    }
    const renderGeneratedImage = t10;
    let t11;
    if ($[22] !== commandsManager) {
        t11 = function renderDynamicImage(displaySet_1) {
            commandsManager.runCommand("swapComputedWithDynamicDisplaySet");
        };
        $[22] = commandsManager;
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    const renderDynamicImage = t11;
    let t12;
    if ($[24] !== commandsManager || $[25] !== computedDisplaySet || $[26] !== computedVolumeId || $[27] !== cornerstoneViewportService || $[28] !== dimensionGroupRange || $[29] !== dynamicVolume || $[30] !== renderGeneratedImage || $[31] !== uuidComputedVolume) {
        t12 = async function onGenerateImage(operationName) {
            const dynamicVolumeId = dynamicVolume.volumeId;
            if (!dynamicVolumeId) {
                return;
            }
            let computedVolume = dist_esm.cache.getVolume(computedVolumeId);
            if (!computedVolume) {
                computedVolume = await dist_esm.volumeLoader.createAndCacheDerivedVolume(dynamicVolumeId, {
                    volumeId: computedVolumeId
                });
            }
            const [start, end] = dimensionGroupRange;
            const frameNumbers = Array.from({
                length: end - start + 1
            }, (_, i)=>start + i);
            const options = {
                dimensionGroupNumbers: operationName === "SUBTRACT" ? [
                    start,
                    end
                ] : frameNumbers,
                targetVolume: computedVolume
            };
            esm.utilities.dynamicVolume.updateVolumeFromTimeData(dynamicVolume, operationName, options);
            if (!computedDisplaySet) {
                const displaySet_2 = {
                    volumeLoaderSchema: computedVolume.volumeId.split(":")[0],
                    displaySetInstanceUID: uuidComputedVolume,
                    SOPClassHandlerId,
                    Modality: dynamicVolume.metadata.Modality,
                    isMultiFrame: false,
                    numImageFrames: 1,
                    uid: uuidComputedVolume,
                    referenceDisplaySetUID: dynamicVolume.volumeId.split(":")[1],
                    madeInClient: true,
                    FrameOfReferenceUID: dynamicVolume.metadata.FrameOfReferenceUID,
                    isDerived: true,
                    imageIds: computedVolume.imageIds
                };
                setComputedDisplaySet(displaySet_2);
                renderGeneratedImage(displaySet_2);
            } else {
                commandsManager.runCommand("updateVolumeData", {
                    volume: computedVolume
                });
                cornerstoneViewportService.getRenderingEngine().render();
                renderGeneratedImage(computedDisplaySet);
            }
        };
        $[24] = commandsManager;
        $[25] = computedDisplaySet;
        $[26] = computedVolumeId;
        $[27] = cornerstoneViewportService;
        $[28] = dimensionGroupRange;
        $[29] = dynamicVolume;
        $[30] = renderGeneratedImage;
        $[31] = uuidComputedVolume;
        $[32] = t12;
    } else {
        t12 = $[32];
    }
    const onGenerateImage = t12;
    let onPlayPauseChange;
    let t13;
    if ($[33] !== activeViewportId || $[34] !== cineService || $[35] !== cornerstoneViewportService || $[36] !== frameRate) {
        onPlayPauseChange = (isPlaying_0)=>{
            isPlaying_0 ? handlePlay() : handleStop();
        };
        const handlePlay = ()=>{
            setIsPlaying(true);
            const viewportInfo = cornerstoneViewportService.getViewportInfo(activeViewportId);
            if (!viewportInfo) {
                return;
            }
            const { element } = viewportInfo;
            cineService.playClip(element, {
                framesPerSecond: frameRate,
                viewportId: activeViewportId
            });
        };
        const handleStop = ()=>{
            setIsPlaying(false);
            const { element: element_0 } = cornerstoneViewportService.getViewportInfo(activeViewportId);
            cineService.stopClip(element_0);
        };
        t13 = (newFrameRate)=>{
            setFrameRate(newFrameRate);
            handleStop();
            handlePlay();
        };
        $[33] = activeViewportId;
        $[34] = cineService;
        $[35] = cornerstoneViewportService;
        $[36] = frameRate;
        $[37] = onPlayPauseChange;
        $[38] = t13;
    } else {
        onPlayPauseChange = $[37];
        t13 = $[38];
    }
    const handleSetFrameRate = t13;
    const t14 = dynamicVolume?.numDimensionGroups || 1;
    let t15;
    if ($[39] !== dynamicVolume) {
        t15 = (dimensionGroupNumber)=>{
            setDimensionGroup(dynamicVolume, dimensionGroupNumber);
        };
        $[39] = dynamicVolume;
        $[40] = t15;
    } else {
        t15 = $[40];
    }
    let t16;
    if ($[41] !== computedDisplaySet || $[42] !== displayingComputed || $[43] !== renderDynamicImage) {
        t16 = displayingComputed ? ()=>renderDynamicImage(computedDisplaySet) : null;
        $[41] = computedDisplaySet;
        $[42] = displayingComputed;
        $[43] = renderDynamicImage;
        $[44] = t16;
    } else {
        t16 = $[44];
    }
    let t17;
    if ($[45] !== dimensionGroupNumberRendered || $[46] !== dimensionGroupRange || $[47] !== frameRate || $[48] !== handleSetFrameRate || $[49] !== isPlaying || $[50] !== onGenerateImage || $[51] !== onPlayPauseChange || $[52] !== t14 || $[53] !== t15 || $[54] !== t16) {
        t17 = /*#__PURE__*/ (0,jsx_runtime.jsx)(panels_DynamicVolumeControls, {
            fps: frameRate,
            isPlaying: isPlaying,
            onPlayPauseChange: onPlayPauseChange,
            minFps: 1,
            maxFps: 50,
            onFpsChange: handleSetFrameRate,
            currentDimensionGroupNumber: dimensionGroupNumberRendered,
            numDimensionGroups: t14,
            onDimensionGroupChange: t15,
            onGenerate: onGenerateImage,
            onDynamicClick: t16,
            onDoubleRangeChange: setDimensionGroupRange,
            rangeValues: dimensionGroupRange
        });
        $[45] = dimensionGroupNumberRendered;
        $[46] = dimensionGroupRange;
        $[47] = frameRate;
        $[48] = handleSetFrameRate;
        $[49] = isPlaying;
        $[50] = onGenerateImage;
        $[51] = onPlayPauseChange;
        $[52] = t14;
        $[53] = t15;
        $[54] = t16;
        $[55] = t17;
    } else {
        t17 = $[55];
    }
    return t17;
}
function PanelGenerateImage_temp2(displaySet) {
    return displaySet.isDynamicVolume;
}
function PanelGenerateImage_temp() {
    return dist_esm.utilities.uuidv4();
}

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/DynamicDataPanel.tsx




function DynamicDataPanel(t0) {
    const $ = (0,compiler_runtime.c)(3);
    const { servicesManager, commandsManager } = t0;
    let t1;
    if ($[0] !== commandsManager || $[1] !== servicesManager) {
        t1 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "text-foreground flex flex-col",
                "data-cy": "dynamic-volume-panel",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(PanelGenerateImage, {
                    commandsManager: commandsManager,
                    servicesManager: servicesManager
                })
            })
        });
        $[0] = commandsManager;
        $[1] = servicesManager;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
/* export default */ var panels_DynamicDataPanel = (DynamicDataPanel);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/WorkflowPanel.tsx



function WorkflowPanel(t0) {
    const $ = _c(6);
    const { servicesManager } = t0;
    let t1;
    if ($[0] !== servicesManager.services.customizationService) {
        t1 = servicesManager.services.customizationService.getCustomization("progressDropdownWithServiceComponent");
        $[0] = servicesManager.services.customizationService;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const ProgressDropdownWithService = t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ _jsx("div", {
            className: "mb-1",
            children: "Workflow"
        });
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== ProgressDropdownWithService || $[4] !== servicesManager) {
        t3 = /*#__PURE__*/ _jsxs("div", {
            "data-cy": "workflow-panel",
            className: "bg-popover mb-1 px-3 py-4",
            children: [
                t2,
                /*#__PURE__*/ _jsx("div", {
                    children: /*#__PURE__*/ _jsx(ProgressDropdownWithService, {
                        servicesManager: servicesManager
                    })
                })
            ]
        });
        $[3] = ProgressDropdownWithService;
        $[4] = servicesManager;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    return t3;
}
/* export default */ var panels_WorkflowPanel = ((/* unused pure expression or super */ null && (WorkflowPanel)));

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/index.js





// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var default_src = __webpack_require__(8575);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/index.tsx + 225 modules
var cornerstone_src = __webpack_require__(18057);
;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/panels/DynamicExport.tsx





function DynamicExport(t0) {
    const $ = (0,compiler_runtime.c)(19);
    const { commandsManager, servicesManager } = t0;
    let t1;
    if ($[0] !== servicesManager) {
        t1 = {
            servicesManager
        };
        $[0] = servicesManager;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const segmentations = (0,cornerstone_src.useSegmentations)(t1);
    if (!segmentations?.length) {
        return null;
    }
    let t2;
    if ($[2] !== commandsManager || $[3] !== segmentations) {
        t2 = ()=>{
            commandsManager.runCommand("exportTimeReportCSV", {
                segmentations,
                options: {
                    filename: "TimeData.csv"
                }
            });
        };
        $[2] = commandsManager;
        $[3] = segmentations;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Export, {});
        t4 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: "pl-1",
            children: "Time Data"
        });
        $[5] = t3;
        $[6] = t4;
    } else {
        t3 = $[5];
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t2) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex h-8 w-full items-center rounded pr-0.5",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Button, {
                size: "sm",
                variant: "ghost",
                className: "pl-1.5",
                onClick: t2,
                children: [
                    t3,
                    t4
                ]
            })
        });
        $[7] = t2;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== commandsManager || $[10] !== segmentations) {
        t6 = ()=>{
            commandsManager.runCommand("exportTimeReportCSV", {
                segmentations,
                summaryStats: true,
                options: {
                    filename: "ROIStats.csv"
                }
            });
        };
        $[9] = commandsManager;
        $[10] = segmentations;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    let t8;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.Icons.Export, {});
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            className: "pl-1",
            children: "ROI Stats"
        });
        $[12] = t7;
        $[13] = t8;
    } else {
        t7 = $[12];
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t6) {
        t9 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "flex h-8 w-full items-center rounded pr-0.5",
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.Button, {
                size: "sm",
                variant: "ghost",
                className: "pl-1.5",
                onClick: t6,
                children: [
                    t7,
                    t8
                ]
            })
        });
        $[14] = t6;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== t5 || $[17] !== t9) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "flex gap-2",
            children: [
                t5,
                t9
            ]
        });
        $[16] = t5;
        $[17] = t9;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    return t10;
}
/* export default */ var panels_DynamicExport = (DynamicExport);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/getPanelModule.tsx






function getPanelModule({ commandsManager, extensionManager, servicesManager, configuration }) {
    const { toolbarService } = servicesManager.services;
    const wrappedDynamicDataPanel = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(panels_DynamicDataPanel, {
            commandsManager: commandsManager,
            servicesManager: servicesManager,
            extensionManager: extensionManager
        });
    };
    const wrappedDynamicSegmentation = ()=>{
        return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)(default_src.Toolbox, {
                    buttonSectionId: toolbarService.sections.dynamicToolbox,
                    title: "Buttons:Threshold Tools"
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)(cornerstone_src.PanelSegmentation, {
                    servicesManager: servicesManager,
                    commandsManager: commandsManager,
                    extensionManager: extensionManager,
                    configuration: configuration,
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(panels_DynamicExport, {
                        servicesManager: servicesManager,
                        commandsManager: commandsManager
                    })
                })
            ]
        });
    };
    return [
        {
            name: 'dynamic-volume',
            iconName: 'tab-4d',
            iconLabel: '4D Workflow',
            label: '4D Workflow',
            component: wrappedDynamicDataPanel
        },
        {
            name: 'dynamic-segmentation',
            iconName: 'tab-segmentation',
            iconLabel: 'Segmentation',
            label: 'Segmentation',
            component: wrappedDynamicSegmentation
        }
    ];
}
/* export default */ var src_getPanelModule = (getPanelModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/getHangingProtocolModule.ts
const DEFAULT_COLORMAP = '2hot';
const toolGroupIds = {
    pt: 'dynamic4D-pt',
    fusion: 'dynamic4D-fusion',
    ct: 'dynamic4D-ct'
};
function getPTOptions({ colormap, voiInverted } = {}) {
    return {
        blendMode: 'MIP',
        colormap,
        voi: {
            windowWidth: 5,
            windowCenter: 2.5
        },
        voiInverted
    };
}
function getPTViewports() {
    const ptOptionsParams = {
        colormap: {
            name: DEFAULT_COLORMAP,
            opacity: [
                {
                    value: 0,
                    opacity: 0
                },
                {
                    value: 0.1,
                    opacity: 1
                },
                {
                    value: 1,
                    opacity: 1
                }
            ]
        },
        voiInverted: false
    };
    return [
        {
            viewportOptions: {
                viewportId: 'ptAxial',
                viewportType: 'volume',
                orientation: 'axial',
                toolGroupId: toolGroupIds.pt,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'axialSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ptDisplaySet',
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    }
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'ptSagittal',
                viewportType: 'volume',
                orientation: 'sagittal',
                toolGroupId: toolGroupIds.pt,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'sagittalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ptDisplaySet',
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    }
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'ptCoronal',
                viewportType: 'volume',
                orientation: 'coronal',
                toolGroupId: toolGroupIds.pt,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'coronalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ptDisplaySet',
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    }
                }
            ]
        }
    ];
}
function getFusionViewports() {
    const ptOptionsParams = {
        colormap: {
            name: DEFAULT_COLORMAP,
            opacity: [
                {
                    value: 0,
                    opacity: 0
                },
                {
                    value: 0.1,
                    opacity: 0.8
                },
                {
                    value: 1,
                    opacity: 0.8
                }
            ]
        }
    };
    return [
        {
            viewportOptions: {
                viewportId: 'fusionAxial',
                viewportType: 'volume',
                orientation: 'axial',
                toolGroupId: toolGroupIds.fusion,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'axialSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: false,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'fusionWLSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptFusionWLSync',
                        source: false,
                        target: true,
                        options: {
                            syncInvertState: false
                        }
                    },
                    {
                        type: 'hydrateseg',
                        id: 'sameFORId',
                        source: true,
                        target: true,
                        options: {
                            matchingRules: [
                                'sameFOR'
                            ]
                        }
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                },
                {
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    },
                    id: 'ptDisplaySet'
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'fusionSagittal',
                viewportType: 'volume',
                orientation: 'sagittal',
                toolGroupId: toolGroupIds.fusion,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'sagittalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: false,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'fusionWLSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptFusionWLSync',
                        source: false,
                        target: true,
                        options: {
                            syncInvertState: false
                        }
                    },
                    {
                        type: 'hydrateseg',
                        id: 'sameFORId',
                        source: true,
                        target: true,
                        options: {
                            matchingRules: [
                                'sameFOR'
                            ]
                        }
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                },
                {
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    },
                    id: 'ptDisplaySet'
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'fusionCoronal',
                viewportType: 'volume',
                orientation: 'coronal',
                toolGroupId: toolGroupIds.fusion,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'coronalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: false,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'fusionWLSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ptFusionWLSync',
                        source: false,
                        target: true,
                        options: {
                            syncInvertState: false
                        }
                    },
                    {
                        type: 'hydrateseg',
                        id: 'sameFORId',
                        source: true,
                        target: true,
                        options: {
                            matchingRules: [
                                'sameFOR'
                            ]
                        }
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                },
                {
                    options: {
                        ...getPTOptions(ptOptionsParams)
                    },
                    id: 'ptDisplaySet'
                }
            ]
        }
    ];
}
function getSeriesChartViewport() {
    return {
        viewportOptions: {
            viewportId: 'seriesChart'
        },
        displaySets: [
            {
                id: 'chartDisplaySet',
                options: {
                    // but interleaveTopToBottom.ts was not loading any series because it consider that all viewports
                    // are a Cornerstone viewport which is not true in this case and it waits for all viewports to
                    // have called interleaveTopToBottom(...).
                    skipLoading: true
                }
            }
        ]
    };
}
function getCTViewports() {
    return [
        {
            viewportOptions: {
                viewportId: 'ctAxial',
                viewportType: 'volume',
                orientation: 'axial',
                toolGroupId: toolGroupIds.ct,
                initialImageOptions: {
                    preset: 'middle' // 'first', 'last', 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'axialSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'ctSagittal',
                viewportType: 'volume',
                orientation: 'sagittal',
                toolGroupId: toolGroupIds.ct,
                initialImageOptions: {
                    preset: 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'sagittalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                }
            ]
        },
        {
            viewportOptions: {
                viewportId: 'ctCoronal',
                viewportType: 'volume',
                orientation: 'coronal',
                toolGroupId: toolGroupIds.ct,
                initialImageOptions: {
                    preset: 'middle'
                },
                syncGroups: [
                    {
                        type: 'cameraPosition',
                        id: 'coronalSync',
                        source: true,
                        target: true
                    },
                    {
                        type: 'voi',
                        id: 'ctWLSync',
                        source: true,
                        target: true
                    }
                ]
            },
            displaySets: [
                {
                    id: 'ctDisplaySet'
                }
            ]
        }
    ];
}
const defaultProtocol = {
    id: 'default4D',
    locked: true,
    // display set by default
    // cacheId: null,
    hasUpdatedPriorsInformation: false,
    name: 'Default',
    createdDate: '2023-01-01T00:00:00.000Z',
    modifiedDate: '2023-01-01T00:00:00.000Z',
    availableTo: {},
    editableBy: {},
    imageLoadStrategy: 'default',
    protocolMatchingRules: [
        {
            attribute: 'ModalitiesInStudy',
            constraint: {
                contains: [
                    'CT',
                    'PT'
                ]
            }
        }
    ],
    // the number of required priors referenced - so 0 means active with
    // 0 or more priors.
    numberOfPriorsReferenced: -1,
    displaySetSelectors: {
        defaultDisplaySetId: {
            imageMatchingRules: [],
            seriesMatchingRules: [
                // on SEG/SR containing studies
                {
                    attribute: 'numImageFrames',
                    constraint: {
                        greaterThanOrEqual: {
                            value: 0
                        }
                    }
                }
            ] // Can be used to select matching studies
        },
        ctDisplaySet: {
            imageMatchingRules: [],
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: {
                            value: 'CT'
                        }
                    },
                    required: true
                },
                {
                    attribute: 'isReconstructable',
                    constraint: {
                        equals: {
                            value: true
                        }
                    },
                    required: true
                }
            ] // Can be used to select matching studies
        },
        ptDisplaySet: {
            imageMatchingRules: [],
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: 'PT'
                    },
                    required: true
                },
                {
                    attribute: 'isReconstructable',
                    constraint: {
                        equals: {
                            value: true
                        }
                    },
                    required: true
                },
                {
                    attribute: 'SeriesDescription',
                    constraint: {
                        contains: 'Corrected'
                    }
                },
                {
                    weight: 2,
                    attribute: 'SeriesDescription',
                    constraint: {
                        doesNotContain: {
                            value: 'Uncorrected'
                        }
                    }
                } // Should we check if CorrectedImage contains ATTN?
            ] // Can be used to select matching studies
        },
        chartDisplaySet: {
            imageMatchingRules: [],
            seriesMatchingRules: [
                {
                    attribute: 'Modality',
                    constraint: {
                        equals: {
                            value: 'CHT'
                        }
                    },
                    required: true
                }
            ]
        }
    },
    stages: [
        {
            id: 'dataPreparation',
            name: 'Data Preparation',
            viewportStructure: {
                layoutType: 'grid',
                properties: {
                    rows: 1,
                    columns: 3
                }
            },
            viewports: [
                ...getPTViewports()
            ],
            createdDate: '2023-01-01T00:00:00.000Z'
        },
        {
            id: 'registration',
            name: 'Registration',
            viewportStructure: {
                layoutType: 'grid',
                properties: {
                    rows: 3,
                    columns: 3
                }
            },
            viewports: [
                ...getFusionViewports(),
                ...getCTViewports(),
                ...getPTViewports()
            ],
            createdDate: '2023-01-01T00:00:00.000Z'
        },
        {
            id: 'roiQuantification',
            name: 'ROI Quantification',
            viewportStructure: {
                layoutType: 'grid',
                properties: {
                    rows: 1,
                    columns: 3
                }
            },
            viewports: [
                ...getFusionViewports()
            ],
            createdDate: '2023-01-01T00:00:00.000Z'
        },
        {
            id: 'kineticAnalysis',
            name: 'Kinetic Analysis',
            viewportStructure: {
                layoutType: 'grid',
                properties: {
                    rows: 2,
                    columns: 3,
                    layoutOptions: [
                        {
                            x: 0,
                            y: 0,
                            width: 1 / 3,
                            height: 1 / 2
                        },
                        {
                            x: 1 / 3,
                            y: 0,
                            width: 1 / 3,
                            height: 1 / 2
                        },
                        {
                            x: 2 / 3,
                            y: 0,
                            width: 1 / 3,
                            height: 1 / 2
                        },
                        {
                            x: 0,
                            y: 1 / 2,
                            width: 1,
                            height: 1 / 2
                        }
                    ]
                }
            },
            viewports: [
                ...getFusionViewports(),
                getSeriesChartViewport()
            ],
            createdDate: '2023-01-01T00:00:00.000Z'
        }
    ]
}; /**
 * HangingProtocolModule should provide a list of hanging protocols that will be
 * available in OHIF for Modes to use to decide on the structure of the viewports
 * and also the series that hung in the viewports. Each hanging protocol is defined by
 * { name, protocols}. Examples include the default hanging protocol provided by
 * the default extension that shows 2x2 viewports.
 */ 
function getHangingProtocolModule() {
    return [
        {
            name: defaultProtocol.id,
            protocol: defaultProtocol
        }
    ];
}
/* export default */ var src_getHangingProtocolModule = (getHangingProtocolModule);

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/log.ts
 /** The `ohif.extensionCornerstoneDynamicVolume` logger of `@ohif/extension-cornerstone-dynamic-volume`. Call `getLogger(...)` for an area. */ 
const extensionCornerstoneDynamicVolumeLog = src.ohifLog.getLogger('extensionCornerstoneDynamicVolume');

;// CONCATENATED MODULE: ../../extensions/cornerstone-dynamic-volume/src/index.ts




 /**
 * You can remove any of the following modules if you don't need them.
 */ 
const dynamicVolumeExtension = {
    id: id,
    /**
   * Perform any pre-registration tasks here. This is called before the extension
   * is registered. Usually we run tasks such as: configuring the libraries
   * (e.g. cornerstone, cornerstoneTools, ...) or registering any services that
   * this extension is providing.
   */ preRegistration: ({ servicesManager, commandsManager, configuration = {} })=>{
        dist_esm.cache.setMaxCacheSize(5 * 1024 * 1024 * 1024);
    },
    /**
   * PanelModule should provide a list of panels that will be available in OHIF
   * for Modes to consume and render. Each panel is defined by a {name,
   * iconName, iconLabel, label, component} object. Example of a panel module
   * is the StudyBrowserPanel that is provided by the default extension in OHIF.
   */ getPanelModule: src_getPanelModule,
    /**
   * ViewportModule should provide a list of viewports that will be available in OHIF
   * for Modes to consume and use in the viewports. Each viewport is defined by
   * {name, component} object. Example of a viewport module is the CornerstoneViewport
   * that is provided by the Cornerstone extension in OHIF.
   */ getHangingProtocolModule: src_getHangingProtocolModule,
    /**
   * CommandsModule should provide a list of commands that will be available in OHIF
   * for Modes to consume and use in the viewports. Each command is defined by
   * an object of { actions, definitions, defaultContext } where actions is an
   * object of functions, definitions is an object of available commands, their
   * options, and defaultContext is the default context for the command to run against.
   */ getCommandsModule: ({ servicesManager, commandsManager, extensionManager })=>{
        return src_commandsModule({
            servicesManager,
            commandsManager,
            extensionManager
        });
    }
};




},

}]);