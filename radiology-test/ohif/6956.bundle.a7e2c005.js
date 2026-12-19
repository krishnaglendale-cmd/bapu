"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[6956], {
34039(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ Viewport_OHIFCornerstoneViewport)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var src = __webpack_require__(83047);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var ui_next_src = __webpack_require__(38722);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/state.ts
var state = __webpack_require__(51898);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/OHIFCornerstoneViewport.css
// extracted by css-extract-rspack-plugin

// EXTERNAL MODULE: ../../extensions/cornerstone/src/utils/getLegacyViewportType.ts
var getLegacyViewportType = __webpack_require__(28764);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/utils/viewportDataShape.ts
 /**
 * Pre-mount classification of a viewport's bound data (viewportData from
 * CornerstoneCacheService), for code that runs before — or independently of —
 * a live viewport instance (overlays, scrollbars). Native ("next") viewports
 * collapse stack/volume onto a single PLANAR_NEXT viewportType, so these
 * helpers classify by the persisted dataShapeType and the data shape itself
 * (imageIds = stack, volume/volumeId = volume) instead of the runtime type.
 *
 * For classification of a LIVE viewport instance, use
 * `getViewportAdapter(viewport).getShape()` instead.
 */ 
/** The primary (non-overlay) datum of a viewportData. */ function getPrimaryViewportDatum(viewportData) {
    return Array.isArray(viewportData?.data) ? viewportData.data[0] : viewportData?.data;
} /** True when the primary datum is volume-shaped (volume/volumeId present). */ 
function isVolumeViewportData(viewportData) {
    const firstData = getPrimaryViewportDatum(viewportData);
    return !!(firstData && (firstData.volume || firstData.volumeId));
} /**
 * The stack/volume shape a viewportData was built for, transparent across the
 * native type collapse: the persisted dataShapeType when present (set by
 * CornerstoneCacheService on the native path), else the legacy viewportType.
 */ 
function getViewportDataShapeType(viewportData) {
    return viewportData?.dataShapeType ?? viewportData?.viewportType;
} /**
 * The slice-navigation event for this viewport's content. Resolved from the
 * legacy viewportType when it is meaningful, else from the bound data shape —
 * which is known immediately, unlike a runtime content-mode check that may not
 * be ready while a native viewport is still binding. Native viewports emit the
 * same STACK_NEW_IMAGE / VOLUME_NEW_IMAGE events as legacy.
 */ 
function getSliceEventName(viewportData) {
    const { viewportType } = viewportData;
    const firstData = getPrimaryViewportDatum(viewportData);
    return viewportType === esm.Enums.ViewportType.STACK && esm.Enums.Events.STACK_NEW_IMAGE || viewportType === esm.Enums.ViewportType.ORTHOGRAPHIC && esm.Enums.Events.VOLUME_NEW_IMAGE || isVolumeViewportData(viewportData) && esm.Enums.Events.VOLUME_NEW_IMAGE || firstData?.imageIds && esm.Enums.Events.STACK_NEW_IMAGE || esm.Enums.Events.IMAGE_RENDERED;
} /**
 * The slice count for a viewport. `viewport.getNumberOfSlices()` can be
 * premature while a native viewport is still binding its data (it returns 1
 * until then). For an image stack the count is known from the bound data, so
 * prefer that and only fall back to the viewport for volume/MPR (where the
 * count depends on orientation).
 */ 
function getViewportSliceCount(viewportData, viewport) {
    const firstData = getPrimaryViewportDatum(viewportData);
    return !isVolumeViewportData(viewportData) && firstData?.imageIds?.length || viewport.getNumberOfSlices();
}

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportImageScrollbar.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';






function CornerstoneImageScrollbar({ viewportData, viewportId, element, imageSliceData, setImageSliceData, scrollbarHeight, servicesManager }) {
    const { cineService, cornerstoneViewportService } = servicesManager.services;
    const onImageScrollbarChange = (imageIndex, viewportId_0)=>{
        const viewport = cornerstoneViewportService.getCornerstoneViewport(viewportId_0);
        const { isCineEnabled } = cineService.getState();
        if (isCineEnabled) {
            cineService.stopClip(element, {
                viewportId: viewportId_0
            });
            cineService.setCine({
                id: viewportId_0,
                isPlaying: false
            });
        }
        esm.utilities.jumpToSlice(viewport.element, {
            imageIndex,
            debounceLoading: true
        });
    };
    (0,react.useEffect)(()=>{
        if (!viewportData) {
            return;
        }
        const viewport_0 = cornerstoneViewportService.getCornerstoneViewport(viewportId);
        if (!viewport_0 || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport_0)) {
            return;
        }
        try {
            const imageIndex_0 = viewport_0.getCurrentImageIdIndex();
            const numberOfSlices = getViewportSliceCount(viewportData, viewport_0);
            setImageSliceData({
                imageIndex: imageIndex_0,
                numberOfSlices
            });
        } catch (error) {
            console.warn(error);
        }
    }, [
        viewportId,
        viewportData
    ]);
    (0,react.useEffect)(()=>{
        if (!viewportData) {
            return;
        }
        const eventId = getSliceEventName(viewportData);
        const updateIndex = (event)=>{
            const viewport_1 = cornerstoneViewportService.getCornerstoneViewport(viewportId);
            if (!viewport_1 || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport_1)) {
                return;
            }
            const { imageIndex: imageIndex_1, newImageIdIndex = imageIndex_1, imageIdIndex } = event.detail;
            const numberOfSlices_0 = viewport_1.getNumberOfSlices(); // find the index of imageId in the imageIds
            setImageSliceData({
                imageIndex: newImageIdIndex ?? imageIdIndex,
                numberOfSlices: numberOfSlices_0
            });
        };
        element.addEventListener(eventId, updateIndex);
        return ()=>{
            element.removeEventListener(eventId, updateIndex);
        };
    }, [
        viewportData,
        element
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ImageScrollbar, {
        onChange: (evt)=>onImageScrollbarChange(evt, viewportId),
        max: imageSliceData.numberOfSlices ? imageSliceData.numberOfSlices - 1 : 0,
        height: scrollbarHeight,
        value: imageSliceData.imageIndex || 0
    });
}
/* export default */ var ViewportImageScrollbar = (CornerstoneImageScrollbar);

// EXTERNAL MODULE: ../../extensions/cornerstone/src/services/ViewportService/adapter/index.ts + 3 modules
var ViewportService_adapter = __webpack_require__(25758);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportSliceProgressScrollbar/helpers.ts


