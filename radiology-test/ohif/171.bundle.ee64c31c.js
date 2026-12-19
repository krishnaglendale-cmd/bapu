"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[171], {
46538(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ dicom_microscopy_src),
  extensionDicomMicroscopyLog: () => (/* reexport */ extensionDicomMicroscopyLog)
});

// EXTERNAL MODULE: ../../node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(31085);
// EXTERNAL MODULE: ../../node_modules/react/compiler-runtime.js
var compiler_runtime = __webpack_require__(54005);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/package.json
var package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"@ohif/extension-dicom-microscopy"}')
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/id.js

const id = package_namespaceObject.UU;


// EXTERNAL MODULE: ../../node_modules/react/index.js
var react = __webpack_require__(14041);
// EXTERNAL MODULE: ../ui-next/src/index.ts + 433 modules
var src = __webpack_require__(38722);
// EXTERNAL MODULE: ../core/src/index.ts + 74 modules
var core_src = __webpack_require__(83047);
// EXTERNAL MODULE: ../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(35261);
// EXTERNAL MODULE: ../../extensions/dicom-microscopy/node_modules/mathjs/lib/esm/index.js + 1004 modules
var esm = __webpack_require__(33859);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/coordinateFormatScoord3d2Geometry.js
 // TODO -> This is pulled out of some internal logic from Dicom Microscopy Viewer,