function getImageIndexFromEvent(event) {
    const { imageIndex, newImageIdIndex = imageIndex, imageIdIndex } = event.detail;
    return newImageIdIndex ?? imageIdIndex;
}
function getViewportImageIds(viewportData) {
    if (!viewportData?.data?.length) {
        return [];
    }
    const firstData = viewportData.data[0];
    const volumeImageIds = firstData.volume?.imageIds;
    const datumImageIds = firstData.imageIds;
    return volumeImageIds || datumImageIds || [];
}
function isProgressFullMode(viewportData, viewport) {
    if (!viewportData || !viewport || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport)) {
        return false;
    } // A stack renders the full progress UI; an acquisition-plane volume is the
    // volume-mode equivalent. The adapter classifies both lanes (legacy by
    // viewport type / isInAcquisitionPlane; native by content mode + view-state
    // orientation, since PLANAR_NEXT collapses the runtime type).
    const adapter = (0,ViewportService_adapter/* .getViewportAdapter */.qU)(viewport);
    const shape = adapter.getShape();
    if (shape === 'stack') {
        return true;
    }
    if (shape === 'volume') {
        return adapter.isInAcquisitionPlane();
    }
    return false;
}
function getImageIdFromCacheEvent(event) {
    const detail = event?.detail;
    return detail?.imageId || detail?.image?.imageId || detail?.cachedImage?.imageId;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportSliceProgressScrollbar/hooks.ts
// React Compiler opt-out: these hooks read and mutate external cornerstone3D
// state (the image cache, the enabled element) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling them silently drops updates.
'use no memo';






function useProgressScrollbarMode({ viewportData, viewportId, element, cornerstoneViewportService }) {
    const [isFullMode, setIsFullMode] = (0,react.useState)(false);
    const lastViewPlaneNormalRef = (0,react.useRef)(null); /**
   * Tracks whether this viewport should render full progress UI (stack or acquisition-plane
   * orthographic volume) versus minimal UI. We compute once on setup and recompute on each
   * CAMERA_MODIFIED event so stack->MPR transitions and acquisition-plane changes are reflected
   * immediately.
   */ 
    (0,react.useEffect)(()=>{
        if (!viewportData) {
            return;
        }
        const updateMode = ()=>{
            const viewport = cornerstoneViewportService.getCornerstoneViewport(viewportId);
            const viewportImageData = viewport?.getImageData?.();
            const nextViewPlaneNormal = viewport?.getCamera?.()?.viewPlaneNormal; // Do not update the lastViewPlaneNormalRef until we have a valid viewportImageData.
            // Without viewportImageData, the viewport is not fully initialized and the isAcquisitionPlane
            // check will not be accurate.
            if (viewportImageData && nextViewPlaneNormal) {
                lastViewPlaneNormalRef.current = [
                    ...nextViewPlaneNormal
                ];
            }
            const nextMode = isProgressFullMode(viewportData, viewport);
            setIsFullMode((prevMode)=>prevMode === nextMode ? prevMode : nextMode);
        };
        updateMode();
        const onCameraModified = ()=>{
            const viewport_0 = cornerstoneViewportService.getCornerstoneViewport(viewportId);
            const nextViewPlaneNormal_0 = viewport_0?.getCamera?.()?.viewPlaneNormal;
            const previousViewPlaneNormal = lastViewPlaneNormalRef.current; // Ignore camera updates that keep the same orientation (pan/zoom/scroll).
            if (nextViewPlaneNormal_0 && previousViewPlaneNormal) {
                if (esm.utilities.isEqual(nextViewPlaneNormal_0, previousViewPlaneNormal)) {
                    return;
                }
            }
            updateMode();
        };
        element.addEventListener(esm.Enums.Events.CAMERA_MODIFIED, onCameraModified);
        return ()=>{
            element.removeEventListener(esm.Enums.Events.CAMERA_MODIFIED, onCameraModified);
        };
    }, [
        viewportData,
        viewportId,
        cornerstoneViewportService,
        element
    ]);
    return isFullMode;
}
function useViewportSliceSync({ viewportData, viewportId, element, cornerstoneViewportService, setImageSliceData }) {
    (0,react.useEffect)(()=>{
        if (!viewportData) {
            return;
        } // Last values we pushed, so re-seeding on camera changes does not churn React
        // state on pure pan/zoom (which keep the slice geometry unchanged).
        const lastSlice = {
            imageIndex: -1,
            numberOfSlices: -1
        };
        const pushSliceData = (imageIndex, numberOfSlices)=>{
            if (imageIndex === lastSlice.imageIndex && numberOfSlices === lastSlice.numberOfSlices) {
                return;
            }
            lastSlice.imageIndex = imageIndex;
            lastSlice.numberOfSlices = numberOfSlices;
            setImageSliceData({
                imageIndex,
                numberOfSlices
            });
        }; // Seeds the shared slice state from the live viewport. Re-run on the initial
        // effect and on camera/orientation changes (below).
        const syncFromViewport = ()=>{
            const viewport = cornerstoneViewportService.getCornerstoneViewport(viewportId);
            if (!viewport || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport)) {
                return;
            }
            try {
                const currentImageIndex = viewport.getCurrentImageIdIndex();
                const currentNumberOfSlices = getViewportSliceCount(viewportData, viewport);
                pushSliceData(currentImageIndex, currentNumberOfSlices);
            } catch (error) {
                console.warn(error);
            }
        };
        syncFromViewport(); // A post-mount camera carry (e.g. the layout-selector MPR protocol restoring
        // the prior stack slice onto the freshly-mounted volume viewport) moves the
        // camera and fires its slice events synchronously during the mount — before
        // these listeners attach and around the initial seed above — so the scrollbar
        // can latch the mount-time index instead of the carried slice. Re-seed once on
        // the next frame, after the mount+carry settles; pushSliceData makes it a
        // no-op when nothing changed (no churn/flicker).
        const reseedRaf = requestAnimationFrame(syncFromViewport);
        const eventId = getSliceEventName(viewportData);
        const updateIndex = (event)=>{
            const viewport_0 = cornerstoneViewportService.getCornerstoneViewport(viewportId);
            if (!viewport_0 || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport_0)) {
                return;
            }
            const nextImageIndex = getImageIndexFromEvent(event);
            if (nextImageIndex == null) {
                return;
            }
            const nextNumberOfSlices = viewport_0.getNumberOfSlices();
            pushSliceData(nextImageIndex, nextNumberOfSlices);
        };
        element.addEventListener(eventId, updateIndex); // Native ("next") viewports keep the same viewportData across a stack->volume
        // transition or an orientation change, so this effect does not re-run and the
        // slice-navigation event above may not fire until the first scroll, leaving the
        // scrollbar unseeded (or stale, with a now-wrong slice count). CAMERA_MODIFIED
        // fires on those orientation/geometry changes, so re-seed from the viewport
        // then; the pushSliceData guard makes pan/zoom (same geometry) a no-op.
        element.addEventListener(esm.Enums.Events.CAMERA_MODIFIED, syncFromViewport);
        return ()=>{
            cancelAnimationFrame(reseedRaf);
            element.removeEventListener(eventId, updateIndex);
            element.removeEventListener(esm.Enums.Events.CAMERA_MODIFIED, syncFromViewport);
        };
    }, [
        viewportData,
        element,
        viewportId,
        cornerstoneViewportService,
        setImageSliceData
    ]);
}
function useLoadedSliceBytes({ isFullMode, numberOfSlices, viewportData, imageIds, imageIdToIndex, loadedBatchIntervalMs }) {
    const loadedState = (0,ui_next_src.useByteArray)(numberOfSlices || 0, loadedBatchIntervalMs);
    const { resetWith: resetLoaded, setByte: setLoadedByte, clearByte: clearLoadedByte } = loadedState; /**
   * Keeps the loaded byte array in sync with Cornerstone cache: seed from cache whenever stack /
   * mode / slice count changes, then subscribe so cache add/remove updates stay incremental.
   * Seeding runs immediately before registering listeners in the same effect.
   */ 
    (0,react.useEffect)(()=>{
        if (isFullMode && numberOfSlices) {
            resetLoaded((bytes)=>{
                for(let i = 0; i < bytes.length; i++){
                    const imageId = imageIds[i];
                    if (imageId && esm.cache.isLoaded(imageId)) {
                        bytes[i] = 1;
                    }
                }
            });
        }
        if (!isFullMode || !viewportData) {
            return;
        }
        const markLoaded = (event)=>{
            const imageId_0 = getImageIdFromCacheEvent(event);
            if (!imageId_0) {
                return;
            }
            const index = imageIdToIndex.get(imageId_0);
            if (index !== undefined) {
                setLoadedByte(index);
            }
        };
        const markRemoved = (event_0)=>{
            const imageId_1 = getImageIdFromCacheEvent(event_0);
            if (!imageId_1) {
                return;
            }
            const index_0 = imageIdToIndex.get(imageId_1);
            if (index_0 !== undefined) {
                clearLoadedByte(index_0);
            }
        };
        esm.eventTarget.addEventListener(esm.Enums.Events.IMAGE_CACHE_IMAGE_ADDED, markLoaded);
        esm.eventTarget.addEventListener(esm.Enums.Events.IMAGE_CACHE_IMAGE_REMOVED, markRemoved);
        return ()=>{
            esm.eventTarget.removeEventListener(esm.Enums.Events.IMAGE_CACHE_IMAGE_ADDED, markLoaded);
            esm.eventTarget.removeEventListener(esm.Enums.Events.IMAGE_CACHE_IMAGE_REMOVED, markRemoved);
        };
    }, [
        imageIds,
        isFullMode,
        numberOfSlices,
        viewportData,
        imageIdToIndex,
        resetLoaded,
        setLoadedByte,
        clearLoadedByte
    ]);
    return loadedState;
}
function useViewedSliceBytes({ isFullMode, numberOfSlices, imageIndex, imageIds, imageIdToIndex, viewedDwellMs, viewedDataService }) {
    const viewedState = (0,ui_next_src.useByteArray)(numberOfSlices || 0);
    const { resetWith: resetViewed, setByte: setViewedByte } = viewedState; /**
   * Keeps the viewed byte array in sync with the global viewed-data store: seed from the store
   * whenever stack / mode / slice count changes, then subscribe so `markDataViewed` updates stay
   * incremental. Seeding runs immediately before registering the listener in the same effect.
   */ 
    (0,react.useEffect)(()=>{
        if (isFullMode && numberOfSlices) {
            resetViewed((bytes)=>{
                for(let i = 0; i < bytes.length; i++){
                    const imageId = imageIds[i];
                    if (imageId && viewedDataService?.isDataViewed(imageId)) {
                        bytes[i] = 1;
                    }
                }
            });
        }
        if (!viewedDataService) {
            return;
        }
        const subscription = viewedDataService.subscribeViewedDataChanges(({ viewedDataId, viewedDataCleared })=>{
            if (!isFullMode || !numberOfSlices) {
                return;
            }
            if (viewedDataCleared) {
                resetViewed((bytes_0)=>{
                    bytes_0.fill(0);
                });
                return;
            }
            const index = imageIdToIndex.get(viewedDataId);
            if (index !== undefined) {
                setViewedByte(index);
            }
        });
        return ()=>{
            subscription.unsubscribe();
        };
    }, [
        imageIds,
        isFullMode,
        numberOfSlices,
        imageIdToIndex,
        resetViewed,
        setViewedByte,
        viewedDataService
    ]); /**
   * Marks slices as viewed in full mode. With `viewedDwellMs === 0`, marking is immediate on
   * index change; otherwise a dwell timer is used and cleaned up on subsequent changes/unmount.
   */ 
    (0,react.useEffect)(()=>{
        if (!isFullMode || !numberOfSlices) {
            return;
        }
        const markViewed = (targetIndex)=>{
            setViewedByte(targetIndex);
            const imageId_0 = imageIds[targetIndex];
            if (imageId_0) {
                viewedDataService?.markDataViewed(imageId_0);
            }
        };
        if (viewedDwellMs === 0) {
            markViewed(imageIndex || 0);
            return;
        }
        const timerId = window.setTimeout(()=>{
            markViewed(imageIndex || 0);
        }, viewedDwellMs);
        return ()=>{
            window.clearTimeout(timerId);
        };
    }, [
        isFullMode,
        numberOfSlices,
        imageIndex,
        imageIds,
        setViewedByte,
        viewedDwellMs,
        viewedDataService
    ]);
    return viewedState;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportSliceProgressScrollbar/ViewportSliceProgressScrollbar.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';







function ViewportSliceProgressScrollbar({ viewportData, viewportId, element, imageSliceData, setImageSliceData, servicesManager }) {
    const { cineService, cornerstoneViewportService, customizationService, viewedDataService } = servicesManager.services;
    const showLoadedEndpoints = customizationService.getCustomization('viewportScrollbar.showLoadedEndpoints') !== false;
    const showLoadedFill = customizationService.getCustomization('viewportScrollbar.showLoadedFill') !== false;
    const showViewedFill = customizationService.getCustomization('viewportScrollbar.showViewedFill') !== false;
    const showLoadingPattern = customizationService.getCustomization('viewportScrollbar.showLoadingPattern') !== false;
    const viewedDwellMsRaw = customizationService.getCustomization('viewportScrollbar.viewedDwellMs');
    const loadedBatchIntervalMsRaw = customizationService.getCustomization('viewportScrollbar.loadedBatchIntervalMs');
    const viewedDwellMs = typeof viewedDwellMsRaw === 'number' && viewedDwellMsRaw >= 0 ? viewedDwellMsRaw : 0;
    const loadedBatchIntervalMs = typeof loadedBatchIntervalMsRaw === 'number' && loadedBatchIntervalMsRaw >= 0 ? loadedBatchIntervalMsRaw : 200;
    const { numberOfSlices, imageIndex } = imageSliceData; // Manual memoization is load-bearing here: this component is excluded from
    // the React Compiler (see rsbuild.config.ts / babel.config.js), and the
    // byte-array hooks below list these in their effect deps — fresh identities
    // every render re-run the seeding effects, whose publish re-renders this
    // component in an infinite setState loop.
    const { imageIds, imageIdToIndex } = (0,react.useMemo)(()=>{
        const ids = getViewportImageIds(viewportData);
        const idToIndex = new Map();
        for(let i = 0; i < ids.length; i++){
            const imageId = ids[i];
            if (imageId) {
                idToIndex.set(imageId, i);
            }
        }
        return {
            imageIds: ids,
            imageIdToIndex: idToIndex
        };
    }, [
        viewportData
    ]);
    const isFullMode = useProgressScrollbarMode({
        viewportData,
        viewportId,
        element,
        cornerstoneViewportService
    });
    useViewportSliceSync({
        viewportData,
        viewportId,
        element,
        cornerstoneViewportService,
        setImageSliceData
    });
    const { bytes: loadedBytes, isFull: isFullyLoaded } = useLoadedSliceBytes({
        isFullMode,
        numberOfSlices,
        viewportData,
        imageIds,
        imageIdToIndex,
        loadedBatchIntervalMs
    });
    const { bytes: viewedBytes } = useViewedSliceBytes({
        isFullMode,
        numberOfSlices,
        imageIndex,
        imageIds,
        imageIdToIndex,
        viewedDwellMs,
        viewedDataService
    });
    const onScrollbarValueChange = (targetImageIndex)=>{
        const viewport = cornerstoneViewportService.getCornerstoneViewport(viewportId);
        if (!viewport || (0,getLegacyViewportType/* .isVolume3DViewportType */.Ov)(viewport)) {
            return;
        }
        const { isCineEnabled } = cineService.getState();
        if (isCineEnabled) {
            cineService.stopClip(element, {
                viewportId
            });
            cineService.setCine({
                id: viewportId,
                frameRate: undefined,
                isPlaying: false
            });
        }
        esm.utilities.jumpToSlice(viewport.element, {
            imageIndex: targetImageIndex,
            debounceLoading: true
        });
    };
    const isLoading = isFullMode && showLoadingPattern ? !isFullyLoaded : false;
    if (!numberOfSlices || numberOfSlices <= 1) {
        return null;
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        style: {
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            padding: '8px 5px',
            zIndex: 10
        },
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            style: {
                position: 'relative',
                height: '100%',
                width: '11px'
            },
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.SmartScrollbar, {
                className: "absolute inset-0",
                value: imageIndex || 0,
                total: numberOfSlices,
                onValueChange: onScrollbarValueChange,
                isLoading: isLoading,
                enableKeyboardNavigation: false,
                "aria-label": "Image navigation scrollbar",
                indicator: customizationService.getCustomization('viewportScrollbar.indicator'),
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.SmartScrollbarTrack, {
                        children: [
                            isFullMode && showLoadedFill && /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SmartScrollbarFill, {
                                marked: loadedBytes,
                                className: "bg-neutral/25",
                                loadingClassName: "bg-neutral/50"
                            }),
                            isFullMode && showViewedFill && /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SmartScrollbarFill, {
                                marked: viewedBytes,
                                className: "bg-primary/35",
                                loadingClassName: "bg-primary/35"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SmartScrollbarIndicator, {}),
                    isFullMode && showLoadedEndpoints && /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.SmartScrollbarEndpoints, {
                        marked: loadedBytes
                    })
                ]
            })
        })
    });
}
/* export default */ var ViewportSliceProgressScrollbar_ViewportSliceProgressScrollbar = (ViewportSliceProgressScrollbar);

// EXTERNAL MODULE: ../../node_modules/gl-matrix/esm/index.js
var gl_matrix_esm = __webpack_require__(50341);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var dist_esm = __webpack_require__(17819);
// EXTERNAL MODULE: ../../node_modules/moment/moment.js
var moment = __webpack_require__(99420);
var moment_default = /*#__PURE__*/__webpack_require__.n(moment);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/utils.ts


 /**
 * Checks if value is valid.
 *
 * @param {number} value
 * @returns {boolean} is valid.
 */ 
function isValidNumber(value) {
    return typeof value === 'number' && !isNaN(value);
} /**
 * Formats number precision.
 *
 * @param {number} number
 * @param {number} precision
 * @returns {number} formatted number.
 */ 
function formatNumberPrecision(number, precision = 0) {
    if (number !== null) {
        return parseFloat(number).toFixed(precision);
    }
} /**
 *    DICOM Time is stored as HHmmss.SSS, where:
 *      HH 24 hour time:
 *        m mm        0..59   Minutes
 *        s ss        0..59   Seconds
 *        S SS SSS    0..999  Fractional seconds
 *
 *        Goal: '24:12:12'
 *
 * @param {*} time
 * @param {string} strFormat
 * @returns {string} formatted name.
 */ 
function formatDICOMTime(time, strFormat = 'HH:mm:ss') {
    return moment_default()(time, 'HH:mm:ss').format(strFormat);
} /**
 * Gets compression type
 *
 * @param {number} imageId
 * @returns {string} compression type.
 */ 
function getCompression(imageId) {
    const generalImageModule = metaData.get('generalImageModule', imageId) || {};
    const { lossyImageCompression, lossyImageCompressionRatio, lossyImageCompressionMethod } = generalImageModule;
    if (lossyImageCompression === '01' && lossyImageCompressionRatio !== '') {
        const compressionMethod = lossyImageCompressionMethod || 'Lossy: ';
        const compressionRatio = formatNumberPrecision(lossyImageCompressionRatio, 2);
        return compressionMethod + compressionRatio + ' : 1';
    }
    return 'Lossless / Uncompressed';
}


// EXTERNAL MODULE: ../../extensions/cornerstone/src/utils/voiLUTFunction.ts
var voiLUTFunction = __webpack_require__(82238);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/CustomizableViewportOverlay.css
// extracted by css-extract-rspack-plugin

// EXTERNAL MODULE: ../../extensions/cornerstone/src/hooks/index.ts + 1 modules
var hooks = __webpack_require__(66340);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/CustomizableViewportOverlay.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';













const EPSILON = 1e-4;
const { formatPN, formatValue } = src.utils;
const OverlayItemComponents = {
    'ohif.overlayItem': OverlayItem,
    'ohif.overlayItem.windowLevel': VOIOverlayItem,
    'ohif.overlayItem.zoomLevel': ZoomOverlayItem,
    'ohif.overlayItem.instanceNumber': InstanceNumberOverlayItem
}; /**
 * Customizable Viewport Overlay
 */ 
function CustomizableViewportOverlay({ element, viewportData, imageSliceData, viewportId, servicesManager }) {
    const { cornerstoneViewportService, customizationService, toolGroupService, displaySetService } = servicesManager.services;
    const [scale, setScale] = (0,react.useState)(1);
    const [annotationState, setAnnotationState] = (0,react.useState)(0);
    const { isViewportBackgroundLight: isLight, windowLevel, VOILUTFunction, voiLUTSequenceApplied, activeDisplaySetInstanceUID } = (0,hooks/* .useViewportRendering */.eH)(viewportId);
    const voi = {
        ...windowLevel,
        VOILUTFunction,
        voiLUTSequenceApplied,
        displaySetInstanceUID: activeDisplaySetInstanceUID
    };
    const { imageIndex } = imageSliceData; // Historical usage defined the overlays as separate items due to lack of
    // append functionality.  This code enables the historical usage, but
    // the recommended functionality is to append to the default values in
    // cornerstoneOverlay rather than defining individual items.
    const topLeftCustomization = customizationService.getCustomization('viewportOverlay.topLeft');
    const topRightCustomization = customizationService.getCustomization('viewportOverlay.topRight');
    const bottomLeftCustomization = customizationService.getCustomization('viewportOverlay.bottomLeft');
    const bottomRightCustomization = customizationService.getCustomization('viewportOverlay.bottomRight');
    const instanceNumber = (0,react.useMemo)(()=>viewportData ? getInstanceNumber(viewportData, viewportId, imageIndex, cornerstoneViewportService) : null, [
        viewportData,
        viewportId,
        imageIndex,
        cornerstoneViewportService
    ]);
    const displaySetProps = (0,react.useMemo)(()=>{
        const displaySets = getDisplaySets(viewportData, displaySetService);
        if (!displaySets) {
            return null;
        }
        const [displaySet] = displaySets;
        const { instances, instance: referenceInstance } = displaySet;
        return {
            displaySets,
            displaySet,
            instance: instances?.[imageIndex],
            instances,
            referenceInstance
        };
    }, [
        viewportData,
        viewportId,
        instanceNumber,
        cornerstoneViewportService
    ]);
    const annotationModified = (0,react.useCallback)((evt)=>{
        if (evt.detail.annotation.metadata.toolName === dist_esm.UltrasoundPleuraBLineTool.toolName) {
            setAnnotationState((prevState)=>prevState + 1);
        }
    }, []);
    (0,react.useEffect)(()=>{
        esm.eventTarget.addEventListener(dist_esm.Enums.Events.ANNOTATION_MODIFIED, annotationModified);
        return ()=>{
            esm.eventTarget.removeEventListener(dist_esm.Enums.Events.ANNOTATION_MODIFIED, annotationModified);
        };
    }, [
        annotationModified
    ]); /**
   * Updating the scale when the viewport changes its zoom
   */ 
    (0,react.useEffect)(()=>{
        const updateScale = (eventDetail)=>{
            const { previousCamera, camera } = eventDetail.detail;
            if (previousCamera.parallelScale !== camera.parallelScale || previousCamera.scale !== camera.scale) {
                const viewport = cornerstoneViewportService.getCornerstoneViewport(viewportId);
                if (!viewport) {
                    return;
                }
                const scale_0 = viewport.getZoom();
                setScale(scale_0);
            }
        };
        element.addEventListener(esm.Enums.Events.CAMERA_MODIFIED, updateScale);
        return ()=>{
            element.removeEventListener(esm.Enums.Events.CAMERA_MODIFIED, updateScale);
        };
    }, [
        viewportId,
        viewportData,
        cornerstoneViewportService,
        element
    ]);
    const _renderOverlayItem = (0,react.useCallback)((item, props)=>{
        const overlayItemProps = {
            ...props,
            element,
            viewportData,
            imageSliceData,
            viewportId,
            servicesManager,
            customization: item,
            isLight,
            formatters: {
                formatPN,
                formatDate: ui_next_src.formatDICOMDate,
                formatTime: formatDICOMTime,
                formatNumberPrecision: formatNumberPrecision
            }
        };
        if (!item) {
            return null;
        }
        const { inheritsFrom } = item;
        const OverlayItemComponent = OverlayItemComponents[inheritsFrom];
        if (OverlayItemComponent) {
            return /*#__PURE__*/ (0,jsx_runtime.jsx)(OverlayItemComponent, {
                ...overlayItemProps
            });
        } else {
            const renderItem = customizationService.transform(item);
            if (renderItem && typeof renderItem === 'object' && 'contentF' in renderItem && typeof renderItem.contentF === 'function') {
                return renderItem.contentF(overlayItemProps);
            }
        }
    }, [
        element,
        viewportData,
        imageSliceData,
        viewportId,
        servicesManager,
        customizationService,
        displaySetProps,
        voi,
        scale,
        instanceNumber,
        annotationState,
        isLight
    ]);
    const getContent = (0,react.useCallback)((customization, keyPrefix)=>{
        const props_0 = {
            ...displaySetProps,
            formatters: {
                formatDate: ui_next_src.formatDICOMDate
            },
            voi,
            scale,
            instanceNumber,
            viewportId,
            toolGroupService,
            isLight
        };
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: customization.map((item_0, index)=>/*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    children: (!item_0?.condition || item_0.condition(props_0)) && _renderOverlayItem(item_0, props_0) || null
                }, `${keyPrefix}_${index}`))
        });
    }, [
        _renderOverlayItem
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportOverlay, {
        topLeft: getContent(topLeftCustomization, 'topLeftOverlayItem'),
        topRight: getContent(topRightCustomization, 'topRightOverlayItem'),
        bottomLeft: getContent(bottomLeftCustomization, 'bottomLeftOverlayItem'),
        bottomRight: getContent(bottomRightCustomization, 'bottomRightOverlayItem'),
        color: isLight ? 'text-neutral-dark' : 'text-neutral-light',
        shadowClass: isLight ? 'shadow-light' : 'shadow-dark'
    });
} /**
 * Gets an array of display sets for the given viewport, based on the viewport data.
 * Returns null if none found.
 */ 
function getDisplaySets(viewportData, displaySetService) {
    if (!viewportData?.data?.length) {
        return null;
    }
    const displaySets = viewportData.data.map((datum)=>displaySetService.getDisplaySetByUID(datum.displaySetInstanceUID)).filter((it)=>!!it);
    if (!displaySets.length) {
        return null;
    }
    return displaySets;
}
const getInstanceNumber = (viewportData, viewportId, imageIndex, cornerstoneViewportService)=>{
    let instanceNumber;
    switch(getViewportDataShapeType(viewportData)){
        case esm.Enums.ViewportType.STACK:
            instanceNumber = _getInstanceNumberFromStack(viewportData, imageIndex);
            break;
        case esm.Enums.ViewportType.ORTHOGRAPHIC:
            instanceNumber = _getInstanceNumberFromVolume(viewportData, viewportId, cornerstoneViewportService, imageIndex);
            break;
    }
    return instanceNumber ?? null;
};
function _getInstanceNumberFromStack(viewportData, imageIndex) {
    const imageIds = viewportData.data[0].imageIds;
    const imageId = imageIds[imageIndex];
    if (!imageId) {
        return;
    }
    const generalImageModule = esm.metaData.get('generalImageModule', imageId) || {};
    const { instanceNumber } = generalImageModule;
    const stackSize = imageIds.length;
    if (stackSize <= 1) {
        return;
    }
    return parseInt(instanceNumber);
} // Since volume viewports can be in any view direction, they can render
// a reconstructed image which don't have imageIds; therefore, no instance and instanceNumber
// Here we check if viewport is in the acquisition direction and if so, we get the instanceNumber
function _getInstanceNumberFromVolume(viewportData, viewportId, cornerstoneViewportService, imageIndex) {
    const volumes = viewportData.data;
    if (!volumes) {
        return;
    } // Todo: support fusion of acquisition plane which has instanceNumber
    const { volume } = volumes[0];
    if (!volume) {
        return;
    }
    const { direction, imageIds } = volume;
    const cornerstoneViewport = cornerstoneViewportService.getCornerstoneViewport(viewportId);
    if (!cornerstoneViewport) {
        return;
    }
    const viewPlaneNormal = (0,ViewportService_adapter/* .getViewportAdapter */.qU)(cornerstoneViewport).getViewPlaneNormal();
    if (!viewPlaneNormal) {
        return;
    } // checking if camera is looking at the acquisition plane (defined by the direction on the volume)
    const scanAxisNormal = direction.slice(6, 9); // check if viewPlaneNormal is parallel to scanAxisNormal
    const cross = gl_matrix_esm.vec3.cross(gl_matrix_esm.vec3.create(), viewPlaneNormal, scanAxisNormal);
    const isAcquisitionPlane = gl_matrix_esm.vec3.length(cross) < EPSILON;
    if (isAcquisitionPlane) {
        const imageId = imageIds[imageIndex];
        if (!imageId) {
            // range). Return undefined so the overlay falls back to the slice count
            // instead of rendering an empty object as "[object Object]".
            return;
        }
        const { instanceNumber } = esm.metaData.get('generalImageModule', imageId) || {};
        return parseInt(instanceNumber);
    }
}
function OverlayItem(props) {
    const { instance, customization = {} } = props;
    const { color, attribute, title, label, background } = customization;
    const value = customization.contentF?.(props, customization) ?? instance?.[attribute];
    const displayValue = formatValue(value);
    if (displayValue === null || displayValue === '') {
        return null;
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "overlay-item flex flex-row",
        style: {
            color,
            background
        },
        title: title,
        children: [
            label ? /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-1 shrink-0",
                children: label
            }) : null,
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "ml-0 shrink-0",
                children: displayValue
            })
        ]
    });
} /**
 * Window Level / Center Overlay item
 * //
 */ 