// We should likely just expose this there.
function coordinateFormatScoord3d2Geometry(coordinates, pyramid) {
    let transform = false;
    if (!Array.isArray(coordinates[0])) {
        coordinates = [
            coordinates
        ];
        transform = true;
    }
    const metadata = pyramid[pyramid.length - 1];
    const orientation = metadata.ImageOrientationSlide;
    const spacing = _getPixelSpacing(metadata);
    const origin = metadata.TotalPixelMatrixOriginSequence[0];
    const offset = [
        Number(origin.XOffsetInSlideCoordinateSystem),
        Number(origin.YOffsetInSlideCoordinateSystem)
    ];
    coordinates = coordinates.map((c)=>{
        const slideCoord = [
            c[0],
            c[1]
        ];
        const pixelCoord = mapSlideCoord2PixelCoord({
            offset,
            orientation,
            spacing,
            point: slideCoord
        });
        return [
            pixelCoord[0],
            -(pixelCoord[1] + 1),
            0
        ];
    });
    if (transform) {
        return coordinates[0];
    }
    return coordinates;
}
function _getPixelSpacing(metadata) {
    if (metadata.PixelSpacing) {
        return metadata.PixelSpacing;
    }
    const functionalGroup = metadata.SharedFunctionalGroupsSequence[0];
    const pixelMeasures = functionalGroup.PixelMeasuresSequence[0];
    return pixelMeasures.PixelSpacing;
}
function mapSlideCoord2PixelCoord(options) {
    if (!('offset' in options)) {
        throw new Error('Option "offset" is required.');
    }
    if (!Array.isArray(options.offset)) {
        throw new Error('Option "offset" must be an array.');
    }
    if (options.offset.length !== 2) {
        throw new Error('Option "offset" must be an array with 2 elements.');
    }
    const offset = options.offset; // Image Orientation Slide with direction cosines for Row and Column direction
    if (!('orientation' in options)) {
        throw new Error('Option "orientation" is required.');
    }
    if (!Array.isArray(options.orientation)) {
        throw new Error('Option "orientation" must be an array.');
    }
    if (options.orientation.length !== 6) {
        throw new Error('Option "orientation" must be an array with 6 elements.');
    }
    const orientation = options.orientation; // Pixel Spacing along the Row and Column direction
    if (!('spacing' in options)) {
        throw new Error('Option "spacing" is required.');
    }
    if (!Array.isArray(options.spacing)) {
        throw new Error('Option "spacing" must be an array.');
    }
    if (options.spacing.length !== 2) {
        throw new Error('Option "spacing" must be an array with 2 elements.');
    }
    const spacing = options.spacing; // X and Y coordinate in the Slide Coordinate System
    if (!('point' in options)) {
        throw new Error('Option "point" is required.');
    }
    if (!Array.isArray(options.point)) {
        throw new Error('Option "point" must be an array.');
    }
    if (options.point.length !== 2) {
        throw new Error('Option "point" must be an array with 2 elements.');
    }
    const point = options.point;
    const m = [
        [
            orientation[0] * spacing[1],
            orientation[3] * spacing[0],
            offset[0]
        ],
        [
            orientation[1] * spacing[1],
            orientation[4] * spacing[0],
            offset[1]
        ],
        [
            0,
            0,
            1
        ]
    ];
    const mInverted = (0,esm/* .inv */.WCD)(m);
    const vSlide = [
        [
            point[0]
        ],
        [
            point[1]
        ],
        [
            1
        ]
    ];
    const vImage = (0,esm/* .multiply */.lwT)(mInverted, vSlide);
    const row = Number(vImage[1][0].toFixed(4));
    const col = Number(vImage[0][0].toFixed(4));
    return [
        col,
        row
    ];
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/styles.js
const defaultFill = {
    color: 'rgba(255,255,255,0.4)'
};
const emptyFill = {
    color: 'rgba(255,255,255,0.0)'
};
const defaultStroke = {
    color: 'rgb(0,255,0)',
    width: 1.5
};
const activeStroke = {
    color: 'rgb(255,255,0)',
    width: 1.5
};
const defaultStyle = {
    image: {
        circle: {
            fill: defaultFill,
            stroke: activeStroke,
            radius: 5
        }
    },
    fill: defaultFill,
    stroke: activeStroke
};
const emptyStyle = {
    image: {
        circle: {
            fill: emptyFill,
            stroke: defaultStroke,
            radius: 5
        }
    },
    fill: emptyFill,
    stroke: defaultStroke
};
const styles = {
    active: defaultStyle,
    default: emptyStyle
};
/* export default */ var utils_styles = (styles);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/tools/viewerManager.js


 // Events from the third-party viewer
const ApiEvents = {
    ROI_ADDED: 'dicommicroscopyviewer_roi_added',
    /** Triggered when a ROI was modified. */ ROI_MODIFIED: 'dicommicroscopyviewer_roi_modified',
    /** Triggered when a ROI was removed. */ ROI_REMOVED: 'dicommicroscopyviewer_roi_removed',
    /** Triggered when a ROI was drawn. */ ROI_DRAWN: `dicommicroscopyviewer_roi_drawn`,
    /** Triggered when a ROI was selected. */ ROI_SELECTED: `dicommicroscopyviewer_roi_selected`,
    /** Triggered when a viewport move has started. */ MOVE_STARTED: `dicommicroscopyviewer_move_started`,
    /** Triggered when a viewport move has ended. */ MOVE_ENDED: `dicommicroscopyviewer_move_ended`,
    /** Triggered when a loading of data has started. */ LOADING_STARTED: `dicommicroscopyviewer_loading_started`,
    /** Triggered when a loading of data has ended. */ LOADING_ENDED: `dicommicroscopyviewer_loading_ended`,
    /** Triggered when an error occurs during loading of data. */ LOADING_ERROR: `dicommicroscopyviewer_loading_error`,
    /* Triggered when the loading of an image tile has started. */ FRAME_LOADING_STARTED: `dicommicroscopyviewer_frame_loading_started`,
    /* Triggered when the loading of an image tile has ended. */ FRAME_LOADING_ENDED: `dicommicroscopyviewer_frame_loading_ended`,
    /* Triggered when the error occurs during loading of an image tile. */ FRAME_LOADING_ERROR: `dicommicroscopyviewer_frame_loading_ended`
};
const EVENTS = {
    ADDED: 'added',
    MODIFIED: 'modified',
    REMOVED: 'removed',
    UPDATED: 'updated',
    SELECTED: 'selected'
}; /**
 * ViewerManager encapsulates the complexity of the third-party viewer and
 * expose only the features/behaviors that are relevant to the application
 */ 
class ViewerManager extends core_src.PubSubService {
    constructor(viewer, viewportId, container, studyInstanceUID, seriesInstanceUID){
        super(EVENTS);
        this.viewer = viewer;
        this.viewportId = viewportId;
        this.container = container;
        this.studyInstanceUID = studyInstanceUID;
        this.seriesInstanceUID = seriesInstanceUID;
        this.onRoiAdded = this.roiAddedHandler.bind(this);
        this.onRoiModified = this.roiModifiedHandler.bind(this);
        this.onRoiRemoved = this.roiRemovedHandler.bind(this);
        this.onRoiSelected = this.roiSelectedHandler.bind(this);
        this.contextMenuCallback = ()=>{}; // init symbols
        const symbols = Object.getOwnPropertySymbols(this.viewer);
        this._drawingSource = symbols.find((p)=>p.description === 'drawingSource');
        this._pyramid = symbols.find((p)=>p.description === 'pyramid');
        this._map = symbols.find((p)=>p.description === 'map');
        this._affine = symbols.find((p)=>p.description === 'affine');
        this.registerEvents();
        this.activateDefaultInteractions();
    }
    addContextMenuCallback(callback) {
        this.contextMenuCallback = callback;
    }
    destroy() {
        this.unregisterEvents();
    }
    publish(key, roiGraphic) {
        this._broadcastEvent(key, {
            roiGraphic,
            managedViewer: this
        });
    }
    registerEvents() {
        this.container.addEventListener(ApiEvents.ROI_ADDED, this.onRoiAdded);
        this.container.addEventListener(ApiEvents.ROI_MODIFIED, this.onRoiModified);
        this.container.addEventListener(ApiEvents.ROI_REMOVED, this.onRoiRemoved);
        this.container.addEventListener(ApiEvents.ROI_SELECTED, this.onRoiSelected);
    }
    unregisterEvents() {
        this.container.removeEventListener(ApiEvents.ROI_ADDED, this.onRoiAdded);
        this.container.removeEventListener(ApiEvents.ROI_MODIFIED, this.onRoiModified);
        this.container.removeEventListener(ApiEvents.ROI_REMOVED, this.onRoiRemoved);
        this.container.removeEventListener(ApiEvents.ROI_SELECTED, this.onRoiSelected);
    }
    roiAddedHandler(event) {
        const roiGraphic = event.detail.payload;
        this.publish(EVENTS.ADDED, roiGraphic);
        this.publish(EVENTS.UPDATED, roiGraphic);
    }
    roiModifiedHandler(event) {
        const roiGraphic = event.detail.payload;
        this.publish(EVENTS.MODIFIED, roiGraphic);
        this.publish(EVENTS.UPDATED, roiGraphic);
    }
    roiRemovedHandler(event) {
        const roiGraphic = event.detail.payload;
        this.publish(EVENTS.REMOVED, roiGraphic);
        this.publish(EVENTS.UPDATED, roiGraphic);
    }
    roiSelectedHandler(event) {
        const roiGraphic = event.detail.payload;
        this.publish(EVENTS.SELECTED, roiGraphic);
    }
    runSilently(callback) {
        this.unregisterEvents();
        callback();
        this.registerEvents();
    }
    clearRoiGraphics() {
        this.runSilently(()=>this.viewer.removeAllROIs());
    }
    showROIs() {
        this.viewer.showROIs();
    }
    hideROIs() {
        this.viewer.hideROIs();
    }
    addRoiGraphic(roiGraphic) {
        this.runSilently(()=>this.viewer.addROI(roiGraphic, utils_styles["default"]));
    }
    addRoiGraphicWithLabel(roiGraphic, label) {
        // to hide all other geometries, we are not going to use its label.
        // if (label) {
        //   if (!roiGraphic.properties) roiGraphic.properties = {};
        //   roiGraphic.properties.label = label;
        // }
        this.runSilently(()=>this.viewer.addROI(roiGraphic, utils_styles["default"]));
        this._broadcastEvent(EVENTS.ADDED, {
            roiGraphic,
            managedViewer: this,
            label
        });
    }
    setROIStyle(uid, styleOptions) {
        this.viewer.setROIStyle(uid, styleOptions);
    }
    removeRoiGraphic(uid) {
        this.viewer.removeROI(uid);
    }
    updateROIProperties({ uid, properties }) {
        this.viewer.updateROI({
            uid,
            properties
        });
    }
    toggleOverviewMap() {
        this.viewer.toggleOverviewMap();
    }
    activateDefaultInteractions() {
        document.querySelector('.DicomMicroscopyViewer').addEventListener('contextmenu', (event)=>{
            event.preventDefault(); // comment out when context menu for microscopy is enabled
        // if (typeof this.contextMenuCallback === 'function') {
        //   this.contextMenuCallback(event);
        // }
        }, false);
        const defaultInteractions = [
            [
                'dragPan',
                {
                    bindings: {
                        mouseButtons: [
                            'middle'
                        ]
                    }
                }
            ],
            [
                'dragZoom',
                {
                    bindings: {
                        mouseButtons: [
                            'right'
                        ]
                    }
                }
            ],
            [
                'modify',
                {}
            ]
        ];
        this.activateInteractions(defaultInteractions);
    }
    activateInteractions(interactions) {
        const interactionsMap = {
            draw: (activate)=>activate ? 'activateDrawInteraction' : 'deactivateDrawInteraction',
            modify: (activate)=>activate ? 'activateModifyInteraction' : 'deactivateModifyInteraction',
            translate: (activate)=>activate ? 'activateTranslateInteraction' : 'deactivateTranslateInteraction',
            snap: (activate)=>activate ? 'activateSnapInteraction' : 'deactivateSnapInteraction',
            dragPan: (activate)=>activate ? 'activateDragPanInteraction' : 'deactivateDragPanInteraction',
            dragZoom: (activate)=>activate ? 'activateDragZoomInteraction' : 'deactivateDragZoomInteraction',
            select: (activate)=>activate ? 'activateSelectInteraction' : 'deactivateSelectInteraction'
        };
        const availableInteractionsName = Object.keys(interactionsMap);
        availableInteractionsName.forEach((availableInteractionName)=>{
            const interaction = interactions.find((interaction)=>interaction[0] === availableInteractionName);
            if (!interaction) {
                const deactivateInteractionMethod = interactionsMap[availableInteractionName](false);
                this.viewer[deactivateInteractionMethod]();
            } else {
                const [name, config] = interaction;
                const activateInteractionMethod = interactionsMap[name](true);
                this.viewer[activateInteractionMethod](config);
            }
        });
    }
    _getMapView() {
        const map = this._getMap();
        return map.getView();
    }
    _getMap() {
        const symbols = Object.getOwnPropertySymbols(this.viewer);
        const _map = symbols.find((s)=>String(s) === 'Symbol(map)');
        window['map'] = this.viewer[_map];
        return this.viewer[_map];
    }
    getViewState() {
        const view = this._getMapView();
        return {
            center: view.getCenter(),
            resolution: view.getResolution(),
            zoom: view.getZoom()
        };
    }
    setViewState(viewState) {
        const view = this._getMapView();
        view.setZoom(viewState.zoom);
        view.setResolution(viewState.resolution);
        view.setCenter(viewState.center);
    }
    setViewStateByExtent(roiAnnotation) {
        const coordinates = roiAnnotation.getCoordinates();
        if (Array.isArray(coordinates[0]) && !coordinates[2]) {
            this._jumpToPolyline(coordinates);
        } else if (Array.isArray(coordinates[0])) {
            this._jumpToPolygonOrEllipse(coordinates);
        } else {
            this._jumpToPoint(coordinates);
        }
    }
    _jumpToPoint(coord) {
        const pyramid = this.viewer[this._pyramid].metadata;
        const mappedCoord = coordinateFormatScoord3d2Geometry(coord, pyramid);
        const view = this._getMapView();
        view.setCenter(mappedCoord);
    }
    _jumpToPolyline(coord) {
        const pyramid = this.viewer[this._pyramid].metadata;
        const mappedCoord = coordinateFormatScoord3d2Geometry(coord, pyramid);
        const view = this._getMapView();
        const x = mappedCoord[0];
        const y = mappedCoord[1];
        const xab = (x[0] + y[0]) / 2;
        const yab = (x[1] + y[1]) / 2;
        const midpoint = [
            xab,
            yab
        ];
        view.setCenter(midpoint);
    }
    _jumpToPolygonOrEllipse(coordinates) {
        const pyramid = this.viewer[this._pyramid].metadata;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        coordinates.forEach((coord)=>{
            let mappedCoord = coordinateFormatScoord3d2Geometry(coord, pyramid);
            const [x, y] = mappedCoord;
            if (x < minX) {
                minX = x;
            } else if (x > maxX) {
                maxX = x;
            }
            if (y < minY) {
                minY = y;
            } else if (y > maxY) {
                maxY = y;
            }
        });
        const width = maxX - minX;
        const height = maxY - minY;
        minX -= 0.5 * width;
        maxX += 0.5 * width;
        minY -= 0.5 * height;
        maxY += 0.5 * height;
        const map = this._getMap();
        map.getView().fit([
            minX,
            minY,
            maxX,
            maxY
        ], map.getSize());
    }
}

/* export default */ var viewerManager = (ViewerManager);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/areaOfPolygon.js
function areaOfPolygon(coordinates) {
    const n = coordinates.length;
    let area = 0.0;
    let j = n - 1;
    for(let i = 0; i < n; i++){
        area += (coordinates[j][0] + coordinates[i][0]) * (coordinates[j][1] - coordinates[i][1]);
        j = i; // j is previous vertex to i
    } // Return absolute value of half the sum
    // (The value is halved as we are summing up triangles, not rectangles).
    return Math.abs(area / 2.0);
}

// EXTERNAL MODULE: ../i18n/src/index.js + 288 modules
var i18n_src = __webpack_require__(54887);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/RoiAnnotation.js



const RoiAnnotation_EVENTS = {
    LABEL_UPDATED: 'labelUpdated',
    GRAPHIC_UPDATED: 'graphicUpdated',
    VIEW_UPDATED: 'viewUpdated',
    REMOVED: 'removed'
}; /**
 * Represents a single annotation for the Microscopy Viewer
 */ 
class RoiAnnotation extends core_src.PubSubService {
    constructor(roiGraphic, studyInstanceUID, seriesInstanceUID, label = '', viewState = null){
        super(RoiAnnotation_EVENTS);
        this.uid = roiGraphic.uid;
        this.roiGraphic = roiGraphic;
        this.studyInstanceUID = studyInstanceUID;
        this.seriesInstanceUID = seriesInstanceUID;
        this.label = label;
        this.viewState = viewState;
        this.setMeasurements(roiGraphic);
    }
    getScoord3d() {
        const roiGraphic = this.roiGraphic;
        const roiGraphicSymbols = Object.getOwnPropertySymbols(roiGraphic);
        const _scoord3d = roiGraphicSymbols.find((s)=>String(s) === 'Symbol(scoord3d)');
        return roiGraphic[_scoord3d];
    }
    getCoordinates() {
        const scoord3d = this.getScoord3d();
        const scoord3dSymbols = Object.getOwnPropertySymbols(scoord3d);
        const _coordinates = scoord3dSymbols.find((s)=>String(s) === 'Symbol(coordinates)');
        const coordinates = scoord3d[_coordinates];
        return coordinates;
    }
    destroy() {
        this._broadcastEvent(RoiAnnotation_EVENTS.REMOVED, this);
    }
    setRoiGraphic(roiGraphic) {
        this.roiGraphic = roiGraphic;
        this.setMeasurements();
        this._broadcastEvent(RoiAnnotation_EVENTS.GRAPHIC_UPDATED, this);
    }
    setMeasurements() {
        const type = this.roiGraphic.scoord3d.graphicType;
        const coordinates = this.roiGraphic.scoord3d.graphicData;
        switch(type){
            case 'ELLIPSE':
                const point1 = coordinates[0];
                const point2 = coordinates[1];
                let xLength2 = point2[0] - point1[0];
                let yLength2 = point2[1] - point1[1];
                xLength2 *= xLength2;
                yLength2 *= yLength2;
                const length = Math.sqrt(xLength2 + yLength2);
                const radius = length / 2;
                const areaEllipse = Math.PI * radius * radius;
                this._area = areaEllipse;
                this._length = undefined;
                break;
            case 'POLYGON':
                const areaPolygon = areaOfPolygon(coordinates);
                this._area = areaPolygon;
                this._length = undefined;
                break;
            case 'POINT':
                this._area = undefined;
                this._length = undefined;
                break;
            case 'POLYLINE':
                let len = 0;
                for(let i = 1; i < coordinates.length; i++){
                    const p1 = coordinates[i - 1];
                    const p2 = coordinates[i];
                    let xLen = p2[0] - p1[0];
                    let yLen = p2[1] - p1[1];
                    xLen *= xLen;
                    yLen *= yLen;
                    len += Math.sqrt(xLen + yLen);
                }
                this._area = undefined;
                this._length = len;
                break;
        }
    }
    setViewState(viewState) {
        this.viewState = viewState;
        this._broadcastEvent(RoiAnnotation_EVENTS.VIEW_UPDATED, this);
    }
    setLabel(label, finding) {
        this.label = label || finding && finding.CodeMeaning;
        this.finding = finding || {
            CodingSchemeDesignator: '@ohif/extension-dicom-microscopy',
            CodeValue: label,
            CodeMeaning: label
        };
        this._broadcastEvent(RoiAnnotation_EVENTS.LABEL_UPDATED, this);
    }
    getLabel() {
        const label = this.label ? `${this.label}` : '';
        return label;
    }
    getDetailedLabel() {
        const translatedEmpty = i18n_src["default"]?.t('MeasurementTable:empty') || '(empty)';
        const label = this.label ? `${this.label}` : translatedEmpty;
        return label;
    }
    getLength() {
        return this._length;
    }
    getArea() {
        return this._area;
    }
}

/* export default */ var utils_RoiAnnotation = (RoiAnnotation);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/services/MicroscopyService.ts




const MicroscopyService_EVENTS = {
    ANNOTATION_UPDATED: 'annotationUpdated',
    ANNOTATION_SELECTED: 'annotationSelected',
    ANNOTATION_REMOVED: 'annotationRemoved',
    RELABEL: 'relabel',
    DELETE: 'delete'
}; /**
 * MicroscopyService is responsible to manage multiple third-party API's
 * microscopy viewers expose methods to manage the interaction with these
 * viewers and handle their ROI graphics to create, remove and modify the
 * ROI annotations relevant to the application
 */ 
class MicroscopyService extends core_src.PubSubService {
    static REGISTRATION = (servicesManager)=>{
        return {
            name: 'microscopyService',
            altName: 'MicroscopyService',
            create: (props)=>{
                return new MicroscopyService(props);
            }
        };
    };
    managedViewers = new Set();
    roiUids = new Set();
    annotations = {};
    selectedAnnotation = null;
    pendingFocus = false;
    constructor({ servicesManager, extensionManager }){
        super(MicroscopyService_EVENTS);
        this.servicesManager = servicesManager;
        this.peerImport = extensionManager.appConfig.peerImport;
        this._onRoiAdded = this._onRoiAdded.bind(this);
        this._onRoiModified = this._onRoiModified.bind(this);
        this._onRoiRemoved = this._onRoiRemoved.bind(this);
        this._onRoiUpdated = this._onRoiUpdated.bind(this);
        this._onRoiSelected = this._onRoiSelected.bind(this);
        this.isROIsVisible = true;
    }
    clear() {
        this.managedViewers.forEach((managedViewer)=>managedViewer.destroy());
        this.managedViewers.clear();
        for(const key in this.annotations){
            delete this.annotations[key];
        }
        this.roiUids.clear();
        this.selectedAnnotation = null;
        this.pendingFocus = false;
    }
    clearAnnotations() {
        Object.keys(this.annotations).forEach((uid)=>{
            this.removeAnnotation(this.annotations[uid]);
        });
    }
    importDicomMicroscopyViewer() {
        return this.peerImport('dicom-microscopy-viewer');
    }
    _onRoiAdded(data) {
        const { roiGraphic, managedViewer, label } = data;
        const { studyInstanceUID, seriesInstanceUID } = managedViewer;
        const viewState = managedViewer.getViewState();
        const roiAnnotation = new utils_RoiAnnotation(roiGraphic, studyInstanceUID, seriesInstanceUID, '', viewState);
        this.roiUids.add(roiGraphic.uid);
        this.annotations[roiGraphic.uid] = roiAnnotation;
        roiAnnotation.subscribe(RoiAnnotation_EVENTS.LABEL_UPDATED, ()=>{
            this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_UPDATED, roiAnnotation);
        });
        if (label !== undefined) {
            roiAnnotation.setLabel(label);
        } else {
            const onRelabel = (item)=>managedViewer.updateROIProperties({
                    uid: roiGraphic.uid,
                    properties: {
                        label: item.label,
                        finding: item.finding
                    }
                });
            this.triggerRelabel(roiAnnotation, true, onRelabel);
        }
    }
    _onRoiModified(data) {
        const { roiGraphic, managedViewer } = data;
        const roiAnnotation = this.getAnnotation(roiGraphic.uid);
        if (!roiAnnotation) {
            return;
        }
        roiAnnotation.setRoiGraphic(roiGraphic);
        roiAnnotation.setViewState(managedViewer.getViewState());
    }
    _onRoiRemoved(data) {
        const { roiGraphic } = data;
        this.roiUids.delete(roiGraphic.uid);
        this.annotations[roiGraphic.uid].destroy();
        delete this.annotations[roiGraphic.uid];
        this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_REMOVED, roiGraphic);
    }
    _onRoiUpdated(data) {
        const { roiGraphic, managedViewer } = data;
        this.synchronizeViewers(managedViewer);
        this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_UPDATED, this.getAnnotation(roiGraphic.uid));
    }
    _onRoiSelected(data) {
        const { roiGraphic } = data;
        const selectedAnnotation = this.getAnnotation(roiGraphic.uid);
        if (selectedAnnotation && selectedAnnotation !== this.getSelectedAnnotation()) {
            if (this.selectedAnnotation) {
                this.clearSelection();
            }
            this.selectedAnnotation = selectedAnnotation;
            this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_SELECTED, selectedAnnotation);
        }
    }
    _addManagedViewerSubscriptions(managedViewer) {
        managedViewer._roiAddedSubscription = managedViewer.subscribe(EVENTS.ADDED, this._onRoiAdded);
        managedViewer._roiModifiedSubscription = managedViewer.subscribe(EVENTS.MODIFIED, this._onRoiModified);
        managedViewer._roiRemovedSubscription = managedViewer.subscribe(EVENTS.REMOVED, this._onRoiRemoved);
        managedViewer._roiUpdatedSubscription = managedViewer.subscribe(EVENTS.UPDATED, this._onRoiUpdated);
        managedViewer._roiSelectedSubscription = managedViewer.subscribe(EVENTS.UPDATED, this._onRoiSelected);
    }
    _removeManagedViewerSubscriptions(managedViewer) {
        managedViewer._roiAddedSubscription && managedViewer._roiAddedSubscription.unsubscribe();
        managedViewer._roiModifiedSubscription && managedViewer._roiModifiedSubscription.unsubscribe();
        managedViewer._roiRemovedSubscription && managedViewer._roiRemovedSubscription.unsubscribe();
        managedViewer._roiUpdatedSubscription && managedViewer._roiUpdatedSubscription.unsubscribe();
        managedViewer._roiSelectedSubscription && managedViewer._roiSelectedSubscription.unsubscribe();
        managedViewer._roiAddedSubscription = null;
        managedViewer._roiModifiedSubscription = null;
        managedViewer._roiRemovedSubscription = null;
        managedViewer._roiUpdatedSubscription = null;
        managedViewer._roiSelectedSubscription = null;
    }
    _getManagedViewersForSeries(studyInstanceUID, seriesInstanceUID) {
        const filter = (managedViewer)=>managedViewer.studyInstanceUID === studyInstanceUID && managedViewer.seriesInstanceUID === seriesInstanceUID;
        return Array.from(this.managedViewers).filter(filter);
    }
    getManagedViewersForStudy(studyInstanceUID) {
        const filter = (managedViewer)=>managedViewer.studyInstanceUID === studyInstanceUID;
        return Array.from(this.managedViewers).filter(filter);
    }
    getManagedViewersForViewport(viewportId) {
        const filter = (managedViewer)=>managedViewer.viewportId === viewportId;
        return Array.from(this.managedViewers).filter(filter);
    }
    _restoreAnnotations(managedViewer) {
        const { studyInstanceUID, seriesInstanceUID } = managedViewer;
        const annotations = this.getAnnotationsForSeries(studyInstanceUID, seriesInstanceUID);
        annotations.forEach((roiAnnotation)=>{
            managedViewer.addRoiGraphic(roiAnnotation.roiGraphic);
        });
    }
    addViewer(viewer, viewportId, container, studyInstanceUID, seriesInstanceUID) {
        const existingViewer = Array.from(this.managedViewers).find((mv)=>mv.viewportId === viewportId);
        if (existingViewer) {
            this.removeViewer(existingViewer.viewer);
        }
        const managedViewer = new viewerManager(viewer, viewportId, container, studyInstanceUID, seriesInstanceUID);
        this._restoreAnnotations(managedViewer);
        viewer._manager = managedViewer;
        this.managedViewers.add(managedViewer); // this._potentiallyLoadSR(studyInstanceUID, displaySets);
        this._addManagedViewerSubscriptions(managedViewer);
        if (this.pendingFocus) {
            this.pendingFocus = false;
            this.focusAnnotation(this.selectedAnnotation, viewportId);
        }
        return managedViewer;
    }
    _potentiallyLoadSR(StudyInstanceUID, displaySets) {
        const studyMetadata = core_src.DicomMetadataStore.getStudy(StudyInstanceUID);
        const smDisplaySet = displaySets.find((ds)=>ds.Modality === 'SM');
        const { FrameOfReferenceUID, othersFrameOfReferenceUID } = smDisplaySet;
        if (!studyMetadata) {
            return;
        }
        let derivedDisplaySets = FrameOfReferenceUID ? displaySets.filter((ds)=>ds.ReferencedFrameOfReferenceUID === FrameOfReferenceUID || // sometimes each depth instance has the different FrameOfReferenceID
            othersFrameOfReferenceUID.includes(ds.ReferencedFrameOfReferenceUID)) : [];
        if (!derivedDisplaySets.length) {
            return;
        }
        derivedDisplaySets = derivedDisplaySets.filter((ds)=>ds.Modality === 'SR');
        if (derivedDisplaySets.some((ds)=>ds.isLoaded === true)) {
            return;
        } // find most recent and load it.
        let recentDateTime = 0;
        let recentDisplaySet = derivedDisplaySets[0];
        derivedDisplaySets.forEach((ds)=>{
            const dateTime = Number(`${ds.SeriesDate}${ds.SeriesTime}`);
            if (dateTime > recentDateTime) {
                recentDateTime = dateTime;
                recentDisplaySet = ds;
            }
        });
        if (recentDisplaySet.isLoading) {
            return;
        }
        recentDisplaySet.isLoading = true;
        recentDisplaySet.load(smDisplaySet);
    }
    removeViewer(viewer) {
        const managedViewer = viewer._manager;
        this._removeManagedViewerSubscriptions(managedViewer);
        managedViewer.destroy();
        this.managedViewers.delete(managedViewer);
    }
    toggleROIsVisibility() {
        this.isROIsVisible ? this.hideROIs() : this.showROIs();
        this.isROIsVisible = !this.isROIsVisible;
    }
    hideROIs() {
        this.managedViewers.forEach((mv)=>mv.hideROIs());
    }
    showROIs() {
        this.managedViewers.forEach((mv)=>mv.showROIs());
    }
    getAnnotation(uid) {
        return this.annotations[uid];
    }
    getAnnotations() {
        const annotations = [];
        Object.keys(this.annotations).forEach((uid)=>{
            annotations.push(this.getAnnotation(uid));
        });
        return annotations;
    }
    getAnnotationsForStudy(studyInstanceUID) {
        const filter = (a)=>a.studyInstanceUID === studyInstanceUID;
        return this.getAnnotations().filter(filter);
    }
    getAnnotationsForSeries(studyInstanceUID, seriesInstanceUID) {
        const filter = (annotation)=>annotation.studyInstanceUID === studyInstanceUID && annotation.seriesInstanceUID === seriesInstanceUID;
        return this.getAnnotations().filter(filter);
    }
    getSelectedAnnotation() {
        return this.selectedAnnotation;
    }
    clearSelection() {
        if (this.selectedAnnotation) {
            this.setROIStyle(this.selectedAnnotation.uid, {
                stroke: {
                    color: '#00ff00'
                }
            });
        }
        this.selectedAnnotation = null;
    }
    selectAnnotation(roiAnnotation) {
        if (this.selectedAnnotation) {
            this.clearSelection();
        }
        this.selectedAnnotation = roiAnnotation;
        this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_SELECTED, roiAnnotation);
        this.setROIStyle(roiAnnotation.uid, utils_styles.active);
    }
    toggleOverviewMap(viewportId) {
        const managedViewers = Array.from(this.managedViewers);
        const managedViewer = managedViewers.find((mv)=>mv.viewportId === viewportId);
        if (managedViewer) {
            managedViewer.toggleOverviewMap();
        }
    }
    removeAnnotation(roiAnnotation) {
        const { uid, studyInstanceUID, seriesInstanceUID } = roiAnnotation;
        const filter = (managedViewer)=>managedViewer.studyInstanceUID === studyInstanceUID && managedViewer.seriesInstanceUID === seriesInstanceUID;
        const managedViewers = Array.from(this.managedViewers).filter(filter);
        managedViewers.forEach((managedViewer)=>managedViewer.removeRoiGraphic(uid));
        if (this.annotations[uid]) {
            this.roiUids.delete(uid);
            this.annotations[uid].destroy();
            delete this.annotations[uid];
            this._broadcastEvent(MicroscopyService_EVENTS.ANNOTATION_REMOVED, roiAnnotation);
        }
    }
    focusAnnotation(roiAnnotation, viewportId) {
        const filter = (mv)=>mv.viewportId === viewportId;
        const managedViewer = Array.from(this.managedViewers).find(filter);
        if (managedViewer) {
            managedViewer.setViewStateByExtent(roiAnnotation);
        } else {
            this.pendingFocus = true;
        }
    }
    synchronizeViewers(baseManagedViewer) {
        const { studyInstanceUID, seriesInstanceUID } = baseManagedViewer;
        const managedViewers = this._getManagedViewersForSeries(studyInstanceUID, seriesInstanceUID); // Prevent infinite loops arrising from updates.
        managedViewers.forEach((managedViewer)=>this._removeManagedViewerSubscriptions(managedViewer));
        managedViewers.forEach((managedViewer)=>{
            if (managedViewer === baseManagedViewer) {
                return;
            }
            const annotations = this.getAnnotationsForSeries(studyInstanceUID, seriesInstanceUID);
            managedViewer.clearRoiGraphics();
            annotations.forEach((roiAnnotation)=>{
                managedViewer.addRoiGraphic(roiAnnotation.roiGraphic);
            });
        });
        managedViewers.forEach((managedViewer)=>this._addManagedViewerSubscriptions(managedViewer));
    }
    activateInteractions(interactions) {
        this.managedViewers.forEach((mv)=>mv.activateInteractions(interactions));
        this.activeInteractions = interactions;
    }
    getActiveInteractions() {
        return this.activeInteractions;
    }
    triggerRelabel(roiAnnotation, newAnnotation = false, onRelabel) {
        if (!onRelabel) {
            onRelabel = ({ label })=>this.managedViewers.forEach((mv)=>mv.updateROIProperties({
                        uid: roiAnnotation.uid,
                        properties: {
                            label
                        }
                    }));
        }
        this._broadcastEvent(MicroscopyService_EVENTS.RELABEL, {
            roiAnnotation,
            deleteCallback: ()=>this.removeAnnotation(roiAnnotation),
            successCallback: onRelabel,
            newAnnotation
        });
    }
    triggerDelete(roiAnnotation) {
        this._broadcastEvent(MicroscopyService_EVENTS.DELETE, roiAnnotation);
    }
    setROIStyle(uid, styleOptions) {
        this.managedViewers.forEach((mv)=>mv.setROIStyle(uid, styleOptions));
    }
    getAllManagedViewers() {
        return Array.from(this.managedViewers);
    }
}