function VOIOverlayItem({ voi, customization, viewportData }) {
    const { windowWidth, windowCenter, VOILUTFunction, voiLUTSequenceApplied, displaySetInstanceUID } = voi;
    const { title } = customization;
    if (typeof windowCenter !== 'number' || typeof windowWidth !== 'number') {
        return null;
    }
    const label = (0,voiLUTFunction/* .getVOILUTLabel */.S5)(VOILUTFunction, voiLUTSequenceApplied);
    const step = voiLUTSequenceApplied ? undefined : (0,voiLUTFunction/* .getVOIStep */.jX)(viewportData?.data, displaySetInstanceUID);
    const { width, center } = (0,voiLUTFunction/* .formatWindowLevel */.ob)(windowWidth, windowCenter, step);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "overlay-item flex flex-row",
        style: {
            color: customization?.color
        },
        title: title,
        children: [
            label ? /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-1 shrink-0 opacity-[0.70]",
                children: label
            }) : null,
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-0.5 shrink-0 opacity-[0.70]",
                children: "W:"
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-2.5 shrink-0",
                children: width
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-0.5 shrink-0 opacity-[0.70]",
                children: "L:"
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "shrink-0",
                children: center
            })
        ]
    });
} /**
 * Zoom Level Overlay item
 */ 
function ZoomOverlayItem({ scale, customization }) {
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "overlay-item flex flex-row",
        style: {
            color: customization && customization.color || undefined
        },
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "mr-0.5 shrink-0 opacity-[0.70]",
                children: "Zoom:"
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("span", {
                children: [
                    scale.toFixed(2),
                    "x"
                ]
            })
        ]
    });
} /**
 * Instance Number Overlay Item
 */ 
function InstanceNumberOverlayItem({ instanceNumber, imageSliceData, customization }) {
    const { imageIndex, numberOfSlices } = imageSliceData;
    const { title } = customization;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "overlay-item flex flex-row",
        style: {
            color: customization && customization.color || undefined
        },
        title: title,
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
            children: instanceNumber !== undefined && instanceNumber !== null ? /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                        className: "mr-0.5 shrink-0 opacity-[0.70]",
                        children: "I:"
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                        children: `${instanceNumber} (${imageIndex + 1}/${numberOfSlices})`
                    })
                ]
            }) : `${imageIndex + 1}/${numberOfSlices}`
        })
    });
}
/* export default */ var Overlays_CustomizableViewportOverlay = (CustomizableViewportOverlay);


// EXTERNAL MODULE: ../../node_modules/classnames/index.js
var classnames = __webpack_require__(75754);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportOrientationMarkers.css
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportOrientationMarkers.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates - this component kept its
// pre-transform letters after rotate/flip/reset even though the camera changed.
'use no memo';









const { getOrientationStringLPS, invertOrientationStringLPS } = dist_esm.utilities.orientation;
function ViewportOrientationMarkers({ element, viewportData, imageSliceData, viewportId, servicesManager, orientationMarkers = [
    'top',
    'left'
] }) {
    const [cameraModifiedTime, setCameraModifiedTime] = (0,react.useState)(0);
    const { isViewportBackgroundLight: isLight } = (0,hooks/* .useViewportRendering */.eH)(viewportId);
    const { cornerstoneViewportService } = servicesManager.services;
    (0,react.useEffect)(()=>{
        const cameraModifiedListener = ()=>setCameraModifiedTime(Date.now());
        element.addEventListener(esm.Enums.Events.CAMERA_MODIFIED, cameraModifiedListener);
        return ()=>{
            element.removeEventListener(esm.Enums.Events.CAMERA_MODIFIED, cameraModifiedListener);
        };
    }, [
        element
    ]);
    const markers_0 = (0,react.useMemo)(()=>{
        if (!viewportData || cameraModifiedTime === 0) {
            return '';
        }
        if (!element || !(0,esm.getEnabledElement)(element)) {
            console.log(`ViewportOrientationMarkers :: Viewport element not enabled (${viewportId})`);
            return '';
        }
        const ohifViewport = cornerstoneViewportService.getViewportInfo(viewportId);
        if (!ohifViewport) {
            console.log(`ViewportOrientationMarkers :: No viewport (${viewportId})`);
            return '';
        } // Use the persisted data shape, not viewportType: a native stack reports
        // PLANAR_NEXT, which would skip this synthetic-IOP default-cosine guard.
        if (getViewportDataShapeType(viewportData) === esm.Enums.ViewportType.STACK) {
            const imageIndex = imageSliceData.imageIndex;
            const imageId = viewportData.data[0].imageIds?.[imageIndex]; // Workaround for below TODO stub
            if (!imageId) {
                return false;
            }
            const { isDefaultValueSetForRowCosine, isDefaultValueSetForColumnCosine } = esm.metaData.get('imagePlaneModule', imageId) || {};
            if (isDefaultValueSetForColumnCosine || isDefaultValueSetForRowCosine) {
                return '';
            }
        }
        const { viewport } = (0,esm.getEnabledElement)(element);
        const p00 = viewport.canvasToWorld([
            0,
            0
        ]);
        const p10 = viewport.canvasToWorld([
            1,
            0
        ]);
        const p01 = viewport.canvasToWorld([
            0,
            1
        ]); // WSIViewport returns undefined until the slide metadata loads.
        if (!p00 || !p10 || !p01) {
            return '';
        }
        const rowCosines = gl_matrix_esm.vec3.sub(gl_matrix_esm.vec3.create(), p10, p00);
        const columnCosines = gl_matrix_esm.vec3.sub(gl_matrix_esm.vec3.create(), p01, p00);
        gl_matrix_esm.vec3.normalize(rowCosines, rowCosines);
        gl_matrix_esm.vec3.normalize(columnCosines, columnCosines);
        const markers = _getOrientationMarkers(rowCosines, columnCosines);
        return orientationMarkers.map((m, index)=>/*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: classnames_default()('overlay-text', `${m}-mid orientation-marker`, isLight ? 'text-neutral-dark/70' : 'text-neutral-light/70', isLight ? 'shadow-light' : 'shadow-dark', 'text-base', 'leading-5'),
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "orientation-marker-value",
                    children: markers[m]
                })
            }, `${m}-mid orientation-marker`));
    }, [
        viewportData,
        imageSliceData,
        cameraModifiedTime,
        orientationMarkers,
        element,
        isLight
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "ViewportOrientationMarkers select-none",
        children: markers_0
    });
} /**
 *
 * Computes the orientation labels on a Cornerstone-enabled Viewport element
 * when the viewport settings change (e.g. when a horizontal flip or a rotation occurs)
 *
 * @param {*} rowCosines
 * @param {*} columnCosines
 */ 
function _getOrientationMarkers(rowCosines, columnCosines) {
    const rowString = getOrientationStringLPS(rowCosines);
    const columnString = getOrientationStringLPS(columnCosines);
    const oppositeRowString = invertOrientationStringLPS(rowString);
    const oppositeColumnString = invertOrientationStringLPS(columnString);
    const markers = {
        top: oppositeColumnString,
        left: oppositeRowString,
        right: rowString,
        bottom: columnString
    };
    return markers;
}
/* export default */ var Overlays_ViewportOrientationMarkers = (ViewportOrientationMarkers);

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/ViewportImageSliceLoadingIndicator.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';



function ViewportImageSliceLoadingIndicator({ viewportData, element }) {
    const [loading, setLoading] = (0,react.useState)(false);
    const [error, setError] = (0,react.useState)(false);
    const loadIndicatorRef = (0,react.useRef)(null);
    const imageIdToBeLoaded = (0,react.useRef)(null);
    const setLoadingState = (evt)=>{
        clearTimeout(loadIndicatorRef.current);
        loadIndicatorRef.current = setTimeout(()=>{
            setLoading(true);
        }, 50);
    };
    const setFinishLoadingState = (evt_0)=>{
        clearTimeout(loadIndicatorRef.current);
        setLoading(false);
    };
    const setErrorState = (evt_1)=>{
        clearTimeout(loadIndicatorRef.current);
        if (imageIdToBeLoaded.current === evt_1.detail.imageId) {
            setError(evt_1.detail.error);
            imageIdToBeLoaded.current = null;
        }
    };
    (0,react.useEffect)(()=>{
        element.addEventListener(esm.Enums.Events.STACK_VIEWPORT_SCROLL, setLoadingState);
        element.addEventListener(esm.Enums.Events.IMAGE_LOAD_ERROR, setErrorState);
        element.addEventListener(esm.Enums.Events.STACK_NEW_IMAGE, setFinishLoadingState);
        return ()=>{
            element.removeEventListener(esm.Enums.Events.STACK_VIEWPORT_SCROLL, setLoadingState);
            element.removeEventListener(esm.Enums.Events.STACK_NEW_IMAGE, setFinishLoadingState);
            element.removeEventListener(esm.Enums.Events.IMAGE_LOAD_ERROR, setErrorState);
        };
    }, [
        element,
        viewportData
    ]);
    if (error) {
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "absolute top-0 left-0 h-full w-full bg-black opacity-50",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "transparent flex h-full w-full items-center justify-center",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("p", {
                        className: "text-highlight text-xl font-light",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("h4", {
                                children: "Error Loading Image"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                                children: "An error has occurred."
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                                children: error
                            })
                        ]
                    })
                })
            })
        });
    }
    if (loading) {
        return(// interacting with the mouse, since scrolling should propagate to the viewport underneath
        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "pointer-events-none absolute top-0 left-0 h-full w-full bg-black opacity-50",
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "transparent flex h-full w-full items-center justify-center",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                    className: "text-highlight text-xl font-light",
                    children: "Loading..."
                })
            })
        }));
    }
    return null;
}
/* export default */ var Overlays_ViewportImageSliceLoadingIndicator = (ViewportImageSliceLoadingIndicator);

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/Overlays/CornerstoneOverlays.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';







function CornerstoneOverlays(props) {
    const { viewportId, element, scrollbarHeight, servicesManager } = props;
    const { cornerstoneViewportService, customizationService } = servicesManager.services;
    const [imageSliceData, setImageSliceData] = (0,react.useState)({
        imageIndex: 0,
        numberOfSlices: 0
    });
    const [viewportData, setViewportData] = (0,react.useState)(null);
    (0,react.useEffect)(()=>{
        const { unsubscribe } = cornerstoneViewportService.subscribe(cornerstoneViewportService.EVENTS.VIEWPORT_DATA_CHANGED, (props_0)=>{
            if (props_0.viewportId !== viewportId) {
                return;
            }
            setViewportData(props_0.viewportData);
        });
        return ()=>{
            unsubscribe();
        };
    }, [
        viewportId
    ]);
    if (!element) {
        return null;
    }
    if (viewportData) {
        const viewportInfo = cornerstoneViewportService.getViewportInfo(viewportId);
        if (viewportInfo?.viewportOptions?.customViewportProps?.hideOverlays) {
            return null;
        }
    }
    const viewportScrollbarVariant = customizationService.getCustomization('viewportScrollbar.variant');
    const useProgressScrollbar = viewportScrollbarVariant !== 'legacy';
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "noselect",
        children: [
            useProgressScrollbar ? /*#__PURE__*/ (0,jsx_runtime.jsx)(ViewportSliceProgressScrollbar_ViewportSliceProgressScrollbar, {
                viewportId: viewportId,
                viewportData: viewportData,
                element: element,
                imageSliceData: imageSliceData,
                setImageSliceData: setImageSliceData,
                servicesManager: servicesManager
            }) : /*#__PURE__*/ (0,jsx_runtime.jsx)(ViewportImageScrollbar, {
                viewportId: viewportId,
                viewportData: viewportData,
                element: element,
                imageSliceData: imageSliceData,
                setImageSliceData: setImageSliceData,
                scrollbarHeight: scrollbarHeight,
                servicesManager: servicesManager
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(Overlays_CustomizableViewportOverlay, {
                imageSliceData: imageSliceData,
                viewportData: viewportData,
                viewportId: viewportId,
                servicesManager: servicesManager,
                element: element
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(Overlays_ViewportImageSliceLoadingIndicator, {
                viewportData: viewportData,
                element: element
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(Overlays_ViewportOrientationMarkers, {
                imageSliceData: imageSliceData,
                element: element,
                viewportData: viewportData,
                servicesManager: servicesManager,
                viewportId: viewportId
            })
        ]
    });
}
/* export default */ var Overlays_CornerstoneOverlays = (CornerstoneOverlays);

// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
// EXTERNAL MODULE: ./src/state/index.js + 1 modules
var src_state = __webpack_require__(10321);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/components/CinePlayer/CinePlayer.tsx






function WrappedCinePlayer({ enabledVPElement, viewportId, servicesManager }) {
    const { customizationService, displaySetService, viewportGridService } = servicesManager.services;
    const [{ isCineEnabled, cines }, cineService] = (0,ui_next_src.useCine)();
    const [newStackFrameRate, setNewStackFrameRate] = (0,react.useState)(24);
    const [dynamicInfo, setDynamicInfo] = (0,react.useState)(null);
    const [appConfig] = (0,src_state/* .useAppConfig */.r)();
    const isMountedRef = (0,react.useRef)(null);
    const cineHandler = ()=>{
        if (!cines?.[viewportId] || !enabledVPElement) {
            return;
        }
        const { isPlaying = false, frameRate = 24 } = cines[viewportId];
        const validFrameRate = Math.max(frameRate, 1);
        return isPlaying ? cineService.playClip(enabledVPElement, {
            framesPerSecond: validFrameRate,
            viewportId
        }) : cineService.stopClip(enabledVPElement);
    };
    const newDisplaySetHandler = (0,react.useCallback)(()=>{
        if (!enabledVPElement || !isCineEnabled) {
            return;
        }
        const { viewports } = viewportGridService.getState();
        const { displaySetInstanceUIDs } = viewports.get(viewportId);
        let frameRate_0 = 24;
        let isPlaying_0 = cines[viewportId]?.isPlaying || false;
        displaySetInstanceUIDs.forEach((displaySetInstanceUID)=>{
            const displaySet = displaySetService.getDisplaySetByUID(displaySetInstanceUID);
            if (displaySet.FrameRate) {
                // So a bit of math to get the actual frame rate.
                frameRate_0 = Math.round(1000 / displaySet.FrameRate);
                isPlaying_0 ||= !!appConfig.autoPlayCine;
            } // check if the displaySet is dynamic and set the dynamic info
            if (displaySet.isDynamicVolume) {
                const { dynamicVolumeInfo } = displaySet;
                const numDimensionGroups = dynamicVolumeInfo.timePoints.length;
                const label = dynamicVolumeInfo.splittingTag;
                const dimensionGroupNumber = dynamicVolumeInfo.dimensionGroupNumber || 1;
                setDynamicInfo({
                    volumeId: displaySet.displaySetInstanceUID,
                    dimensionGroupNumber,
                    numDimensionGroups,
                    label
                });
            } else {
                setDynamicInfo(null);
            }
        });
        if (isPlaying_0) {
            cineService.setIsCineEnabled(isPlaying_0);
        }
        cineService.setCine({
            id: viewportId,
            isPlaying: isPlaying_0,
            frameRate: frameRate_0
        });
        setNewStackFrameRate(frameRate_0);
    }, [
        displaySetService,
        viewportId,
        viewportGridService,
        cines,
        isCineEnabled,
        enabledVPElement
    ]);
    (0,react.useEffect)(()=>{
        isMountedRef.current = true;
        newDisplaySetHandler();
        return ()=>{
            isMountedRef.current = false;
        };
    }, [
        isCineEnabled,
        newDisplaySetHandler
    ]);
    (0,react.useEffect)(()=>{
        if (!isCineEnabled) {
            return;
        }
        cineHandler();
    }, [
        isCineEnabled,
        cineHandler,
        enabledVPElement
    ]); /**
   * Use effect for handling new display set
   */ 
    (0,react.useEffect)(()=>{
        if (!enabledVPElement) {
            return;
        }
        enabledVPElement.addEventListener(esm.Enums.Events.VIEWPORT_NEW_IMAGE_SET, newDisplaySetHandler); // this doesn't makes sense that we are listening to this event on viewport element
        enabledVPElement.addEventListener(esm.Enums.Events.VOLUME_VIEWPORT_NEW_VOLUME, newDisplaySetHandler);
        return ()=>{
            cineService.setCine({
                id: viewportId,
                isPlaying: false
            });
            enabledVPElement.removeEventListener(esm.Enums.Events.VIEWPORT_NEW_IMAGE_SET, newDisplaySetHandler);
            enabledVPElement.removeEventListener(esm.Enums.Events.VOLUME_VIEWPORT_NEW_VOLUME, newDisplaySetHandler);
        };
    }, [
        enabledVPElement,
        newDisplaySetHandler,
        viewportId
    ]);
    (0,react.useEffect)(()=>{
        if (!cines || !cines[viewportId] || !enabledVPElement || !isMountedRef.current) {
            return;
        }
        cineHandler();
        return ()=>{
            cineService.stopClip(enabledVPElement, {
                viewportId
            });
        };
    }, [
        cines,
        viewportId,
        cineService,
        enabledVPElement,
        cineHandler
    ]);
    if (!isCineEnabled) {
        return null;
    }
    const cine = cines[viewportId];
    const isPlaying_1 = cine?.isPlaying || false;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(RenderCinePlayer, {
        viewportId: viewportId,
        cineService: cineService,
        newStackFrameRate: newStackFrameRate,
        isPlaying: isPlaying_1,
        dynamicInfo: dynamicInfo,
        customizationService: customizationService
    });
}
function RenderCinePlayer(t0) {
    const $ = (0,compiler_runtime.c)(24);
    const { viewportId, cineService, newStackFrameRate, isPlaying, dynamicInfo: dynamicInfoProp, customizationService } = t0;
    let t1;
    if ($[0] !== customizationService) {
        t1 = customizationService.getCustomization("cinePlayer");
        $[0] = customizationService;
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const CinePlayerComponent = t1;
    const [dynamicInfo, setDynamicInfo] = (0,react.useState)(dynamicInfoProp);
    let t2;
    let t3;
    if ($[2] !== dynamicInfoProp) {
        t2 = ()=>{
            setDynamicInfo(dynamicInfoProp);
        };
        t3 = [
            dynamicInfoProp
        ];
        $[2] = dynamicInfoProp;
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    (0,react.useEffect)(t2, t3);
    let t4;
    let t5;
    if ($[5] !== dynamicInfo) {
        t4 = ()=>{
            if (!dynamicInfo) {
                return;
            }
            const handleDimensionGroupChange = (evt)=>{
                const { volumeId, dimensionGroupNumber, numDimensionGroups, splittingTag } = evt.detail;
                setDynamicInfo({
                    volumeId,
                    dimensionGroupNumber,
                    numDimensionGroups,
                    label: splittingTag
                });
            };
            esm.eventTarget.addEventListener(esm.Enums.Events.DYNAMIC_VOLUME_DIMENSION_GROUP_CHANGED, handleDimensionGroupChange);
            return ()=>{
                esm.eventTarget.removeEventListener(esm.Enums.Events.DYNAMIC_VOLUME_DIMENSION_GROUP_CHANGED, handleDimensionGroupChange);
            };
        };
        t5 = [
            dynamicInfo
        ];
        $[5] = dynamicInfo;
        $[6] = t4;
        $[7] = t5;
    } else {
        t4 = $[6];
        t5 = $[7];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    if ($[8] !== dynamicInfo) {
        t6 = ()=>{
            if (!dynamicInfo) {
                return;
            }
            const { volumeId: volumeId_0, dimensionGroupNumber: dimensionGroupNumber_0, numDimensionGroups: numDimensionGroups_0, splittingTag: splittingTag_0 } = dynamicInfo || {};
            const volume = esm.cache.getVolume(volumeId_0, true);
            volume.dimensionGroupNumber = dimensionGroupNumber_0;
            setDynamicInfo({
                volumeId: volumeId_0,
                dimensionGroupNumber: dimensionGroupNumber_0,
                numDimensionGroups: numDimensionGroups_0,
                label: splittingTag_0
            });
        };
        $[8] = dynamicInfo;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = [];
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    (0,react.useEffect)(t6, t7);
    const updateDynamicInfo = _temp;
    let t10;
    let t8;
    let t9;
    if ($[11] !== cineService || $[12] !== viewportId) {
        t8 = ()=>{
            cineService.setCine({
                id: viewportId,
                isPlaying: false
            });
            cineService.setIsCineEnabled(false);
            cineService.setViewportCineClosed(viewportId);
        };
        t9 = (isPlaying_0)=>{
            cineService.setCine({
                id: viewportId,
                isPlaying: isPlaying_0
            });
        };
        t10 = (frameRate)=>cineService.setCine({
                id: viewportId,
                frameRate
            });
        $[11] = cineService;
        $[12] = viewportId;
        $[13] = t10;
        $[14] = t8;
        $[15] = t9;
    } else {
        t10 = $[13];
        t8 = $[14];
        t9 = $[15];
    }
    let t11;
    if ($[16] !== CinePlayerComponent || $[17] !== dynamicInfo || $[18] !== isPlaying || $[19] !== newStackFrameRate || $[20] !== t10 || $[21] !== t8 || $[22] !== t9) {
        t11 = /*#__PURE__*/ (0,jsx_runtime.jsx)(CinePlayerComponent, {
            className: "absolute left-1/2 bottom-3 -translate-x-1/2",
            frameRate: newStackFrameRate,
            isPlaying: isPlaying,
            onClose: t8,
            onPlayPauseChange: t9,
            onFrameRateChange: t10,
            dynamicInfo: dynamicInfo,
            updateDynamicInfo: updateDynamicInfo
        });
        $[16] = CinePlayerComponent;
        $[17] = dynamicInfo;
        $[18] = isPlaying;
        $[19] = newStackFrameRate;
        $[20] = t10;
        $[21] = t8;
        $[22] = t9;
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    return t11;
}
function _temp(props) {
    const { volumeId: volumeId_1, dimensionGroupNumber: dimensionGroupNumber_1 } = props;
    const volume_0 = esm.cache.getVolume(volumeId_1, true);
    volume_0.dimensionGroupNumber = dimensionGroupNumber_1;
}
/* export default */ var CinePlayer = (WrappedCinePlayer);

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/components/CinePlayer/index.ts

/* export default */ var components_CinePlayer = (CinePlayer);

// EXTERNAL MODULE: ../../extensions/default/src/Toolbar/Toolbar.tsx
var Toolbar = __webpack_require__(94777);
// EXTERNAL MODULE: ../core/src/services/ToolBarService/ToolbarService.ts
var ToolbarService = __webpack_require__(61554);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/components/FidelityIndicator/index.ts + 2 modules
var FidelityIndicator = __webpack_require__(54947);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/components/OHIFViewportActionCorners.tsx








function OHIFViewportActionCornersComponent(t0) {
    const $ = (0,compiler_runtime.c)(53);
    const { viewportId } = t0;
    const { isHovered, isActive } = (0,hooks/* .useViewportHover */.uY)(viewportId);
    const shouldShowCorners = isHovered || isActive;
    let t1;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            size: "tiny",
            className: "font-normal text-primary hover:bg-primary/25"
        };
        $[0] = t1;
    } else {
        t1 = $[0];
    }
    let t2;
    if ($[1] !== shouldShowCorners || $[2] !== viewportId) {
        t2 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.topLeft",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.TopLeft */.ij.TopLeft
        });
        $[1] = shouldShowCorners;
        $[2] = viewportId;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== t2) {
        t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.TopLeft, {
            children: t2
        });
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== shouldShowCorners || $[7] !== viewportId) {
        t4 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.topMiddle",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.TopMiddle */.ij.TopMiddle
        });
        $[6] = shouldShowCorners;
        $[7] = viewportId;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== t4) {
        t5 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.TopMiddle, {
            children: t4
        });
        $[9] = t4;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== shouldShowCorners || $[12] !== viewportId) {
        t6 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.topRight",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.TopRight */.ij.TopRight
        });
        $[11] = shouldShowCorners;
        $[12] = viewportId;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] !== viewportId) {
        t7 = /*#__PURE__*/ (0,jsx_runtime.jsx)(FidelityIndicator/* ["default"] */.A, {
            viewportId: viewportId
        });
        $[14] = viewportId;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    if ($[16] !== t6 || $[17] !== t7) {
        t8 = /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.ViewportActionCorners.TopRight, {
            children: [
                t6,
                t7
            ]
        });
        $[16] = t6;
        $[17] = t7;
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] !== shouldShowCorners || $[20] !== viewportId) {
        t9 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.leftMiddle",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.LeftMiddle */.ij.LeftMiddle
        });
        $[19] = shouldShowCorners;
        $[20] = viewportId;
        $[21] = t9;
    } else {
        t9 = $[21];
    }
    let t10;
    if ($[22] !== t9) {
        t10 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.LeftMiddle, {
            children: t9
        });
        $[22] = t9;
        $[23] = t10;
    } else {
        t10 = $[23];
    }
    let t11;
    if ($[24] !== shouldShowCorners || $[25] !== viewportId) {
        t11 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.rightMiddle",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.RightMiddle */.ij.RightMiddle
        });
        $[24] = shouldShowCorners;
        $[25] = viewportId;
        $[26] = t11;
    } else {
        t11 = $[26];
    }
    let t12;
    if ($[27] !== t11) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.RightMiddle, {
            children: t11
        });
        $[27] = t11;
        $[28] = t12;
    } else {
        t12 = $[28];
    }
    let t13;
    if ($[29] !== shouldShowCorners || $[30] !== viewportId) {
        t13 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.bottomLeft",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.BottomLeft */.ij.BottomLeft
        });
        $[29] = shouldShowCorners;
        $[30] = viewportId;
        $[31] = t13;
    } else {
        t13 = $[31];
    }
    let t14;
    if ($[32] !== t13) {
        t14 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.BottomLeft, {
            children: t13
        });
        $[32] = t13;
        $[33] = t14;
    } else {
        t14 = $[33];
    }
    let t15;
    if ($[34] !== shouldShowCorners || $[35] !== viewportId) {
        t15 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.bottomMiddle",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.BottomMiddle */.ij.BottomMiddle
        });
        $[34] = shouldShowCorners;
        $[35] = viewportId;
        $[36] = t15;
    } else {
        t15 = $[36];
    }
    let t16;
    if ($[37] !== t15) {
        t16 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.BottomMiddle, {
            children: t15
        });
        $[37] = t15;
        $[38] = t16;
    } else {
        t16 = $[38];
    }
    let t17;
    if ($[39] !== shouldShowCorners || $[40] !== viewportId) {
        t17 = shouldShowCorners && /*#__PURE__*/ (0,jsx_runtime.jsx)(Toolbar/* .Toolbar */.M, {
            buttonSection: "viewportActionMenu.bottomRight",
            viewportId: viewportId,
            location: ToolbarService/* .ButtonLocation.BottomRight */.ij.BottomRight
        });
        $[39] = shouldShowCorners;
        $[40] = viewportId;
        $[41] = t17;
    } else {
        t17 = $[41];
    }
    let t18;
    if ($[42] !== t17) {
        t18 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.ViewportActionCorners.BottomRight, {
            children: t17
        });
        $[42] = t17;
        $[43] = t18;
    } else {
        t18 = $[43];
    }
    let t19;
    if ($[44] !== t10 || $[45] !== t12 || $[46] !== t14 || $[47] !== t16 || $[48] !== t18 || $[49] !== t3 || $[50] !== t5 || $[51] !== t8) {
        t19 = /*#__PURE__*/ (0,jsx_runtime.jsx)(ui_next_src.IconPresentationProvider, {
            size: "medium",
            IconContainer: ui_next_src.ToolButton,
            containerProps: t1,
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(ui_next_src.ViewportActionCorners.Container, {
                children: [
                    t3,
                    t5,
                    t8,
                    t10,
                    t12,
                    t14,
                    t16,
                    t18
                ]
            })
        });
        $[44] = t10;
        $[45] = t12;
        $[46] = t14;
        $[47] = t16;
        $[48] = t18;
        $[49] = t3;
        $[50] = t5;
        $[51] = t8;
        $[52] = t19;
    } else {
        t19 = $[52];
    }
    return t19;
}
const OHIFViewportActionCorners = /*#__PURE__*/ (0,react.memo)(OHIFViewportActionCornersComponent);
/* export default */ var components_OHIFViewportActionCorners = (OHIFViewportActionCorners);