// EXTERNAL MODULE: ../../node_modules/dcmjs/index.mjs
var dcmjs = __webpack_require__(60593);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/DEVICE_OBSERVER_UID.js
// We need to define a UID for this extension as a device, and it should be the same for all saves:
const DEVICE_OBSERVER_UID_uid = '2.25.285241207697168520771311899641885187923';
/* export default */ var DEVICE_OBSERVER_UID = (DEVICE_OBSERVER_UID_uid);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/constructSR.ts


 /**
 *
 * @param {*} metadata - Microscopy Image instance metadata
 * @param {*} SeriesDescription - SR description
 * @param {*} annotations - Annotations
 *
 * @return Comprehensive3DSR dataset
 */ 
function constructSR(metadata, { SeriesDescription, SeriesNumber }, annotations) {
    if (!metadata.SpecimenDescriptionSequence) {
        metadata.SpecimenDescriptionSequence = {
            SpecimenUID: metadata.SeriesInstanceUID,
            SpecimenIdentifier: metadata.SeriesDescription
        };
    }
    const { SpecimenDescriptionSequence } = metadata; // construct Comprehensive3DSR dataset
    const observationContext = new dcmjs["default"].sr.templates.ObservationContext({
        observerPersonContext: new dcmjs["default"].sr.templates.ObserverContext({
            observerType: new dcmjs["default"].sr.coding.CodedConcept({
                value: '121006',
                schemeDesignator: 'DCM',
                meaning: 'Person'
            }),
            observerIdentifyingAttributes: new dcmjs["default"].sr.templates.PersonObserverIdentifyingAttributes({
                name: '@ohif/extension-dicom-microscopy'
            })
        }),
        observerDeviceContext: new dcmjs["default"].sr.templates.ObserverContext({
            observerType: new dcmjs["default"].sr.coding.CodedConcept({
                value: '121007',
                schemeDesignator: 'DCM',
                meaning: 'Device'
            }),
            observerIdentifyingAttributes: new dcmjs["default"].sr.templates.DeviceObserverIdentifyingAttributes({
                uid: DEVICE_OBSERVER_UID
            })
        }),
        subjectContext: new dcmjs["default"].sr.templates.SubjectContext({
            subjectClass: new dcmjs["default"].sr.coding.CodedConcept({
                value: '121027',
                schemeDesignator: 'DCM',
                meaning: 'Specimen'
            }),
            subjectClassSpecificContext: new dcmjs["default"].sr.templates.SubjectContextSpecimen({
                uid: SpecimenDescriptionSequence.SpecimenUID,
                identifier: SpecimenDescriptionSequence.SpecimenIdentifier || metadata.SeriesInstanceUID,
                containerIdentifier: metadata.ContainerIdentifier || metadata.SeriesInstanceUID
            })
        })
    });
    const imagingMeasurements = [];
    for(let i = 0; i < annotations.length; i++){
        const { roiGraphic: roi, label } = annotations[i];
        let { measurements, evaluations, marker, presentationState } = roi.properties;
        console.log('[SR] storing marker...', marker);
        console.log('[SR] storing measurements...', measurements);
        console.log('[SR] storing evaluations...', evaluations);
        console.log('[SR] storing presentation state...', presentationState);
        if (presentationState) {
            presentationState.marker = marker;
        } /** Avoid incompatibility with dcmjs */ 
        measurements = measurements.map((measurement)=>{
            const ConceptName = Array.isArray(measurement.ConceptNameCodeSequence) ? measurement.ConceptNameCodeSequence[0] : measurement.ConceptNameCodeSequence;
            const MeasuredValue = Array.isArray(measurement.MeasuredValueSequence) ? measurement.MeasuredValueSequence[0] : measurement.MeasuredValueSequence;
            const MeasuredValueUnits = Array.isArray(MeasuredValue.MeasurementUnitsCodeSequence) ? MeasuredValue.MeasurementUnitsCodeSequence[0] : MeasuredValue.MeasurementUnitsCodeSequence;
            return new dcmjs["default"].sr.valueTypes.NumContentItem({
                name: new dcmjs["default"].sr.coding.CodedConcept({
                    meaning: ConceptName.CodeMeaning,
                    value: ConceptName.CodeValue,
                    schemeDesignator: ConceptName.CodingSchemeDesignator
                }),
                value: Number(Array.isArray(MeasuredValue.NumericValue) ? MeasuredValue.NumericValue[0] : MeasuredValue.NumericValue),
                unit: new dcmjs["default"].sr.coding.CodedConcept({
                    value: MeasuredValueUnits.CodeValue,
                    meaning: MeasuredValueUnits.CodeMeaning,
                    schemeDesignator: MeasuredValueUnits.CodingSchemeDesignator
                })
            });
        }); /** Avoid incompatibility with dcmjs */ 
        evaluations = evaluations.map((evaluation)=>{
            const ConceptName = Array.isArray(evaluation.ConceptNameCodeSequence) ? evaluation.ConceptNameCodeSequence[0] : evaluation.ConceptNameCodeSequence;
            return new dcmjs["default"].sr.valueTypes.TextContentItem({
                name: new dcmjs["default"].sr.coding.CodedConcept({
                    value: ConceptName.CodeValue,
                    meaning: ConceptName.CodeMeaning,
                    schemeDesignator: ConceptName.CodingSchemeDesignator
                }),
                value: evaluation.TextValue,
                relationshipType: evaluation.RelationshipType
            });
        });
        const identifier = `ROI #${i + 1}`;
        const group = new dcmjs["default"].sr.templates.PlanarROIMeasurementsAndQualitativeEvaluations({
            trackingIdentifier: new dcmjs["default"].sr.templates.TrackingIdentifier({
                uid: roi.uid,
                identifier: presentationState ? identifier.concat(`(${JSON.stringify(presentationState)})`) : identifier
            }),
            referencedRegion: new dcmjs["default"].sr.contentItems.ImageRegion3D({
                graphicType: roi.scoord3d.graphicType,
                graphicData: roi.scoord3d.graphicData,
                frameOfReferenceUID: roi.scoord3d.frameOfReferenceUID
            }),
            findingType: new dcmjs["default"].sr.coding.CodedConcept({
                value: label,
                schemeDesignator: '@ohif/extension-dicom-microscopy',
                meaning: 'FREETEXT'
            }),
            /** Evaluations will conflict with current tracking identifier */ /** qualitativeEvaluations: evaluations, */ measurements
        });
        imagingMeasurements.push(...group);
    }
    const measurementReport = new dcmjs["default"].sr.templates.MeasurementReport({
        languageOfContentItemAndDescendants: new dcmjs["default"].sr.templates.LanguageOfContentItemAndDescendants({}),
        observationContext,
        procedureReported: new dcmjs["default"].sr.coding.CodedConcept({
            value: '112703',
            schemeDesignator: 'DCM',
            meaning: 'Whole Slide Imaging'
        }),
        imagingMeasurements
    });
    const writerHeader = core_src.utils.getOhifWriterHeader('dcmjs', 'dcmjs', "1.1.0");
    const dataset = new dcmjs["default"].sr.documents.Comprehensive3DSR({
        content: measurementReport[0],
        evidence: [
            metadata
        ],
        seriesInstanceUID: dcmjs["default"].data.DicomMetaDictionary.uid(),
        seriesNumber: SeriesNumber,
        seriesDescription: SeriesDescription || 'Whole slide imaging structured report',
        sopInstanceUID: dcmjs["default"].data.DicomMetaDictionary.uid(),
        instanceNumber: 1,
        manufacturer: writerHeader.Manufacturer
    }); // The constructor does not take the model name or the software versions.
    dataset.ManufacturerModelName = writerHeader.ManufacturerModelName;
    dataset.SoftwareVersions = writerHeader.SoftwareVersions;
    dataset.SpecificCharacterSet = 'ISO_IR 192';
    const fileMetaInformationVersionArray = new Uint8Array(2);
    fileMetaInformationVersionArray[1] = 1;
    dataset._meta = {
        FileMetaInformationVersion: {
            Value: [
                fileMetaInformationVersionArray.buffer
            ],
            vr: 'OB'
        },
        MediaStorageSOPClassUID: dataset.sopClassUID,
        MediaStorageSOPInstanceUID: dataset.sopInstanceUID,
        TransferSyntaxUID: {
            Value: [
                '1.2.840.10008.1.2.1'
            ],
            vr: 'UI'
        },
        ImplementationClassUID: {
            Value: [
                dcmjs["default"].data.DicomMetaDictionary.uid()
            ],
            vr: 'UI'
        },
        ImplementationVersionName: {
            Value: [
                '@ohif/extension-dicom-microscopy'
            ],
            vr: 'SH'
        }
    };
    return dataset;
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/components/MicroscopyPanel/MicroscopyPanel.tsx









const { downloadDicom } = core_src.utils;
let saving = false; /**
 * Writes the constructed SR dataset out - to a file when the data source is the
 * download pseudo-source, otherwise to the data source itself - and reports the
 * outcome. Always clears the `saving` re-entrancy guard.
 *
 * Lives at module scope so it can keep a real `finally`: the compiler cannot yet
 * lower a `try` with a finalizer, and moving the reset after the `try`/`catch`
 * instead would leave the guard stuck if the `catch` itself threw.
 */ 
async function storeDataset(dataset, dataSource, onSaveComplete) {
    try {
        if (!dataSource) {
            console.error('Server unspecified');
            return;
        }
        if (dataSource.wadoRoot == 'saveDicom') {
            const part10Buffer = datasetToBuffer(dataset);
            downloadDicom(part10Buffer, {
                filename: `sr-microscopy.dcm`
            });
        } else {
            const { StudyInstanceUID } = dataset;
            await dataSource.store.dicom(dataset);
            if (StudyInstanceUID) {
                dataSource.deleteStudyMetadataPromise(StudyInstanceUID);
            }
        }
        onSaveComplete({
            title: 'SR Saved',
            message: 'Measurements downloaded successfully',
            type: 'success'
        });
    } catch (error) {
        onSaveComplete({
            title: 'SR Save Failed',
            message: error.message || error.toString(),
            type: 'error'
        });
    } finally{
        saving = false;
    }
}
const { datasetToBuffer } = dcmjs["default"].data;
const formatArea = (area)=>{
    let mult = 1;
    let unit = 'mm';
    if (area > 1000000) {
        unit = 'm';
        mult = 1 / 1000000;
    } else if (area < 1) {
        unit = 'μm';
        mult = 1000000;
    }
    return `${(area * mult).toFixed(2)} ${unit}²`;
};
const formatLength = (length, unit)=>{
    let mult = 1;
    if (unit == 'km' || !unit && length > 1000000) {
        unit = 'km';
        mult = 1 / 1000000;
    } else if (unit == 'm' || !unit && length > 1000) {
        unit = 'm';
        mult = 1 / 1000;
    } else if (unit == 'μm' || !unit && length < 1) {
        unit = 'μm';
        mult = 1000;
    } else if (unit && unit != 'mm') {
        throw new Error(`Unknown length unit ${unit}`);
    } else {
        unit = 'mm';
    }
    return `${(length * mult).toFixed(2)} ${unit}`;
}; /**
 * Microscopy Measurements Panel Component
 *
 * @param props
 * @returns
 */ 
function MicroscopyPanel(props) {
    const $ = (0,compiler_runtime.c)(42);
    const { microscopyService } = props.servicesManager.services;
    const [studyInstanceUID, setStudyInstanceUID] = (0,react.useState)(null);
    let t0;
    if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[0] = t0;
    } else {
        t0 = $[0];
    }
    const [roiAnnotations, setRoiAnnotations] = (0,react.useState)(t0);
    const [selectedAnnotation, setSelectedAnnotation] = (0,react.useState)(null);
    const { servicesManager, extensionManager } = props;
    const { displaySetService } = servicesManager.services;
    let t1;
    if ($[1] !== displaySetService || $[2] !== props.activeViewportId || $[3] !== props.viewports) {
        t1 = ()=>{
            const viewport = props.viewports.get(props.activeViewportId);
            if (viewport?.displaySetInstanceUIDs[0]) {
                const displaySet = displaySetService.getDisplaySetByUID(viewport.displaySetInstanceUIDs[0]);
                if (displaySet) {
                    setStudyInstanceUID(displaySet.StudyInstanceUID);
                }
            }
        };
        $[1] = displaySetService;
        $[2] = props.activeViewportId;
        $[3] = props.viewports;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    let t2;
    if ($[5] !== props.activeViewportId || $[6] !== props.viewports) {
        t2 = [
            props.viewports,
            props.activeViewportId
        ];
        $[5] = props.activeViewportId;
        $[6] = props.viewports;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    (0,react.useEffect)(t1, t2);
    let t3;
    if ($[8] !== microscopyService || $[9] !== studyInstanceUID) {
        t3 = ()=>{
            const onAnnotationUpdated = ()=>{
                const roiAnnotations_0 = microscopyService.getAnnotationsForStudy(studyInstanceUID);
                setRoiAnnotations(roiAnnotations_0);
            };
            const onAnnotationSelected = ()=>{
                const selectedAnnotation_0 = microscopyService.getSelectedAnnotation();
                setSelectedAnnotation(selectedAnnotation_0);
            };
            const onAnnotationRemoved = ()=>{
                onAnnotationUpdated();
            };
            const { unsubscribe: unsubscribeAnnotationUpdated } = microscopyService.subscribe(MicroscopyService_EVENTS.ANNOTATION_UPDATED, onAnnotationUpdated);
            const { unsubscribe: unsubscribeAnnotationSelected } = microscopyService.subscribe(MicroscopyService_EVENTS.ANNOTATION_SELECTED, onAnnotationSelected);
            const { unsubscribe: unsubscribeAnnotationRemoved } = microscopyService.subscribe(MicroscopyService_EVENTS.ANNOTATION_REMOVED, onAnnotationRemoved);
            onAnnotationUpdated();
            onAnnotationSelected();
            return ()=>{
                unsubscribeAnnotationUpdated();
                unsubscribeAnnotationSelected();
                unsubscribeAnnotationRemoved();
            };
        };
        $[8] = microscopyService;
        $[9] = studyInstanceUID;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    let t4;
    if ($[11] !== studyInstanceUID) {
        t4 = [
            studyInstanceUID
        ];
        $[11] = studyInstanceUID;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    (0,react.useEffect)(t3, t4);
    const getAllDisplaySets = (studyMetadata)=>{
        let allDisplaySets = [];
        studyMetadata.series.forEach((series)=>{
            const displaySets = displaySetService.getDisplaySetsForSeries(series.SeriesInstanceUID);
            allDisplaySets = allDisplaySets.concat(displaySets);
        });
        return allDisplaySets;
    };
    const saveFunction = async (SeriesDescription)=>{
        const dataSource = extensionManager.getActiveDataSource()[0];
        const { onSaveComplete } = props;
        const annotations_0 = microscopyService.getAnnotationsForStudy(studyInstanceUID);
        saving = true;
        const studyMetadata_0 = core_src.DicomMetadataStore.getStudy(studyInstanceUID);
        const displaySets_0 = getAllDisplaySets(studyMetadata_0);
        const smDisplaySet = displaySets_0.find(_temp);
        const dsWithMetadata = displaySets_0.filter(_temp2);
        const seriesNumbers = dsWithMetadata.map(_temp3);
        const maxSeriesNumber = Math.max(...seriesNumbers, 4700);
        const SeriesNumber = maxSeriesNumber + 1;
        const { instance: metadata } = smDisplaySet;
        const dataset = constructSR(metadata, {
            SeriesDescription,
            SeriesNumber
        }, annotations_0);
        await storeDataset(dataset, dataSource, onSaveComplete);
    };
    let t5;
    if ($[13] !== microscopyService || $[14] !== props.activeViewportId) {
        t5 = (t6)=>{
            const { uid } = t6;
            const roiAnnotation = microscopyService.getAnnotation(uid);
            microscopyService.selectAnnotation(roiAnnotation);
            microscopyService.focusAnnotation(roiAnnotation, props.activeViewportId);
        };
        $[13] = microscopyService;
        $[14] = props.activeViewportId;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    const onMeasurementItemClickHandler = t5;
    let t6;
    if ($[16] !== props.commandsManager) {
        t6 = (t7)=>{
            const { uid: uid_0 } = t7;
            props.commandsManager.runCommand("setLabel", {
                uid: uid_0
            }, "MICROSCOPY");
        };
        $[16] = props.commandsManager;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    const onMeasurementItemEditHandler = t6;
    let t7;
    if ($[18] !== microscopyService) {
        t7 = (t8)=>{
            const { uid: uid_1 } = t8;
            const roiAnnotation_0 = microscopyService.getAnnotation(uid_1);
            microscopyService.removeAnnotation(roiAnnotation_0);
        };
        $[18] = microscopyService;
        $[19] = t7;
    } else {
        t7 = $[19];
    }
    const onMeasurementDeleteHandler = t7;
    let t10;
    let t11;
    let t8;
    let t9;
    if ($[20] !== onMeasurementDeleteHandler || $[21] !== onMeasurementItemClickHandler || $[22] !== onMeasurementItemEditHandler || $[23] !== roiAnnotations || $[24] !== selectedAnnotation) {
        let t12;
        if ($[29] !== selectedAnnotation) {
            t12 = (roiAnnotation_1, index)=>{
                const label = roiAnnotation_1.getDetailedLabel();
                const area = roiAnnotation_1.getArea();
                const length = roiAnnotation_1.getLength();
                const shortAxisLength = roiAnnotation_1.roiGraphic.properties.shortAxisLength;
                const isSelected = selectedAnnotation === roiAnnotation_1;
                const { uid: uid_2 } = roiAnnotation_1;
                const displayText = [];
                if (area !== undefined) {
                    displayText.push(formatArea(area));
                } else {
                    if (length !== undefined) {
                        displayText.push(shortAxisLength ? `${formatLength(length, "\u03BCm")} x ${formatLength(shortAxisLength, "\u03BCm")}` : `${formatLength(length, "\u03BCm")}`);
                    }
                }
                return {
                    uid: uid_2,
                    index,
                    label,
                    isActive: isSelected,
                    displayText,
                    roiAnnotation: roiAnnotation_1
                };
            };
            $[29] = selectedAnnotation;
            $[30] = t12;
        } else {
            t12 = $[30];
        }
        const data = roiAnnotations.map(t12);
        t10 = "ohif-scrollbar overflow-y-auto overflow-x-hidden";
        t11 = "measurements-panel";
        t8 = "flex flex-col";
        let t13;
        if ($[31] !== onMeasurementDeleteHandler || $[32] !== onMeasurementItemClickHandler || $[33] !== onMeasurementItemEditHandler) {
            t13 = (item)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(src.DataRow, {
                    number: item.index + 1,
                    title: item.label,
                    isSelected: item.isActive,
                    onSelect: ()=>onMeasurementItemClickHandler({
                            uid: item.uid
                        }),
                    details: {
                        primary: item.displayText,
                        secondary: []
                    },
                    isVisible: true,
                    onToggleVisibility: _temp4,
                    isLocked: false,
                    onToggleLocked: _temp5,
                    onRename: ()=>onMeasurementItemEditHandler({
                            uid: item.uid,
                            isActive: item.isActive
                        }),
                    onDelete: ()=>onMeasurementDeleteHandler({
                            uid: item.uid,
                            isActive: item.isActive
                        }),
                    onColor: _temp6,
                    disableEditing: false,
                    description: item.displayText.join(", ")
                }, item.uid);
            $[31] = onMeasurementDeleteHandler;
            $[32] = onMeasurementItemClickHandler;
            $[33] = onMeasurementItemEditHandler;
            $[34] = t13;
        } else {
            t13 = $[34];
        }
        t9 = data.map(t13);
        $[20] = onMeasurementDeleteHandler;
        $[21] = onMeasurementItemClickHandler;
        $[22] = onMeasurementItemEditHandler;
        $[23] = roiAnnotations;
        $[24] = selectedAnnotation;
        $[25] = t10;
        $[26] = t11;
        $[27] = t8;
        $[28] = t9;
    } else {
        t10 = $[25];
        t11 = $[26];
        t8 = $[27];
        t9 = $[28];
    }
    let t12;
    if ($[35] !== t8 || $[36] !== t9) {
        t12 = /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: t8,
            children: t9
        });
        $[35] = t8;
        $[36] = t9;
        $[37] = t12;
    } else {
        t12 = $[37];
    }
    let t13;
    if ($[38] !== t10 || $[39] !== t11 || $[40] !== t12) {
        t13 = /*#__PURE__*/ (0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: t10,
                "data-cy": t11,
                children: t12
            })
        });
        $[38] = t10;
        $[39] = t11;
        $[40] = t12;
        $[41] = t13;
    } else {
        t13 = $[41];
    }
    return t13;
}
function _temp6() {}
function _temp5() {}
function _temp4() {}
function _temp3(ds_1) {
    return ds_1.metadata.SeriesNumber;
}
function _temp2(ds_0) {
    return ds_0.metadata && ds_0.metadata.SeriesNumber && typeof ds_0.metadata.SeriesNumber === "number";
}
function _temp(ds) {
    return ds.Modality === "SM";
}
const connectedMicroscopyPanel = (0,es.withTranslation)([
    'MicroscopyTable',
    'Common'
])(MicroscopyPanel);
/* export default */ var MicroscopyPanel_MicroscopyPanel = (connectedMicroscopyPanel);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/getPanelModule.tsx



 // TODO:
// - No loading UI exists yet
// - cancel promises when component is destroyed
// - show errors in UI for thumbnails if promise fails
function getPanelModule({ commandsManager, extensionManager, servicesManager }) {
    const wrappedMeasurementPanel = ({})=>{
        const [{ activeViewportId, viewports }] = (0,src.useViewportGrid)();
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(MicroscopyPanel_MicroscopyPanel, {
            viewports: viewports,
            activeViewportId: activeViewportId,
            onSaveComplete: ()=>{},
            onRejectComplete: ()=>{},
            commandsManager: commandsManager,
            servicesManager: servicesManager,
            extensionManager: extensionManager
        });
    };
    return [
        {
            name: 'measure',
            iconName: 'tab-linear',
            iconLabel: 'Measure',
            label: 'Measurements',
            secondaryLabel: 'Measurements',
            component: wrappedMeasurementPanel
        }
    ];
}

// EXTERNAL MODULE: ../../extensions/default/src/index.ts + 165 modules
var default_src = __webpack_require__(8575);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/getCommandsModule.ts



function getCommandsModule({ servicesManager, commandsManager, extensionManager }) {
    const { viewportGridService, uiDialogService, microscopyService } = servicesManager.services;
    const actions = {
        deleteMeasurement: ({ uid })=>{
            if (uid) {
                const roiAnnotation = microscopyService.getAnnotation(uid);
                if (roiAnnotation) {
                    microscopyService.removeAnnotation(roiAnnotation);
                }
            }
        },
        setLabel: async ({ uid })=>{
            const roiAnnotation = microscopyService.getAnnotation(uid);
            if (!roiAnnotation) {
                return;
            }
            const value = await (0,default_src.callInputDialog)({
                uiDialogService,
                title: i18n_src["default"].t('Tools:Edit Measurement Label'),
                placeholder: roiAnnotation.label || i18n_src["default"].t('Tools:Enter new label'),
                defaultValue: roiAnnotation.label
            });
            if (value != null) {
                roiAnnotation.setLabel(value);
                microscopyService.triggerRelabel(roiAnnotation);
            }
        },
        setToolActive: ({ toolName, toolGroupId = 'MICROSCOPY' })=>{
            const dragPanOnMiddle = [
                'dragPan',
                {
                    bindings: {
                        mouseButtons: [
                            'middle'
                        ]
                    }
                }
            ];
            const dragZoomOnRight = [
                'dragZoom',
                {
                    bindings: {
                        mouseButtons: [
                            'right'
                        ]
                    }
                }
            ];
            if ([
                'line',
                'box',
                'circle',
                'point',
                'polygon',
                'freehandpolygon',
                'freehandline'
            ].indexOf(toolName) >= 0) {
                const options = {
                    geometryType: toolName,
                    vertexEnabled: true,
                    styleOptions: utils_styles["default"],
                    bindings: {
                        mouseButtons: [
                            'left'
                        ]
                    }
                };
                if ('line' === toolName) {
                    options.minPoints = 2;
                    options.maxPoints = 2;
                } else if ('point' === toolName) {
                    delete options.styleOptions;
                    delete options.vertexEnabled;
                }
                microscopyService.activateInteractions([
                    [
                        'draw',
                        options
                    ],
                    dragPanOnMiddle,
                    dragZoomOnRight
                ]);
            } else if (toolName == 'dragPan') {
                microscopyService.activateInteractions([
                    [
                        'dragPan',
                        {
                            bindings: {
                                mouseButtons: [
                                    'left',
                                    'middle'
                                ]
                            }
                        }
                    ],
                    dragZoomOnRight
                ]);
            } else {
                microscopyService.activateInteractions([
                    [
                        toolName,
                        {
                            bindings: {
                                mouseButtons: [
                                    'left'
                                ]
                            }
                        }
                    ],
                    dragPanOnMiddle,
                    dragZoomOnRight
                ]);
            }
        },
        toggleOverlays: ()=>{
            const overlays = document.getElementsByClassName('microscopy-viewport-overlay');
            let onoff = false; // true if this will toggle on
            for(let i = 0; i < overlays.length; i++){
                if (i === 0) {
                    onoff = overlays.item(0).classList.contains('hidden');
                }
                overlays.item(i).classList.toggle('hidden');
            } // overview
            const { activeViewportId } = viewportGridService.getState();
            microscopyService.toggleOverviewMap(activeViewportId);
        },
        toggleAnnotations: ()=>{
            microscopyService.toggleROIsVisibility();
        }
    };
    const definitions = {
        deleteMeasurement: {
            commandFn: actions.deleteMeasurement
        },
        setLabel: {
            commandFn: actions.setLabel
        },
        setToolActive: {
            commandFn: actions.setToolActive
        },
        toggleOverlays: {
            commandFn: actions.toggleOverlays
        },
        toggleAnnotations: {
            commandFn: actions.toggleAnnotations
        }
    };
    return {
        actions,
        definitions,
        defaultContext: 'MICROSCOPY'
    };
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/getCustomizationModule.ts
function getCustomizationModule() {
    return [];
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/dcmCodeValues.js
const DCM_CODE_VALUES = {
    IMAGING_MEASUREMENTS: '126010',
    MEASUREMENT_GROUP: '125007',
    IMAGE_REGION: '111030',
    FINDING: '121071',
    TRACKING_UNIQUE_IDENTIFIER: '112039',
    LENGTH: '410668003',
    AREA: '42798000',
    SHORT_AXIS: 'G-A186',
    LONG_AXIS: 'G-A185',
    ELLIPSE_AREA: 'G-D7FE',
    ANNOTATION: '121071',
    ANNOTATION_GROUP: '121072',
    ANNOTATION_LABEL: '121073'
};
/* export default */ var dcmCodeValues = (DCM_CODE_VALUES);

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/toArray.js
function toArray(item) {
    return Array.isArray(item) ? item : [
        item
    ];
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/loadSR.ts



const MeasurementReport = dcmjs["default"].adapters.DICOMMicroscopyViewer.MeasurementReport; // Define as async so that it returns a promise, expected by the ViewportGrid
async function loadSR(microscopyService, microscopySRDisplaySet, referencedDisplaySet) {
    const naturalizedDataset = microscopySRDisplaySet.metadata;
    const { StudyInstanceUID, FrameOfReferenceUID } = referencedDisplaySet;
    const managedViewers = microscopyService.getManagedViewersForStudy(StudyInstanceUID);
    if (!managedViewers || !managedViewers.length) {
        return;
    }
    microscopySRDisplaySet.isLoaded = true;
    const { rois, labels } = await _getROIsFromToolState(microscopyService, naturalizedDataset, FrameOfReferenceUID);
    const managedViewer = managedViewers[0];
    for(let i = 0; i < rois.length; i++){
        // to each ROI, and when read for display, it is coming in as "TEXT"
        // evaluation.
        // As the Dicom Microscopy Viewer will override styles for "Text" evaluations
        // to hide all other geometries, we are going to manually remove that
        // evaluation item.
        const roi = rois[i];
        const roiSymbols = Object.getOwnPropertySymbols(roi);
        const _properties = roiSymbols.find((s)=>s.description === 'properties');
        const properties = roi[_properties];
        properties['evaluations'] = [];
        managedViewer.addRoiGraphicWithLabel(roi, labels[i]);
    }
}
async function _getROIsFromToolState(microscopyService, naturalizedDataset, FrameOfReferenceUID) {
    const toolState = MeasurementReport.generateToolState(naturalizedDataset);
    const tools = Object.getOwnPropertyNames(toolState); // Does a dynamic import to prevent the bundler from rebuilding the library
    const DICOMMicroscopyViewer = await microscopyService.importDicomMicroscopyViewer();
    const measurementGroupContentItems = _getMeasurementGroups(naturalizedDataset);
    const rois = [];
    const labels = [];
    tools.forEach((t)=>{
        const toolSpecificToolState = toolState[t];
        let scoord3d;
        const capsToolType = t.toUpperCase();
        const measurementGroupContentItemsForTool = measurementGroupContentItems.filter((mg)=>{
            const imageRegionContentItem = toArray(mg.ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.IMAGE_REGION);
            return imageRegionContentItem.GraphicType === capsToolType;
        });
        toolSpecificToolState.forEach((coordinates, index)=>{
            const properties = {};
            const options = {
                coordinates,
                frameOfReferenceUID: FrameOfReferenceUID
            };
            if (t === 'Polygon') {
                scoord3d = new DICOMMicroscopyViewer.scoord3d.Polygon(options);
            } else if (t === 'Polyline') {
                scoord3d = new DICOMMicroscopyViewer.scoord3d.Polyline(options);
            } else if (t === 'Point') {
                scoord3d = new DICOMMicroscopyViewer.scoord3d.Point(options);
            } else if (t === 'Ellipse') {
                scoord3d = new DICOMMicroscopyViewer.scoord3d.Ellipse(options);
            } else {
                throw new Error('Unsupported tool type');
            }
            const measurementGroup = measurementGroupContentItemsForTool[index];
            const findingGroup = toArray(measurementGroup.ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.FINDING);
            const trackingGroup = toArray(measurementGroup.ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.TRACKING_UNIQUE_IDENTIFIER); /**
       * Extract presentation state from tracking identifier.
       * Currently is stored in SR but should be stored in its tags.
       */ 
            if (trackingGroup) {
                const regExp = /\(([^)]+)\)/;
                const matches = regExp.exec(trackingGroup.TextValue);
                if (matches && matches[1]) {
                    properties.presentationState = JSON.parse(matches[1]);
                    properties.marker = properties.presentationState.marker;
                }
            }
            let measurements = toArray(measurementGroup.ContentSequence).filter((ci)=>[
                    dcmCodeValues.LENGTH,
                    dcmCodeValues.AREA,
                    dcmCodeValues.SHORT_AXIS,
                    dcmCodeValues.LONG_AXIS,
                    dcmCodeValues.ELLIPSE_AREA
                ].includes(ci.ConceptNameCodeSequence.CodeValue));
            let evaluations = toArray(measurementGroup.ContentSequence).filter((ci)=>[
                    dcmCodeValues.TRACKING_UNIQUE_IDENTIFIER
                ].includes(ci.ConceptNameCodeSequence.CodeValue)); /**
       * TODO: Resolve bug in DCMJS.
       * ConceptNameCodeSequence should be a sequence with only one item.
       */ 
            evaluations = evaluations.map((evaluation)=>{
                const e = {
                    ...evaluation
                };
                e.ConceptNameCodeSequence = toArray(e.ConceptNameCodeSequence);
                return e;
            }); /**
       * TODO: Resolve bug in DCMJS.
       * ConceptNameCodeSequence should be a sequence with only one item.
       */ 
            measurements = measurements.map((measurement)=>{
                const m = {
                    ...measurement
                };
                m.ConceptNameCodeSequence = toArray(m.ConceptNameCodeSequence);
                return m;
            });
            if (measurements && measurements.length) {
                properties.measurements = measurements;
                console.log('[SR] retrieving measurements...', measurements);
            }
            if (evaluations && evaluations.length) {
                properties.evaluations = evaluations;
                console.log('[SR] retrieving evaluations...', evaluations);
            }
            const roi = new DICOMMicroscopyViewer.roi.ROI({
                scoord3d,
                properties
            });
            rois.push(roi);
            if (findingGroup) {
                labels.push(findingGroup.ConceptCodeSequence.CodeValue);
            } else {
                labels.push('');
            }
        });
    });
    return {
        rois,
        labels
    };
}
function _getMeasurementGroups(naturalizedDataset) {
    const { ContentSequence } = naturalizedDataset;
    const imagingMeasurementsContentItem = toArray(ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.IMAGING_MEASUREMENTS);
    const measurementGroupContentItems = toArray(imagingMeasurementsContentItem.ContentSequence).filter((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.MEASUREMENT_GROUP);
    return measurementGroupContentItems;
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/getSourceDisplaySet.js
/**
 * Get referenced SM displaySet from SR displaySet
 *
 * @param {*} allDisplaySets
 * @param {*} microscopySRDisplaySet
 * @returns
 */ function getSourceDisplaySet(allDisplaySets, microscopySRDisplaySet) {
    const { ReferencedFrameOfReferenceUID, metadata } = microscopySRDisplaySet;
    if (metadata.ReferencedSeriesSequence) {
        const { ReferencedSeriesSequence } = metadata;
        const referencedSeries = ReferencedSeriesSequence[0];
        const { SeriesInstanceUID } = referencedSeries;
        const displaySets = allDisplaySets.filter((ds)=>ds.SeriesInstanceUID === SeriesInstanceUID);
        return displaySets[0];
    }
    const otherDisplaySets = allDisplaySets.filter((ds)=>ds.displaySetInstanceUID !== microscopySRDisplaySet.displaySetInstanceUID);
    const referencedDisplaySet = otherDisplaySets.find((displaySet)=>displaySet.Modality === 'SM' && (displaySet.FrameOfReferenceUID === ReferencedFrameOfReferenceUID || // sometimes each depth instance has the different FrameOfReferenceID
        displaySet.othersFrameOfReferenceUID.includes(ReferencedFrameOfReferenceUID)));
    if (!referencedDisplaySet && otherDisplaySets.length >= 1) {
        console.warn('No display set with FrameOfReferenceUID', ReferencedFrameOfReferenceUID, 'single series, assuming data error, defaulting to only series.');
        return otherDisplaySets.find((displaySet)=>displaySet.Modality === 'SM');
    }
    return referencedDisplaySet;
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/DicomMicroscopySRSopClassHandler.js





const { utils } = core_src["default"];
const SOP_CLASS_UIDS = {
    COMPREHENSIVE_3D_SR: '1.2.840.10008.5.1.4.1.1.88.34'
};
const SOPClassHandlerId = '@ohif/extension-dicom-microscopy.sopClassHandlerModule.DicomMicroscopySRSopClassHandler';
const UNSUPPORTED_HANDLER_ID = '@ohif/extension-default.sopClassHandlerModule.not-supported-display-sets-handler'; /**
 * The split-rule step of the `structuredReport` name. The handler shows only
 * Comprehensive 3D SR, as on the SOP class handler path; another SR class gets
 * the fields of the unsupported display set.
 */ 
function _extendDisplaySet(displaySet, options) {
    if (displaySet.instances?.[0]?.SOPClassUID !== SOP_CLASS_UIDS.COMPREHENSIVE_3D_SR) {
        options.extensionManager.getModuleEntry(UNSUPPORTED_HANDLER_ID)?.extendDisplaySet?.(displaySet, options);
        return;
    }
    _applyFields(displaySet, displaySet.instances, options);
}
function _getReferencedFrameOfReferenceUID(naturalizedDataset) {
    const { ContentSequence } = naturalizedDataset;
    const imagingMeasurementsContentItem = toArray(ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.IMAGING_MEASUREMENTS);
    const firstMeasurementGroupContentItem = toArray(imagingMeasurementsContentItem.ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.MEASUREMENT_GROUP);
    const imageRegionContentItem = toArray(firstMeasurementGroupContentItem.ContentSequence).find((ci)=>ci.ConceptNameCodeSequence.CodeValue === dcmCodeValues.IMAGE_REGION);
    return imageRegionContentItem.ReferencedFrameOfReferenceUID;
}
function _getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    if (!instances || !instances.length) {
        throw new Error('No instances were provided');
    } // The legacy display set has no `instances` field.
    const displaySet = {};
    _applyFields(displaySet, instances, {
        servicesManager,
        extensionManager
    });
    return [
        displaySet
    ];
} /**
 * Adds the microscopy SR fields to `displaySet`. Shared by the legacy builder and the
 * split-rule path (the `structuredReport` handler).
 */ 
function _applyFields(displaySet, instances, { servicesManager, extensionManager }) {
    const { displaySetService, microscopyService } = servicesManager.services;
    const instance = instances[0]; // TODO ! Consumption of DICOMMicroscopySRSOPClassHandler to a derived dataset or normal dataset?
    // TODO -> Easy to swap this to a "non-derived" displaySet, but unfortunately need to put it in a different extension.
    const naturalizedDataset = core_src.DicomMetadataStore.getSeries(instance.StudyInstanceUID, instance.SeriesInstanceUID).instances[0];
    const ReferencedFrameOfReferenceUID = _getReferencedFrameOfReferenceUID(naturalizedDataset);
    const { FrameOfReferenceUID, SeriesDescription, ContentDate, ContentTime, SeriesNumber, StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SOPClassUID } = instance;
    Object.assign(displaySet, {
        isOverlayDisplaySet: true,
        plugin: 'microscopy',
        Modality: 'SR',
        altImageText: 'Microscopy SR',
        displaySetInstanceUID: displaySet.displaySetInstanceUID ?? utils.guid(),
        SOPInstanceUID,
        SeriesInstanceUID,
        StudyInstanceUID,
        ReferencedFrameOfReferenceUID,
        SOPClassHandlerId,
        SOPClassUID,
        SeriesDescription,
        SeriesDate: ContentDate,
        SeriesTime: ContentTime,
        SeriesNumber,
        instance,
        metadata: naturalizedDataset,
        isDerived: true,
        isLoading: false,
        isLoaded: false,
        loadError: false
    });
    displaySet.load = function(referencedDisplaySet) {
        return loadSR(microscopyService, displaySet, referencedDisplaySet).catch((error)=>{
            displaySet.isLoaded = false;
            displaySet.loadError = true;
            throw new Error(error);
        });
    };
    displaySet.getSourceDisplaySet = function() {
        let allDisplaySets = [];
        const studyMetadata = core_src.DicomMetadataStore.getStudy(StudyInstanceUID);
        studyMetadata.series.forEach((series)=>{
            const displaySets = displaySetService.getDisplaySetsForSeries(series.SeriesInstanceUID);
            allDisplaySets = allDisplaySets.concat(displaySets);
        });
        return getSourceDisplaySet(allDisplaySets, displaySet);
    };
}
function getDicomMicroscopySRSopClassHandler({ servicesManager, extensionManager }) {
    const getDisplaySetsFromSeries = (instances)=>{
        return _getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
    };
    return {
        name: 'DicomMicroscopySRSopClassHandler',
        sopClassUids: [
            SOP_CLASS_UIDS.COMPREHENSIVE_3D_SR
        ],
        getDisplaySetsFromSeries,
        handlerNames: [
            'structuredReport'
        ],
        extendDisplaySet: _extendDisplaySet
    };
}

// EXTERNAL MODULE: ../../extensions/dicom-microscopy/src/utils/dicomWebClient.ts
var dicomWebClient = __webpack_require__(92271);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/utils/loadAnnotation.js
 /**
 * Loads and displays DICOM Microscopy Bulk Simple Annotations.
 *
 * This utility function:
 * 1. Retrieves series metadata from a DICOMweb server using study and series instance UIDs
 * 2. Converts metadata into MicroscopyBulkSimpleAnnotations objects
 * 3. Adds annotations to the viewer in groups (identified by AnnotationGroupUID)
 * 4. Applies a consistent yellow color ([255, 234, 0]) to all annotation groups
 * 5. Makes the annotation groups visible in the viewer
 *
 * @param {Object} params - The parameters object
 * @param {Object} params.microscopyService - Service for handling microscopy operations
 * @param {Object} params.displaySet - The display set containing metadata
 * @param {Object} params.extensionManager - Manager for extensions
 * @param {Object} params.servicesManager - Manager for services
 * @returns {Promise} A promise that resolves with the loaded display set
 */ 
function loadAnnotation({ microscopyService, displaySet, extensionManager, servicesManager }) {
    const { uiNotificationService } = servicesManager.services;
    return new Promise(async (resolve, reject)=>{
        try {
            displaySet.isLoading = true;
            const { metadata } = displaySet;
            const dicomMicroscopyModule = await microscopyService.importDicomMicroscopyViewer();
            const client = (0,dicomWebClient/* ["default"] */.A)({
                extensionManager,
                servicesManager
            });
            const viewportId = servicesManager.services.viewportGridService.getActiveViewportId();
            const managedViewers = microscopyService.getManagedViewersForViewport(viewportId);
            const managedViewer = managedViewers[0];
            client.retrieveSeriesMetadata({
                studyInstanceUID: metadata.StudyInstanceUID,
                seriesInstanceUID: metadata.SeriesInstanceUID
            }).then(async (retrievedMetadata)=>{
                const annotations = retrievedMetadata.map((metadata)=>new dicomMicroscopyModule.metadata.MicroscopyBulkSimpleAnnotations({
                        metadata
                    }));
                uiNotificationService.show({
                    message: 'Loading annotations...',
                    type: 'info'
                });
                await Promise.all(annotations.map(async (ann)=>{
                    try {
                        await managedViewer.viewer.addAnnotationGroups(ann);
                        ann.AnnotationGroupSequence.forEach((item)=>{
                            const annotationGroupUID = item.AnnotationGroupUID;
                            managedViewer.viewer.setAnnotationGroupStyle(annotationGroupUID, {
                                color: [
                                    255,
                                    234,
                                    0
                                ]
                            });
                        });
                        ann.AnnotationGroupSequence.forEach((item)=>{
                            const annotationGroupUID = item.AnnotationGroupUID;
                            managedViewer.viewer.showAnnotationGroup(annotationGroupUID);
                        });
                    } catch (error) {
                        console.error('failed to add annotation groups:', error);
                        uiNotificationService.show({
                            title: 'Error loading annotations',
                            message: error.message,
                            type: 'error'
                        });
                    }
                }));
                displaySet.isLoaded = true;
                displaySet.isLoading = false;
                resolve(displaySet);
            });
        } catch (error) {
            console.error('Error loading annotation:', error);
            reject(error);
        }
    });
}

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/DicomMicroscopyANNSopClassHandler.js



const { utils: DicomMicroscopyANNSopClassHandler_utils } = core_src["default"];
const DicomMicroscopyANNSopClassHandler_SOP_CLASS_UIDS = {
    MICROSCOPY_BULK_SIMPLE_ANNOTATION: '1.2.840.10008.5.1.4.1.1.91.1'
};
const DicomMicroscopyANNSopClassHandler_SOPClassHandlerId = '@ohif/extension-dicom-microscopy.sopClassHandlerModule.DicomMicroscopyANNSopClassHandler';
function DicomMicroscopyANNSopClassHandler_getDisplaySetsFromSeries(instances, servicesManager, extensionManager) {
    if (!instances || !instances.length) {
        throw new Error('No instances were provided');
    } // The legacy display set has no `instances` field.
    const displaySet = {};
    DicomMicroscopyANNSopClassHandler_applyFields(displaySet, instances, {
        servicesManager,
        extensionManager
    });
    return [
        displaySet
    ];
} /**
 * Adds the microscopy annotation fields to `displaySet`. Shared by the legacy builder and the
 * split-rule path (the `bulkAnnotation` handler).
 */ 
function DicomMicroscopyANNSopClassHandler_applyFields(displaySet, instances, { servicesManager, extensionManager }) {
    const { displaySetService, microscopyService } = servicesManager.services; // Sort instances by date/time in ascending order (oldest first)
    const sortedInstances = [
        ...instances
    ].sort((a, b)=>{
        const dateA = `${a.ContentDate}${a.ContentTime}`;
        const dateB = `${b.ContentDate}${b.ContentTime}`;
        return dateA.localeCompare(dateB);
    }); // Get the most recent instance (last in the sorted array)
    const instance = sortedInstances[sortedInstances.length - 1];
    const naturalizedDataset = core_src.DicomMetadataStore.getSeries(instance.StudyInstanceUID, instance.SeriesInstanceUID).instances[0];
    const { SeriesDescription, ContentDate, ContentTime, SeriesNumber, StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, SOPClassUID } = instance;
    Object.assign(displaySet, {
        isOverlayDisplaySet: true,
        plugin: 'microscopy',
        Modality: 'ANN',
        thumbnailSrc: null,
        altImageText: 'Microscopy Annotation',
        displaySetInstanceUID: displaySet.displaySetInstanceUID ?? DicomMicroscopyANNSopClassHandler_utils.uuidv4(),
        SOPInstanceUID,
        SeriesInstanceUID,
        StudyInstanceUID,
        SOPClassHandlerId: DicomMicroscopyANNSopClassHandler_SOPClassHandlerId,
        SOPClassUID,
        SeriesDescription,
        SeriesDate: ContentDate,
        SeriesTime: ContentTime,
        SeriesNumber,
        instance,
        metadata: naturalizedDataset,
        isDerived: true,
        isLoading: false,
        isLoaded: false,
        loadError: false
    });
    displaySet.load = function() {
        return loadAnnotation({
            microscopyService,
            displaySet,
            extensionManager,
            servicesManager
        }).catch((error)=>{
            displaySet.isLoaded = false;
            displaySet.loadError = true;
            throw new Error(error);
        });
    };
    displaySet.getSourceDisplaySet = function() {
        let allDisplaySets = [];
        const studyMetadata = core_src.DicomMetadataStore.getStudy(StudyInstanceUID);
        studyMetadata.series.forEach((series)=>{
            const displaySets = displaySetService.getDisplaySetsForSeries(series.SeriesInstanceUID);
            allDisplaySets = allDisplaySets.concat(displaySets);
        });
        const ds = getSourceDisplaySet(allDisplaySets, displaySet);
        return ds;
    };
}
function getDicomMicroscopyANNSopClassHandler({ servicesManager, extensionManager }) {
    const getDisplaySetsFromSeries = (instances)=>{
        return DicomMicroscopyANNSopClassHandler_getDisplaySetsFromSeries(instances, servicesManager, extensionManager);
    };
    return {
        name: 'DicomMicroscopyANNSopClassHandler',
        sopClassUids: [
            DicomMicroscopyANNSopClassHandler_SOP_CLASS_UIDS.MICROSCOPY_BULK_SIMPLE_ANNOTATION
        ],
        getDisplaySetsFromSeries,
        handlerNames: [
            'bulkAnnotation'
        ],
        extendDisplaySet: (displaySet, options)=>DicomMicroscopyANNSopClassHandler_applyFields(displaySet, displaySet.instances, options)
    };
}

// EXTERNAL MODULE: ../../node_modules/react-resize-detector/build/index.js + 430 modules
var build = __webpack_require__(36818);
// EXTERNAL MODULE: ../../node_modules/lodash.debounce/index.js
var lodash_debounce = __webpack_require__(30072);
var lodash_debounce_default = /*#__PURE__*/__webpack_require__.n(lodash_debounce);
;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/log.ts
 /** The `ohif.extensionDicomMicroscopy` logger of `@ohif/extension-dicom-microscopy`. Call `getLogger(...)` for an area. */ 
const extensionDicomMicroscopyLog = core_src.ohifLog.getLogger('extensionDicomMicroscopy');

;// CONCATENATED MODULE: ../../extensions/dicom-microscopy/src/index.tsx













const Component = /*#__PURE__*/ react.lazy(()=>{
    return __webpack_require__.e(/* import() */ 6722).then(__webpack_require__.bind(__webpack_require__, 64697));
});
const MicroscopyViewport = (props)=>{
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
    async preRegistration ({ servicesManager }) {
        servicesManager.registerService(MicroscopyService.REGISTRATION(servicesManager));
    },
    /**
   * ViewportModule should provide a list of viewports that will be available in OHIF
   * for Modes to consume and use in the viewports. Each viewport is defined by
   * {name, component} object. Example of a viewport module is the CornerstoneViewport
   * that is provided by the Cornerstone extension in OHIF.
   */ getViewportModule ({ servicesManager }) {
        // Declared here rather than inside the component. It closes over
        // `servicesManager`, which belongs to this factory and not to render, and the
        // compiler will hoist a render-scope callback it believes captures nothing
        // all the way to module scope - where `servicesManager` does not resolve.
        // It also addresses every managed viewer, so one shared debounce is right.
        const onResize = lodash_debounce_default()(()=>{
            const { microscopyService } = servicesManager.services;
            const managedViewer = microscopyService.getAllManagedViewers();
            if (managedViewer && managedViewer.length > 0) {
                managedViewer[0].viewer.resize();
            }
        }, 100);
        const ExtendedMicroscopyViewport = (props)=>{
            const $ = (0,compiler_runtime.c)(12);
            const { viewportOptions } = props;
            const [viewportGrid, viewportGridService] = (0,src.useViewportGrid)();
            const { activeViewportId } = viewportGrid;
            let t0;
            if ($[0] !== props.displaySets) {
                t0 = props.displaySets.map(src_temp).join("-");
                $[0] = props.displaySets;
                $[1] = t0;
            } else {
                t0 = $[1];
            }
            const displaySetsKey = t0;
            let t1;
            if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
                t1 = {
                    onResize,
                    handleHeight: true,
                    handleWidth: true
                };
                $[2] = t1;
            } else {
                t1 = $[2];
            }
            const { ref: resizeRef } = (0,build/* .useResizeDetector */.u)(t1);
            let t2;
            if ($[3] !== viewportGridService) {
                t2 = (viewportId)=>{
                    viewportGridService.setActiveViewportId(viewportId);
                };
                $[3] = viewportGridService;
                $[4] = t2;
            } else {
                t2 = $[4];
            }
            const setViewportActive = t2;
            let t3;
            if ($[5] !== activeViewportId || $[6] !== displaySetsKey || $[7] !== props || $[8] !== resizeRef || $[9] !== setViewportActive || $[10] !== viewportOptions) {
                t3 = /*#__PURE__*/ (0,jsx_runtime.jsx)(MicroscopyViewport, {
                    activeViewportId: activeViewportId,
                    setViewportActive: setViewportActive,
                    viewportData: viewportOptions,
                    resizeRef: resizeRef,
                    ...props
                }, displaySetsKey);
                $[5] = activeViewportId;
                $[6] = displaySetsKey;
                $[7] = props;
                $[8] = resizeRef;
                $[9] = setViewportActive;
                $[10] = viewportOptions;
                $[11] = t3;
            } else {
                t3 = $[11];
            }
            return t3;
        };
        return [
            {
                name: 'microscopy-dicom',
                component: ExtendedMicroscopyViewport
            }
        ];
    },
    getToolbarModule ({ servicesManager }) {
        return [
            {
                name: 'evaluate.microscopyTool',
                evaluate: ({ button })=>{
                    const { microscopyService } = servicesManager.services;
                    const activeInteractions = microscopyService.getActiveInteractions();
                    if (!activeInteractions) {
                        return false;
                    }
                    const isPrimaryActive = activeInteractions.find((interactions)=>{
                        const sameMouseButton = interactions[1].bindings.mouseButtons.includes('left');
                        if (!sameMouseButton) {
                            return false;
                        }
                        const notDraw = interactions[0] !== 'draw'; // there seems to be a custom logic for draw tool for some reason
                        return notDraw ? interactions[0] === button.id : interactions[1].geometryType === button.id;
                    });
                    return {
                        disabled: false,
                        className: isPrimaryActive ? '!text-black bg-highlight' : '!text-foreground/80 hover:!bg-muted hover:!text-highlight',
                        // button needs to be fully rounded (vs partial rounded) when active
                        // otherwise it does not have any other use
                        isActive: isPrimaryActive
                    };
                }
            }
        ];
    },
    /**
   * SopClassHandlerModule should provide a list of sop class handlers that will be
   * available in OHIF for Modes to consume and use to create displaySets from Series.
   * Each sop class handler is defined by a { name, sopClassUids, getDisplaySetsFromSeries}.
   * Examples include the default sop class handler provided by the default extension
   */ getSopClassHandlerModule (params) {
        return [
            getDicomMicroscopySRSopClassHandler(params),
            getDicomMicroscopyANNSopClassHandler(params)
        ];
    },
    getPanelModule: getPanelModule,
    getCommandsModule: getCommandsModule,
    getCustomizationModule: getCustomizationModule
};
/* export default */ var dicom_microscopy_src = (extension);

function src_temp(ds) {
    return ds.displaySetInstanceUID;
}


},
92271(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
/* import */ var _ohif_core__rspack_import_0 = __webpack_require__(83047);
/* import */ var _ohif_extension_default__rspack_import_1 = __webpack_require__(8575);


const log = _ohif_core__rspack_import_0.ohifLog.getLogger('extensionDicomMicroscopy', 'dicomWebClient'); /**
 * create a DICOMwebClient object to be used by Dicom Microscopy Viewer
 *
 * Referenced the code from `/extensions/default/src/DicomWebDataSource/index.js`
 *
 * @param param0
 * @returns
 */ 
function getDicomWebClient({ extensionManager, servicesManager }) {
    const dataSourceConfig = window.config.dataSources.find((ds)=>ds.sourceName === extensionManager.activeDataSourceName);
    const { userAuthenticationService } = servicesManager.services;
    const { wadoRoot, staticWado, singlepart } = dataSourceConfig.configuration;
    const wadoConfig = {
        url: wadoRoot || '/dicomlocal',
        staticWado,
        singlepart,
        headers: userAuthenticationService.getAuthorizationHeader(),
        errorInterceptor: _ohif_core__rspack_import_0.errorHandler.getHTTPErrorHandler()
    };
    const client = new _ohif_extension_default__rspack_import_1.StaticWadoClient(wadoConfig);
    client.wadoURL = wadoConfig.url;
    if (extensionManager.activeDataSourceName === 'dicomlocal') {
        //
        client.retrieveInstanceFrames = async (options)=>{
            if (!('studyInstanceUID' in options)) {
                throw new Error('Study Instance UID is required for retrieval of instance frames');
            }
            if (!('seriesInstanceUID' in options)) {
                throw new Error('Series Instance UID is required for retrieval of instance frames');
            }
            if (!('sopInstanceUID' in options)) {
                throw new Error('SOP Instance UID is required for retrieval of instance frames');
            }
            if (!('frameNumbers' in options)) {
                throw new Error('frame numbers are required for retrieval of instance frames');
            }
            log.debug(`retrieve frames ${options.frameNumbers.toString()} of instance ${options.sopInstanceUID}`);
            const instance = _ohif_core__rspack_import_0.DicomMetadataStore.getInstance(options.studyInstanceUID, options.seriesInstanceUID, options.sopInstanceUID);
            const frameNumbers = Array.isArray(options.frameNumbers) ? options.frameNumbers : options.frameNumbers.split(','); // Return a copy: the viewer transfers the frame to its decode worker, which
            // detaches the ArrayBuffer. When PixelData is not an array, each requested
            // frame gets a copy of all of it.
            return frameNumbers.map((fr)=>(Array.isArray(instance.PixelData) ? instance.PixelData[+fr - 1] : instance.PixelData).slice(0));
        };
    }
    return client;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getDicomWebClient)
});


},

}]);