// EXTERNAL MODULE: ../../extensions/cornerstone/src/stores/usePositionPresentationStore.ts
var usePositionPresentationStore = __webpack_require__(65941);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/stores/useLutPresentationStore.ts
var useLutPresentationStore = __webpack_require__(22675);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/stores/useSegmentationPresentationStore.ts + 1 modules
var useSegmentationPresentationStore = __webpack_require__(83328);
// EXTERNAL MODULE: ../../extensions/cornerstone/src/utils/isDisplaySetOverlayable.ts
var isDisplaySetOverlayable = __webpack_require__(23319);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/utils/presentations/getViewportPresentations.ts



 /**
 * Collects the segmentation presentation items that apply to this viewport.
 *
 * The store is keyed by the exact display set a segmentation was hydrated
 * against, because two display sets can share a frame of reference while being
 * unrelated series - so the frame of reference cannot be a key. But which
 * viewports a hydrated segmentation belongs in is a relation, not a key: it is
 * `isDisplaySetOverlayable`, which lets a segmentation over a reconstructable
 * volume also apply to other co-registered volumes in the same frame of
 * reference. So the keyed lookup is followed by a scan of the remaining entries
 * for items that are overlayable on this viewport's background.
 *
 * The keyed entry wins on conflict: it is the segmentation's own display set,
 * so its recorded type and hydration state are the authoritative ones.
 *
 * Provisional shape: this reads the store imperatively via getState() and
 * rescans on every setViewportData, which is cheap today (one entry per
 * referenced display set) but is not a hash lookup any more. The intended
 * direction is a zustand store with selectors, so the relation is expressed as
 * a memoized selector over the presentation state rather than a scan here.
 */ 
function getSegmentationPresentation({ segmentationPresentationId, segmentationPresentationStore, displaySets, displaySetService }) {
    const keyed = segmentationPresentationStore[segmentationPresentationId];
    const backgroundDisplaySet = displaySets?.find((displaySet)=>!displaySet?.isOverlayDisplaySet);
    if (!backgroundDisplaySet || !displaySetService) {
        return keyed ?? null;
    }
    const bySegmentationId = new Map(); // The segmentationIds bySegmentationId holds the referenced display set's own
    // entry for.
    const fromReferencedKey = new Set();
    for (const [key, items] of Object.entries(segmentationPresentationStore)){
        if (key === segmentationPresentationId) {
            continue;
        }
        for (const item of items ?? []){
            const derivedDisplaySet = displaySetService.getDisplaySetByUID(item.segmentationId);
            if (!derivedDisplaySet || !(0,isDisplaySetOverlayable/* .isDisplaySetOverlayable */.R)({
                displaySet: derivedDisplaySet,
                backgroundDisplaySet
            })) {
                continue;
            } // More than one key can carry an entry for the same segmentation once it
            // reaches co-registered panes: the referenced display set's own key holds
            // the hydration statement, while every other pane it is merely rendered
            // in writes a bookkeeping `hydrated: null` through
            // syncSegmentationPresentation. Object.entries order must not decide
            // which of those a third pane resolves against - a null winning here
            // would silently leave the segmentation out of that pane. So prefer the
            // referenced display set's entry, then any entry that states a hydration
            // at all.
            const isReferencedKey = key === derivedDisplaySet.referencedDisplaySetInstanceUID;
            const existing = bySegmentationId.get(item.segmentationId);
            if (existing && !isReferencedKey && (fromReferencedKey.has(item.segmentationId) || item.hydrated == null)) {
                continue;
            }
            if (isReferencedKey) {
                fromReferencedKey.add(item.segmentationId);
            }
            bySegmentationId.set(item.segmentationId, item);
        }
    }
    for (const item of keyed ?? []){
        const related = bySegmentationId.get(item.segmentationId); // The keyed entry wins on type/config, but `hydrated: null` is "no
        // statement", not "not hydrated" - storePresentation writes exactly that
        // for every pane a segmentation is merely *rendered* in, since hydration is
        // owned by the referenced display set's own entry. Letting it overwrite an
        // explicit hydration would erase the relation after one store/restore
        // cycle, and the segmentation would silently vanish from the co-registered
        // panes it reached through this scan.
        const hydrated = item.hydrated == null && related ? related.hydrated : item.hydrated;
        bySegmentationId.set(item.segmentationId, {
            ...item,
            hydrated
        });
    }
    if (!bySegmentationId.size) {
        return keyed ?? null;
    }
    return Array.from(bySegmentationId.values());
}
function getViewportPresentations(viewportId, viewportOptions, displaySets, displaySetService) {
    const { lutPresentationStore } = useLutPresentationStore/* .useLutPresentationStore.getState */.I.getState();
    const { positionPresentationStore } = usePositionPresentationStore/* .usePositionPresentationStore.getState */.q.getState();
    const { segmentationPresentationStore } = useSegmentationPresentationStore/* .useSegmentationPresentationStore.getState */.v.getState(); // NOTE: this is the new viewport state, we should not get the presentationIds from the cornerstoneViewportService
    // since that has the old viewport state
    const { presentationIds } = viewportOptions;
    if (!presentationIds) {
        return {
            positionPresentation: null,
            lutPresentation: null,
            segmentationPresentation: null
        };
    }
    const { lutPresentationId, positionPresentationId, segmentationPresentationId } = presentationIds;
    const positionPresentation = positionPresentationStore[positionPresentationId];
    const lutPresentation = lutPresentationStore[lutPresentationId];
    const segmentationPresentation = getSegmentationPresentation({
        segmentationPresentationId,
        segmentationPresentationStore,
        displaySets,
        displaySetService
    });
    return {
        positionPresentation,
        lutPresentation,
        segmentationPresentation
    };
}

// EXTERNAL MODULE: ../../extensions/cornerstone/src/stores/useSynchronizersStore.ts
var useSynchronizersStore = __webpack_require__(49087);
;// CONCATENATED MODULE: ../../extensions/cornerstone/src/utils/ActiveViewportBehavior.tsx


const ActiveViewportBehavior = (t0)=>{
    const $ = (0,compiler_runtime.c)(23);
    const { servicesManager, viewportId } = t0;
    const { displaySetService, cineService, viewportGridService, customizationService, cornerstoneViewportService } = servicesManager.services;
    const [activeViewportId, setActiveViewportId] = (0,react.useState)(viewportId);
    let t1;
    if ($[0] !== activeViewportId || $[1] !== cineService || $[2] !== customizationService || $[3] !== displaySetService || $[4] !== viewportGridService) {
        t1 = ()=>{
            if (cineService.isViewportCineClosed(activeViewportId)) {
                return;
            }
            const displaySetInstanceUIDs = viewportGridService.getDisplaySetsUIDsForViewport(activeViewportId);
            if (!displaySetInstanceUIDs) {
                return;
            }
            const displaySets = displaySetInstanceUIDs.map((uid)=>displaySetService.getDisplaySetByUID(uid));
            if (!displaySets.length) {
                return;
            }
            const modalities = displaySets.map(ActiveViewportBehavior_temp);
            const isDynamicVolume = displaySets.some(_temp2);
            const sourceModalities = customizationService.getCustomization("autoCineModalities");
            const requiresCine = modalities.some((modality)=>sourceModalities.includes(modality));
            if ((requiresCine || isDynamicVolume) && !cineService.getState().isCineEnabled) {
                cineService.setIsCineEnabled(true);
            }
        };
        $[0] = activeViewportId;
        $[1] = cineService;
        $[2] = customizationService;
        $[3] = displaySetService;
        $[4] = viewportGridService;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    const handleCineEnable = t1;
    let t2;
    if ($[6] !== viewportGridService) {
        t2 = ()=>{
            const subscription = viewportGridService.subscribe(viewportGridService.EVENTS.ACTIVE_VIEWPORT_ID_CHANGED, (t3)=>{
                const { viewportId: viewportId_0 } = t3;
                return setActiveViewportId(viewportId_0);
            });
            return ()=>subscription.unsubscribe();
        };
        $[6] = viewportGridService;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] !== viewportGridService || $[9] !== viewportId) {
        t3 = [
            viewportId,
            viewportGridService
        ];
        $[8] = viewportGridService;
        $[9] = viewportId;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    (0,react.useEffect)(t2, t3);
    let t4;
    if ($[11] !== cornerstoneViewportService || $[12] !== handleCineEnable || $[13] !== viewportGridService) {
        t4 = ()=>{
            const subscription_0 = cornerstoneViewportService.subscribe(cornerstoneViewportService.EVENTS.VIEWPORT_DATA_CHANGED, ()=>{
                const activeViewportId_0 = viewportGridService.getActiveViewportId();
                setActiveViewportId(activeViewportId_0);
                handleCineEnable();
            });
            return ()=>subscription_0.unsubscribe();
        };
        $[11] = cornerstoneViewportService;
        $[12] = handleCineEnable;
        $[13] = viewportGridService;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    let t5;
    if ($[15] !== cornerstoneViewportService || $[16] !== handleCineEnable || $[17] !== viewportGridService || $[18] !== viewportId) {
        t5 = [
            viewportId,
            cornerstoneViewportService,
            viewportGridService,
            handleCineEnable
        ];
        $[15] = cornerstoneViewportService;
        $[16] = handleCineEnable;
        $[17] = viewportGridService;
        $[18] = viewportId;
        $[19] = t5;
    } else {
        t5 = $[19];
    }
    (0,react.useEffect)(t4, t5);
    let t6;
    let t7;
    if ($[20] !== handleCineEnable) {
        t6 = ()=>{
            handleCineEnable();
        };
        t7 = [
            handleCineEnable
        ];
        $[20] = handleCineEnable;
        $[21] = t6;
        $[22] = t7;
    } else {
        t6 = $[21];
        t7 = $[22];
    }
    (0,react.useEffect)(t6, t7);
    return null;
};
ActiveViewportBehavior.displayName = 'ActiveViewportBehavior';
/* export default */ var utils_ActiveViewportBehavior = (ActiveViewportBehavior);
function ActiveViewportBehavior_temp(displaySet) {
    return displaySet?.Modality;
}
function _temp2(displaySet_0) {
    return displaySet_0?.isDynamicVolume;
}

;// CONCATENATED MODULE: ../../extensions/cornerstone/src/Viewport/OHIFCornerstoneViewport.tsx
// React Compiler opt-out: this file reads and mutates external cornerstone3D
// state (the enabled element, the camera, GL actors) during render and from
// imperative event handlers. The compiler's memoization assumes referential
// purity, so compiling it silently drops updates.
'use no memo';













const STACK = 'stack'; // Cache for viewport dimensions, persists across component remounts
const viewportDimensions = new Map(); // Todo: This should be done with expose of internal API similar to react-vtkjs-viewport
// Then we don't need to worry about the re-renders if the props change.
const OHIFCornerstoneViewport = /*#__PURE__*/ react.memo((props)=>{
    const { displaySets, dataSource, viewportOptions, displaySetOptions, servicesManager, onElementEnabled, onElementDisabled, isJumpToMeasurementDisabled = false, // of the imageData in the OHIFCornerstoneViewport. This prop is used
    // to set the initial state of the viewport's first image to render
    // eslint-disable-next-line react/prop-types
    initialImageIndex } = props;
    const viewportId = viewportOptions.viewportId;
    if (!viewportId) {
        throw new Error('Viewport ID is required');
    } // Make sure displaySetOptions has one object per displaySet
    while(displaySetOptions.length < displaySets.length){
        displaySetOptions.push({});
    } // Since we only have support for dynamic data in volume viewports, we should
    // handle this case here and set the viewportType to volume if any of the
    // displaySets are dynamic volumes
    viewportOptions.viewportType = displaySets.some((ds)=>ds.isDynamicVolume && ds.isReconstructable) ? 'volume' : viewportOptions.viewportType;
    const [scrollbarHeight, setScrollbarHeight] = (0,react.useState)('100px');
    const [enabledVPElement, setEnabledVPElement] = (0,react.useState)(null);
    const elementRef = (0,react.useRef)(undefined);
    const { register: registerViewportElement, unregister: unregisterViewportElement } = (0,src.useViewportElementRegistration)(viewportId);
    const { displaySetService, toolbarService, toolGroupService, syncGroupService, viewportGridService, cornerstoneViewportService, segmentationService, cornerstoneCacheService, customizationService, measurementService } = servicesManager.services;
    const [viewportDialogState] = (0,ui_next_src.useViewportDialog)(); // useCallback for scroll bar height calculation
    const setImageScrollBarHeight = (0,react.useCallback)(()=>{
        const scrollbarHeight_0 = `${elementRef.current.clientHeight - 10}px`;
        setScrollbarHeight(scrollbarHeight_0);
    }, [
        elementRef
    ]); // useCallback for onResize
    const onResize = (0,react.useCallback)((entries)=>{
        if (elementRef.current && entries?.length) {
            const entry = entries[0];
            const { width, height } = entry.contentRect;
            const prevDimensions = viewportDimensions.get(viewportId) || {
                width: 0,
                height: 0
            }; // Check if dimensions actually changed and then only resize if they have changed
            const hasDimensionsChanged = prevDimensions.width !== width || prevDimensions.height !== height;
            if (width > 0 && height > 0 && hasDimensionsChanged) {
                viewportDimensions.set(viewportId, {
                    width,
                    height
                }); // Perform resize operations
                cornerstoneViewportService.resize();
                setImageScrollBarHeight();
            }
        }
    }, [
        viewportId,
        elementRef,
        cornerstoneViewportService,
        setImageScrollBarHeight
    ]);
    (0,react.useEffect)(()=>{
        const element = elementRef.current;
        if (!element) {
            return;
        }
        const resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(element); // Cleanup function
        return ()=>{
            resizeObserver.unobserve(element);
            resizeObserver.disconnect();
        };
    }, [
        onResize
    ]);
    const cleanUpServices = (0,react.useCallback)((viewportInfo)=>{
        const renderingEngineId = viewportInfo.getRenderingEngineId();
        const syncGroups = viewportInfo.getSyncGroups();
        toolGroupService.removeViewportFromToolGroup(viewportId, renderingEngineId);
        syncGroupService.removeViewportFromSyncGroup(viewportId, renderingEngineId, syncGroups);
        segmentationService.clearSegmentationRepresentations(viewportId);
    }, [
        viewportId,
        segmentationService,
        syncGroupService,
        toolGroupService
    ]);
    const elementEnabledHandler = (0,react.useCallback)((evt)=>{
        if (evt.detail.element !== elementRef.current) {
            return;
        }
        const { viewportId: viewportId_0, element: element_0 } = evt.detail;
        const viewportInfo_0 = cornerstoneViewportService.getViewportInfo(viewportId_0);
        if (!viewportInfo_0) {
            return;
        }
        (0,state/* .setEnabledElement */.ye)(viewportId_0, element_0);
        setEnabledVPElement(element_0);
        const renderingEngineId_0 = viewportInfo_0.getRenderingEngineId();
        const toolGroupId = viewportInfo_0.getToolGroupId();
        const syncGroups_0 = viewportInfo_0.getSyncGroups();
        toolGroupService.addViewportToToolGroup(viewportId_0, renderingEngineId_0, toolGroupId);
        syncGroupService.addViewportToSyncGroup(viewportId_0, renderingEngineId_0, syncGroups_0); // we don't need reactivity here so just use state
        const { synchronizersStore } = useSynchronizersStore/* .useSynchronizersStore.getState */.U.getState(); // Read live, since this handler is registered once on mount and the prop goes stale
        const { isHangingProtocolLayout: isHPLayout } = viewportGridService.getState(); // HPs define their own synchronizers, so only rehydrate the old ones outside of them
        if (synchronizersStore?.[viewportId_0]?.length && !isHPLayout) {
            _rehydrateSynchronizers(viewportId_0, syncGroupService);
        }
        if (onElementEnabled && typeof onElementEnabled === 'function') {
            onElementEnabled(evt);
        }
    }, [
        viewportId,
        onElementEnabled,
        toolGroupService
    ]); // disable the element upon unmounting
    (0,react.useEffect)(()=>{
        cornerstoneViewportService.enableViewport(viewportId, elementRef.current);
        esm.eventTarget.addEventListener(esm.Enums.Events.ELEMENT_ENABLED, elementEnabledHandler);
        setImageScrollBarHeight();
        return ()=>{
            const viewportInfo_1 = cornerstoneViewportService.getViewportInfo(viewportId);
            if (!viewportInfo_1) {
                return;
            }
            cornerstoneViewportService.storePresentation({
                viewportId
            }); // This should be done after the store presentation since synchronizers
            // will get cleaned up and they need the viewportInfo to be present
            cleanUpServices(viewportInfo_1);
            if (onElementDisabled && typeof onElementDisabled === 'function') {
                onElementDisabled(viewportInfo_1);
            }
            cornerstoneViewportService.disableElement(viewportId);
            unregisterViewportElement();
            esm.eventTarget.removeEventListener(esm.Enums.Events.ELEMENT_ENABLED, elementEnabledHandler);
        };
    }, []); // subscribe to displaySet metadata invalidation (updates)
    // Currently, if the metadata changes we need to re-render the display set
    // for it to take effect in the viewport. As we deal with scaling in the loading,
    // we need to remove the old volume from the cache, and let the
    // viewport to re-add it which will use the new metadata. Otherwise, the
    // viewport will use the cached volume and the new metadata will not be used.
    // Note: this approach does not actually end of sending network requests
    // and it uses the network cache
    (0,react.useEffect)(()=>{
        const { unsubscribe } = displaySetService.subscribe(displaySetService.EVENTS.DISPLAY_SET_SERIES_METADATA_INVALIDATED, async ({ displaySetInstanceUID: invalidatedDisplaySetInstanceUID, invalidateData })=>{
            if (!invalidateData) {
                return;
            }
            const viewportInfo_2 = cornerstoneViewportService.getViewportInfo(viewportId);
            if (viewportInfo_2.hasDisplaySet(invalidatedDisplaySetInstanceUID)) {
                const viewportData = viewportInfo_2.getViewportData();
                const newViewportData = await cornerstoneCacheService.invalidateViewportData(viewportData, invalidatedDisplaySetInstanceUID, dataSource, displaySetService);
                const keepCamera = true;
                cornerstoneViewportService.updateViewport(viewportId, newViewportData, keepCamera);
            }
        });
        return ()=>{
            unsubscribe();
        };
    }, [
        viewportId
    ]);
    (0,react.useEffect)(()=>{
        if (!viewportOptions.viewportType) {
            viewportOptions.viewportType = STACK;
        }
        const loadViewportData = async ()=>{
            const viewportData_0 = await cornerstoneCacheService.createViewportData(displaySets, viewportOptions, dataSource, initialImageIndex); // displaySets is this viewport's new state; the segmentation
            // presentation needs it to decide which hydrated segmentations are
            // overlayable on this viewport's background.
            const presentations = getViewportPresentations(viewportId, viewportOptions, displaySets, displaySetService); // Note: This is a hack to get the grid to re-render the OHIFCornerstoneViewport component
            // Used for segmentation hydration right now, since the logic to decide whether
            // a viewport needs to render a segmentation lives inside the CornerstoneViewportService
            // so we need to re-render (force update via change of the needsRerendering) so that React
            // does the diffing and decides we should render this again (although the id and element has not changed)
            // so that the CornerstoneViewportService can decide whether to render the segmentation or not. Not that we reached here we can turn it off.
            if (viewportOptions.needsRerendering) {
                viewportOptions.needsRerendering = false;
            }
            cornerstoneViewportService.setViewportData(viewportId, viewportData_0, viewportOptions, displaySetOptions, presentations);
        };
        loadViewportData();
    }, [
        viewportOptions,
        displaySets,
        dataSource
    ]);
    const Notification = customizationService.getCustomization('ui.notificationComponent');
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(react.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "viewport-wrapper",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        className: "cornerstone-viewport-element",
                        style: {
                            height: '100%',
                            width: '100%'
                        },
                        onContextMenu: (e)=>e.preventDefault(),
                        onMouseDown: (e_0)=>e_0.preventDefault(),
                        "data-viewportid": viewportId,
                        ref: (el)=>{
                            elementRef.current = el;
                            if (el) {
                                registerViewportElement(el);
                            }
                        }
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(Overlays_CornerstoneOverlays, {
                        viewportId: viewportId,
                        toolBarService: toolbarService,
                        element: elementRef.current,
                        scrollbarHeight: scrollbarHeight,
                        servicesManager: servicesManager
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(components_CinePlayer, {
                        enabledVPElement: enabledVPElement,
                        viewportId: viewportId,
                        servicesManager: servicesManager
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(utils_ActiveViewportBehavior, {
                        viewportId: viewportId,
                        servicesManager: servicesManager
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "absolute top-[24px] w-full",
                children: viewportDialogState.viewportId === viewportId && /*#__PURE__*/ (0,jsx_runtime.jsx)(Notification, {
                    id: "viewport-notification",
                    message: viewportDialogState.message,
                    type: viewportDialogState.type,
                    actions: viewportDialogState.actions,
                    onSubmit: viewportDialogState.onSubmit,
                    onOutsideClick: viewportDialogState.onOutsideClick,
                    onKeyPress: viewportDialogState.onKeyPress
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_OHIFViewportActionCorners, {
                viewportId: viewportId
            })
        ]
    });
}, areEqual);
function _rehydrateSynchronizers(viewportId, syncGroupService) {
    const { synchronizersStore } = useSynchronizersStore/* .useSynchronizersStore.getState */.U.getState();
    const synchronizers = synchronizersStore[viewportId];
    if (!synchronizers) {
        return;
    }
    synchronizers.forEach((synchronizerObj)=>{
        if (!synchronizerObj.id) {
            return;
        }
        const { id, sourceViewports, targetViewports } = synchronizerObj;
        const synchronizer = syncGroupService.getSynchronizer(id);
        if (!synchronizer) {
            return;
        }
        const sourceViewportInfo = sourceViewports.find((sourceViewport)=>sourceViewport.viewportId === viewportId);
        const targetViewportInfo = targetViewports.find((targetViewport)=>targetViewport.viewportId === viewportId);
        const isSourceViewportInSynchronizer = synchronizer.getSourceViewports().find((sourceViewport)=>sourceViewport.viewportId === viewportId);
        const isTargetViewportInSynchronizer = synchronizer.getTargetViewports().find((targetViewport)=>targetViewport.viewportId === viewportId); // if the viewport was previously a source viewport, add it again
        if (sourceViewportInfo && !isSourceViewportInSynchronizer) {
            synchronizer.addSource({
                viewportId: sourceViewportInfo.viewportId,
                renderingEngineId: sourceViewportInfo.renderingEngineId
            });
        } // if the viewport was previously a target viewport, add it again
        if (targetViewportInfo && !isTargetViewportInSynchronizer) {
            synchronizer.addTarget({
                viewportId: targetViewportInfo.viewportId,
                renderingEngineId: targetViewportInfo.renderingEngineId
            });
        }
    });
} // Component displayName
OHIFCornerstoneViewport.displayName = 'OHIFCornerstoneViewport';
function areEqual(prevProps, nextProps) {
    if (nextProps.needsRerendering) {
        return false;
    }
    if (prevProps.displaySets.length !== nextProps.displaySets.length) {
        return false;
    }
    if (prevProps.viewportOptions.orientation !== nextProps.viewportOptions.orientation) {
        return false;
    }
    if (prevProps.viewportOptions.toolGroupId !== nextProps.viewportOptions.toolGroupId) {
        return false;
    }
    if (nextProps.viewportOptions.viewportType && prevProps.viewportOptions.viewportType !== nextProps.viewportOptions.viewportType) {
        return false;
    }
    if (nextProps.viewportOptions.needsRerendering) {
        return false;
    }
    const prevDisplaySets = prevProps.displaySets;
    const nextDisplaySets = nextProps.displaySets;
    if (prevDisplaySets.length !== nextDisplaySets.length) {
        return false;
    }
    for(let i = 0; i < prevDisplaySets.length; i++){
        const prevDisplaySet = prevDisplaySets[i];
        const foundDisplaySet = nextDisplaySets.find((nextDisplaySet)=>nextDisplaySet.displaySetInstanceUID === prevDisplaySet.displaySetInstanceUID);
        if (!foundDisplaySet) {
            return false;
        } // check they contain the same image
        if (foundDisplaySet.images?.length !== prevDisplaySet.images?.length) {
            return false;
        } // check if their imageIds are the same
        if (foundDisplaySet.images?.length) {
            for(let j = 0; j < foundDisplaySet.images.length; j++){
                if (foundDisplaySet.images[j].imageId !== prevDisplaySet.images[j].imageId) {
                    return false;
                }
            }
        }
    }
    return true;
}
/* export default */ var Viewport_OHIFCornerstoneViewport = (OHIFCornerstoneViewport);


},

}]);