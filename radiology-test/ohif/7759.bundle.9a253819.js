(globalThis["rspackChunk_ohif_app"] ||= []).push([[7759], {
21094(module) {
"use strict";


function iota(n) {
  var result = new Array(n)
  for(var i=0; i<n; ++i) {
    result[i] = i
  }
  return result
}

module.exports = iota

},
85822(module, __unused_rspack_exports, __webpack_require__) {
var iota = __webpack_require__(21094)
var isBuffer = __webpack_require__(20834)

var hasTypedArrays  = ((typeof Float64Array) !== "undefined")

function compare1st(a, b) {
  return a[0] - b[0]
}

function order() {
  var stride = this.stride
  var terms = new Array(stride.length)
  var i
  for(i=0; i<terms.length; ++i) {
    terms[i] = [Math.abs(stride[i]), i]
  }
  terms.sort(compare1st)
  var result = new Array(terms.length)
  for(i=0; i<result.length; ++i) {
    result[i] = terms[i][1]
  }
  return result
}

function compileConstructor(dtype, dimension) {
  var className = ["View", dimension, "d", dtype].join("")
  if(dimension < 0) {
    className = "View_Nil" + dtype
  }
  var useGetters = (dtype === "generic")

  if(dimension === -1) {
    //Special case for trivial arrays
    var code =
      "function "+className+"(a){this.data=a;};\
var proto="+className+".prototype;\
proto.dtype='"+dtype+"';\
proto.index=function(){return -1};\
proto.size=0;\
proto.dimension=-1;\
proto.shape=proto.stride=proto.order=[];\
proto.lo=proto.hi=proto.transpose=proto.step=\
function(){return new "+className+"(this.data);};\
proto.get=proto.set=function(){};\
proto.pick=function(){return null};\
return function construct_"+className+"(a){return new "+className+"(a);}"
    var procedure = new Function(code)
    return procedure()
  } else if(dimension === 0) {
    //Special case for 0d arrays
    var code =
      "function "+className+"(a,d) {\
this.data = a;\
this.offset = d\
};\
var proto="+className+".prototype;\
proto.dtype='"+dtype+"';\
proto.index=function(){return this.offset};\
proto.dimension=0;\
proto.size=1;\
proto.shape=\
proto.stride=\
proto.order=[];\
proto.lo=\
proto.hi=\
proto.transpose=\
proto.step=function "+className+"_copy() {\
return new "+className+"(this.data,this.offset)\
};\
proto.pick=function "+className+"_pick(){\
return TrivialArray(this.data);\
};\
proto.valueOf=proto.get=function "+className+"_get(){\
return "+(useGetters ? "this.data.get(this.offset)" : "this.data[this.offset]")+
"};\
proto.set=function "+className+"_set(v){\
return "+(useGetters ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v")+"\
};\
return function construct_"+className+"(a,b,c,d){return new "+className+"(a,d)}"
    var procedure = new Function("TrivialArray", code)
    return procedure(CACHED_CONSTRUCTORS[dtype][0])
  }

  var code = ["'use strict'"]

  //Create constructor for view
  var indices = iota(dimension)
  var args = indices.map(function(i) { return "i"+i })
  var index_str = "this.offset+" + indices.map(function(i) {
        return "this.stride[" + i + "]*i" + i
      }).join("+")
  var shapeArg = indices.map(function(i) {
      return "b"+i
    }).join(",")
  var strideArg = indices.map(function(i) {
      return "c"+i
    }).join(",")
  code.push(
    "function "+className+"(a," + shapeArg + "," + strideArg + ",d){this.data=a",
      "this.shape=[" + shapeArg + "]",
      "this.stride=[" + strideArg + "]",
      "this.offset=d|0}",
    "var proto="+className+".prototype",
    "proto.dtype='"+dtype+"'",
    "proto.dimension="+dimension)

  //view.size:
  code.push("Object.defineProperty(proto,'size',{get:function "+className+"_size(){\
return "+indices.map(function(i) { return "this.shape["+i+"]" }).join("*"),
"}})")

  //view.order:
  if(dimension === 1) {
    code.push("proto.order=[0]")
  } else {
    code.push("Object.defineProperty(proto,'order',{get:")
    if(dimension < 4) {
      code.push("function "+className+"_order(){")
      if(dimension === 2) {
        code.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})")
      } else if(dimension === 3) {
        code.push(
"var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);\
if(s0>s1){\
if(s1>s2){\
return [2,1,0];\
}else if(s0>s2){\
return [1,2,0];\
}else{\
return [1,0,2];\
}\
}else if(s0>s2){\
return [2,0,1];\
}else if(s2>s1){\
return [0,1,2];\
}else{\
return [0,2,1];\
}}})")
      }
    } else {
      code.push("ORDER})")
    }
  }

  //view.set(i0, ..., v):
  code.push(
"proto.set=function "+className+"_set("+args.join(",")+",v){")
  if(useGetters) {
    code.push("return this.data.set("+index_str+",v)}")
  } else {
    code.push("return this.data["+index_str+"]=v}")
  }

  //view.get(i0, ...):
  code.push("proto.get=function "+className+"_get("+args.join(",")+"){")
  if(useGetters) {
    code.push("return this.data.get("+index_str+")}")
  } else {
    code.push("return this.data["+index_str+"]}")
  }

  //view.index:
  code.push(
    "proto.index=function "+className+"_index(", args.join(), "){return "+index_str+"}")

  //view.hi():
  code.push("proto.hi=function "+className+"_hi("+args.join(",")+"){return new "+className+"(this.data,"+
    indices.map(function(i) {
      return ["(typeof i",i,"!=='number'||i",i,"<0)?this.shape[", i, "]:i", i,"|0"].join("")
    }).join(",")+","+
    indices.map(function(i) {
      return "this.stride["+i + "]"
    }).join(",")+",this.offset)}")

  //view.lo():
  var a_vars = indices.map(function(i) { return "a"+i+"=this.shape["+i+"]" })
  var c_vars = indices.map(function(i) { return "c"+i+"=this.stride["+i+"]" })
  code.push("proto.lo=function "+className+"_lo("+args.join(",")+"){var b=this.offset,d=0,"+a_vars.join(",")+","+c_vars.join(","))
  for(var i=0; i<dimension; ++i) {
    code.push(
"if(typeof i"+i+"==='number'&&i"+i+">=0){\
d=i"+i+"|0;\
b+=c"+i+"*d;\
a"+i+"-=d}")
  }
  code.push("return new "+className+"(this.data,"+
    indices.map(function(i) {
      return "a"+i
    }).join(",")+","+
    indices.map(function(i) {
      return "c"+i
    }).join(",")+",b)}")

  //view.step():
  code.push("proto.step=function "+className+"_step("+args.join(",")+"){var "+
    indices.map(function(i) {
      return "a"+i+"=this.shape["+i+"]"
    }).join(",")+","+
    indices.map(function(i) {
      return "b"+i+"=this.stride["+i+"]"
    }).join(",")+",c=this.offset,d=0,ceil=Math.ceil")
  for(var i=0; i<dimension; ++i) {
    code.push(
"if(typeof i"+i+"==='number'){\
d=i"+i+"|0;\
if(d<0){\
c+=b"+i+"*(a"+i+"-1);\
a"+i+"=ceil(-a"+i+"/d)\
}else{\
a"+i+"=ceil(a"+i+"/d)\
}\
b"+i+"*=d\
}")
  }
  code.push("return new "+className+"(this.data,"+
    indices.map(function(i) {
      return "a" + i
    }).join(",")+","+
    indices.map(function(i) {
      return "b" + i
    }).join(",")+",c)}")

  //view.transpose():
  var tShape = new Array(dimension)
  var tStride = new Array(dimension)
  for(var i=0; i<dimension; ++i) {
    tShape[i] = "a[i"+i+"]"
    tStride[i] = "b[i"+i+"]"
  }
  code.push("proto.transpose=function "+className+"_transpose("+args+"){"+
    args.map(function(n,idx) { return n + "=(" + n + "===undefined?" + idx + ":" + n + "|0)"}).join(";"),
    "var a=this.shape,b=this.stride;return new "+className+"(this.data,"+tShape.join(",")+","+tStride.join(",")+",this.offset)}")

  //view.pick():
  code.push("proto.pick=function "+className+"_pick("+args+"){var a=[],b=[],c=this.offset")
  for(var i=0; i<dimension; ++i) {
    code.push("if(typeof i"+i+"==='number'&&i"+i+">=0){c=(c+this.stride["+i+"]*i"+i+")|0}else{a.push(this.shape["+i+"]);b.push(this.stride["+i+"])}")
  }
  code.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}")

  //Add return statement
  code.push("return function construct_"+className+"(data,shape,stride,offset){return new "+className+"(data,"+
    indices.map(function(i) {
      return "shape["+i+"]"
    }).join(",")+","+
    indices.map(function(i) {
      return "stride["+i+"]"
    }).join(",")+",offset)}")

  //Compile procedure
  var procedure = new Function("CTOR_LIST", "ORDER", code.join("\n"))
  return procedure(CACHED_CONSTRUCTORS[dtype], order)
}

function arrayDType(data) {
  if(isBuffer(data)) {
    return "buffer"
  }
  if(hasTypedArrays) {
    switch(Object.prototype.toString.call(data)) {
      case "[object Float64Array]":
        return "float64"
      case "[object Float32Array]":
        return "float32"
      case "[object Int8Array]":
        return "int8"
      case "[object Int16Array]":
        return "int16"
      case "[object Int32Array]":
        return "int32"
      case "[object Uint8Array]":
        return "uint8"
      case "[object Uint16Array]":
        return "uint16"
      case "[object Uint32Array]":
        return "uint32"
      case "[object Uint8ClampedArray]":
        return "uint8_clamped"
      case "[object BigInt64Array]":
        return "bigint64"
      case "[object BigUint64Array]":
        return "biguint64"
    }
  }
  if(Array.isArray(data)) {
    return "array"
  }
  return "generic"
}

var CACHED_CONSTRUCTORS = {
  "float32":[],
  "float64":[],
  "int8":[],
  "int16":[],
  "int32":[],
  "uint8":[],
  "uint16":[],
  "uint32":[],
  "array":[],
  "uint8_clamped":[],
  "bigint64": [],
  "biguint64": [],
  "buffer":[],
  "generic":[]
}

;(function() {
  for(var id in CACHED_CONSTRUCTORS) {
    CACHED_CONSTRUCTORS[id].push(compileConstructor(id, -1))
  }
});

function wrappedNDArrayCtor(data, shape, stride, offset) {
  if(data === undefined) {
    var ctor = CACHED_CONSTRUCTORS.array[0]
    return ctor([])
  } else if(typeof data === "number") {
    data = [data]
  }
  if(shape === undefined) {
    shape = [ data.length ]
  }
  var d = shape.length
  if(stride === undefined) {
    stride = new Array(d)
    for(var i=d-1, sz=1; i>=0; --i) {
      stride[i] = sz
      sz *= shape[i]
    }
  }
  if(offset === undefined) {
    offset = 0
    for(var i=0; i<d; ++i) {
      if(stride[i] < 0) {
        offset -= (shape[i]-1)*stride[i]
      }
    }
  }
  var dtype = arrayDType(data)
  var ctor_list = CACHED_CONSTRUCTORS[dtype]
  while(ctor_list.length <= d+1) {
    ctor_list.push(compileConstructor(dtype, ctor_list.length-1))
  }
  var ctor = ctor_list[d+1]
  return ctor(data, shape, stride, offset)
}

module.exports = wrappedNDArrayCtor


},
20834(module) {
/*!
 * Determine if an object is a Buffer
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */

// The _isBuffer check is for Safari 5-7 support, because it's missing
// Object.prototype.constructor. Remove this eventually
module.exports = function (obj) {
  return obj != null && (isBuffer(obj) || isSlowBuffer(obj) || !!obj._isBuffer)
}

function isBuffer (obj) {
  return !!obj.constructor && typeof obj.constructor.isBuffer === 'function' && obj.constructor.isBuffer(obj)
}

// For Node v0.10 support. Remove this eventually.
function isSlowBuffer (obj) {
  return typeof obj.readFloatLE === 'function' && typeof obj.slice === 'function' && isBuffer(obj.slice(0, 0))
}


},
98850(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  fX: () => (/* reexport */ enums_namespaceObject),
  W6: () => (/* reexport */ (/* inlined export .NO_IMAGE_ID */"none")),
  X6: () => (/* reexport */ adaptersPMAP),
  f_: () => (/* reexport */ adaptersRT),
  ql: () => (/* reexport */ adaptersSEG),
  QX: () => (/* reexport */ adaptersSR)
});

// UNUSED EXPORTS: helpers, utilities, version
// NAMESPACE OBJECT: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Segmentation.js
var Segmentation_namespaceObject = {};
__webpack_require__.r(Segmentation_namespaceObject);
__webpack_require__.d(Segmentation_namespaceObject, { 
  fillSegmentation: () => (Segmentation_fillSegmentation),
  generateSegmentation: () => (Segmentation_generateSegmentation),
  generateToolState: () => (Segmentation_generateToolState) });

// NAMESPACE OBJECT: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/index.js
var Cornerstone3D_Segmentation_namespaceObject = {};
__webpack_require__.r(Cornerstone3D_Segmentation_namespaceObject);
__webpack_require__.d(Cornerstone3D_Segmentation_namespaceObject, { 
  createFromDICOMSegBuffer: () => (createFromDICOMSegBuffer),
  createFromDicomSegImageId: () => (createFromDicomSegImageId),
  createLabelmapsFromDICOMBuffer: () => (createLabelmapsFromDICOMBuffer),
  createLabelmapsFromSegImageIds: () => (createLabelmapsFromSegImageIds),
  generateLabelMaps2DFrom3D: () => (generateLabelMaps2DFrom3D),
  generateSegmentation: () => (generateSegmentation_generateSegmentation),
  generateToolState: () => (generateToolState_generateToolState) });

// NAMESPACE OBJECT: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/ParametricMap/index.js
var Cornerstone3D_ParametricMap_namespaceObject = {};
__webpack_require__.r(Cornerstone3D_ParametricMap_namespaceObject);
__webpack_require__.d(Cornerstone3D_ParametricMap_namespaceObject, { 
  generateToolState: () => (ParametricMap_generateToolState_generateToolState) });

// NAMESPACE OBJECT: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/index.js
var RTStruct_namespaceObject = {};
__webpack_require__.r(RTStruct_namespaceObject);
__webpack_require__.d(RTStruct_namespaceObject, { 
  generateContourSetsFromLabelmap: () => (RTStruct_generateContourSetsFromLabelmap),
  generateRTSSFromAnnotations: () => (generateRTSSFromAnnotations),
  generateRTSSFromContour: () => (generateRTSSFromContour),
  generateRTSSFromLabelmap: () => (generateRTSSFromLabelmap),
  generateRTSSFromRepresentation: () => (generateRTSSFromRepresentation),
  generateRTSSFromSegmentations: () => (generateRTSSFromSegmentations) });

// NAMESPACE OBJECT: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/enums/index.js
var enums_namespaceObject = {};
__webpack_require__.r(enums_namespaceObject);
__webpack_require__.d(enums_namespaceObject, { 
  s: () => (Events_Events) });


// EXTERNAL MODULE: ../../node_modules/@dcmjs-org/dcmjs/build/dcmjs.es.js + 1 modules
var dcmjs_es = __webpack_require__(63530);
// EXTERNAL MODULE: ../../node_modules/@dcmjs-org/core/dist/index.mjs
var dist = __webpack_require__(14635);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/toArray.js
const toArray = x => Array.isArray(x) ? x : x !== undefined ? [x] : [];



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/codeMeaningEquals.js
const codeMeaningEquals = codeMeaningName => {
  return contentItem => {
    return contentItem.ConceptNameCodeSequence.CodeMeaning === codeMeaningName;
  };
};



// EXTERNAL MODULE: ../../node_modules/@dcmjs-org/legacy/dist/index.mjs
var legacy_dist = __webpack_require__(4483);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/index.js
var esm = __webpack_require__(62721);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/toScoordType.js


const globalWorldToImageCoords = esm.utilities.worldToImageCoords;
let useWorldToImageCoords = globalWorldToImageCoords;
function toScoord(_ref, point) {
  let is3DMeasurement = _ref.is3DMeasurement,
    referencedImageId = _ref.referencedImageId;
  if (is3DMeasurement) {
    return {
      x: point[0],
      y: point[1],
      z: point[2]
    };
  }
  const point2 = useWorldToImageCoords(referencedImageId, point);
  return {
    x: point2[0],
    y: point2[1]
  };
}
function toScoords(scoordArgs, points) {
  return points.map(point => toScoord(scoordArgs, point));
}
function setWorldToImageCoords() {
  let worldToImage = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : globalWorldToImageCoords;
  useWorldToImageCoords = worldToImage;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/scoordToWorld.js


const imageToWorldCoords = esm.utilities.imageToWorldCoords;
function scoordToWorld(_ref, scoord) {
  let is3DMeasurement = _ref.is3DMeasurement,
    referencedImageId = _ref.referencedImageId;
  const worldCoords = [];
  if (is3DMeasurement) {
    const GraphicData = scoord.GraphicData;
    for (let i = 0; i < GraphicData.length; i += 3) {
      const point = [GraphicData[i], GraphicData[i + 1], GraphicData[i + 2]];
      worldCoords.push(point);
    }
  } else {
    const GraphicData = scoord.GraphicData;
    for (let i = 0; i < GraphicData.length; i += 2) {
      const point = imageToWorldCoords(referencedImageId, [GraphicData[i], GraphicData[i + 1]]);
      worldCoords.push(point);
    }
  }
  return worldCoords;
}



// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/metadata/dist/esm/index.js + 3 modules
var dist_esm = __webpack_require__(61174);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/version.js
var version = __webpack_require__(69544);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/utilities/getWriterHeader.js



const DEFAULT_WRITER_HEADER = {
  Manufacturer: 'CornerstoneJS',
  ManufacturerModelName: '@cornerstonejs/adapters',
  SoftwareVersions: (/* inlined export .version */"5.29.8")
};
const valueOr = (value, fallback) => (0,dist_esm.hasNoValue)(value) ? fallback : value;
function getWriterHeader() {
  let options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return {
    Manufacturer: valueOr(options.Manufacturer, DEFAULT_WRITER_HEADER.Manufacturer),
    ManufacturerModelName: valueOr(options.ManufacturerModelName, DEFAULT_WRITER_HEADER.ManufacturerModelName),
    SoftwareVersions: options.SoftwareVersions === undefined ? DEFAULT_WRITER_HEADER.SoftwareVersions : valueOr(options.SoftwareVersions, [])
  };
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/MeasurementReport.js











const cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone.MeasurementReport');
const TID1500 = dcmjs_es/* .utilities.TID1500 */.BF.TID1500,
  addAccessors = dcmjs_es/* .utilities.addAccessors */.BF.addAccessors;
const StructuredReport = dcmjs_es/* .derivations.StructuredReport */.h4.StructuredReport;
const Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
const TID1500MeasurementReport = TID1500.TID1500MeasurementReport,
  TID1501MeasurementGroup = TID1500.TID1501MeasurementGroup;
const FINDING = {
  CodingSchemeDesignator: 'DCM',
  CodeValue: '121071'
};
const FINDING_SITE = {
  CodingSchemeDesignator: 'SCT',
  CodeValue: '363698007'
};
const FINDING_SITE_OLD = {
  CodingSchemeDesignator: 'SRT',
  CodeValue: 'G-C0E3'
};
const codeValueMatch = (group, code, oldCode) => {
  const ConceptNameCodeSequence = group.ConceptNameCodeSequence;
  if (!ConceptNameCodeSequence) {
    return;
  }
  const CodingSchemeDesignator = ConceptNameCodeSequence.CodingSchemeDesignator,
    CodeValue = ConceptNameCodeSequence.CodeValue;
  return CodingSchemeDesignator == code.CodingSchemeDesignator && CodeValue == code.CodeValue || oldCode && CodingSchemeDesignator == oldCode.CodingSchemeDesignator && CodeValue == oldCode.CodeValue;
};
function getTID300ContentItem(tool, ReferencedSOPSequence, adapterClass) {
  const args = adapterClass.getTID300RepresentationArguments(tool);
  args.ReferencedSOPSequence = ReferencedSOPSequence;
  args.ReferencedFrameOfReferenceUID = args.use3DSpatialCoordinates ? tool.metadata.FrameOfReferenceUID : null;
  const tid300Measurement = new adapterClass.TID300Representation(args);
  return tid300Measurement;
}
function getMeasurementGroup(toolType, toolData, ReferencedSOPSequence) {
  const toolTypeData = toolData[toolType];
  const toolClass = MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_TOOL_TYPE[toolType];
  if (!toolTypeData || !toolTypeData.data || !toolTypeData.data.length || !toolClass) {
    return;
  }

  // Loop through the array of tool instances
  // for this tool
  const measurements = toolTypeData.data.map(tool => {
    return getTID300ContentItem(tool, ReferencedSOPSequence, toolClass);
  });
  return new TID1501MeasurementGroup(measurements);
}
class MeasurementReport {
  static getSetupMeasurementData(MeasurementGroup) {
    const ContentSequence = MeasurementGroup.ContentSequence;
    const contentSequenceArr = toArray(ContentSequence);
    const findingGroup = contentSequenceArr.find(group => codeValueMatch(group, FINDING));
    const findingSiteGroups = contentSequenceArr.filter(group => codeValueMatch(group, FINDING_SITE, FINDING_SITE_OLD)) || [];
    const NUMGroup = contentSequenceArr.find(group => group.ValueType === 'NUM');
    const SCOORDGroup = toArray(NUMGroup.ContentSequence).find(group => group.ValueType === 'SCOORD');
    const ReferencedSOPSequence = SCOORDGroup.ContentSequence.ReferencedSOPSequence;
    const ReferencedSOPInstanceUID = ReferencedSOPSequence.ReferencedSOPInstanceUID,
      ReferencedFrameNumber = ReferencedSOPSequence.ReferencedFrameNumber;
    const defaultState = {
      sopInstanceUid: ReferencedSOPInstanceUID,
      // VM 1-n: dcmjs 1.0 naturalizes it as a list, also for one value.
      frameIndex: esm.utilities.asArrayFirst(ReferencedFrameNumber) || 1,
      complete: true,
      finding: findingGroup ? addAccessors(findingGroup.ConceptCodeSequence) : undefined,
      findingSites: findingSiteGroups.map(fsg => {
        return addAccessors(fsg.ConceptCodeSequence);
      })
    };
    if (defaultState.finding) {
      defaultState.description = defaultState.finding.CodeMeaning;
    }
    const findingSite = defaultState.findingSites && defaultState.findingSites[0];
    if (findingSite) {
      defaultState.location = findingSite[0] && findingSite[0].CodeMeaning || findingSite.CodeMeaning;
    }
    return {
      defaultState,
      findingGroup,
      findingSiteGroups,
      NUMGroup,
      SCOORDGroup,
      ReferencedSOPSequence,
      ReferencedSOPInstanceUID,
      ReferencedFrameNumber
    };
  }
  static generateReport(toolState, metadataProvider, options) {
    // ToolState for array of imageIDs to a Report
    // Assume Cornerstone metadata provider has access to Study / Series / Sop Instance UID

    let allMeasurementGroups = [];
    const firstImageId = Object.keys(toolState)[0];
    if (!firstImageId) {
      throw new Error('No measurements provided.');
    }

    /* Patient ID
        Warning - Missing attribute or value that would be needed to build DICOMDIR - Patient ID
        Warning - Missing attribute or value that would be needed to build DICOMDIR - Study Date
        Warning - Missing attribute or value that would be needed to build DICOMDIR - Study Time
        Warning - Missing attribute or value that would be needed to build DICOMDIR - Study ID
         */
    const generalSeriesModule = metadataProvider.get('generalSeriesModule', firstImageId);

    //const sopCommonModule = metadataProvider.get('sopCommonModule', firstImageId);

    // NOTE: We are getting the Series and Study UIDs from the first imageId of the toolState
    // which means that if the toolState is for multiple series, the report will have the incorrect
    // SeriesInstanceUIDs
    const studyInstanceUID = generalSeriesModule.studyInstanceUID,
      seriesInstanceUID = generalSeriesModule.seriesInstanceUID;

    // Loop through each image in the toolData
    Object.keys(toolState).forEach(imageId => {
      const sopCommonModule = metadataProvider.get('sopCommonModule', imageId);
      const frameNumber = metadataProvider.get('frameNumber', imageId);
      const toolData = toolState[imageId];
      const toolTypes = Object.keys(toolData);
      const ReferencedSOPSequence = {
        ReferencedSOPClassUID: sopCommonModule.sopClassUID,
        ReferencedSOPInstanceUID: sopCommonModule.sopInstanceUID
      };
      if (Normalizer.isMultiframeSOPClassUID(sopCommonModule.sopClassUID)) {
        ReferencedSOPSequence.ReferencedFrameNumber = frameNumber;
      }

      // Loop through each tool type for the image
      const measurementGroups = [];
      toolTypes.forEach(toolType => {
        const group = getMeasurementGroup(toolType, toolData, ReferencedSOPSequence);
        if (group) {
          measurementGroups.push(group);
        }
      });
      allMeasurementGroups = allMeasurementGroups.concat(measurementGroups);
    });
    const tid1500MeasurementReport = new TID1500MeasurementReport({
      TID1501MeasurementGroups: allMeasurementGroups
    }, options);

    // TODO: what is the correct metaheader
    // http://dicom.nema.org/medical/Dicom/current/output/chtml/part10/chapter_7.html
    // TODO: move meta creation to happen in derivations.js
    const fileMetaInformationVersionArray = new Uint8Array(2);
    fileMetaInformationVersionArray[1] = 1;
    const derivationSourceDataset = {
      StudyInstanceUID: studyInstanceUID,
      SeriesInstanceUID: seriesInstanceUID
      //SOPInstanceUID: sopInstanceUID, // TODO: Necessary?
      //SOPClassUID: sopClassUID,
    };
    const _meta = {
      FileMetaInformationVersion: {
        Value: [fileMetaInformationVersionArray.buffer],
        vr: 'OB'
      },
      //MediaStorageSOPClassUID
      //MediaStorageSOPInstanceUID: sopCommonModule.sopInstanceUID,
      TransferSyntaxUID: {
        Value: ['1.2.840.10008.1.2.1'],
        vr: 'UI'
      },
      ImplementationClassUID: {
        Value: [dist/* .DicomMetaDictionary.uid */.KT.uid()],
        // TODO: could be git hash or other valid id
        vr: 'UI'
      },
      ImplementationVersionName: {
        Value: ['dcmjs'],
        vr: 'SH'
      }
    };
    const _vrMap = {
      PixelData: 'OW'
    };
    derivationSourceDataset._meta = _meta;
    derivationSourceDataset._vrMap = _vrMap;
    const report = new StructuredReport([derivationSourceDataset], getWriterHeader(options));
    const contentItem = tid1500MeasurementReport.contentItem(derivationSourceDataset);

    // Merge the derived dataset with the content from the Measurement Report
    report.dataset = Object.assign(report.dataset, contentItem);
    report.dataset._meta = _meta;
    report.dataset.SpecificCharacterSet = 'ISO_IR 192';
    return report;
  }

  /**
   * Generate Cornerstone tool state from dataset
   * @param {object} dataset dataset
   * @param {object} hooks
   * @param {function} hooks.getToolClass Function to map dataset to a tool class
   * @returns
   */
  static generateToolState(dataset) {
    let hooks = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    // For now, bail out if the dataset is not a TID1500 SR with length measurements
    if (dataset.ContentTemplateSequence.TemplateIdentifier !== '1500') {
      throw new Error('This package can currently only interpret DICOM SR TID 1500');
    }
    const REPORT = 'Imaging Measurements';
    const GROUP = 'Measurement Group';
    const TRACKING_IDENTIFIER = 'Tracking Identifier';

    // Identify the Imaging Measurements
    const imagingMeasurementContent = toArray(dataset.ContentSequence).find(codeMeaningEquals(REPORT));

    // Retrieve the Measurements themselves
    const measurementGroups = toArray(imagingMeasurementContent.ContentSequence).filter(codeMeaningEquals(GROUP));

    // For each of the supported measurement types, compute the measurement data
    const measurementData = {};
    const cornerstoneToolClasses = MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_UTILITY_TYPE;
    const registeredToolClasses = [];
    Object.keys(cornerstoneToolClasses).forEach(key => {
      registeredToolClasses.push(cornerstoneToolClasses[key]);
      measurementData[key] = [];
    });
    measurementGroups.forEach(measurementGroup => {
      const measurementGroupContentSequence = toArray(measurementGroup.ContentSequence);
      const TrackingIdentifierGroup = measurementGroupContentSequence.find(contentItem => contentItem.ConceptNameCodeSequence.CodeMeaning === TRACKING_IDENTIFIER);
      const TrackingIdentifierValue = TrackingIdentifierGroup.TextValue;
      const toolClass = hooks.getToolClass ? hooks.getToolClass(measurementGroup, dataset, registeredToolClasses) : registeredToolClasses.find(tc => tc.isValidCornerstoneTrackingIdentifier(TrackingIdentifierValue));
      if (toolClass) {
        const measurement = toolClass.getMeasurementData(measurementGroup);
        cs3dLogger.info("=== ".concat(toolClass.toolType, " ==="));
        cs3dLogger.info(measurement);
        measurementData[toolClass.toolType].push(measurement);
      }
    });

    // NOTE: There is no way of knowing the cornerstone imageIds as that could be anything.
    // That is up to the consumer to derive from the SOPInstanceUIDs.
    return measurementData;
  }
  static registerTool(toolClass) {
    MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_UTILITY_TYPE[toolClass.utilityToolType] = toolClass;
    MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_TOOL_TYPE[toolClass.toolType] = toolClass;
    MeasurementReport.MEASUREMENT_BY_TOOLTYPE[toolClass.toolType] = toolClass.utilityToolType;
  }
}
MeasurementReport.MEASUREMENT_BY_TOOLTYPE = {};
MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_UTILITY_TYPE = {};
MeasurementReport.CORNERSTONE_TOOL_CLASSES_BY_TOOL_TYPE = {};



// EXTERNAL MODULE: ../../node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 5 modules
var slicedToArray = __webpack_require__(90489);
// EXTERNAL MODULE: ../../node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(24586);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/cornerstone4Tag.js
var CORNERSTONE_4_TAG = 'cornerstoneTools@^4.0.0';



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Length.js







function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Length = dcmjs_es/* .utilities.TID300.Length */.BF.TID300.Length;
const LENGTH = 'Length';
class Length {
  // TODO: this function is required for all Cornerstone Tool Adapters, since it is called by MeasurementReport.
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
    const state = _objectSpread(_objectSpread({}, defaultState), {}, {
      length: esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue),
      toolType: Length.toolType,
      handles: {
        start: {},
        end: {},
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      }
    });
    var _SCOORDGroup$GraphicD = (0,slicedToArray/* ["default"] */.A)(SCOORDGroup.GraphicData, 4);
    state.handles.start.x = _SCOORDGroup$GraphicD[0];
    state.handles.start.y = _SCOORDGroup$GraphicD[1];
    state.handles.end.x = _SCOORDGroup$GraphicD[2];
    state.handles.end.y = _SCOORDGroup$GraphicD[3];
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const point1 = handles.start;
    const point2 = handles.end;
    const distance = tool.length;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:Length';
    return {
      point1,
      point2,
      distance,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
Length.toolType = LENGTH;
Length.utilityToolType = LENGTH;
Length.TID300Representation = TID300Length;
Length.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === LENGTH;
};
MeasurementReport.registerTool(Length);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/FreehandRoi.js







function FreehandRoi_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function FreehandRoi_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? FreehandRoi_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : FreehandRoi_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Polyline = dcmjs_es/* .utilities.TID300.Polyline */.BF.TID300.Polyline;
class FreehandRoi {
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup,
      NUMGroup = _MeasurementReport$ge.NUMGroup;
    const state = FreehandRoi_objectSpread(FreehandRoi_objectSpread({}, defaultState), {}, {
      toolType: FreehandRoi.toolType,
      handles: {
        points: [],
        textBox: {
          active: false,
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      },
      cachedStats: {
        area: NUMGroup ? esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue) : 0
      },
      color: undefined,
      invalidated: true
    });
    const GraphicData = SCOORDGroup.GraphicData;
    for (let i = 0; i < GraphicData.length; i += 2) {
      state.handles.points.push({
        x: GraphicData[i],
        y: GraphicData[i + 1]
      });
    }
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites,
      _tool$cachedStats = tool.cachedStats,
      cachedStats = _tool$cachedStats === void 0 ? {} : _tool$cachedStats;
    const points = handles.points;
    const _cachedStats$area = cachedStats.area,
      area = _cachedStats$area === void 0 ? 0 : _cachedStats$area,
      _cachedStats$perimete = cachedStats.perimeter,
      perimeter = _cachedStats$perimete === void 0 ? 0 : _cachedStats$perimete;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:FreehandRoi';
    return {
      points,
      area,
      perimeter,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
FreehandRoi.toolType = 'FreehandRoi';
FreehandRoi.utilityToolType = 'FreehandRoi';
FreehandRoi.TID300Representation = TID300Polyline;
FreehandRoi.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === FreehandRoi.toolType;
};
MeasurementReport.registerTool(FreehandRoi);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Bidirectional.js











const TID300Bidirectional = dcmjs_es/* .utilities.TID300.Bidirectional */.BF.TID300.Bidirectional;
const BIDIRECTIONAL = 'Bidirectional';
const LONG_AXIS = 'Long Axis';
const SHORT_AXIS = 'Short Axis';
const Bidirectional_FINDING = '121071';
const Bidirectional_FINDING_SITE = 'G-C0E3';
class Bidirectional {
  // TODO: this function is required for all Cornerstone Tool Adapters, since it is called by MeasurementReport.
  static getMeasurementData(MeasurementGroup) {
    const ContentSequence = MeasurementGroup.ContentSequence;
    const findingGroup = toArray(ContentSequence).find(group => group.ConceptNameCodeSequence.CodeValue === Bidirectional_FINDING);
    const findingSiteGroups = toArray(ContentSequence).filter(group => group.ConceptNameCodeSequence.CodeValue === Bidirectional_FINDING_SITE);
    const longAxisNUMGroup = toArray(ContentSequence).find(group => group.ConceptNameCodeSequence.CodeMeaning === LONG_AXIS);
    const longAxisSCOORDGroup = toArray(longAxisNUMGroup.ContentSequence).find(group => group.ValueType === 'SCOORD');
    const shortAxisNUMGroup = toArray(ContentSequence).find(group => group.ConceptNameCodeSequence.CodeMeaning === SHORT_AXIS);
    const shortAxisSCOORDGroup = toArray(shortAxisNUMGroup.ContentSequence).find(group => group.ValueType === 'SCOORD');
    const ReferencedSOPSequence = longAxisSCOORDGroup.ContentSequence.ReferencedSOPSequence;
    const ReferencedSOPInstanceUID = ReferencedSOPSequence.ReferencedSOPInstanceUID,
      ReferencedFrameNumber = ReferencedSOPSequence.ReferencedFrameNumber;

    // Long axis

    const longestDiameter = String(esm.utilities.asSingleOrArray(longAxisNUMGroup.MeasuredValueSequence.NumericValue));
    const shortestDiameter = String(esm.utilities.asSingleOrArray(shortAxisNUMGroup.MeasuredValueSequence.NumericValue));
    const bottomRight = {
      x: Math.max(longAxisSCOORDGroup.GraphicData[0], longAxisSCOORDGroup.GraphicData[2], shortAxisSCOORDGroup.GraphicData[0], shortAxisSCOORDGroup.GraphicData[2]),
      y: Math.max(longAxisSCOORDGroup.GraphicData[1], longAxisSCOORDGroup.GraphicData[3], shortAxisSCOORDGroup.GraphicData[1], shortAxisSCOORDGroup.GraphicData[3])
    };
    const state = {
      sopInstanceUid: ReferencedSOPInstanceUID,
      // VM 1-n: dcmjs 1.0 naturalizes it as a list, also for one value.
      frameIndex: esm.utilities.asArrayFirst(ReferencedFrameNumber) || 1,
      toolType: Bidirectional.toolType,
      active: false,
      handles: {
        start: {
          x: longAxisSCOORDGroup.GraphicData[0],
          y: longAxisSCOORDGroup.GraphicData[1],
          drawnIndependently: false,
          allowedOutsideImage: false,
          active: false,
          highlight: false,
          index: 0
        },
        end: {
          x: longAxisSCOORDGroup.GraphicData[2],
          y: longAxisSCOORDGroup.GraphicData[3],
          drawnIndependently: false,
          allowedOutsideImage: false,
          active: false,
          highlight: false,
          index: 1
        },
        perpendicularStart: {
          x: shortAxisSCOORDGroup.GraphicData[0],
          y: shortAxisSCOORDGroup.GraphicData[1],
          drawnIndependently: false,
          allowedOutsideImage: false,
          active: false,
          highlight: false,
          index: 2
        },
        perpendicularEnd: {
          x: shortAxisSCOORDGroup.GraphicData[2],
          y: shortAxisSCOORDGroup.GraphicData[3],
          drawnIndependently: false,
          allowedOutsideImage: false,
          active: false,
          highlight: false,
          index: 3
        },
        textBox: {
          highlight: false,
          hasMoved: true,
          active: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true,
          x: bottomRight.x + 10,
          y: bottomRight.y + 10
        }
      },
      invalidated: false,
      isCreating: false,
      longestDiameter,
      shortestDiameter,
      toolName: 'Bidirectional',
      visible: true,
      finding: findingGroup ? findingGroup.ConceptCodeSequence : undefined,
      findingSites: findingSiteGroups.map(fsg => fsg.ConceptCodeSequence)
    };
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const _tool$handles = tool.handles,
      start = _tool$handles.start,
      end = _tool$handles.end,
      perpendicularStart = _tool$handles.perpendicularStart,
      perpendicularEnd = _tool$handles.perpendicularEnd;
    const shortestDiameter = tool.shortestDiameter,
      longestDiameter = tool.longestDiameter,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:Bidirectional';
    return {
      longAxis: {
        point1: start,
        point2: end
      },
      shortAxis: {
        point1: perpendicularStart,
        point2: perpendicularEnd
      },
      longAxisLength: longestDiameter,
      shortAxisLength: shortestDiameter,
      trackingIdentifierTextValue,
      finding: finding,
      findingSites: findingSites || []
    };
  }
}
Bidirectional.toolType = BIDIRECTIONAL;
Bidirectional.utilityToolType = BIDIRECTIONAL;
Bidirectional.TID300Representation = TID300Bidirectional;
Bidirectional.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === BIDIRECTIONAL;
};
MeasurementReport.registerTool(Bidirectional);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/EllipticalRoi.js







function EllipticalRoi_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function EllipticalRoi_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? EllipticalRoi_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : EllipticalRoi_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Ellipse = dcmjs_es/* .utilities.TID300.Ellipse */.BF.TID300.Ellipse;
const ELLIPTICALROI = 'EllipticalRoi';
class EllipticalRoi {
  // TODO: this function is required for all Cornerstone Tool Adapters, since it is called by MeasurementReport.
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
    const GraphicData = SCOORDGroup.GraphicData;
    const majorAxis = [{
      x: GraphicData[0],
      y: GraphicData[1]
    }, {
      x: GraphicData[2],
      y: GraphicData[3]
    }];
    const minorAxis = [{
      x: GraphicData[4],
      y: GraphicData[5]
    }, {
      x: GraphicData[6],
      y: GraphicData[7]
    }];

    // Calculate two opposite corners of box defined by two axes.

    const minorAxisLength = Math.sqrt(Math.pow(minorAxis[0].x - minorAxis[1].x, 2) + Math.pow(minorAxis[0].y - minorAxis[1].y, 2));
    const minorAxisDirection = {
      x: (minorAxis[1].x - minorAxis[0].x) / minorAxisLength,
      y: (minorAxis[1].y - minorAxis[0].y) / minorAxisLength
    };
    const halfMinorAxisLength = minorAxisLength / 2;

    // First end point of major axis + half minor axis vector
    const corner1 = {
      x: majorAxis[0].x + minorAxisDirection.x * halfMinorAxisLength,
      y: majorAxis[0].y + minorAxisDirection.y * halfMinorAxisLength
    };

    // Second end point of major axis - half of minor axis vector
    const corner2 = {
      x: majorAxis[1].x - minorAxisDirection.x * halfMinorAxisLength,
      y: majorAxis[1].y - minorAxisDirection.y * halfMinorAxisLength
    };
    const state = EllipticalRoi_objectSpread(EllipticalRoi_objectSpread({}, defaultState), {}, {
      toolType: EllipticalRoi.toolType,
      active: false,
      cachedStats: {
        area: NUMGroup ? esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue) : 0
      },
      handles: {
        end: {
          x: corner1.x,
          y: corner1.y,
          highlight: false,
          active: false
        },
        initialRotation: 0,
        start: {
          x: corner2.x,
          y: corner2.y,
          highlight: false,
          active: false
        },
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      },
      invalidated: true,
      visible: true
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const _tool$cachedStats = tool.cachedStats,
      cachedStats = _tool$cachedStats === void 0 ? {} : _tool$cachedStats,
      handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const start = handles.start,
      end = handles.end;
    const area = cachedStats.area;
    const halfXLength = Math.abs(start.x - end.x) / 2;
    const halfYLength = Math.abs(start.y - end.y) / 2;
    const points = [];
    const center = {
      x: (start.x + end.x) / 2,
      y: (start.y + end.y) / 2
    };
    if (halfXLength > halfYLength) {
      // X-axis major
      // Major axis
      points.push({
        x: center.x - halfXLength,
        y: center.y
      });
      points.push({
        x: center.x + halfXLength,
        y: center.y
      });
      // Minor axis
      points.push({
        x: center.x,
        y: center.y - halfYLength
      });
      points.push({
        x: center.x,
        y: center.y + halfYLength
      });
    } else {
      // Y-axis major
      // Major axis
      points.push({
        x: center.x,
        y: center.y - halfYLength
      });
      points.push({
        x: center.x,
        y: center.y + halfYLength
      });
      // Minor axis
      points.push({
        x: center.x - halfXLength,
        y: center.y
      });
      points.push({
        x: center.x + halfXLength,
        y: center.y
      });
    }
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:EllipticalRoi';
    return {
      area,
      points,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
EllipticalRoi.toolType = ELLIPTICALROI;
EllipticalRoi.utilityToolType = ELLIPTICALROI;
EllipticalRoi.TID300Representation = TID300Ellipse;
EllipticalRoi.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === ELLIPTICALROI;
};
MeasurementReport.registerTool(EllipticalRoi);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/CircleRoi.js







function CircleRoi_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function CircleRoi_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? CircleRoi_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : CircleRoi_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Circle = dcmjs_es/* .utilities.TID300.Circle */.BF.TID300.Circle;
const CIRCLEROI = 'CircleRoi';
class CircleRoi {
  /** Gets the measurement data for cornerstone, given DICOM SR measurement data. */
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
    const GraphicData = SCOORDGroup.GraphicData;
    const center = {
      x: GraphicData[0],
      y: GraphicData[1]
    };
    const end = {
      x: GraphicData[2],
      y: GraphicData[3]
    };
    const state = CircleRoi_objectSpread(CircleRoi_objectSpread({}, defaultState), {}, {
      toolType: CircleRoi.toolType,
      active: false,
      cachedStats: {
        area: NUMGroup ? esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue) : 0,
        // Dummy values to be updated by cornerstone
        radius: 0,
        perimeter: 0
      },
      handles: {
        end: CircleRoi_objectSpread(CircleRoi_objectSpread({}, end), {}, {
          highlight: false,
          active: false
        }),
        initialRotation: 0,
        start: CircleRoi_objectSpread(CircleRoi_objectSpread({}, center), {}, {
          highlight: false,
          active: false
        }),
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      },
      invalidated: true,
      visible: true
    });
    return state;
  }

  /**
   * Gets the TID 300 representation of a circle, given the cornerstone representation.
   *
   * @param {Object} tool
   * @returns
   */
  static getTID300RepresentationArguments(tool) {
    const _tool$cachedStats = tool.cachedStats,
      cachedStats = _tool$cachedStats === void 0 ? {} : _tool$cachedStats,
      handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const center = handles.start,
      end = handles.end;
    const area = cachedStats.area,
      radius = cachedStats.radius;
    const perimeter = 2 * Math.PI * radius;
    const points = [];
    points.push(center);
    points.push(end);
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:CircleRoi';
    return {
      area,
      perimeter,
      radius,
      points,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
CircleRoi.toolType = CIRCLEROI;
CircleRoi.utilityToolType = CIRCLEROI;
CircleRoi.TID300Representation = TID300Circle;
CircleRoi.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === CIRCLEROI;
};
MeasurementReport.registerTool(CircleRoi);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/ArrowAnnotate.js






function ArrowAnnotate_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ArrowAnnotate_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ArrowAnnotate_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ArrowAnnotate_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Point = dcmjs_es/* .utilities.TID300.Point */.BF.TID300.Point;
const ARROW_ANNOTATE = 'ArrowAnnotate';
const CORNERSTONEFREETEXT = 'CORNERSTONEFREETEXT';
class ArrowAnnotate {
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
      _MeasurementReport$ge.findingGroup;
    const GraphicData = SCOORDGroup.GraphicData;
    const state = ArrowAnnotate_objectSpread(ArrowAnnotate_objectSpread({}, defaultState), {}, {
      toolType: ArrowAnnotate.toolType,
      active: false,
      handles: {
        start: {
          x: GraphicData[0],
          y: GraphicData[1],
          highlight: true,
          active: false
        },
        // Use a generic offset if the stored data doesn't have the endpoint, otherwise
        // use the actual endpoint.
        end: {
          x: GraphicData.length == 4 ? GraphicData[2] : GraphicData[0] + 20,
          y: GraphicData.length == 4 ? GraphicData[3] : GraphicData[1] + 20,
          highlight: true,
          active: false
        },
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      },
      invalidated: true,
      visible: true
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const points = [tool.handles.start, tool.handles.end];
    const findingSites = tool.findingSites;
    let finding = tool.finding;
    const TID300RepresentationArguments = {
      points,
      trackingIdentifierTextValue: "cornerstoneTools@^4.0.0:ArrowAnnotate",
      findingSites: findingSites || []
    };

    // If freetext finding isn't present, add it from the tool label.
    if (!finding || finding.CodeValue !== CORNERSTONEFREETEXT) {
      finding = {
        CodeValue: CORNERSTONEFREETEXT,
        CodingSchemeDesignator: 'CST4',
        CodeMeaning: tool.label
      };
    }
    TID300RepresentationArguments.finding = finding;
    return TID300RepresentationArguments;
  }
}
ArrowAnnotate.toolType = ARROW_ANNOTATE;
ArrowAnnotate.utilityToolType = ARROW_ANNOTATE;
ArrowAnnotate.TID300Representation = TID300Point;
ArrowAnnotate.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === ARROW_ANNOTATE;
};
MeasurementReport.registerTool(ArrowAnnotate);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/CobbAngle.js







function CobbAngle_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function CobbAngle_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? CobbAngle_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : CobbAngle_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300CobbAngle = dcmjs_es/* .utilities.TID300.CobbAngle */.BF.TID300.CobbAngle;
const COBB_ANGLE = 'CobbAngle';
class CobbAngle {
  // TODO: this function is required for all Cornerstone Tool Adapters, since it is called by MeasurementReport.
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
    const state = CobbAngle_objectSpread(CobbAngle_objectSpread({}, defaultState), {}, {
      rAngle: esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue),
      toolType: CobbAngle.toolType,
      handles: {
        start: {},
        end: {},
        start2: {
          highlight: true,
          drawnIndependently: true
        },
        end2: {
          highlight: true,
          drawnIndependently: true
        },
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      }
    });
    var _SCOORDGroup$GraphicD = (0,slicedToArray/* ["default"] */.A)(SCOORDGroup.GraphicData, 8);
    state.handles.start.x = _SCOORDGroup$GraphicD[0];
    state.handles.start.y = _SCOORDGroup$GraphicD[1];
    state.handles.end.x = _SCOORDGroup$GraphicD[2];
    state.handles.end.y = _SCOORDGroup$GraphicD[3];
    state.handles.start2.x = _SCOORDGroup$GraphicD[4];
    state.handles.start2.y = _SCOORDGroup$GraphicD[5];
    state.handles.end2.x = _SCOORDGroup$GraphicD[6];
    state.handles.end2.y = _SCOORDGroup$GraphicD[7];
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const point1 = handles.start;
    const point2 = handles.end;
    const point3 = handles.start2;
    const point4 = handles.end2;
    const rAngle = tool.rAngle;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:CobbAngle';
    return {
      point1,
      point2,
      point3,
      point4,
      rAngle,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
CobbAngle.toolType = COBB_ANGLE;
CobbAngle.utilityToolType = COBB_ANGLE;
CobbAngle.TID300Representation = TID300CobbAngle;
CobbAngle.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === COBB_ANGLE;
};
MeasurementReport.registerTool(CobbAngle);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Angle.js







function Angle_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Angle_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Angle_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Angle_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300Angle = dcmjs_es/* .utilities.TID300.Angle */.BF.TID300.Angle;
const ANGLE = 'Angle';
class Angle {
  /**
   * Generate TID300 measurement data for a plane angle measurement - use a Angle, but label it as Angle
   */
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup;
    const state = Angle_objectSpread(Angle_objectSpread({}, defaultState), {}, {
      rAngle: esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue),
      toolType: Angle.toolType,
      handles: {
        start: {},
        middle: {},
        end: {},
        textBox: {
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        }
      }
    });
    var _SCOORDGroup$GraphicD = (0,slicedToArray/* ["default"] */.A)(SCOORDGroup.GraphicData, 8);
    state.handles.start.x = _SCOORDGroup$GraphicD[0];
    state.handles.start.y = _SCOORDGroup$GraphicD[1];
    state.handles.middle.x = _SCOORDGroup$GraphicD[2];
    state.handles.middle.y = _SCOORDGroup$GraphicD[3];
    state.handles.middle.x = _SCOORDGroup$GraphicD[4];
    state.handles.middle.y = _SCOORDGroup$GraphicD[5];
    state.handles.end.x = _SCOORDGroup$GraphicD[6];
    state.handles.end.y = _SCOORDGroup$GraphicD[7];
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const handles = tool.handles,
      finding = tool.finding,
      findingSites = tool.findingSites;
    const point1 = handles.start;
    const point2 = handles.middle;
    const point3 = handles.middle;
    const point4 = handles.end;
    const rAngle = tool.rAngle;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:Angle';
    return {
      point1,
      point2,
      point3,
      point4,
      rAngle,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
Angle.toolType = ANGLE;
Angle.utilityToolType = ANGLE;
Angle.TID300Representation = TID300Angle;
Angle.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === ANGLE;
};
MeasurementReport.registerTool(Angle);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/RectangleRoi.js







function RectangleRoi_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RectangleRoi_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RectangleRoi_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RectangleRoi_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const RectangleRoi_TID300Polyline = dcmjs_es/* .utilities.TID300.Polyline */.BF.TID300.Polyline;
class RectangleRoi {
  static getMeasurementData(MeasurementGroup) {
    const _MeasurementReport$ge = MeasurementReport.getSetupMeasurementData(MeasurementGroup),
      defaultState = _MeasurementReport$ge.defaultState,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup,
      NUMGroup = _MeasurementReport$ge.NUMGroup;
    const state = RectangleRoi_objectSpread(RectangleRoi_objectSpread({}, defaultState), {}, {
      toolType: RectangleRoi.toolType,
      handles: {
        start: {},
        end: {},
        textBox: {
          active: false,
          hasMoved: false,
          movesIndependently: false,
          drawnIndependently: true,
          allowedOutsideImage: true,
          hasBoundingBox: true
        },
        initialRotation: 0
      },
      cachedStats: {
        area: NUMGroup ? esm.utilities.asSingleOrArray(NUMGroup.MeasuredValueSequence.NumericValue) : 0
      },
      color: undefined,
      invalidated: true
    });
    var _SCOORDGroup$GraphicD = (0,slicedToArray/* ["default"] */.A)(SCOORDGroup.GraphicData, 6);
    state.handles.start.x = _SCOORDGroup$GraphicD[0];
    state.handles.start.y = _SCOORDGroup$GraphicD[1];
    _SCOORDGroup$GraphicD[2];
    _SCOORDGroup$GraphicD[3];
    state.handles.end.x = _SCOORDGroup$GraphicD[4];
    state.handles.end.y = _SCOORDGroup$GraphicD[5];
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    const finding = tool.finding,
      findingSites = tool.findingSites,
      _tool$cachedStats = tool.cachedStats,
      cachedStats = _tool$cachedStats === void 0 ? {} : _tool$cachedStats,
      handles = tool.handles;
    const start = handles.start,
      end = handles.end;
    const points = [start, {
      x: start.x,
      y: end.y
    }, end, {
      x: end.x,
      y: start.y
    }];
    const area = cachedStats.area,
      perimeter = cachedStats.perimeter;
    const trackingIdentifierTextValue = 'cornerstoneTools@^4.0.0:RectangleRoi';
    return {
      points,
      area,
      perimeter,
      trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
RectangleRoi.toolType = 'RectangleRoi';
RectangleRoi.utilityToolType = 'RectangleRoi';
RectangleRoi.TID300Representation = RectangleRoi_TID300Polyline;
RectangleRoi.isValidCornerstoneTrackingIdentifier = TrackingIdentifier => {
  if (!TrackingIdentifier.includes(':')) {
    return false;
  }
  const _TrackingIdentifier$s = TrackingIdentifier.split(':'),
    _TrackingIdentifier$s2 = (0,slicedToArray/* ["default"] */.A)(_TrackingIdentifier$s, 2),
    cornerstone4Tag = _TrackingIdentifier$s2[0],
    toolType = _TrackingIdentifier$s2[1];
  if (cornerstone4Tag !== CORNERSTONE_4_TAG) {
    return false;
  }
  return toolType === RectangleRoi.toolType;
};
MeasurementReport.registerTool(RectangleRoi);



// EXTERNAL MODULE: ../../node_modules/ndarray/ndarray.js
var ndarray = __webpack_require__(85822);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/getDatasetsFromImages.js




const getDatasetsFromImages_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
function getDatasetsFromImages(images, isMultiframe, options) {
  const datasets = [];
  if (isMultiframe) {
    const image = images[0];
    const arrayBuffer = image.data.byteArray.buffer;
    const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
    const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
    dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
    datasets.push(dataset);
  } else {
    for (let i = 0; i < images.length; i++) {
      const image = images[i];
      const arrayBuffer = image.data.byteArray.buffer;
      const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
      const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
      dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
      datasets.push(dataset);
    }
  }
  if (options !== null && options !== void 0 && options.SpecificCharacterSet) {
    datasets.forEach(dataset => dataset.SpecificCharacterSet = options.SpecificCharacterSet);
  }
  return getDatasetsFromImages_Normalizer.normalizeToDataset(datasets);
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/stripPrivateTags.js



const PRIVATE_KEY = /^[0-9A-F]{3}[13579BDF](?:[0-9A-F]{4}$|:)/i;
function isPrivateKey(key) {
  var _DicomMetaDictionary$;
  if (PRIVATE_KEY.test(key)) {
    return true;
  }
  const tag = (_DicomMetaDictionary$ = dist/* .DicomMetaDictionary.entryForName */.KT.entryForName(key)) === null || _DicomMetaDictionary$ === void 0 ? void 0 : _DicomMetaDictionary$.tag;
  return !!tag && parseInt(tag[4], 16) % 2 === 1;
}
function stripPrivateTags(items) {
  for (const item of toArray(items)) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    for (const key of Object.keys(item)) {
      if (isPrivateKey(key)) {
        var _item$_vrMap;
        delete item[key];
        (_item$_vrMap = item._vrMap) === null || _item$_vrMap === void 0 || delete _item$_vrMap[key];
      } else if (key !== '_vrMap' && typeof item[key] === 'object') {
        stripPrivateTags(item[key]);
      }
    }
  }
}



// EXTERNAL MODULE: ../../node_modules/gl-matrix/esm/index.js
var gl_matrix_esm = __webpack_require__(50341);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/checkIfPerpendicular.js
function checkIfPerpendicular(iop1, iop2, tolerance) {
  const absDotColumnCosines = Math.abs(iop1[0] * iop2[0] + iop1[1] * iop2[1] + iop1[2] * iop2[2]);
  const absDotRowCosines = Math.abs(iop1[3] * iop2[3] + iop1[4] * iop2[4] + iop1[5] * iop2[5]);
  return (absDotColumnCosines < tolerance || Math.abs(absDotColumnCosines - 1) < tolerance) && (absDotRowCosines < tolerance || Math.abs(absDotRowCosines - 1) < tolerance);
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/checkOrientation.js



function checkOrientation(multiframe, validOrientations, sourceDataDimensions, tolerance) {
  var _PerFrameFunctionalGr;
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[0];
  const iopRaw = sharedImageOrientationPatient || (PerFrameFunctionalGroups === null || PerFrameFunctionalGroups === void 0 || (_PerFrameFunctionalGr = PerFrameFunctionalGroups.PlaneOrientationSequence) === null || _PerFrameFunctionalGr === void 0 ? void 0 : _PerFrameFunctionalGr.ImageOrientationPatient);
  if (!iopRaw) {
    return 'Planar';
  }
  const iop = Array.isArray(iopRaw) ? iopRaw.map(Number) : iopRaw;
  const inPlane = validOrientations.some(operation => esm.utilities.isEqual(iop, operation, tolerance));
  if (inPlane) {
    return 'Planar';
  }
  if (checkIfPerpendicular(iop, validOrientations[0], tolerance) && sourceDataDimensions.includes(multiframe.Rows) && sourceDataDimensions.includes(multiframe.Columns)) {
    return 'Perpendicular';
  }
  return 'Oblique';
}



// EXTERNAL MODULE: ../../node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(39850);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/sourceFrame.js




const isEqual = dist_esm.utilities.isEqual,
  toFiniteVector = dist_esm.utilities.toFiniteVector;
const MetadataModules = esm.Enums.MetadataModules;
const GEOMETRY_TOLERANCE = 1e-3;
const DEFAULT_POSITION = [0, 0, 0];
const DEFAULT_ORIENTATION = [1, 0, 0, 0, 1, 0];
const DEFAULT_PIXEL_SPACING = [1, 1];
function getSourceFrame(image, metadata) {
  var _metadata$get, _metadata$get2, _toOrientation, _metadata$get3, _metadata$get4, _toFiniteVector;
  let withPixelMeasures = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  const imageId = image === null || image === void 0 ? void 0 : image.imageId;
  const plane = (_metadata$get = metadata === null || metadata === void 0 || (_metadata$get2 = metadata.get) === null || _metadata$get2 === void 0 ? void 0 : _metadata$get2.call(metadata, MetadataModules.IMAGE_PLANE, imageId)) !== null && _metadata$get !== void 0 ? _metadata$get : {};
  const rowCosines = plane.rowCosines,
    columnCosines = plane.columnCosines,
    usingDefaultValues = plane.usingDefaultValues;
  const notDefault = (value, defaultValue) => usingDefaultValues && isEqual(value, defaultValue) ? undefined : value;
  const cosineFlags = [plane.isDefaultValueSetForRowCosine, plane.isDefaultValueSetForColumnCosine];
  const planeOrientation = (_toOrientation = toOrientation(plane.imageOrientationPatient)) !== null && _toOrientation !== void 0 ? _toOrientation : rowCosines && columnCosines ? toOrientation([...rowCosines, ...columnCosines]) : undefined;
  let position = notDefault(toFiniteVector(plane.imagePositionPatient, 3), DEFAULT_POSITION);
  let orientation = cosineFlags.some(flag => flag !== undefined) ? cosineFlags.some(Boolean) ? undefined : planeOrientation : notDefault(planeOrientation, DEFAULT_ORIENTATION);
  if (position && orientation && !withPixelMeasures) {
    return {
      position,
      orientation
    };
  }
  const instance = (_metadata$get3 = metadata === null || metadata === void 0 || (_metadata$get4 = metadata.get) === null || _metadata$get4 === void 0 ? void 0 : _metadata$get4.call(metadata, MetadataModules.IMAGE_DATA, imageId)) !== null && _metadata$get3 !== void 0 ? _metadata$get3 : {};
  position !== null && position !== void 0 ? position : position = toFiniteVector(instance.ImagePositionPatient, 3);
  orientation !== null && orientation !== void 0 ? orientation : orientation = toOrientation(instance.ImageOrientationPatient);
  if (!withPixelMeasures) {
    return {
      position,
      orientation
    };
  }
  return {
    position,
    orientation,
    sliceThickness: [plane.sliceThickness, instance.SliceThickness].map(Number).find(thickness => thickness > 0),
    pixelSpacing: (_toFiniteVector = toFiniteVector(instance.PixelSpacing, 2)) !== null && _toFiniteVector !== void 0 ? _toFiniteVector : notDefault(toFiniteVector(plane.pixelSpacing, 2), DEFAULT_PIXEL_SPACING)
  };
}
const sliceNormal = orientation => {
  const normal = gl_matrix_esm.vec3.cross([0, 0, 0], orientation.slice(0, 3), orientation.slice(3, 6));
  return gl_matrix_esm.vec3.normalize(normal, normal);
};
function toOrientation(values) {
  const orientation = toFiniteVector(values, 6);
  return orientation && gl_matrix_esm.vec3.length(sliceNormal(orientation)) > GEOMETRY_TOLERANCE ? orientation : undefined;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/perFrameFunctionalGroups.js







const _excluded = ["SegmentIdentificationSequence"];
function perFrameFunctionalGroups_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function perFrameFunctionalGroups_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? perFrameFunctionalGroups_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : perFrameFunctionalGroups_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const perFrameFunctionalGroups_MetadataModules = esm.Enums.MetadataModules;
const perFrameFunctionalGroups_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.perFrameFunctionalGroups');

/**
 * Resolves the 1-based DICOM frame number referenced by an imageId.
 *
 * Prefer the metadata provider's own frame extraction when it offers one — it
 * understands the full set of imageId shapes the host app produces (wadors
 * `/frames/N` as well as `?frame=N` / `&frame=N`). Fall back to the core
 * FrameRange helper (handles `/frames/N` and `frameNumber=N`) so that
 * provider-agnostic callers still resolve multi-frame references. A one-off
 * `/[?&]frame=/` regex silently drops the wadors form, so it must not be used.
 *
 * @param {string} imageId
 * @param {object} metadata - metadata provider
 * @returns {number|undefined}
 */
function getReferencedFrameNumber(imageId, metadata) {
  var _metadata$getFrameInf;
  if (!imageId) {
    return undefined;
  }
  const providerFrame = metadata === null || metadata === void 0 || (_metadata$getFrameInf = metadata.getFrameInformationFromURL) === null || _metadata$getFrameInf === void 0 ? void 0 : _metadata$getFrameInf.call(metadata, imageId);
  let frameNumber = providerFrame != null ? Number(providerFrame) : esm.utilities.FrameRange.imageIdToFrameStart(imageId);

  // A scheme with no frame in the imageId: the frame module, for a multi-frame
  // instance. The instance NumberOfFrames comes first, because OHIF's frame
  // module reports numberOfFrames 1 for a naturalized instance.
  if (!Number.isFinite(frameNumber)) {
    var _metadata$get, _metadata$get$NumberO, _metadata$get2;
    const frameModule = metadata === null || metadata === void 0 || (_metadata$get = metadata.get) === null || _metadata$get === void 0 ? void 0 : _metadata$get.call(metadata, perFrameFunctionalGroups_MetadataModules.FRAME_MODULE, imageId);
    const numberOfFrames = (_metadata$get$NumberO = metadata === null || metadata === void 0 || (_metadata$get2 = metadata.get) === null || _metadata$get2 === void 0 || (_metadata$get2 = _metadata$get2.call(metadata, 'instance', imageId)) === null || _metadata$get2 === void 0 ? void 0 : _metadata$get2.NumberOfFrames) !== null && _metadata$get$NumberO !== void 0 ? _metadata$get$NumberO : frameModule === null || frameModule === void 0 ? void 0 : frameModule.numberOfFrames;
    if (Number(numberOfFrames) > 1) {
      frameNumber = Number(frameModule === null || frameModule === void 0 ? void 0 : frameModule.frameNumber);
    }
  }
  return Number.isFinite(frameNumber) ? frameNumber : undefined;
}

/**
 * Builds a `SOP Instance UID → source imageId[]` lookup for a referenced
 * (source) stack, so the per-frame loop does not call `metadataProvider.get()`
 * for every imageId repeatedly.
 *
 * Each list holds the frame-qualified imageIds (e.g. `…?frame=1`, `…/frames/1`)
 * of one instance. When {@link getReferencedFrameNumber} resolves the frame
 * number of an imageId, the imageId is stored at `frameNumber - 1`, so the list
 * is in frame order whatever the stack order is. Other imageIds are appended.
 *
 * When two imageIds of one instance give the same frame number, or an instance
 * with several imageIds has an imageId with no frame number, the frame
 * numbers are not reliable. The list of that instance is then in stack order,
 * and has the non-enumerable flag `framesUnreliable`, so that the reader does
 * not use a list index as a frame number.
 */
function buildSopUIDImageIdIndexMap(referencedImageIds, metadataProvider) {
  const map = {};
  const inStackOrder = {};
  const unreliable = new Set();
  const withoutFrame = new Set();
  referencedImageIds.forEach(imageId => {
    var _metadataProvider$get;
    const _ref = (_metadataProvider$get = metadataProvider.get('generalImageModule', imageId)) !== null && _metadataProvider$get !== void 0 ? _metadataProvider$get : {},
      sopInstanceUID = _ref.sopInstanceUID;
    if (!sopInstanceUID) {
      return;
    }
    (inStackOrder[sopInstanceUID] || (inStackOrder[sopInstanceUID] = [])).push(imageId);
    const list = map[sopInstanceUID] || (map[sopInstanceUID] = []);
    const frameNumber = getReferencedFrameNumber(imageId, metadataProvider);
    if (!(frameNumber > 0)) {
      withoutFrame.add(sopInstanceUID);
      list.push(imageId);
    } else if (list[frameNumber - 1] && list[frameNumber - 1] !== imageId) {
      unreliable.add(sopInstanceUID);
    } else {
      list[frameNumber - 1] = imageId;
    }
  });

  // Several imageIds and a missing frame number: a list index is not a frame.
  withoutFrame.forEach(uid => {
    if (inStackOrder[uid].length > 1) {
      unreliable.add(uid);
    }
  });
  unreliable.forEach(uid => {
    map[uid] = inStackOrder[uid];
    Object.defineProperty(map[uid], 'framesUnreliable', {
      value: true
    });
  });
  return map;
}

/**
 * Builds a SourceImageSequence item (ReferencedSOPInstanceUID + optional
 * ReferencedFrameNumber) for a cornerstone image, using the shared frame
 * extraction so all SEG export paths resolve multi-frame references identically.
 *
 * @param {{ imageId?: string }} image
 * @param {object} metadata - metadata provider
 * @returns {{ ReferencedSOPInstanceUID: string, ReferencedFrameNumber?: number }}
 */
function getReferencedSourceImageSequenceItem(image, metadata) {
  var _metadata$get3;
  const imageData = (metadata === null || metadata === void 0 || (_metadata$get3 = metadata.get) === null || _metadata$get3 === void 0 ? void 0 : _metadata$get3.call(metadata, perFrameFunctionalGroups_MetadataModules.IMAGE_DATA, image === null || image === void 0 ? void 0 : image.imageId)) || {};
  const referencedFrameNumber = getReferencedFrameNumber(image === null || image === void 0 ? void 0 : image.imageId, metadata);
  const item = {
    ReferencedSOPInstanceUID: imageData.SOPInstanceUID
  };
  if (Number.isFinite(referencedFrameNumber) && referencedFrameNumber > 0) {
    item.ReferencedFrameNumber = referencedFrameNumber;
  }
  return item;
}

/**
 * Builds the SourceImageSequence item of each image, as
 * {@link getReferencedSourceImageSequenceItem} does.
 *
 * When two different imageIds of one SOP instance give the same frame number,
 * the metadata provider does not give the true frames (for example, a data
 * source that registers no frame number gets frame 1 for every frame). The
 * items of that instance then get no `ReferencedFrameNumber`, so that the
 * reader uses the plane positions, and a warning is logged.
 *
 * @param {Array<{ imageId?: string }>} images
 * @param {object} metadata - metadata provider
 * @returns {Array<object>} One item for each image, in the same order.
 */
function getReferencedSourceImageSequenceItems(images, metadata) {
  const items = images.map(image => getReferencedSourceImageSequenceItem(image, metadata));
  const imageIdByFrame = new Map();
  const unreliable = new Set();
  items.forEach((item, index) => {
    var _images$index;
    if (item.ReferencedFrameNumber === undefined) {
      return;
    }
    const key = "".concat(item.ReferencedSOPInstanceUID, "#").concat(item.ReferencedFrameNumber);
    const imageId = (_images$index = images[index]) === null || _images$index === void 0 ? void 0 : _images$index.imageId;
    if (!imageIdByFrame.has(key)) {
      imageIdByFrame.set(key, imageId);
    } else if (imageIdByFrame.get(key) !== imageId) {
      unreliable.add(item.ReferencedSOPInstanceUID);
    }
  });
  if (unreliable.size) {
    perFrameFunctionalGroups_cs3dLogger.warn("Different source imageIds give the same frame number for SOP instances " + "".concat([...unreliable].join(', '), ". The SEG references these instances ") + "with no ReferencedFrameNumber. Check that the data source gives the " + "frame number of each imageId.");
    items.forEach(item => {
      if (unreliable.has(item.ReferencedSOPInstanceUID)) {
        delete item.ReferencedFrameNumber;
      }
    });
  }
  return items;
}
function normalizeSharedFunctionalGroupsSequence(dataset) {
  const shared = dataset.SharedFunctionalGroupsSequence;
  if (Array.isArray(shared) && shared.length > 0) {
    dataset.SharedFunctionalGroupsSequence = shared[0];
  } else if (!shared || typeof shared !== 'object') {
    dataset.SharedFunctionalGroupsSequence = {};
  }
}

/**
 * @param {object} dataset - SEG dataset
 * @param {Array<{
 *   referencedSegmentNumber?: number,
 *   sourceImageSequenceItem: { ReferencedSOPInstanceUID: string, ReferencedFrameNumber?: number },
 *   planeOrientationSequence?: object,
 *   planePositionSequence?: object,
 *   frameContent?: { DimensionIndexValues: number[], StackID?: string, InStackPositionNumber?: number },
 *   pixelMeasuresSequence?: object,
 * }>} frames
 *
 * `referencedSegmentNumber` drives the per-frame `SegmentIdentificationSequence`
 * macro (one segment per frame — BINARY SEGs). Omit it for LABELMAP SEGs: there a
 * single frame carries many segment labels as pixel values, so the standard
 * forbids the macro and a fixed `ReferencedSegmentNumber` would be wrong for any
 * label other than the one hard-coded.
 *
 * `frameContent` replaces the frame's `FrameContentSequence`. Callers that
 * build the per-frame groups from scratch (LABELMAP SEGs) must pass it, since
 * the Frame Content macro is mandatory for every Segmentation frame.
 */
function applyPerFrameFunctionalGroups(dataset, frames) {
  normalizeSharedFunctionalGroupsSequence(dataset);
  const validFrames = frames.filter(frame => {
    var _frame$sourceImageSeq;
    return frame === null || frame === void 0 || (_frame$sourceImageSeq = frame.sourceImageSequenceItem) === null || _frame$sourceImageSeq === void 0 ? void 0 : _frame$sourceImageSeq.ReferencedSOPInstanceUID;
  });
  const existing = dataset.PerFrameFunctionalGroupsSequence;
  const existingList = Array.isArray(existing) ? existing : [];
  const nextSequence = validFrames.map((frame, index) => {
    const prior = existingList[index] && typeof existingList[index] === 'object' ? existingList[index] : {};

    // Drop any inherited SegmentIdentificationSequence when this frame has no
    // referencedSegmentNumber (LABELMAP path) so the macro is truly absent.
    prior.SegmentIdentificationSequence;
      const priorRest = (0,objectWithoutProperties/* ["default"] */.A)(prior, _excluded);
    const group = perFrameFunctionalGroups_objectSpread(perFrameFunctionalGroups_objectSpread({}, priorRest), {}, {
      DerivationImageSequence: [{
        SourceImageSequence: [frame.sourceImageSequenceItem]
      }]
    });
    if (frame.referencedSegmentNumber != null) {
      group.SegmentIdentificationSequence = {
        ReferencedSegmentNumber: frame.referencedSegmentNumber
      };
    }
    if (frame.planeOrientationSequence) {
      group.PlaneOrientationSequence = frame.planeOrientationSequence;
    }
    if (frame.planePositionSequence) {
      group.PlanePositionSequence = frame.planePositionSequence;
    }
    if (frame.pixelMeasuresSequence) {
      group.PixelMeasuresSequence = frame.pixelMeasuresSequence;
    }
    if (frame.frameContent) {
      group.FrameContentSequence = frame.frameContent;
    }
    return group;
  });
  dataset.PerFrameFunctionalGroupsSequence = nextSequence;
  dataset.NumberOfFrames = nextSequence.length;
}

/**
 * Writes the PlaneOrientationSequence of each frame in the shared group or in
 * the per-frame groups, never in both (PS3.3 C.7.6.16). When all frames have
 * one orientation, within GEOMETRY_TOLERANCE, it goes in the shared group
 * only. Otherwise each frame gets its own orientation in its per-frame group,
 * and a frame without one keeps its current per-frame orientation, or else the
 * current shared orientation. When no frame has a known orientation, the
 * dataset does not change.
 *
 * Call it after the per-frame groups are built.
 *
 * @param {object} dataset - SEG dataset
 * @param {Array<number[]|undefined>} frameOrientations - the
 *   ImageOrientationPatient of each frame, or undefined when it is not known
 */
function setPlaneOrientations(dataset, frameOrientations) {
  var _dataset$PerFrameFunc;
  normalizeSharedFunctionalGroupsSequence(dataset);
  const shared = dataset.SharedFunctionalGroupsSequence;
  const perFrame = (_dataset$PerFrameFunc = dataset.PerFrameFunctionalGroupsSequence) !== null && _dataset$PerFrameFunc !== void 0 ? _dataset$PerFrameFunc : [];
  const _frameOrientations = (0,slicedToArray/* ["default"] */.A)(frameOrientations, 1),
    first = _frameOrientations[0];
  if (!frameOrientations.some(Boolean)) {
    return;
  }
  if (first && frameOrientations.every(orientation => dist_esm.utilities.isEqual(orientation, first, (/* inlined export .GEOMETRY_TOLERANCE */0.001)))) {
    shared.PlaneOrientationSequence = {
      ImageOrientationPatient: first
    };
    perFrame.forEach(group => delete group.PlaneOrientationSequence);
    return;
  }
  const sharedOrientation = shared.PlaneOrientationSequence;
  delete shared.PlaneOrientationSequence;
  perFrame.forEach((group, index) => {
    const orientation = frameOrientations[index];
    if (orientation) {
      group.PlaneOrientationSequence = {
        ImageOrientationPatient: orientation
      };
    } else if (!group.PlaneOrientationSequence && sharedOrientation) {
      group.PlaneOrientationSequence = sharedOrientation;
    }
  });
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/encodePixelData.js



const encodePixelData_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.encodePixelData');
const RLE_LOSSLESS_TRANSFER_SYNTAX_UID = '1.2.840.10008.1.2.5';
const EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID = dist/* .EXPLICIT_LITTLE_ENDIAN */._c;
function getTransferSyntaxUid(multiframe) {
  var _meta$TransferSyntaxU;
  const meta = multiframe._meta;
  const fromMeta = meta === null || meta === void 0 || (_meta$TransferSyntaxU = meta.TransferSyntaxUID) === null || _meta$TransferSyntaxU === void 0 || (_meta$TransferSyntaxU = _meta$TransferSyntaxU.Value) === null || _meta$TransferSyntaxU === void 0 ? void 0 : _meta$TransferSyntaxU[0];
  if (fromMeta) {
    return fromMeta;
  }
  if (typeof multiframe.TransferSyntaxUID === 'string') {
    return multiframe.TransferSyntaxUID;
  }
  return EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID;
}
function getSegNumberOfFramesFromDataset(multiframe) {
  const fromTag = Number(multiframe.NumberOfFrames);
  if (fromTag > 0) {
    return fromTag;
  }
  const perFrame = multiframe.PerFrameFunctionalGroupsSequence;
  if (Array.isArray(perFrame) && perFrame.length > 0) {
    return perFrame.length;
  }
  return 1;
}
function decodeRlePackBitsSegment(data, start, end, outLength) {
  const out = new Uint8Array(outLength);
  let outIndex = 0;
  let inIndex = start;
  while (inIndex < end && outIndex < outLength) {
    const n = data[inIndex++];
    if (n >= 0 && n <= 127) {
      for (let i = 0; i < n + 1 && outIndex < outLength; ++i) {
        out[outIndex++] = data[inIndex++] & 0xff;
      }
    } else if (n <= -1 && n >= -127) {
      const value = data[inIndex++] & 0xff;
      for (let j = 0; j < -n + 1 && outIndex < outLength; ++j) {
        out[outIndex++] = value;
      }
    }
  }
  return out;
}
function decodeRleLosslessToPackedBytes(rleData, packedByteLength) {
  const frameData = rleData instanceof Uint8Array ? rleData : new Uint8Array(rleData);
  const header = new DataView(frameData.buffer, frameData.byteOffset, frameData.byteLength);
  const data = new Int8Array(frameData.buffer, frameData.byteOffset, frameData.byteLength);
  const numSegments = header.getInt32(0, true);
  if (numSegments !== 1) {
    throw new Error("Expected a single RLE segment for SEG re-encode, got ".concat(numSegments));
  }
  const start = header.getInt32(4, true);
  let end = header.getInt32(8, true);
  if (end === 0) {
    end = frameData.length;
  }
  return decodeRlePackBitsSegment(data, start, end, packedByteLength);
}
function decodeRleMultiByteFrame(rleData, samplesPerFrame, bitsAllocated) {
  const frameData = rleData instanceof Uint8Array ? rleData : new Uint8Array(rleData);
  const header = new DataView(frameData.buffer, frameData.byteOffset, frameData.byteLength);
  const data = new Int8Array(frameData.buffer, frameData.byteOffset, frameData.byteLength);
  const numSegments = header.getInt32(0, true);
  const bytesPerSample = Math.ceil(bitsAllocated / 8);
  if (numSegments !== bytesPerSample) {
    throw new Error("Expected ".concat(bytesPerSample, " RLE segment(s) for ").concat(bitsAllocated, "-bit SEG, got ").concat(numSegments));
  }
  const segmentStart = index => header.getInt32(4 + index * 4, true);
  if (bitsAllocated <= 8) {
    return decodeRlePackBitsSegment(data, segmentStart(0), frameData.length, samplesPerFrame);
  }
  const highStart = segmentStart(0);
  const lowStart = segmentStart(1);
  const highBytes = decodeRlePackBitsSegment(data, highStart, lowStart, samplesPerFrame);
  const lowBytes = decodeRlePackBitsSegment(data, lowStart, frameData.length, samplesPerFrame);
  const frame = new Uint16Array(samplesPerFrame);
  for (let i = 0; i < samplesPerFrame; i++) {
    frame[i] = (highBytes[i] << 8 | lowBytes[i]) & 0xffff;
  }
  return frame;
}
function decodeSegFramesFromMultiframe(multiframe) {
  const rows = Number(multiframe.Rows);
  const columns = Number(multiframe.Columns);
  const samplesPerFrame = rows * columns;
  const bitsAllocated = Number(multiframe.BitsAllocated);
  const numberOfFrames = getSegNumberOfFramesFromDataset(multiframe);
  const transferSyntaxUid = getTransferSyntaxUid(multiframe);
  if (!multiframe.PixelData) {
    throw new Error('SEG dataset has no PixelData');
  }
  if (bitsAllocated === 1) {
    if (transferSyntaxUid === RLE_LOSSLESS_TRANSFER_SYNTAX_UID) {
      const encodedFrames = Array.isArray(multiframe.PixelData) ? multiframe.PixelData : [multiframe.PixelData];
      const bytesPerFrame = getBytesForBinaryFrame(samplesPerFrame);
      const frames = [];
      for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
        const rleFrame = encodedFrames[frameIndex];
        if (!rleFrame) {
          frames.push(new Uint8Array(samplesPerFrame));
          continue;
        }
        const packed = decodeRleLosslessToPackedBytes(rleFrame, bytesPerFrame);
        frames.push(unpackBinaryFrameFromPacked(packed, samplesPerFrame));
      }
      return frames;
    }
    return getBitmapFramesFromDataset(multiframe).frames;
  }
  if (transferSyntaxUid === RLE_LOSSLESS_TRANSFER_SYNTAX_UID) {
    const encodedFrames = Array.isArray(multiframe.PixelData) ? multiframe.PixelData : [multiframe.PixelData];
    const frames = [];
    for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
      const rleFrame = encodedFrames[frameIndex];
      if (!rleFrame) {
        frames.push(bitsAllocated <= 8 ? new Uint8Array(samplesPerFrame) : new Uint16Array(samplesPerFrame));
        continue;
      }
      frames.push(decodeRleMultiByteFrame(rleFrame, samplesPerFrame, bitsAllocated));
    }
    return frames;
  }
  return getBitmapFramesFromDataset(multiframe).frames;
}
function createDecodeImageDataFromMultiframe(multiframe) {
  let cachedFrames = null;
  return async (_frameImageId, frameNumber) => {
    if (!cachedFrames) {
      cachedFrames = decodeSegFramesFromMultiframe(multiframe);
    }
    const frame = cachedFrames[frameNumber - 1];
    if (!frame) {
      throw new Error("No SEG frame at index ".concat(frameNumber));
    }
    return frame;
  };
}
function getBytesForBinaryFrame(numPixels) {
  return Math.ceil(numPixels / 8);
}
function toEvenLength(bytes) {
  return bytes + bytes % 2;
}
function asUint8PixelData(pixelData) {
  if (pixelData instanceof Uint8Array) {
    return pixelData;
  }
  if (pixelData instanceof ArrayBuffer) {
    return new Uint8Array(pixelData);
  }
  if (Array.isArray(pixelData)) {
    if (pixelData.length === 1) {
      return new Uint8Array(pixelData[0]);
    }
    throw new Error('Multiframe encapsulated PixelData fragments cannot be converted to binary frames for re-encoding');
  }
  return new Uint8Array(pixelData);
}
function normalizeBinaryFrameTo01(frame) {
  const normalized = new Uint8Array(frame.length);
  for (let i = 0; i < frame.length; i++) {
    normalized[i] = frame[i] ? 1 : 0;
  }
  return normalized;
}
function unpackBinaryFrameFromPacked(packed, samplesPerFrame) {
  const frame = new Uint8Array(samplesPerFrame);
  for (let i = 0; i < samplesPerFrame; i++) {
    const bytePos = i >> 3;
    const bitPos = i % 8;
    frame[i] = packed[bytePos] & 1 << bitPos ? 1 : 0;
  }
  return frame;
}
function unpackBinaryFrameFromContinuousPack(packed, samplesPerFrame, frameIndex) {
  const frame = new Uint8Array(samplesPerFrame);
  const bitOffset = frameIndex * samplesPerFrame;
  for (let i = 0; i < samplesPerFrame; i++) {
    const bitIndex = bitOffset + i;
    const bytePos = bitIndex >> 3;
    const bitPos = bitIndex % 8;
    frame[i] = packed[bytePos] & 1 << bitPos ? 1 : 0;
  }
  return frame;
}
function getBitmapFramesFromDataset(dataset) {
  const numberOfFrames = Number(dataset.NumberOfFrames) || 1;
  const rows = Number(dataset.Rows);
  const columns = Number(dataset.Columns);
  const samplesPerFrame = rows * columns;
  const bitsAllocated = Number(dataset.BitsAllocated);
  if (!dataset.PixelData) {
    throw new Error('Bitmap SEG dataset has no PixelData');
  }
  if (bitsAllocated === 1) {
    const buffer = asUint8PixelData(dataset.PixelData);
    const length = buffer.length;
    const bytesPerFrame = getBytesForBinaryFrame(samplesPerFrame);
    const continuousBytes = getBytesForBinaryFrame(samplesPerFrame * numberOfFrames);
    const frames = [];
    if (length === continuousBytes || length === toEvenLength(continuousBytes)) {
      for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
        frames.push(unpackBinaryFrameFromContinuousPack(buffer, samplesPerFrame, frameIndex));
      }
      return {
        frames,
        bitsAllocated
      };
    }
    if (length === samplesPerFrame * numberOfFrames) {
      for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
        const start = frameIndex * samplesPerFrame;
        frames.push(normalizeBinaryFrameTo01(buffer.subarray(start, start + samplesPerFrame)));
      }
      return {
        frames,
        bitsAllocated
      };
    }
    const byteAlignedBytes = bytesPerFrame * numberOfFrames;
    const wordStride = toEvenLength(bytesPerFrame);
    const frameStride = length === byteAlignedBytes || length === toEvenLength(byteAlignedBytes) ? bytesPerFrame : length === wordStride * numberOfFrames ? wordStride : undefined;
    if (length <= toEvenLength(continuousBytes) || !frameStride) {
      throw new Error("Unexpected 1-bit SEG PixelData length ".concat(length, " for ").concat(numberOfFrames, " frame(s) of ").concat(samplesPerFrame, " pixels"));
    }
    encodePixelData_cs3dLogger.warn("1-bit SEG PixelData is not continuously packed: each frame starts on a ".concat(frameStride === bytesPerFrame ? 8 : 16, "-bit boundary (length ").concat(length, ", conformant length ").concat(continuousBytes, "). Reading it as a non-conformant per-frame layout."));
    for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
      const start = frameIndex * frameStride;
      frames.push(unpackBinaryFrameFromPacked(buffer.subarray(start, start + bytesPerFrame), samplesPerFrame));
    }
    return {
      frames,
      bitsAllocated
    };
  }
  if (bitsAllocated <= 8) {
    const buffer = asUint8PixelData(dataset.PixelData);
    const frames = [];
    for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
      const start = frameIndex * samplesPerFrame;
      frames.push(buffer.slice(start, start + samplesPerFrame));
    }
    return {
      frames,
      bitsAllocated
    };
  }
  let buffer;
  if (dataset.PixelData instanceof Uint16Array) {
    buffer = dataset.PixelData;
  } else {
    const bytes = asUint8PixelData(dataset.PixelData);
    buffer = new Uint16Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  }
  const frames = [];
  for (let frameIndex = 0; frameIndex < numberOfFrames; frameIndex++) {
    const start = frameIndex * samplesPerFrame;
    frames.push(buffer.slice(start, start + samplesPerFrame));
  }
  return {
    frames,
    bitsAllocated
  };
}
function packBitsRange(samples, start, end, output) {
  let i = start;
  while (i < end) {
    let replicateRunLength = 1;
    while (i + replicateRunLength < end && replicateRunLength < 128 && samples[i + replicateRunLength] === samples[i]) {
      replicateRunLength++;
    }
    if (replicateRunLength >= 2) {
      output.push(257 - replicateRunLength, samples[i] & 0xff);
      i += replicateRunLength;
      continue;
    }
    const literalStart = i;
    i++;
    while (i < end) {
      replicateRunLength = 1;
      while (i + replicateRunLength < end && replicateRunLength < 128 && samples[i + replicateRunLength] === samples[i]) {
        replicateRunLength++;
      }
      if (replicateRunLength >= 2 || i - literalStart >= 128) {
        break;
      }
      i++;
    }
    const literalLength = i - literalStart;
    output.push(literalLength - 1);
    for (let j = literalStart; j < i; j++) {
      output.push(samples[j] & 0xff);
    }
  }
}
function packBits(samples, rowLength) {
  const output = [];
  const total = samples.length;
  if (rowLength && rowLength > 0 && total % rowLength === 0) {
    for (let start = 0; start < total; start += rowLength) {
      packBitsRange(samples, start, start + rowLength, output);
    }
  } else {
    packBitsRange(samples, 0, total, output);
  }
  return Uint8Array.from(output);
}
function bitPackBinaryFrame(frame) {
  return bitPackBinaryFrames([frame]);
}
function bitPackBinaryFrames(frames) {
  const totalPixels = frames.reduce((sum, frame) => sum + frame.length, 0);
  const packed = new Uint8Array(getBytesForBinaryFrame(totalPixels));
  let bit = 0;
  for (const frame of frames) {
    for (let i = 0; i < frame.length; i++, bit++) {
      if (frame[i]) {
        packed[bit >> 3] |= 1 << (bit & 7);
      }
    }
  }
  return packed;
}
function concatUint8Frames(frames) {
  const totalLength = frames.reduce((sum, frame) => sum + frame.length, 0);
  const combined = new Uint8Array(totalLength);
  let offset = 0;
  for (const frame of frames) {
    for (let i = 0; i < frame.length; i++) {
      combined[offset + i] = frame[i] & 0xff;
    }
    offset += frame.length;
  }
  return combined;
}
function concatUint16Frames(frames) {
  const totalLength = frames.reduce((sum, frame) => sum + frame.length, 0);
  const combined = new Uint16Array(totalLength);
  let offset = 0;
  for (const frame of frames) {
    for (let i = 0; i < frame.length; i++) {
      combined[offset + i] = frame[i] & 0xffff;
    }
    offset += frame.length;
  }
  return combined;
}
function getRleSegmentsForFrame(frame, bitsAllocated) {
  if (bitsAllocated === 1) {
    return [bitPackBinaryFrame(frame)];
  }
  if (bitsAllocated === 8) {
    const segment = new Uint8Array(frame.length);
    for (let i = 0; i < frame.length; i++) {
      segment[i] = frame[i] & 0xff;
    }
    return [segment];
  }
  if (bitsAllocated === 16) {
    const highByteSegment = new Uint8Array(frame.length);
    const lowByteSegment = new Uint8Array(frame.length);
    for (let i = 0; i < frame.length; i++) {
      const sample = frame[i] & 0xffff;
      highByteSegment[i] = sample >> 8 & 0xff;
      lowByteSegment[i] = sample & 0xff;
    }
    return [highByteSegment, lowByteSegment];
  }
  throw new Error("Unsupported bitsAllocated for RLE encoding: ".concat(bitsAllocated, ". Expected 1, 8, or 16."));
}
function encodeFrameToRle(frame, bitsAllocated, columns) {
  const segmentPlanes = getRleSegmentsForFrame(frame, bitsAllocated);
  if (segmentPlanes.length > 15) {
    throw new Error("RLE segment count ".concat(segmentPlanes.length, " exceeds DICOM maximum of 15 segments"));
  }
  const rowLength = columns && columns > 0 ? bitsAllocated === 1 ? columns % 8 === 0 ? columns / 8 : undefined : columns : undefined;
  const encodedSegments = segmentPlanes.map(segment => {
    const encoded = packBits(segment, rowLength);
    if (encoded.length % 2 === 0) {
      return encoded;
    }
    const padded = new Uint8Array(encoded.length + 1);
    padded.set(encoded, 0);
    return padded;
  });
  const header = new DataView(new ArrayBuffer(64));
  header.setUint32(0, encodedSegments.length, true);
  let offset = 64;
  for (let i = 0; i < encodedSegments.length; i++) {
    header.setUint32((i + 1) * 4, offset, true);
    offset += encodedSegments[i].length;
  }
  const frameBytes = new Uint8Array(offset);
  frameBytes.set(new Uint8Array(header.buffer), 0);
  let writeOffset = 64;
  for (let i = 0; i < encodedSegments.length; i++) {
    frameBytes.set(encodedSegments[i], writeOffset);
    writeOffset += encodedSegments[i].length;
  }
  return frameBytes.buffer;
}
function isUncompressedSegTransferSyntax(transferSyntaxUID) {
  return transferSyntaxUID === EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID;
}
function resolveFrameAtIndex(args, frameIndex) {
  if (args.frames) {
    return args.frames[frameIndex];
  }
  return args.buildFrame(frameIndex);
}
function materializeAllFrames(args) {
  var _args$frames$length, _args$frames;
  const frameCount = (_args$frames$length = (_args$frames = args.frames) === null || _args$frames === void 0 ? void 0 : _args$frames.length) !== null && _args$frames$length !== void 0 ? _args$frames$length : args.frameCount;
  return Array.from({
    length: frameCount
  }, (_, frameIndex) => resolveFrameAtIndex(args, frameIndex));
}
function encodeCompressedFrameToTransferSyntax(frame, transferSyntaxUID, bitsAllocated, columns) {
  if (transferSyntaxUID === RLE_LOSSLESS_TRANSFER_SYNTAX_UID) {
    return encodeFrameToRle(frame, bitsAllocated, columns);
  }
  throw new Error("Unsupported compressed transfer syntax for SEG encoding: ".concat(transferSyntaxUID, ". ") + "Supported: ".concat(RLE_LOSSLESS_TRANSFER_SYNTAX_UID));
}
function encodeFramesToTransferSyntax(args) {
  var _args$frames$length2, _args$frames2;
  const transferSyntaxUID = args.transferSyntaxUID,
    bitsAllocated = args.bitsAllocated,
    columns = args.columns;
  const frameCount = (_args$frames$length2 = (_args$frames2 = args.frames) === null || _args$frames2 === void 0 ? void 0 : _args$frames2.length) !== null && _args$frames$length2 !== void 0 ? _args$frames$length2 : args.frameCount;
  if (isUncompressedSegTransferSyntax(transferSyntaxUID)) {
    const frames = materializeAllFrames(args);
    if (bitsAllocated === 1) {
      return {
        transferSyntaxUID,
        pixelDataVR: 'OW',
        pixelData: bitPackBinaryFrames(frames)
      };
    }
    return {
      transferSyntaxUID,
      pixelDataVR: bitsAllocated <= 8 ? 'OB' : 'OW',
      pixelData: bitsAllocated <= 8 ? concatUint8Frames(frames) : concatUint16Frames(frames)
    };
  }
  const pixelData = [];
  for (let frameIndex = 0; frameIndex < frameCount; frameIndex++) {
    pixelData.push(encodeCompressedFrameToTransferSyntax(resolveFrameAtIndex(args, frameIndex), transferSyntaxUID, bitsAllocated, columns));
  }
  return {
    transferSyntaxUID,
    pixelDataVR: 'OB',
    pixelData
  };
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/enums/Events.js
var Events_Events;
(function (Events) {
  Events["SEGMENTATION_LOAD_PROGRESS"] = "CORNERSTONE_ADAPTER_SEGMENTATION_LOAD_PROGRESS";
})(Events_Events || (Events_Events = {}));



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Segmentation_4X.js



















function Segmentation_4X_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Segmentation_4X_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Segmentation_4X_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Segmentation_4X_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Segmentation_4X_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone.Segmentation_4X');
const BitArray = dcmjs_es/* .data.BitArray */.p.BitArray;
const Segmentation_4X_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
const SegmentationDerivation = dcmjs_es/* .derivations.Segmentation */.h4.Segmentation;
const _utilities$compressio = dcmjs_es/* .utilities.compression */.BF.compression,
  encode = _utilities$compressio.encode,
  decode = _utilities$compressio.decode;
const Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID = '1.2.840.10008.1.2.5';
const Segmentation_4X_EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID = '1.2.840.10008.1.2.1';

/**
 *
 * @typedef {Object} BrushData
 * @property {Object} toolState - The cornerstoneTools global toolState.
 * @property {Object[]} segments - The cornerstoneTools segment metadata that corresponds to the
 *                                 seriesInstanceUid.
 */
const generateSegmentationDefaultOptions = {
  includeSliceSpacing: true,
  transferSyntaxUid: Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID
};

/**
 * generateSegmentation - Generates cornerstoneTools brush data, given a stack of
 * imageIds, images and the cornerstoneTools brushData.
 *
 * @param  {object[]} images An array of cornerstone images that contain the source
 *                           data under `image.data.byteArray.buffer`.
 * @param  {Object|Object[]} inputLabelmaps3D The cornerstone `Labelmap3D` object, or an array of objects.
 * @param  {Object} userOptions Options to pass to the segmentation derivation and `fillSegmentation`.
 * @returns {Blob}
 */
function generateSegmentation(images, inputLabelmaps3D) {
  let userOptions = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  const isMultiframe = isMultiframeImage(images[0]);
  const segmentation = _createSegFromImages(images, isMultiframe, userOptions);
  return fillSegmentation(segmentation, inputLabelmaps3D, userOptions);
}

/**
 * Logs one warning for the SEG frames whose source image has no position or
 * no orientation. Such a frame keeps the plane value that dcmjs gave it.
 */
function warnMissingPlanes(frameDescriptors, getSource) {
  const missing = {
    position: [],
    orientation: []
  };
  frameDescriptors.forEach((desc, frameIndex) => {
    const source = getSource(desc.sourceFrameIndex);
    Object.keys(missing).forEach(key => {
      if (!source[key]) {
        missing[key].push(frameIndex + 1);
      }
    });
  });
  const details = [['ImagePositionPatient', missing.position], ['ImageOrientationPatient', missing.orientation]].filter(_ref => {
    let _ref2 = (0,slicedToArray/* ["default"] */.A)(_ref, 2),
      frames = _ref2[1];
    return frames.length;
  }).map(_ref3 => {
    let _ref4 = (0,slicedToArray/* ["default"] */.A)(_ref3, 2),
      name = _ref4[0],
      frames = _ref4[1];
    return "no ".concat(name, " for SEG frames ").concat(frames.join(', '));
  });
  if (details.length) {
    Segmentation_4X_cs3dLogger.warn("The source images have ".concat(details.join('; '), ". These frames keep the ") + "values that dcmjs gave them, which can be those of other source images.");
  }
}

/**
 * The segment index of a voxel value of one labelmap3D. A value that is not in
 * `labelmap3D.labelToSegmentIndex` is its own segment index.
 */
function getSegmentIndexForLabel(labelmap3D, labelValue) {
  var _labelmap3D$labelToSe, _labelmap3D$labelToSe2;
  return (_labelmap3D$labelToSe = labelmap3D === null || labelmap3D === void 0 || (_labelmap3D$labelToSe2 = labelmap3D.labelToSegmentIndex) === null || _labelmap3D$labelToSe2 === void 0 ? void 0 : _labelmap3D$labelToSe2[labelValue]) !== null && _labelmap3D$labelToSe !== void 0 ? _labelmap3D$labelToSe : labelValue;
}

/**
 * The set of non-zero segment values actually present in a frame's pixel data,
 * collected in a single pass. `segmentsOnLabelmap` can be stale, so presence is
 * verified against the pixels — but once per frame, not with one full-frame
 * scan per listed segment.
 */
function segmentsPresentInFrame(pixelData) {
  const presentSegments = new Set();
  if (!pixelData) {
    return presentSegments;
  }
  for (let i = 0; i < pixelData.length; i++) {
    const value = pixelData[i];
    if (value !== 0) {
      presentSegments.add(value);
    }
  }
  return presentSegments;
}

/**
 * Fills a given segmentation object with data from the input labelmaps3D
 *
 * @param segmentation - The segmentation object to be filled.
 * @param inputLabelmaps3D - An array of 3D labelmaps, or a single 3D labelmap.
 *   The voxels of a labelmap3D hold label values. `labelToSegmentIndex` maps a
 *   label value to its segment index, for a layer that stores a segment under
 *   another label value; a value that is not in the map is its own segment
 *   index. `segmentsOnLabelmap` of each labelmap2D lists label values. Two
 *   label values with the same segment index, in one labelmap3D or in two,
 *   give one SEG segment.
 * @param userOptions - Optional configuration settings. Will override the default options.
 *   - `transferSyntaxUid` — the output transfer syntax. Defaults to RLE Lossless
 *     (`1.2.840.10008.1.2.5`); Explicit VR Little Endian
 *     (`1.2.840.10008.1.2.1`) is also supported. Any other value throws.
 *   - `rleEncode` — **obsolete / ignored.** This option is no longer read. It
 *     never worked correctly in prior versions (the old path did not produce a
 *     valid RLE-encoded SEG), so it has been dropped rather than fixed. RLE
 *     output is now selected via `transferSyntaxUid` (RLE Lossless is the
 *     default), and encoding is handled by `encodeFramesToTransferSyntax`.
 * @param images - The source images, in the order of the derived frames.
 * @param metadata - A metadata provider for the `imageId` of each image.
 *
 * With `images` and `metadata`, each SEG frame gets the source reference, the
 * position and the orientation of its own source image. dcmjs gives a frame
 * the position of the referenced multiframe frame with the same index, but it
 * sorts that multiframe by position, so for a stack in the other scan
 * direction the frame gets the position of the mirrored slice. dcmjs also
 * writes one shared orientation, from one source image. A frame without a
 * source SOP Instance UID throws, so that the per-frame groups always match
 * the PixelData frames. Without `images` or `metadata`, as from the legacy
 * `generateSegmentation`, the frames keep the planes of dcmjs.
 *
 * @returns {object} The filled segmentation object.
 */
function fillSegmentation(segmentation, inputLabelmaps3D) {
  var _segmentation$dataset, _segmentation$dataset2, _ref5, _options$transferSynt;
  let userOptions = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  let images = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  let metadata = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
  const options = Object.assign({}, generateSegmentationDefaultOptions, userOptions);

  // Use another variable so we don't redefine labelmaps3D.
  const labelmaps3D = Array.isArray(inputLabelmaps3D) ? inputLabelmaps3D : [inputLabelmaps3D];
  const frameDescriptors = [];
  const entriesBySegmentIndex = new Map();
  for (let labelmapIndex = 0; labelmapIndex < labelmaps3D.length; labelmapIndex++) {
    const labelmap3D = labelmaps3D[labelmapIndex];
    const labelmaps2D = labelmap3D.labelmaps2D,
      segmentMetadata = labelmap3D.metadata;
    for (let i = 0; i < labelmaps2D.length; i++) {
      const labelmap2D = labelmaps2D[i];
      if (!labelmap2D) {
        continue;
      }
      const segmentsOnLabelmap = labelmap2D.segmentsOnLabelmap;
      segmentsPresentInFrame(labelmap2D.pixelData).forEach(labelValue => {
        const segmentIndex = getSegmentIndexForLabel(labelmap3D, labelValue);
        if (!segmentMetadata[segmentIndex] || !segmentsOnLabelmap.includes(labelValue)) {
          return;
        }
        if (!entriesBySegmentIndex.has(segmentIndex)) {
          entriesBySegmentIndex.set(segmentIndex, {
            segmentIndex,
            metadata: segmentMetadata[segmentIndex],
            sources: [],
            frameIndices: new Set()
          });
        }
        const entry = entriesBySegmentIndex.get(segmentIndex);
        if (!entry.sources.some(source => source.labelmap3D === labelmap3D && source.labelValue === labelValue)) {
          entry.sources.push({
            labelmap3D,
            labelValue
          });
        }
        entry.frameIndices.add(i);
      });
    }
  }

  // dcmjs numbers the segments in the order they are added.
  const segmentEntries = [...entriesBySegmentIndex.values()].sort((a, b) => a.segmentIndex - b.segmentIndex);
  const numberOfFrames = segmentEntries.reduce((total, entry) => total + entry.frameIndices.size, 0);
  if (numberOfFrames === 0) {
    throw new Error('No non-empty segmentation frames found for SEG export');
  }
  segmentation.setNumberOfFrames(numberOfFrames);
  const firstSegmentNumber = ((_segmentation$dataset = (_segmentation$dataset2 = segmentation.dataset.SegmentSequence) === null || _segmentation$dataset2 === void 0 ? void 0 : _segmentation$dataset2.length) !== null && _segmentation$dataset !== void 0 ? _segmentation$dataset : 0) + 1;
  segmentEntries.forEach((entry, entryIndex) => {
    const referencedFrameIndicies = [...entry.frameIndices].sort((a, b) => a - b);
    const _getSegmentLabelmaps2 = _getSegmentLabelmaps(entry.sources, referencedFrameIndicies),
      labelmaps = _getSegmentLabelmaps2.labelmaps,
      labelValue = _getSegmentLabelmaps2.labelValue;

    // Frame numbers start from 1.
    const referencedFrameNumbers = referencedFrameIndicies.map(element => element + 1);
    segmentation.addSegmentFromLabelmap(entry.metadata, labelmaps, labelValue, referencedFrameNumbers);
    const referencedSegmentNumber = firstSegmentNumber + entryIndex;
    referencedFrameNumbers.forEach(frameNumber => {
      frameDescriptors.push({
        referencedSegmentNumber,
        sourceFrameIndex: frameNumber - 1
      });
    });
  });
  if (frameDescriptors.length && images !== null && images !== void 0 && images.length && metadata) {
    const sourceImageSequenceItems = getReferencedSourceImageSequenceItems(images, metadata);
    // Read each source image one time, also when it holds many segments.
    const sources = new Map();
    const getSource = sourceFrameIndex => {
      if (!sources.has(sourceFrameIndex)) {
        sources.set(sourceFrameIndex, Segmentation_4X_objectSpread(Segmentation_4X_objectSpread({}, getSourceFrame(images[sourceFrameIndex], metadata)), {}, {
          sourceImageSequenceItem: sourceImageSequenceItems[sourceFrameIndex]
        }));
      }
      return sources.get(sourceFrameIndex);
    };
    const perFrameInputs = frameDescriptors.map(desc => {
      const _getSource = getSource(desc.sourceFrameIndex),
        position = _getSource.position,
        sourceImageSequenceItem = _getSource.sourceImageSequenceItem;

      // Throw, so that the per-frame groups always match the PixelData frames.
      if (!(sourceImageSequenceItem !== null && sourceImageSequenceItem !== void 0 && sourceImageSequenceItem.ReferencedSOPInstanceUID)) {
        throw new Error("Cannot resolve a source ReferencedSOPInstanceUID for SEG frame " + "(sourceFrameIndex ".concat(desc.sourceFrameIndex, ", segment ") + "".concat(desc.referencedSegmentNumber, "). Refusing to write a SEG with ") + "unreliable source image references.");
      }
      return {
        referencedSegmentNumber: desc.referencedSegmentNumber,
        sourceImageSequenceItem,
        planePositionSequence: position ? {
          ImagePositionPatient: position
        } : undefined
      };
    });
    applyPerFrameFunctionalGroups(segmentation.dataset, perFrameInputs);
    setPlaneOrientations(segmentation.dataset, frameDescriptors.map(desc => getSource(desc.sourceFrameIndex).orientation));
    warnMissingPlanes(frameDescriptors, getSource);
  }
  const transferSyntaxUid = (_ref5 = (_options$transferSynt = options.transferSyntaxUid) !== null && _options$transferSynt !== void 0 ? _options$transferSynt : options.transferSyntaxUID) !== null && _ref5 !== void 0 ? _ref5 : Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID;
  if (transferSyntaxUid === Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID) {
    const isBinaryBitmap = segmentation.dataset.SegmentationType === 'BINARY' && Number(segmentation.dataset.BitsAllocated) === 1;
    if (isBinaryBitmap) {
      segmentation.bitPackPixelData();
      const _getBitmapFramesFromD = getBitmapFramesFromDataset(segmentation.dataset),
        frames = _getBitmapFramesFromD.frames,
        bitsAllocated = _getBitmapFramesFromD.bitsAllocated;
      const _encodeFramesToTransf = encodeFramesToTransferSyntax({
          transferSyntaxUID: RLE_LOSSLESS_TRANSFER_SYNTAX_UID,
          frames,
          bitsAllocated,
          columns: Number(segmentation.dataset.Columns) || undefined
        }),
        pixelData = _encodeFramesToTransf.pixelData,
        pixelDataVR = _encodeFramesToTransf.pixelDataVR;
      segmentation.dataset.PixelData = pixelData;
      segmentation.dataset._vrMap.PixelData = pixelDataVR;
      if (!options.skipTransferSyntaxMeta) {
        segmentation.dataset._meta.TransferSyntaxUID = {
          Value: [Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID],
          vr: 'UI'
        };
      }
      segmentation.dataset.SpecificCharacterSet = 'ISO_IR 192';
    } else {
      const rleEncodedFrames = encode(segmentation.dataset.PixelData, numberOfFrames, segmentation.dataset.Rows, segmentation.dataset.Columns);

      // Fractional/8-bit labelmaps: legacy dcmjs row RLE (not valid for 1-bit packed binary).
      segmentation.assignToDataset({
        BitsAllocated: '8',
        BitsStored: '8',
        HighBit: '7',
        SegmentationType: 'FRACTIONAL',
        SegmentationFractionalType: 'PROBABILITY',
        MaximumFractionalValue: '255'
      });
      if (!options.skipTransferSyntaxMeta) {
        segmentation.dataset._meta.TransferSyntaxUID = {
          Value: [Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID],
          vr: 'UI'
        };
      }
      segmentation.dataset.SpecificCharacterSet = 'ISO_IR 192';
      segmentation.dataset._vrMap.PixelData = 'OB';
      segmentation.dataset.PixelData = rleEncodedFrames;
    }
  } else if (transferSyntaxUid === Segmentation_4X_EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID) {
    // For explicit VR little endian, at least bitpack the data.
    segmentation.bitPackPixelData();
    if (!options.skipTransferSyntaxMeta) {
      segmentation.dataset._meta.TransferSyntaxUID = {
        Value: [Segmentation_4X_EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID],
        vr: 'UI'
      };
    }
  } else {
    throw new Error("Unsupported SEG transfer syntax: ".concat(transferSyntaxUid, ". ") + "Supported: ".concat(Segmentation_4X_RLE_LOSSLESS_TRANSFER_SYNTAX_UID, ", ").concat(Segmentation_4X_EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID));
  }
  return segmentation;
}

/**
 * The frames of one SEG segment and the value that marks the segment in them.
 * A segment with one source uses the frames of its labelmap3D. A segment with
 * more sources gets new binary frames, with 1 where any source has its label
 * value.
 */
function _getSegmentLabelmaps(sources, referencedFrameIndicies) {
  if (sources.length === 1) {
    const _sources = (0,slicedToArray/* ["default"] */.A)(sources, 1),
      _sources$ = _sources[0],
      labelmap3D = _sources$.labelmap3D,
      labelValue = _sources$.labelValue;
    return {
      labelmaps: _getLabelmapsFromReferencedFrameIndicies(labelmap3D, referencedFrameIndicies),
      labelValue
    };
  }
  const labelmaps = referencedFrameIndicies.map(frameIndex => {
    let merged;
    sources.forEach(_ref6 => {
      var _labelmap3D$labelmaps;
      let labelmap3D = _ref6.labelmap3D,
        labelValue = _ref6.labelValue;
      const pixelData = (_labelmap3D$labelmaps = labelmap3D.labelmaps2D[frameIndex]) === null || _labelmap3D$labelmaps === void 0 ? void 0 : _labelmap3D$labelmaps.pixelData;
      if (!pixelData) {
        return;
      }
      merged || (merged = new Uint8Array(pixelData.length));
      for (let i = 0; i < pixelData.length; i++) {
        if (pixelData[i] === labelValue) {
          merged[i] = 1;
        }
      }
    });
    return merged;
  });
  return {
    labelmaps,
    labelValue: 1
  };
}
function _getLabelmapsFromReferencedFrameIndicies(labelmap3D, referencedFrameIndicies) {
  const labelmaps2D = labelmap3D.labelmaps2D;
  const labelmaps = [];
  for (let i = 0; i < referencedFrameIndicies.length; i++) {
    const frame = referencedFrameIndicies[i];
    labelmaps.push(labelmaps2D[frame].pixelData);
  }
  return labelmaps;
}

/**
 * _createSegFromImages - description
 *
 * @param  {Object[]} images    An array of the cornerstone image objects.
 * @param  {Boolean} isMultiframe Whether the images are multiframe.
 * @returns {Object}              The Seg derived dataSet.
 */
function _createSegFromImages(images, isMultiframe) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    includeSliceSpacing: true
  };
  const multiframe = getDatasetsFromImages(images, isMultiframe);
  const seg = new SegmentationDerivation([multiframe], Segmentation_4X_objectSpread(Segmentation_4X_objectSpread({}, options), getWriterHeader(options)));
  // The derivation copies the source shared group; vendor private data can hold PHI.
  stripPrivateTags(seg.dataset.SharedFunctionalGroupsSequence);
  return seg;
}

/**
 * generateToolState - Given a set of cornerstoneTools imageIds and a Segmentation buffer,
 * derive cornerstoneTools toolState and brush metadata.
 *
 * @param  {string[]} referencedImageIds - An array for referenced image imageIds.
 * @param  {ArrayBuffer} arrayBuffer - The SEG arrayBuffer.
 * @param  {*} metadataProvider.
 * @param  {obj} options - Options object.
 *
 * @return {[]ArrayBuffer}a list of array buffer for each labelMap
 * @return {Object} an object from which the segment metadata can be derived
 * @return {[][][]} 2D list containing the track of segments per frame
 * @return {[][][]} 3D list containing the track of segments per frame for each labelMap
 *                  (available only for the overlapping case).
 */
async function generateToolState(referencedImageIds, arrayBuffer, metadataProvider, options) {
  const _options$skipOverlapp = options.skipOverlapping,
    skipOverlapping = _options$skipOverlapp === void 0 ? false : _options$skipOverlapp,
    _options$tolerance = options.tolerance,
    tolerance = _options$tolerance === void 0 ? 1e-3 : _options$tolerance,
    _options$TypedArrayCo = options.TypedArrayConstructor,
    TypedArrayConstructor = _options$TypedArrayCo === void 0 ? Uint8Array : _options$TypedArrayCo,
    _options$maxBytesPerC = options.maxBytesPerChunk,
    maxBytesPerChunk = _options$maxBytesPerC === void 0 ? 199000000 : _options$maxBytesPerC,
    _options$eventTarget = options.eventTarget,
    eventTarget = _options$eventTarget === void 0 ? null : _options$eventTarget,
    _options$triggerEvent = options.triggerEvent,
    triggerEvent = _options$triggerEvent === void 0 ? null : _options$triggerEvent;
  const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
  const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
  dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
  const multiframe = Segmentation_4X_Normalizer.normalizeToDataset([dataset]);
  const imagePlaneModule = metadataProvider.get('imagePlaneModule', referencedImageIds[0]);
  const generalSeriesModule = metadataProvider.get('generalSeriesModule', referencedImageIds[0]);
  const SeriesInstanceUID = generalSeriesModule.seriesInstanceUID;
  if (!imagePlaneModule) {
    Segmentation_4X_cs3dLogger.warn('Insufficient metadata, imagePlaneModule missing.');
  }
  const ImageOrientationPatient = Array.isArray(imagePlaneModule.rowCosines) ? [...imagePlaneModule.rowCosines, ...imagePlaneModule.columnCosines] : [imagePlaneModule.rowCosines.x, imagePlaneModule.rowCosines.y, imagePlaneModule.rowCosines.z, imagePlaneModule.columnCosines.x, imagePlaneModule.columnCosines.y, imagePlaneModule.columnCosines.z];

  // Get IOP from ref series, compute supported orientations:
  const validOrientations = getValidOrientations(ImageOrientationPatient);
  const sliceLength = multiframe.Columns * multiframe.Rows;
  const segMetadata = getSegmentMetadata(multiframe, SeriesInstanceUID);
  const TransferSyntaxUID = multiframe._meta.TransferSyntaxUID.Value[0];
  let pixelData;
  let pixelDataChunks;
  if (TransferSyntaxUID === '1.2.840.10008.1.2.5') {
    const rleEncodedFrames = Array.isArray(multiframe.PixelData) ? multiframe.PixelData : [multiframe.PixelData];
    pixelData = decode(rleEncodedFrames, multiframe.Rows, multiframe.Columns);
    if (multiframe.BitsStored === 1) {
      Segmentation_4X_cs3dLogger.warn('No implementation for rle + bitbacking.');
      return;
    }

    // Todo: need to test this with rle data
    pixelDataChunks = [pixelData];
  } else {
    pixelDataChunks = unpackPixelData(multiframe, {
      maxBytesPerChunk
    });
    if (!pixelDataChunks) {
      throw new Error('Fractional segmentations are not yet supported');
    }
  }
  const orientation = checkOrientation(multiframe, validOrientations, [imagePlaneModule.rows, imagePlaneModule.columns, referencedImageIds.length], tolerance);
  const sopUIDImageIdIndexMap = buildSopUIDImageIdIndexMap(referencedImageIds, metadataProvider);
  let overlapping = false;
  if (!skipOverlapping) {
    overlapping = checkSEGsOverlapping(pixelDataChunks, multiframe, referencedImageIds, validOrientations, metadataProvider, tolerance, TypedArrayConstructor, sopUIDImageIdIndexMap);
  }
  let insertFunction;
  switch (orientation) {
    case 'Planar':
      if (overlapping) {
        insertFunction = insertOverlappingPixelDataPlanar;
      } else {
        insertFunction = insertPixelDataPlanar;
      }
      break;
    case 'Perpendicular':
      //insertFunction = insertPixelDataPerpendicular;
      throw new Error('Segmentations orthogonal to the acquisition plane of the source data are not yet supported.');
    case 'Oblique':
      throw new Error('Segmentations oblique to the acquisition plane of the source data are not yet supported.');
  }

  /* if SEGs are overlapping:
    1) the labelmapBuffer will contain M volumes which have non-overlapping segments;
    2) segmentsOnFrame will have M * numberOfFrames values to track in which labelMap are the segments;
    3) insertFunction will return the number of LabelMaps
    4) generateToolState return is an array*/

  const segmentsOnFrameArray = [];
  segmentsOnFrameArray[0] = [];
  const segmentsOnFrame = [];
  const arrayBufferLength = sliceLength * referencedImageIds.length * TypedArrayConstructor.BYTES_PER_ELEMENT;
  const labelmapBufferArray = [];
  labelmapBufferArray[0] = new ArrayBuffer(arrayBufferLength);

  // Pre-compute the indices and metadata so that we don't have to call
  // a function for each imageId in the for loop.
  const imageIdMaps = referencedImageIds.reduce((acc, curr, index) => {
    acc.indices[curr] = index;
    acc.metadata[curr] = metadataProvider.get('instance', curr);
    return acc;
  }, {
    indices: {},
    metadata: {}
  });

  // This is the centroid calculation for each segment Index, the data structure
  // is a Map with key = segmentIndex and value = {imageIdIndex: centroid, ...}
  // later on we will use this data structure to calculate the centroid of the
  // segment in the labelmapBuffer
  const segmentsPixelIndices = new Map();
  const overlappingSegments = await insertFunction(segmentsOnFrame, segmentsOnFrameArray, labelmapBufferArray, pixelDataChunks, multiframe, referencedImageIds, validOrientations, metadataProvider, tolerance, TypedArrayConstructor, segmentsPixelIndices, sopUIDImageIdIndexMap, imageIdMaps, eventTarget, triggerEvent);

  // calculate the centroid of each segment
  const centroidXYZ = new Map();
  segmentsPixelIndices.forEach((imageIdIndexBufferIndex, segmentIndex) => {
    const centroids = calculateCentroid(imageIdIndexBufferIndex, multiframe, metadataProvider, referencedImageIds);
    centroidXYZ.set(segmentIndex, centroids);
  });
  return {
    labelmapBufferArray,
    segMetadata,
    segmentsOnFrame,
    segmentsOnFrameArray,
    centroids: centroidXYZ,
    overlappingSegments
  };
}

// function insertPixelDataPerpendicular(
//     segmentsOnFrame,
//     labelmapBuffer,
//     pixelData,
//     multiframe,
//     imageIds,
//     validOrientations,
//     metadataProvider
// ) {
//     const {
//         SharedFunctionalGroupsSequence,
//         PerFrameFunctionalGroupsSequence,
//         Rows,
//         Columns
//     } = multiframe;

//     const firstImagePlaneModule = metadataProvider.get(
//         "imagePlaneModule",
//         imageIds[0]
//     );

//     const lastImagePlaneModule = metadataProvider.get(
//         "imagePlaneModule",
//         imageIds[imageIds.length - 1]
//     );

//     const corners = [
//         ...getCorners(firstImagePlaneModule),
//         ...getCorners(lastImagePlaneModule)
//     ];

//     const indexToWorld = mat4.create();

//     const ippFirstFrame = firstImagePlaneModule.imagePositionPatient;
//     const rowCosines = Array.isArray(firstImagePlaneModule.rowCosines)
//         ? [...firstImagePlaneModule.rowCosines]
//         : [
//               firstImagePlaneModule.rowCosines.x,
//               firstImagePlaneModule.rowCosines.y,
//               firstImagePlaneModule.rowCosines.z
//           ];

//     const columnCosines = Array.isArray(firstImagePlaneModule.columnCosines)
//         ? [...firstImagePlaneModule.columnCosines]
//         : [
//               firstImagePlaneModule.columnCosines.x,
//               firstImagePlaneModule.columnCosines.y,
//               firstImagePlaneModule.columnCosines.z
//           ];

//     const { pixelSpacing } = firstImagePlaneModule;

//     mat4.set(
//         indexToWorld,
//         // Column 1
//         0,
//         0,
//         0,
//         ippFirstFrame[0],
//         // Column 2
//         0,
//         0,
//         0,
//         ippFirstFrame[1],
//         // Column 3
//         0,
//         0,
//         0,
//         ippFirstFrame[2],
//         // Column 4
//         0,
//         0,
//         0,
//         1
//     );

//     // TODO -> Get origin and (x,y,z) increments to build a translation matrix:
//     // TODO -> Equation C.7.6.2.1-1

//     // | cx*di rx* Xx 0 |  |x|
//     // | cy*di ry Xy 0 |  |y|
//     // | cz*di rz Xz 0 |  |z|
//     // | tx ty tz 1 |  |1|

//     // const [
//     //     0, 0 , 0 , 0,
//     //     0, 0 , 0 , 0,
//     //     0, 0 , 0 , 0,
//     //     ipp[0], ipp[1] , ipp[2] , 1,
//     // ]

//     // Each frame:

//     // Find which corner the first voxel lines up with (one of 8 corners.)

//     // Find how i,j,k orient with respect to source volume.
//     // Go through each frame, find location in source to start, and whether to increment +/ix,+/-y,+/-z
//     //   through each voxel.

//     // [1,0,0,0,1,0]

//     // const [

//     // ]

//     // Invert transformation matrix to get worldToIndex

//     // Apply world to index on each point to fill up the matrix.

//     // const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence
//     //     ? SharedFunctionalGroupsSequence.PlaneOrientationSequence
//     //           .ImageOrientationPatient
//     //     : undefined;
//     // const sliceLength = Columns * Rows;
// }

// function getCorners(imagePlaneModule) {

//     const {
//         rows,
//         columns,
//         rowCosines,
//         columnCosines,
//         imagePositionPatient: ipp,
//         rowPixelSpacing,
//         columnPixelSpacing
//     } = imagePlaneModule;

//     const rowLength = columns * columnPixelSpacing;
//     const columnLength = rows * rowPixelSpacing;

//     const entireRowVector = [
//         rowLength * columnCosines[0],
//         rowLength * columnCosines[1],
//         rowLength * columnCosines[2]
//     ];

//     const entireColumnVector = [
//         columnLength * rowCosines[0],
//         columnLength * rowCosines[1],
//         columnLength * rowCosines[2]
//     ];

//     const topLeft = [ipp[0], ipp[1], ipp[2]];
//     const topRight = [
//         topLeft[0] + entireRowVector[0],
//         topLeft[1] + entireRowVector[1],
//         topLeft[2] + entireRowVector[2]
//     ];
//     const bottomLeft = [
//         topLeft[0] + entireColumnVector[0],
//         topLeft[1] + entireColumnVector[1],
//         topLeft[2] + entireColumnVector[2]
//     ];

//     const bottomRight = [
//         bottomLeft[0] + entireRowVector[0],
//         bottomLeft[1] + entireRowVector[1],
//         bottomLeft[2] + entireRowVector[2]
//     ];

//     return [topLeft, topRight, bottomLeft, bottomRight];
// }

/**
 * Returns the first `SourceImageSequence` item of the first
 * `DerivationImageSequence` item of a functional group. Accepts the array and
 * the naturalized single-item forms of both sequences.
 */
function getSourceImageSequenceItem(functionalGroup) {
  var _csUtilities$asArrayF;
  return esm.utilities.asArrayFirst((_csUtilities$asArrayF = esm.utilities.asArrayFirst(functionalGroup === null || functionalGroup === void 0 ? void 0 : functionalGroup.DerivationImageSequence)) === null || _csUtilities$asArrayF === void 0 ? void 0 : _csUtilities$asArrayF.SourceImageSequence);
}

/**
 * Returns the item of one SEG frame from the `SourceImageSequence` of the
 * shared functional group. A shared
 * functional group applies to every frame (PS3.3 C.7.6.16), so a single item
 * is the source of every frame. Several items map to the frames by position
 * only when the item count equals `NumberOfFrames`, as older dcmjs readers did.
 * Other counts give undefined, so that the geometry match can run.
 */
function getSourceImageSequenceItemByPosition(items, multiframe, frameSegment, sequenceName) {
  if (!Array.isArray(items) || items.length === 1) {
    return esm.utilities.asArrayFirst(items);
  }
  if (items.length !== Number(multiframe.NumberOfFrames)) {
    return undefined;
  }
  warnOnce(multiframe, "Mapping ".concat(sequenceName, " items to SEG frames by position."));
  return items[frameSegment];
}
function getSharedSourceImageSequenceItem(multiframe, frameSegment) {
  var _csUtilities$asArrayF2, _getSharedFunctionalG;
  return getSourceImageSequenceItemByPosition((_csUtilities$asArrayF2 = esm.utilities.asArrayFirst((_getSharedFunctionalG = getSharedFunctionalGroupsSequence(multiframe)) === null || _getSharedFunctionalG === void 0 ? void 0 : _getSharedFunctionalG.DerivationImageSequence)) === null || _csUtilities$asArrayF2 === void 0 ? void 0 : _csUtilities$asArrayF2.SourceImageSequence, multiframe, frameSegment, 'shared SourceImageSequence');
}

/**
 * Rewrites the frame number of an imageId whose scheme holds the frame number
 * (`/frames/N`, `frame=N`, `wadouri:`, `dicomfile:`, `wadors:`). Returns
 * undefined for a scheme that does not hold the frame number.
 */
function rewriteFrameNumber(imageId, frameNumber) {
  if (imageId.includes('frames/')) {
    return imageId.replace(/frames\/\d+/, "frames/".concat(frameNumber));
  }
  // dicomfile, wadouri and OHIF local imageIds use a 1-based ?frame= / &frame=.
  if (imageId.includes('dicomfile:') || imageId.includes('frame=') || imageId.includes('wadouri:')) {
    return imageId.replace(/frame=\d+/, "frame=".concat(frameNumber));
  }
  if (imageId.includes('wadors:')) {
    return "".concat(imageId, "/frames/").concat(frameNumber);
  }
  return undefined;
}
const warnedMessages = new WeakMap();

/** Logs a warning one time for each SEG dataset. */
function warnOnce(multiframe, message) {
  var _warnedMessages$get;
  const warned = (_warnedMessages$get = warnedMessages.get(multiframe)) !== null && _warnedMessages$get !== void 0 ? _warnedMessages$get : new Set();
  warnedMessages.set(multiframe, warned);
  if (!warned.has(message)) {
    warned.add(message);
    Segmentation_4X_cs3dLogger.warn(message);
  }
}

/**
 * True when a source reference does not identify one source frame:
 * - it names an instance with more than one imageId in the map, but no frame
 *   (a multi-frame instance). DICOM reads such
 *   a reference as "all frames of the instance" (Image SOP Instance Reference
 *   macro);
 * - or the frame numbers of that instance are not reliable
 *   (`framesUnreliable`, see `buildSopUIDImageIdIndexMap`), and the imageIds do
 *   not hold the frame number, so the reference cannot be rewritten to a frame.
 */
function isFrameUnidentified(item, sopUIDImageIdIndexMap) {
  var _mapped$find;
  const mapped = sopUIDImageIdIndexMap === null || sopUIDImageIdIndexMap === void 0 ? void 0 : sopUIDImageIdIndexMap[item === null || item === void 0 ? void 0 : item.ReferencedSOPInstanceUID];
  if (!Array.isArray(mapped)) {
    return false;
  }
  const frameNumber = esm.utilities.asArrayFirst(item.ReferencedFrameNumber);
  if (frameNumber === undefined || frameNumber === null) {
    return mapped.filter(Boolean).length > 1;
  }
  return !!mapped.framesUnreliable && rewriteFrameNumber((_mapped$find = mapped.find(Boolean)) !== null && _mapped$find !== void 0 ? _mapped$find : '', frameNumber) === undefined;
}

/**
 * Find the reference frame of the segmentation frame in the source data.
 *
 * A reference that does not identify one source frame (see
 * `isFrameUnidentified`) is skipped. The function uses it (the first frame of
 * the instance) only when no rule finds the frame, with one warning for each
 * SEG dataset.
 *
 * The order of the rules:
 *   1. The per-frame `DerivationImageSequence` reference.
 *   2. The top-level `SourceImageSequence`, only when the per-frame group has
 *      no `DerivationImageSequence`, and only when the item count equals
 *      `NumberOfFrames` (one item for each frame, by position).
 *   3. The geometry match (`ReferencedSeriesSequence` and the per-frame
 *      `PlanePositionSequence`).
 *   4. A reference that applies to every frame: the shared
 *      `DerivationImageSequence` reference (see
 *      `getSourceImageSequenceItemByPosition`), or one top-level
 *      `SourceImageSequence` item. It comes after the geometry match, because
 *      such a reference to a multi-frame source with no `ReferencedFrameNumber`
 *      cannot identify the frame. Other top-level item counts give no item.
 *
 * @param  {Object}      multiframe        dicom metadata
 * @param  {Int}         frameSegment      frame dicom index
 * @param  {String[]}    imageIds          A list of imageIds.
 * @param  {Object}      metadataProvider  The metadata provider, for the geometry match
 * @param  {Float}       tolerance         The tolerance parameter
 * @param  {Object}      sopUIDImageIdIndexMap  A map of SOPInstanceUID to the
 *                                         list of imageIds of that instance
 *                                         (see buildSopUIDImageIdIndexMap)
 *
 * @returns {String}     Returns the imageId
 */
function findReferenceSourceImageId(multiframe, frameSegment, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap) {
  let imageId = undefined;
  if (!multiframe) {
    return imageId;
  }
  const FrameOfReferenceUID = multiframe.FrameOfReferenceUID,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    SourceImageSequence = multiframe.SourceImageSequence,
    ReferencedSeriesSequence = multiframe.ReferencedSeriesSequence;
  const PerFrameFunctionalGroup = PerFrameFunctionalGroupsSequence === null || PerFrameFunctionalGroupsSequence === void 0 ? void 0 : PerFrameFunctionalGroupsSequence[frameSegment];
  let frameSourceImageSequence = getSourceImageSequenceItem(PerFrameFunctionalGroup);

  // A per-frame DerivationImageSequence, even an empty one, skips the
  // top-level SourceImageSequence.
  const topLevelItems = !frameSourceImageSequence && !(PerFrameFunctionalGroup !== null && PerFrameFunctionalGroup !== void 0 && PerFrameFunctionalGroup.DerivationImageSequence) && SourceImageSequence !== null && SourceImageSequence !== void 0 && SourceImageSequence.length ? SourceImageSequence : undefined;
  const warnTopLevel = () => warnOnce(multiframe, 'DerivationImageSequence not present, using top-level SourceImageSequence assuming SEG has the same geometry as the source image.');
  if ((topLevelItems === null || topLevelItems === void 0 ? void 0 : topLevelItems.length) === Number(multiframe.NumberOfFrames)) {
    warnTopLevel();
    frameSourceImageSequence = topLevelItems[frameSegment];
  }
  let unidentifiedItem;
  if (isFrameUnidentified(frameSourceImageSequence, sopUIDImageIdIndexMap)) {
    unidentifiedItem = frameSourceImageSequence;
  } else if (frameSourceImageSequence) {
    imageId = getImageIdOfSourceImageBySourceImageSequence(frameSourceImageSequence, sopUIDImageIdIndexMap);
  }
  if (imageId === undefined && ReferencedSeriesSequence && PerFrameFunctionalGroup) {
    const referencedSeriesSequence = Array.isArray(ReferencedSeriesSequence) ? ReferencedSeriesSequence[0] : ReferencedSeriesSequence;
    const ReferencedSeriesInstanceUID = referencedSeriesSequence.SeriesInstanceUID;
    imageId = getImageIdOfSourceImagebyGeometry(ReferencedSeriesInstanceUID, FrameOfReferenceUID, PerFrameFunctionalGroup, imageIds, metadataProvider, tolerance);
  }
  if (imageId === undefined) {
    let sharedItem = getSharedSourceImageSequenceItem(multiframe, frameSegment);
    // One top-level item for several frames applies to every frame, as a
    // shared item does, so it also comes after the geometry match.
    if (!sharedItem && (topLevelItems === null || topLevelItems === void 0 ? void 0 : topLevelItems.length) === 1) {
      warnTopLevel();
      sharedItem = topLevelItems[0];
    }
    if (isFrameUnidentified(sharedItem, sopUIDImageIdIndexMap)) {
      unidentifiedItem || (unidentifiedItem = sharedItem);
    } else if (sharedItem) {
      imageId = getImageIdOfSourceImageBySourceImageSequence(sharedItem, sopUIDImageIdIndexMap);
    }
  }
  if (imageId === undefined && unidentifiedItem) {
    warnOnce(multiframe, 'SEG frames reference a multi-frame source with no ReferencedFrameNumber, or with ' + 'unreliable source frame numbers, and the geometry match found no frame. ' + 'These SEG frames show on one image of the instance: frame 1, or the ' + 'first image of the stack when the frame numbers are unreliable.');
    imageId = getImageIdOfSourceImageBySourceImageSequence(Segmentation_4X_objectSpread(Segmentation_4X_objectSpread({}, unidentifiedItem), {}, {
      ReferencedFrameNumber: undefined
    }), sopUIDImageIdIndexMap);
  }
  return imageId;
}

/**
 * Checks if there is any overlapping segmentations.
 *  @returns {boolean} Returns a flag if segmentations overlapping
 */

function checkSEGsOverlapping(pixelData, multiframe, imageIds, validOrientations, metadataProvider, tolerance, TypedArrayConstructor, sopUIDImageIdIndexMap) {
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    SegmentSequence = multiframe.SegmentSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  let numberOfSegs = toArray(SegmentSequence).length;
  if (numberOfSegs < 2) {
    return false;
  }
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = Columns * Rows;
  const groupsLen = PerFrameFunctionalGroupsSequence.length;

  /** sort groupsLen to have all the segments for each frame in an array
   * frame 2 : 1, 2
   * frame 4 : 1, 3
   * frame 5 : 4
   */

  let frameSegmentsMapping = new Map();
  for (let frameSegment = 0; frameSegment < groupsLen; ++frameSegment) {
    const segmentIndex = getSegmentIndex(multiframe, frameSegment);
    if (segmentIndex === undefined) {
      Segmentation_4X_cs3dLogger.warn('Could not retrieve the segment index for frame segment ' + frameSegment + ', skipping this frame.');
      continue;
    }
    const imageId = findReferenceSourceImageId(multiframe, frameSegment, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
    if (!imageId) {
      Segmentation_4X_cs3dLogger.warn("Image not present in stack, can't import frame : " + frameSegment + '.');
      continue;
    }
    const imageIdIndex = imageIds.findIndex(element => element === imageId);
    if (frameSegmentsMapping.has(imageIdIndex)) {
      let segmentArray = frameSegmentsMapping.get(imageIdIndex);
      if (!segmentArray.includes(frameSegment)) {
        segmentArray.push(frameSegment);
        frameSegmentsMapping.set(imageIdIndex, segmentArray);
      }
    } else {
      frameSegmentsMapping.set(imageIdIndex, [frameSegment]);
    }
  }
  for (let _ref7 of frameSegmentsMapping.entries()) {
    var _ref8 = (0,slicedToArray/* ["default"] */.A)(_ref7, 2);
    let role = _ref8[1];
    let temp2DArray = new TypedArrayConstructor(sliceLength).fill(0);
    for (let i = 0; i < role.length; ++i) {
      const frameSegment = role[i];
      const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[frameSegment];
      const ImageOrientationPatientI = sharedImageOrientationPatient || PerFrameFunctionalGroups.PlaneOrientationSequence.ImageOrientationPatient;
      const view = readFromUnpackedChunks(pixelData, frameSegment * sliceLength, sliceLength);
      const pixelDataI2D = ndarray(view, [Rows, Columns]);
      const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
      if (!alignedPixelDataI) {
        Segmentation_4X_cs3dLogger.warn('Individual SEG frames are out of plane with respect to the first SEG frame, this is not yet supported, skipping this frame.');
        continue;
      }
      const data = alignedPixelDataI.data;
      for (let j = 0, len = data.length; j < len; ++j) {
        if (data[j] !== 0) {
          temp2DArray[j]++;
          if (temp2DArray[j] > 1) {
            return true;
          }
        }
      }
    }
  }
  return false;
}
function insertOverlappingPixelDataPlanar(segmentsOnFrame, segmentsOnFrameArray, labelmapBufferArray, pixelData, multiframe, imageIds, validOrientations, metadataProvider, tolerance, TypedArrayConstructor, segmentsPixelIndices, sopUIDImageIdIndexMap) {
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = Columns * Rows;
  const arrayBufferLength = sliceLength * imageIds.length * TypedArrayConstructor.BYTES_PER_ELEMENT;
  // indicate the number of labelMaps
  let M = 1;

  // indicate the current labelMap array index;
  let m = 0;

  // temp array for checking overlaps
  let tempBuffer = labelmapBufferArray[m].slice(0);

  // temp list for checking overlaps
  let tempSegmentsOnFrame = structuredClone(segmentsOnFrameArray[m]);

  /** split overlapping SEGs algorithm for each segment:
   *  A) copy the labelmapBuffer in the array with index 0
   *  B) add the segment pixel per pixel on the copied buffer from (A)
   *  C) if no overlap, copy the results back on the orignal array from (A)
   *  D) if overlap, repeat increasing the index m up to M (if out of memory, add new buffer in the array and M++);
   */

  let numberOfSegs = toArray(multiframe.SegmentSequence).length;
  for (let segmentIndexToProcess = 1; segmentIndexToProcess <= numberOfSegs; ++segmentIndexToProcess) {
    for (let i = 0, groupsLen = PerFrameFunctionalGroupsSequence.length; i < groupsLen; ++i) {
      const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[i];
      const segmentIndex = getSegmentIndex(multiframe, i);
      if (segmentIndex === undefined) {
        throw new Error('Could not retrieve the segment index. Aborting segmentation loading.');
      }
      if (segmentIndex !== segmentIndexToProcess) {
        continue;
      }
      const ImageOrientationPatientI = sharedImageOrientationPatient || PerFrameFunctionalGroups.PlaneOrientationSequence.ImageOrientationPatient;

      // Since we moved to the chunks approach, we need to read the data
      // and handle scenarios where the portion of data is in one chunk
      // and the other portion is in another chunk
      const view = readFromUnpackedChunks(pixelData, i * sliceLength, sliceLength);
      const pixelDataI2D = ndarray(view, [Rows, Columns]);
      const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
      if (!alignedPixelDataI) {
        throw new Error('Individual SEG frames are out of plane with respect to the first SEG frame. ' + 'This is not yet supported. Aborting segmentation loading.');
      }
      const imageId = findReferenceSourceImageId(multiframe, i, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
      if (!imageId) {
        Segmentation_4X_cs3dLogger.warn("Image not present in stack, can't import frame : " + i + '.');
        continue;
      }
      const sourceImageMetadata = metadataProvider.get('instance', imageId);
      // Compare the aligned frame: a frame rotated by 90 degrees in-plane has
      // its Rows and Columns swapped relative to the source image.
      if (alignedPixelDataI.shape[0] !== sourceImageMetadata.Rows || alignedPixelDataI.shape[1] !== sourceImageMetadata.Columns) {
        throw new Error('Individual SEG frames have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported. ' + 'Aborting segmentation loading. ');
      }
      const imageIdIndex = imageIds.findIndex(element => element === imageId);
      const byteOffset = sliceLength * imageIdIndex * TypedArrayConstructor.BYTES_PER_ELEMENT;
      const labelmap2DView = new TypedArrayConstructor(tempBuffer, byteOffset, sliceLength);
      const data = alignedPixelDataI.data;
      let segmentOnFrame = false;
      for (let j = 0, len = alignedPixelDataI.data.length; j < len; ++j) {
        if (data[j]) {
          if (labelmap2DView[j] !== 0) {
            m++;
            if (m >= M) {
              labelmapBufferArray[m] = new ArrayBuffer(arrayBufferLength);
              segmentsOnFrameArray[m] = [];
              M++;
            }
            tempBuffer = labelmapBufferArray[m].slice(0);
            tempSegmentsOnFrame = structuredClone(segmentsOnFrameArray[m]);
            i = 0;
            break;
          } else {
            labelmap2DView[j] = segmentIndex;
            segmentOnFrame = true;
          }
        }
      }
      if (segmentOnFrame) {
        if (!tempSegmentsOnFrame[imageIdIndex]) {
          tempSegmentsOnFrame[imageIdIndex] = [];
        }
        tempSegmentsOnFrame[imageIdIndex].push(segmentIndex);
        if (!segmentsOnFrame[imageIdIndex]) {
          segmentsOnFrame[imageIdIndex] = [];
        }
        segmentsOnFrame[imageIdIndex].push(segmentIndex);
      }
    }
    labelmapBufferArray[m] = tempBuffer.slice(0);
    segmentsOnFrameArray[m] = structuredClone(tempSegmentsOnFrame);

    // reset temp variables/buffers for new segment
    m = 0;
    tempBuffer = labelmapBufferArray[m].slice(0);
    tempSegmentsOnFrame = structuredClone(segmentsOnFrameArray[m]);
  }
}
function getReferencedSegmentNumberFromIdentificationSequence(segmentIdentificationSequence) {
  if (!segmentIdentificationSequence) {
    return undefined;
  }
  const normalized = Array.isArray(segmentIdentificationSequence) ? segmentIdentificationSequence[0] : segmentIdentificationSequence;

  // VM 1-n: dcmjs 1.0 naturalizes it as a list, also for one value.
  return esm.utilities.asArrayFirst(normalized === null || normalized === void 0 ? void 0 : normalized.ReferencedSegmentNumber);
}
function getSharedFunctionalGroupsSequence(multiframe) {
  const shared = multiframe === null || multiframe === void 0 ? void 0 : multiframe.SharedFunctionalGroupsSequence;
  if (Array.isArray(shared)) {
    return shared.length > 0 ? shared[0] : undefined;
  }
  return shared;
}
const getSegmentIndex = (multiframe, frame) => {
  const PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence;
  const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence === null || PerFrameFunctionalGroupsSequence === void 0 ? void 0 : PerFrameFunctionalGroupsSequence[frame];
  const fromPerFrame = getReferencedSegmentNumberFromIdentificationSequence(PerFrameFunctionalGroups === null || PerFrameFunctionalGroups === void 0 ? void 0 : PerFrameFunctionalGroups.SegmentIdentificationSequence);
  if (fromPerFrame !== undefined) {
    return fromPerFrame;
  }
  const shared = getSharedFunctionalGroupsSequence(multiframe);
  return getReferencedSegmentNumberFromIdentificationSequence(shared === null || shared === void 0 ? void 0 : shared.SegmentIdentificationSequence);
};
function insertPixelDataPlanar(segmentsOnFrame, segmentsOnFrameArray, labelmapBufferArray, pixelData, multiframe, imageIds, validOrientations, metadataProvider, tolerance, TypedArrayConstructor, segmentsPixelIndices, sopUIDImageIdIndexMap, imageIdMaps, eventTarget, triggerEvent) {
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = Columns * Rows;
  let i = 0;
  const groupsLen = PerFrameFunctionalGroupsSequence.length;
  const chunkSize = Math.ceil(groupsLen / 10); // 10% of total length

  const shouldTriggerEvent = triggerEvent && eventTarget;
  let overlapping = false;
  // Below, we chunk the processing of the frames to avoid blocking the main thread
  // if the segmentation is large. We also use a promise to allow the caller to
  // wait for the processing to finish.
  return new Promise(resolve => {
    function processInChunks() {
      // process one chunk
      for (let end = Math.min(i + chunkSize, groupsLen); i < end; ++i) {
        const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[i];
        const ImageOrientationPatientI = sharedImageOrientationPatient || PerFrameFunctionalGroups.PlaneOrientationSequence.ImageOrientationPatient;
        const view = readFromUnpackedChunks(pixelData, i * sliceLength, sliceLength);
        const pixelDataI2D = ndarray(view, [Rows, Columns]);
        const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
        if (!alignedPixelDataI) {
          throw new Error('Individual SEG frames are out of plane with respect to the first SEG frame. ' + 'This is not yet supported. Aborting segmentation loading.');
        }
        const segmentIndex = getSegmentIndex(multiframe, i);
        if (segmentIndex === undefined) {
          throw new Error('Could not retrieve the segment index. Aborting segmentation loading.');
        }
        if (!segmentsPixelIndices.has(segmentIndex)) {
          segmentsPixelIndices.set(segmentIndex, {});
        }
        const imageId = findReferenceSourceImageId(multiframe, i, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
        if (!imageId) {
          Segmentation_4X_cs3dLogger.warn("Image not present in stack, can't import frame : " + i + '.');
          continue;
        }
        const sourceImageMetadata = imageIdMaps.metadata[imageId];
        if (alignedPixelDataI.shape[0] !== sourceImageMetadata.Rows || alignedPixelDataI.shape[1] !== sourceImageMetadata.Columns) {
          throw new Error('Individual SEG frames have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported. ' + 'Aborting segmentation loading. ');
        }
        const imageIdIndex = imageIdMaps.indices[imageId];
        const byteOffset = sliceLength * imageIdIndex * TypedArrayConstructor.BYTES_PER_ELEMENT;
        const labelmap2DView = new TypedArrayConstructor(labelmapBufferArray[0], byteOffset, sliceLength);
        const data = alignedPixelDataI.data;
        const indexCache = [];
        for (let j = 0, len = alignedPixelDataI.data.length; j < len; ++j) {
          if (data[j]) {
            for (let x = j; x < len; ++x) {
              if (data[x]) {
                if (!overlapping && labelmap2DView[x] !== 0) {
                  overlapping = true;
                }
                labelmap2DView[x] = segmentIndex;
                indexCache.push(x);
              }
            }
            if (!segmentsOnFrame[imageIdIndex]) {
              segmentsOnFrame[imageIdIndex] = [];
            }
            segmentsOnFrame[imageIdIndex].push(segmentIndex);
            break;
          }
        }
        const segmentIndexObject = segmentsPixelIndices.get(segmentIndex);
        segmentIndexObject[imageIdIndex] = indexCache;
        segmentsPixelIndices.set(segmentIndex, segmentIndexObject);
      }

      // trigger an event after each chunk
      if (shouldTriggerEvent) {
        const percentComplete = Math.round(i / groupsLen * 100);
        triggerEvent(eventTarget, Events_Events.SEGMENTATION_LOAD_PROGRESS, {
          percentComplete
        });
      }

      // schedule next chunk
      if (i < groupsLen) {
        setTimeout(processInChunks, 0);
      } else {
        // resolve the Promise when all chunks have been processed
        resolve(overlapping);
      }
    }
    processInChunks();
  });
}

/**
 * unpackPixelData - Unpacks bit packed pixelData if the Segmentation is BINARY.
 *
 * @param  {Object} multiframe The multiframe dataset.
 * @param  {Object} options    Options for the unpacking.
 * @return {Uint8Array}      The unpacked pixelData.
 */
function unpackPixelData(multiframe, options) {
  const segType = multiframe.SegmentationType;
  let data;
  if (Array.isArray(multiframe.PixelData)) {
    data = multiframe.PixelData[0];
  } else {
    data = multiframe.PixelData;
  }
  if (data === undefined) {
    dist/* .log.error */.Rm.error('This segmentation pixelData is undefined.');
  }
  if (segType === 'BINARY') {
    // For extreme big data, we can't unpack the data at once and we need to
    // chunk it and unpack each chunk separately.
    // MAX 2GB is the limit right now to allocate a buffer
    return getUnpackedChunks(data, options.maxBytesPerChunk);
  }
  if (segType === 'LABELMAP') {
    // For LABELMAP, we can return the data as is, since it is already in a
    // format that Cornerstone can handle. Also here we are returning the
    // whole data at once, since the storage is more efficent than BINARY mode
    if (multiframe.BitsStored === 8) {
      return new Uint8Array(data);
    } else if (multiframe.BitsStored === 16) {
      return new Uint16Array(data);
    } else {
      return new Uint8Array(data);
    }
  }
  const pixelData = new Uint8Array(data);
  const max = multiframe.MaximumFractionalValue;
  const onlyMaxAndZero = pixelData.find(element => element !== 0 && element !== max) === undefined;
  if (!onlyMaxAndZero) {
    // This is a fractional segmentation, which is not currently supported.
    return;
  }
  dist/* .log.warn */.Rm.warn('This segmentation object is actually binary... processing as such.');
  return pixelData;
}
function getUnpackedChunks(data, maxBytesPerChunk) {
  var bitArray = new Uint8Array(data);
  var chunks = [];
  var maxBitsPerChunk = maxBytesPerChunk * 8;
  var numberOfChunks = Math.ceil(bitArray.length * 8 / maxBitsPerChunk);
  for (var i = 0; i < numberOfChunks; i++) {
    var startBit = i * maxBitsPerChunk;
    var endBit = Math.min(startBit + maxBitsPerChunk, bitArray.length * 8);
    var startByte = Math.floor(startBit / 8);
    var endByte = Math.ceil(endBit / 8);
    var chunk = bitArray.slice(startByte, endByte);
    var unpackedChunk = BitArray.unpack(chunk);
    chunks.push(unpackedChunk);
  }
  return chunks;
}

/**
 * getImageIdOfSourceImageBySourceImageSequence - Returns the Cornerstone imageId of the source image.
 *
 * @param  {Object}   SourceImageSequence  Sequence describing the source image.
 * @param  {Object}   sopUIDImageIdIndexMap A map of SOPInstanceUIDs to the list
 *                                         of imageIds of that instance, at index
 *                                         frameNumber - 1 when the frame is known.
 * @return {String}                        The corresponding imageId.
 */
function getImageIdOfSourceImageBySourceImageSequence(SourceImageSequence, sopUIDImageIdIndexMap) {
  const ReferencedSOPInstanceUID = SourceImageSequence.ReferencedSOPInstanceUID;
  const ReferencedFrameNumber = esm.utilities.asArrayFirst(SourceImageSequence.ReferencedFrameNumber);
  const mapped = sopUIDImageIdIndexMap[ReferencedSOPInstanceUID];
  // Accept a single imageId too, for callers still building a string-valued map.
  const baseImageIds = Array.isArray(mapped) ? mapped : mapped ? [mapped] : [];
  // The list is indexed by frame number, so it can have holes.
  const baseImageId = baseImageIds.find(Boolean);
  if (!baseImageId) {
    Segmentation_4X_cs3dLogger.warn("No imageId found for SOPInstanceUID: ".concat(ReferencedSOPInstanceUID));
    return undefined;
  }

  // An empty value ([] from DICOMweb JSON, or null) adds no frame suffix.
  if (ReferencedFrameNumber === undefined || ReferencedFrameNumber === null) {
    return baseImageId;
  }
  const rewritten = rewriteFrameNumber(baseImageId, ReferencedFrameNumber);
  if (rewritten !== undefined) {
    return rewritten;
  }
  if (!Array.isArray(mapped)) {
    return "".concat(baseImageId, "?frame=").concat(ReferencedFrameNumber);
  }

  // The list index is the frame number, unless the frame numbers are not
  // reliable. A frame that is not in the stack gives undefined, so that the
  // caller can use the geometry match.
  return mapped.framesUnreliable ? undefined : mapped[ReferencedFrameNumber - 1];
}

/**
 * Determines if an image is a multiframe image based on its metadata.
 *
 * @param {Object} imageMetadata - The metadata object for the image
 * @param {number} [imageMetadata.NumberOfFrames] - The number of frames in the image
 * @returns {boolean} True if the image is a multiframe image (NumberOfFrames > 1)
 */
function isMultiframeImage(imageMetadata) {
  return imageMetadata && imageMetadata.NumberOfFrames > 1;
}

/**
 * getImageIdOfSourceImagebyGeometry - Returns the Cornerstone imageId of the source image.
 *
 * The lookup first matches the SEG frame position exactly with the source
 * image position. If no image matches, the lookup selects the source image
 * whose plane holds the SEG frame position. A SEG frame that is flipped or
 * rotated in-plane has its origin at a different corner of the source slice,
 * so only the plane match finds that frame.
 *
 * @param  {String}    ReferencedSeriesInstanceUID    Referenced series of the source image.
 * @param  {String}    FrameOfReferenceUID            Frame of reference.
 * @param  {Object}    PerFrameFunctionalGroup        Sequence describing segmentation reference attributes per frame.
 * @param  {String[]}  imageIds                       A list of imageIds.
 * @param  {Object}    sopUIDImageIdIndexMap          A map of SOPInstanceUIDs to imageIds.
 * @param  {Float}     tolerance                      The tolerance parameter
 *
 * @return {String}                                   The corresponding imageId.
 */
function getImageIdOfSourceImagebyGeometry(ReferencedSeriesInstanceUID, FrameOfReferenceUID, PerFrameFunctionalGroup, imageIds, metadataProvider, tolerance) {
  var _PerFrameFunctionalGr;
  if (!ReferencedSeriesInstanceUID || !((_PerFrameFunctionalGr = PerFrameFunctionalGroup.PlanePositionSequence) !== null && _PerFrameFunctionalGr !== void 0 && (_PerFrameFunctionalGr = _PerFrameFunctionalGr[0]) !== null && _PerFrameFunctionalGr !== void 0 && _PerFrameFunctionalGr.ImagePositionPatient)) {
    return undefined;
  }
  const segFramePosition = dist_esm.utilities.toNumber(PerFrameFunctionalGroup.PlanePositionSequence[0].ImagePositionPatient);
  const candidates = [];
  for (let imageId of imageIds) {
    const sourceImageMetadata = metadataProvider.get('instance', imageId);
    if (!sourceImageMetadata) {
      continue;
    }
    if (!sourceImageMetadata.ImagePositionPatient || sourceImageMetadata.FrameOfReferenceUID !== FrameOfReferenceUID || sourceImageMetadata.SeriesInstanceUID !== ReferencedSeriesInstanceUID) {
      continue;
    }
    const imagePlane = metadataProvider.get('imagePlaneModule', imageId);
    // For multiframe images, check each frame's position
    const position = dist_esm.utilities.toNumber(isMultiframeImage(sourceImageMetadata) ? imagePlane === null || imagePlane === void 0 ? void 0 : imagePlane.imagePositionPatient : sourceImageMetadata.ImagePositionPatient);
    if (!position) {
      continue;
    }
    if (esm.utilities.isEqual(segFramePosition, position, tolerance)) {
      return imageId;
    }
    candidates.push({
      imageId,
      position,
      imagePlane
    });
  }
  for (const _ref9 of candidates) {
    const imageId = _ref9.imageId;
    const position = _ref9.position;
    const imagePlane = _ref9.imagePlane;
    const rowCosines = dist_esm.utilities.toNumber(imagePlane === null || imagePlane === void 0 ? void 0 : imagePlane.rowCosines);
    const columnCosines = dist_esm.utilities.toNumber(imagePlane === null || imagePlane === void 0 ? void 0 : imagePlane.columnCosines);
    if (!rowCosines || !columnCosines) {
      continue;
    }
    const normal = gl_matrix_esm.vec3.cross([0, 0, 0], rowCosines, columnCosines);
    const distance = esm.utilities.voxelSlab.signedDistanceToPlane(segFramePosition, position, normal);
    if (Math.abs(distance) < tolerance) {
      return imageId;
    }
  }
  return undefined;
}

/**
 * getValidOrientations - returns the 8 in-plane orientations of a source
 * image, as the row (r) and column (c) cosines of a SEG frame in that plane.
 *
 * | Index | SEG IOP    | SEG frame relative to the source |
 * | ----- | ---------- | -------------------------------- |
 * | 0     | (r, c)     | identity                         |
 * | 1     | (r, -c)    | flipped vertically               |
 * | 2     | (-r, c)    | flipped horizontally             |
 * | 3     | (c, -r)    | rotated 90 degrees               |
 * | 4     | (c, r)     | transposed                       |
 * | 5     | (-c, -r)   | anti-transposed                  |
 * | 6     | (-r, -c)   | rotated 180 degrees              |
 * | 7     | (-c, r)    | rotated 270 degrees              |
 *
 * The list is built from the cosines directly: dcmjs
 * rotateDirectionCosinesInPlane negates its result, so it never yields the
 * 180 degree orientation. See
 * https://github.com/cornerstonejs/cornerstone3D/issues/2959
 *
 * @param  {Number[6]|String[6]} iop The row (0..2) and column (3..5) direction
 *   cosines. DS strings are converted to numbers.
 * @return {Number[8][6]} The valid orientations, in the order of the table.
 */
function getValidOrientations(iop) {
  const numericIop = dist_esm.utilities.toNumber(iop);
  const r = numericIop.slice(0, 3);
  const c = numericIop.slice(3, 6);
  const negR = gl_matrix_esm.vec3.negate([0, 0, 0], r);
  const negC = gl_matrix_esm.vec3.negate([0, 0, 0], c);
  return [[...r, ...c], [...r, ...negC], [...negR, ...c], [...c, ...negR], [...c, ...r], [...negC, ...negR], [...negR, ...negC], [...negC, ...r]];
}

/**
 * The pixel operation that aligns a SEG frame with its source image, per entry
 * of getValidOrientations. The aligned pixel (a, b) reads the SEG pixel (i, j),
 * where (i, j) is (a, b), or (b, a) when `transpose` is set, and then
 * `flipRows` and `flipColumns` mirror i and j.
 */
const ORIENTATION_ALIGNMENTS = [{
  transpose: false,
  flipRows: false,
  flipColumns: false
}, {
  transpose: false,
  flipRows: true,
  flipColumns: false
}, {
  transpose: false,
  flipRows: false,
  flipColumns: true
}, {
  transpose: true,
  flipRows: true,
  flipColumns: false
}, {
  transpose: true,
  flipRows: false,
  flipColumns: false
}, {
  transpose: true,
  flipRows: true,
  flipColumns: true
}, {
  transpose: false,
  flipRows: true,
  flipColumns: true
}, {
  transpose: true,
  flipRows: false,
  flipColumns: true
}];

/**
 * alignPixelDataWithSourceData - finds the orientation of a SEG frame in the
 * list from getValidOrientations, and returns the frame in the pixel order of
 * the source image.
 *
 * The result keeps the typed array type of the input, so 16-bit LABELMAP
 * values are not truncated. A frame that is not aligned already is copied in
 * one pass.
 *
 * @param {Ndarray} pixelData2D - The SEG frame, with shape [Rows, Columns].
 * @param {Number[6]|String[6]} iop - The orientation of the SEG frame. DS
 *   strings are converted to numbers.
 * @param {Number[8][6]} orientations - The result of getValidOrientations.
 * @param {Number} tolerance - The tolerance of the IOP comparison.
 * @return {Ndarray|undefined} The aligned frame, with shape
 *   [source Rows, source Columns], or undefined when the frame is not in-plane.
 */
function alignPixelDataWithSourceData(pixelData2D, iop, orientations, tolerance) {
  const numericIop = dist_esm.utilities.toNumber(iop);
  const index = orientations.findIndex(orientation => esm.utilities.isEqual(numericIop, orientation, tolerance));
  if (index === -1) {
    return undefined;
  }
  if (index === 0) {
    return pixelData2D;
  }
  const _ORIENTATION_ALIGNMEN = ORIENTATION_ALIGNMENTS[index],
    transpose = _ORIENTATION_ALIGNMEN.transpose,
    flipRows = _ORIENTATION_ALIGNMEN.flipRows,
    flipColumns = _ORIENTATION_ALIGNMEN.flipColumns;
  const _pixelData2D$shape = (0,slicedToArray/* ["default"] */.A)(pixelData2D.shape, 2),
    rows = _pixelData2D$shape[0],
    columns = _pixelData2D$shape[1];
  const alignedRows = transpose ? columns : rows;
  const alignedColumns = transpose ? rows : columns;
  const TypedArrayConstructor = pixelData2D.data.constructor;
  const aligned = ndarray(new TypedArrayConstructor(rows * columns), [alignedRows, alignedColumns]);
  for (let a = 0; a < alignedRows; a++) {
    for (let b = 0; b < alignedColumns; b++) {
      let i = transpose ? b : a;
      let j = transpose ? a : b;
      if (flipRows) {
        i = rows - 1 - i;
      }
      if (flipColumns) {
        j = columns - 1 - j;
      }
      aligned.set(a, b, pixelData2D.get(i, j));
    }
  }
  return aligned;
}
function getSegmentMetadata(multiframe, seriesInstanceUid) {
  const segmentSequence = multiframe.SegmentSequence;
  const data = [];

  /**
   * Index segments by their SegmentNumber rather than array position.
   * This is required for LABELMAP segmentations where SegmentNumber may
   * start at 0 (for background) or have gaps. The DICOM standard only
   * requires SegmentNumber >= 1 for BINARY/FRACTIONAL types, but LABELMAP
   * allows more flexibility (see DICOM Part 3, Section C.8.20.2.4).
   */
  for (const segment of esm.utilities.asArray(segmentSequence)) {
    if ((segment === null || segment === void 0 ? void 0 : segment.SegmentNumber) >= 0) {
      data[segment.SegmentNumber] = segment;
    }
  }
  return {
    seriesInstanceUid,
    data
  };
}

/**
 * Reads a range of SAMPLES (typed-array elements, not bytes) from an array of
 * typed-array chunks and aggregates them into a new typed array of the same
 * element type. Chunks may be Uint8Array (8-bit / packed binary) or
 * Uint16Array (16-bit labelmaps); offsets and lengths are in elements so the
 * same sample-indexed math works for both widths.
 *
 * @param {Uint8Array[]|Uint16Array[]} chunks - Typed-array chunks (all the same type).
 * @param {number} offset - The offset of the first sample to read.
 * @param {number} length - The number of samples to read.
 * @returns {Uint8Array|Uint16Array} A view/copy containing the requested samples.
 */
function readFromUnpackedChunks(chunks, offset, length) {
  var _chunks$0$constructor, _chunks$, _TypedArray$BYTES_PER;
  const mapping = getUnpackedOffsetAndLength(chunks, offset, length);
  const TypedArray = (_chunks$0$constructor = (_chunks$ = chunks[0]) === null || _chunks$ === void 0 ? void 0 : _chunks$.constructor) !== null && _chunks$0$constructor !== void 0 ? _chunks$0$constructor : Uint8Array;
  const bytesPerElement = (_TypedArray$BYTES_PER = TypedArray.BYTES_PER_ELEMENT) !== null && _TypedArray$BYTES_PER !== void 0 ? _TypedArray$BYTES_PER : 1;

  // Chunks are typically subarray views that share one backing ArrayBuffer, so
  // `chunk.buffer` is the whole buffer (byte 0 = chunk 0) while the computed
  // offsets are chunk-relative. Add each chunk's own byteOffset so a view into
  // chunk N reads chunk N's bytes and not chunk 0's; element offsets are scaled
  // by the chunk's element width so 16-bit chunks are not read as bytes.
  // If all the data is in one chunk, we can just slice that chunk
  if (mapping.start.chunkIndex === mapping.end.chunkIndex) {
    const chunk = chunks[mapping.start.chunkIndex];
    return new TypedArray(chunk.buffer, chunk.byteOffset + mapping.start.offset * bytesPerElement, length);
  } else {
    // If the data spans multiple chunks, we need to create a new typed array and copy the data from each chunk
    let result = new TypedArray(length);
    let resultOffset = 0;
    for (let i = mapping.start.chunkIndex; i <= mapping.end.chunkIndex; i++) {
      let start = i === mapping.start.chunkIndex ? mapping.start.offset : 0;
      let end = i === mapping.end.chunkIndex ? mapping.end.offset : chunks[i].length;
      result.set(new TypedArray(chunks[i].buffer, chunks[i].byteOffset + start * bytesPerElement, end - start), resultOffset);
      resultOffset += end - start;
    }
    return result;
  }
}
function getUnpackedOffsetAndLength(chunks, offset, length) {
  var totalBytes = chunks.reduce((total, chunk) => total + chunk.length, 0);
  if (offset < 0 || offset + length > totalBytes) {
    throw new Error('Offset and length out of bounds');
  }
  var startChunkIndex = 0;
  var startOffsetInChunk = offset;
  while (startOffsetInChunk >= chunks[startChunkIndex].length) {
    startOffsetInChunk -= chunks[startChunkIndex].length;
    startChunkIndex++;
  }
  var endChunkIndex = startChunkIndex;
  var endOffsetInChunk = startOffsetInChunk + length;
  while (endOffsetInChunk > chunks[endChunkIndex].length) {
    endOffsetInChunk -= chunks[endChunkIndex].length;
    endChunkIndex++;
  }
  return {
    start: {
      chunkIndex: startChunkIndex,
      offset: startOffsetInChunk
    },
    end: {
      chunkIndex: endChunkIndex,
      offset: endOffsetInChunk
    }
  };
}
function calculateCentroid(imageIdIndexBufferIndex, multiframe, metadataProvider, imageIds) {
  let xAcc = 0;
  let yAcc = 0;
  let zAcc = 0;
  let worldXAcc = 0;
  let worldYAcc = 0;
  let worldZAcc = 0;
  let count = 0;
  for (const _ref0 of Object.entries(imageIdIndexBufferIndex)) {
    var _ref1 = (0,slicedToArray/* ["default"] */.A)(_ref0, 2);
    const imageIdIndex = _ref1[0];
    const bufferIndices = _ref1[1];
    const z = Number(imageIdIndex);
    if (!bufferIndices || bufferIndices.length === 0) {
      continue;
    }

    // Get metadata for this slice
    const imageId = imageIds[z];
    const imagePlaneModule = metadataProvider.get('imagePlaneModule', imageId);
    if (!imagePlaneModule) {
      Segmentation_4X_cs3dLogger.debug('Missing imagePlaneModule metadata for centroid calculation');
      continue;
    }
    const imagePositionPatient = imagePlaneModule.imagePositionPatient,
      rowCosines = imagePlaneModule.rowCosines,
      columnCosines = imagePlaneModule.columnCosines,
      rowPixelSpacing = imagePlaneModule.rowPixelSpacing,
      columnPixelSpacing = imagePlaneModule.columnPixelSpacing;
    for (const bufferIndex of bufferIndices) {
      const y = Math.floor(bufferIndex / multiframe.Rows);
      const x = bufferIndex % multiframe.Rows;

      // Image coordinates
      xAcc += x;
      yAcc += y;
      zAcc += z;

      // Calculate world coordinates
      // P(world) = P(image) * IOP * spacing + IPP
      const worldX = imagePositionPatient[0] + x * rowCosines[0] * columnPixelSpacing + y * columnCosines[0] * rowPixelSpacing;
      const worldY = imagePositionPatient[1] + x * rowCosines[1] * columnPixelSpacing + y * columnCosines[1] * rowPixelSpacing;
      const worldZ = imagePositionPatient[2] + x * rowCosines[2] * columnPixelSpacing + y * columnCosines[2] * rowPixelSpacing;
      worldXAcc += worldX;
      worldYAcc += worldY;
      worldZAcc += worldZ;
      count++;
    }
  }
  return {
    image: {
      x: Math.floor(xAcc / count),
      y: Math.floor(yAcc / count),
      z: Math.floor(zAcc / count)
    },
    world: {
      x: worldXAcc / count,
      y: worldYAcc / count,
      z: worldZAcc / count
    },
    count
  };
}
const Segmentation = {
  generateSegmentation,
  generateToolState,
  fillSegmentation
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Segmentation_3X.js











function Segmentation_3X_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Segmentation_3X_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Segmentation_3X_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Segmentation_3X_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Segmentation_3X_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone.Segmentation_3X');
const Segmentation_3X_BitArray = dcmjs_es/* .data.BitArray */.p.BitArray;
const Segmentation_3X_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
const Segmentation_3X_SegmentationDerivation = dcmjs_es/* .derivations.Segmentation */.h4.Segmentation;
const Segmentation_3X_Segmentation = {
  generateSegmentation: Segmentation_3X_generateSegmentation,
  generateToolState: Segmentation_3X_generateToolState
};

/**
 *
 * @typedef {Object} BrushData
 * @property {Object} toolState - The cornerstoneTools global toolState.
 * @property {Object[]} segments - The cornerstoneTools segment metadata that corresponds to the
 *                                 seriesInstanceUid.
 */

/**
 * generateSegmentation - Generates cornerstoneTools brush data, given a stack of
 * imageIds, images and the cornerstoneTools brushData.
 *
 * @param  {object[]} images    An array of the cornerstone image objects.
 * @param  {BrushData} brushData and object containing the brushData.
 * @returns {type}           description
 */
function Segmentation_3X_generateSegmentation(images, brushData) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    includeSliceSpacing: true
  };
  const toolState = brushData.toolState,
    segments = brushData.segments;

  // Calculate the dimensions of the data cube.
  const image0 = images[0];
  const dims = {
    x: image0.columns,
    y: image0.rows,
    z: images.length
  };
  dims.xy = dims.x * dims.y;
  const numSegments = _getSegCount(segments);
  if (!numSegments) {
    throw new Error('No segments to export!');
  }
  const isMultiframe = image0.imageId.includes('?frame');
  const _createSegFromImages2 = Segmentation_3X_createSegFromImages(images, isMultiframe, options),
    seg = _createSegFromImages2.seg,
    multiframe = _createSegFromImages2.multiframe;

  // The normalizer sorts the slices by position, so map each image to its frame by UID.
  const frameNumbers = images.map((_, i) => i + 1);
  if (!isMultiframe) {
    const series = [].concat(multiframe.ReferencedSeriesSequence)[0];
    const uids = series.ReferencedInstanceSequence.map(item => item.ReferencedSOPInstanceUID);
    images.forEach((image, i) => {
      var _image$data$string, _image$data$string2, _image$data;
      const uid = (_image$data$string = (_image$data$string2 = (_image$data = image.data).string) === null || _image$data$string2 === void 0 ? void 0 : _image$data$string2.call(_image$data, 'x00080018')) !== null && _image$data$string !== void 0 ? _image$data$string : dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(legacy_dist/* .DicomMessage.readFile */.wU.readFile(image.data.byteArray.buffer).dict).SOPInstanceUID;
      frameNumbers[i] = uids.indexOf(uid) + 1;
      if (!frameNumbers[i]) {
        throw new Error("Cannot find source image ".concat(uid, " in the SEG references"));
      }
    });
  }
  const _getNumberOfFramesPer = _getNumberOfFramesPerSegment(toolState, images, segments),
    referencedFramesPerSegment = _getNumberOfFramesPer.referencedFramesPerSegment,
    segmentIndicies = _getNumberOfFramesPer.segmentIndicies;
  let NumberOfFrames = 0;
  for (let i = 0; i < referencedFramesPerSegment.length; i++) {
    NumberOfFrames += referencedFramesPerSegment[i].length;
  }
  seg.setNumberOfFrames(NumberOfFrames);
  for (let i = 0; i < segmentIndicies.length; i++) {
    const segmentIndex = segmentIndicies[i];
    const referencedFrameIndicies = referencedFramesPerSegment[i];
    const referencedFrameNumbers = referencedFrameIndicies.map(element => frameNumbers[element]);
    const segment = segments[segmentIndex];
    seg.addSegment(segment, _extractCornerstoneToolsPixelData(segmentIndex, referencedFrameIndicies, toolState, images, dims), referencedFrameNumbers);
  }
  seg.bitPackPixelData();
  const segBlob = (0,legacy_dist/* .datasetToBlob */.tc)(seg.dataset);
  return segBlob;
}
function _extractCornerstoneToolsPixelData(segmentIndex, referencedFrames, toolState, images, dims) {
  const pixelData = new Uint8Array(dims.xy * referencedFrames.length);
  let pixelDataIndex = 0;
  for (let i = 0; i < referencedFrames.length; i++) {
    const frame = referencedFrames[i];
    const imageId = images[frame].imageId;
    const imageIdSpecificToolState = toolState[imageId];
    const brushPixelData = imageIdSpecificToolState.brush.data[segmentIndex].pixelData;
    for (let p = 0; p < brushPixelData.length; p++) {
      pixelData[pixelDataIndex] = brushPixelData[p];
      pixelDataIndex++;
    }
  }
  return pixelData;
}
function _getNumberOfFramesPerSegment(toolState, images, segments) {
  const segmentIndicies = [];
  const referencedFramesPerSegment = [];
  for (let i = 0; i < segments.length; i++) {
    if (segments[i]) {
      segmentIndicies.push(i);
      referencedFramesPerSegment.push([]);
    }
  }
  for (let z = 0; z < images.length; z++) {
    const imageId = images[z].imageId;
    const imageIdSpecificToolState = toolState[imageId];
    for (let i = 0; i < segmentIndicies.length; i++) {
      const segIdx = segmentIndicies[i];
      if (imageIdSpecificToolState && imageIdSpecificToolState.brush && imageIdSpecificToolState.brush.data && imageIdSpecificToolState.brush.data[segIdx] && imageIdSpecificToolState.brush.data[segIdx].pixelData) {
        referencedFramesPerSegment[i].push(z);
      }
    }
  }
  return {
    referencedFramesPerSegment,
    segmentIndicies
  };
}
function _getSegCount(segments) {
  let numSegments = 0;
  for (let i = 0; i < segments.length; i++) {
    if (segments[i]) {
      numSegments++;
    }
  }
  return numSegments;
}

/**
 * _createSegFromImages - description
 *
 * @param  {Object[]} images    An array of the cornerstone image objects.
 * @param  {Boolean} isMultiframe Whether the images are multiframe.
 * @returns {Object}              The Seg derivation and the normalized source multiframe.
 */
function Segmentation_3X_createSegFromImages(images, isMultiframe) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    includeSliceSpacing: true
  };
  const multiframe = getDatasetsFromImages(images, isMultiframe);
  const seg = new Segmentation_3X_SegmentationDerivation([multiframe], Segmentation_3X_objectSpread(Segmentation_3X_objectSpread({}, options), getWriterHeader(options)));
  // The derivation copies the source shared group; vendor private data can hold PHI.
  stripPrivateTags(seg.dataset.SharedFunctionalGroupsSequence);
  return {
    seg,
    multiframe
  };
}

/**
 * generateToolState - Given a set of cornrstoneTools imageIds and a Segmentation buffer,
 * derive cornerstoneTools toolState and brush metadata.
 *
 * @param  {string[]} imageIds    An array of the imageIds.
 * @param  {ArrayBuffer} arrayBuffer The SEG arrayBuffer.
 * @param {*} metadataProvider
 * @returns {Object}  The toolState and an object from which the
 *                    segment metadata can be derived.
 */
function Segmentation_3X_generateToolState(imageIds, arrayBuffer, metadataProvider) {
  const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
  const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
  dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
  const multiframe = Segmentation_3X_Normalizer.normalizeToDataset([dataset]);
  const imagePlaneModule = metadataProvider.get('imagePlaneModule', imageIds[0]);
  if (!imagePlaneModule) {
    Segmentation_3X_cs3dLogger.warn('Insufficient metadata, imagePlaneModule missing.');
  }
  const ImageOrientationPatient = Array.isArray(imagePlaneModule.rowCosines) ? [...imagePlaneModule.rowCosines, ...imagePlaneModule.columnCosines] : [imagePlaneModule.rowCosines.x, imagePlaneModule.rowCosines.y, imagePlaneModule.rowCosines.z, imagePlaneModule.columnCosines.x, imagePlaneModule.columnCosines.y, imagePlaneModule.columnCosines.z];

  // Get IOP from ref series, compute supported orientations:
  const validOrientations = getValidOrientations(ImageOrientationPatient);
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = multiframe.Columns * multiframe.Rows;
  const segMetadata = Segmentation_3X_getSegmentMetadata(multiframe);
  const pixelData = Segmentation_3X_unpackPixelData(multiframe);
  const PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence;
  const toolState = {};
  let inPlane = true;
  for (let i = 0; i < PerFrameFunctionalGroupsSequence.length; i++) {
    const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[i];
    const ImageOrientationPatientI = sharedImageOrientationPatient || PerFrameFunctionalGroups.PlaneOrientationSequence.ImageOrientationPatient;
    const pixelDataI2D = ndarray(new Uint8Array(pixelData.buffer, i * sliceLength, sliceLength), [multiframe.Rows, multiframe.Columns]);
    const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations);
    if (!alignedPixelDataI) {
      Segmentation_3X_cs3dLogger.warn("This segmentation object is not in-plane with the source data. Bailing out of IO. It'd be better to render this with vtkjs. ");
      inPlane = false;
      break;
    }
    const segmentIndex = esm.utilities.asArrayFirst(PerFrameFunctionalGroups.SegmentIdentificationSequence.ReferencedSegmentNumber) - 1;
    let SourceImageSequence;
    if (SharedFunctionalGroupsSequence.DerivationImageSequence && SharedFunctionalGroupsSequence.DerivationImageSequence.SourceImageSequence) {
      SourceImageSequence = SharedFunctionalGroupsSequence.DerivationImageSequence.SourceImageSequence[i];
    } else {
      SourceImageSequence = PerFrameFunctionalGroups.DerivationImageSequence.SourceImageSequence;
    }
    const imageId = getImageIdOfSourceImage(SourceImageSequence, imageIds, metadataProvider);
    addImageIdSpecificBrushToolState(toolState, imageId, segmentIndex, alignedPixelDataI);
  }
  if (!inPlane) {
    return;
  }
  return {
    toolState,
    segMetadata
  };
}

/**
 * unpackPixelData - Unpacks bitpacked pixelData if the Segmentation is BINARY.
 *
 * @param  {Object} multiframe The multiframe dataset.
 * @return {Uint8Array}      The unpacked pixelData.
 */
function Segmentation_3X_unpackPixelData(multiframe) {
  const segType = multiframe.SegmentationType;
  // dcmjs naturalizes PixelData as a list of frame buffers.
  const data = Array.isArray(multiframe.PixelData) ? multiframe.PixelData[0] : multiframe.PixelData;
  if (segType === 'BINARY') {
    return Segmentation_3X_BitArray.unpack(data);
  }
  const pixelData = new Uint8Array(data);
  const max = multiframe.MaximumFractionalValue;
  const onlyMaxAndZero = pixelData.find(element => element !== 0 && element !== max) === undefined;
  if (!onlyMaxAndZero) {
    dist/* .log.warn */.Rm.warn('This is a fractional segmentation, which is not currently supported.');
    return;
  }
  dist/* .log.warn */.Rm.warn('This segmentation object is actually binary... processing as such.');
  return pixelData;
}

/**
 * addImageIdSpecificBrushToolState - Adds brush pixel data to cornerstoneTools
 * formatted toolState object.
 *
 * @param  {Object} toolState    The toolState object to modify
 * @param  {String} imageId      The imageId of the toolState to add the data.
 * @param  {Number} segmentIndex The index of the segment data being added.
 * @param  {Ndarray} pixelData2D  The pixelData in Ndarry 2D format.
 */
function addImageIdSpecificBrushToolState(toolState, imageId, segmentIndex, pixelData2D) {
  if (!toolState[imageId]) {
    toolState[imageId] = {};
    toolState[imageId].brush = {};
    toolState[imageId].brush.data = [];
  } else if (!toolState[imageId].brush) {
    toolState[imageId].brush = {};
    toolState[imageId].brush.data = [];
  } else if (!toolState[imageId].brush.data) {
    toolState[imageId].brush.data = [];
  }
  toolState[imageId].brush.data[segmentIndex] = {};
  const brushDataI = toolState[imageId].brush.data[segmentIndex];
  brushDataI.pixelData = new Uint8Array(pixelData2D.data.length);
  const cToolsPixelData = brushDataI.pixelData;
  for (let p = 0; p < cToolsPixelData.length; p++) {
    if (pixelData2D.data[p]) {
      cToolsPixelData[p] = 1;
    } else {
      cToolsPixelData[p] = 0;
    }
  }
}

/**
 * getImageIdOfSourceImage - Returns the Cornerstone imageId of the source image.
 *
 * @param  {Object} SourceImageSequence Sequence describing the source image.
 * @param  {String[]} imageIds          A list of imageIds.
 * @param  {Object} metadataProvider    A Cornerstone metadataProvider to query
 *                                      metadata from imageIds.
 * @return {String}                     The corresponding imageId.
 */
function getImageIdOfSourceImage(SourceImageSequence, imageIds, metadataProvider) {
  const ReferencedSOPInstanceUID = SourceImageSequence.ReferencedSOPInstanceUID;
  const ReferencedFrameNumber = esm.utilities.asArrayFirst(SourceImageSequence.ReferencedFrameNumber);
  return ReferencedFrameNumber ? getImageIdOfReferencedFrame(ReferencedSOPInstanceUID, ReferencedFrameNumber, imageIds, metadataProvider) : getImageIdOfReferencedSingleFramedSOPInstance(ReferencedSOPInstanceUID, imageIds, metadataProvider);
}

/**
 * getImageIdOfReferencedSingleFramedSOPInstance - Returns the imageId
 * corresponding to the specified sopInstanceUid for single-frame images.
 *
 * @param  {String} sopInstanceUid   The sopInstanceUid of the desired image.
 * @param  {String[]} imageIds         The list of imageIds.
 * @param  {Object} metadataProvider The metadataProvider to obtain sopInstanceUids
 *                                 from the cornerstone imageIds.
 * @return {String}                  The imageId that corresponds to the sopInstanceUid.
 */
function getImageIdOfReferencedSingleFramedSOPInstance(sopInstanceUid, imageIds, metadataProvider) {
  return imageIds.find(imageId => {
    const sopCommonModule = metadataProvider.get('sopCommonModule', imageId);
    if (!sopCommonModule) {
      return;
    }
    return sopCommonModule.sopInstanceUID === sopInstanceUid;
  });
}

/**
 * getImageIdOfReferencedFrame - Returns the imageId corresponding to the
 * specified sopInstanceUid and frameNumber for multi-frame images.
 *
 * @param  {String} sopInstanceUid   The sopInstanceUid of the desired image.
 * @param  {Number} frameNumber      The frame number.
 * @param  {String} imageIds         The list of imageIds.
 * @param  {Object} metadataProvider The metadataProvider to obtain sopInstanceUids
 *                                   from the cornerstone imageIds.
 * @return {String}                  The imageId that corresponds to the sopInstanceUid.
 */
function getImageIdOfReferencedFrame(sopInstanceUid, frameNumber, imageIds, metadataProvider) {
  const imageId = imageIds.find(imageId => {
    const sopCommonModule = metadataProvider.get('sopCommonModule', imageId);
    if (!sopCommonModule) {
      return;
    }
    const imageIdFrameNumber = Number(imageId.split('frame=')[1]);
    return (
      //frameNumber is zero indexed for cornerstoneDICOMImageLoader image Ids.
      sopCommonModule.sopInstanceUID === sopInstanceUid && imageIdFrameNumber === frameNumber - 1
    );
  });
  return imageId;
}
function Segmentation_3X_getSegmentMetadata(multiframe) {
  const data = [];
  const segmentSequence = multiframe.SegmentSequence;
  if (Array.isArray(segmentSequence)) {
    for (let segIdx = 0; segIdx < segmentSequence.length; segIdx++) {
      data.push(segmentSequence[segIdx]);
    }
  } else {
    // Only one segment, will be stored as an object.
    data.push(segmentSequence);
  }
  return {
    seriesInstanceUid: multiframe.ReferencedSeriesSequence.SeriesInstanceUID,
    data
  };
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/Segmentation.js




const Segmentation_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone.Segmentation');

/**
 * generateSegmentation - Generates a DICOM Segmentation object given cornerstoneTools data.
 *
 * @param  {object[]} images    An array of the cornerstone image objects.
 * @param  {Object|Object[]} labelmaps3DorBrushData For 4.X: The cornerstone `Labelmap3D` object, or an array of objects.
 *                                                  For 3.X: the BrushData.
 * @param  {number} cornerstoneToolsVersion The cornerstoneTools major version to map against.
 * @returns {Object}
 */
function Segmentation_generateSegmentation(images, labelmaps3DorBrushData) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    includeSliceSpacing: true
  };
  let cornerstoneToolsVersion = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 4;
  if (cornerstoneToolsVersion === 4) {
    return Segmentation.generateSegmentation(images, labelmaps3DorBrushData, options);
  }
  if (cornerstoneToolsVersion === 3) {
    return Segmentation_3X_Segmentation.generateSegmentation(images, labelmaps3DorBrushData, options);
  }
  Segmentation_cs3dLogger.warn("No generateSegmentation adapter for cornerstone version ".concat(cornerstoneToolsVersion, ", exiting."));
}

/**
 * generateToolState - Given a set of cornerstoneTools imageIds and a Segmentation buffer,
 * derive cornerstoneTools toolState and brush metadata.
 *
 * @param  {string[]} imageIds    An array of the imageIds.
 * @param  {ArrayBuffer} arrayBuffer The SEG arrayBuffer.
 * @param {*} metadataProvider
 * @param  {boolean} skipOverlapping - skip checks for overlapping segs, default value false.
 * @param  {number} tolerance - default value 1.e-3.
 * @param  {number} cornerstoneToolsVersion - default value 4.
 *
 * @returns {Object}  The toolState and an object from which the
 *                    segment metadata can be derived.
 */
function Segmentation_generateToolState(imageIds, arrayBuffer, metadataProvider) {
  let skipOverlapping = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
  let tolerance = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1e-3;
  let cornerstoneToolsVersion = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 4;
  if (cornerstoneToolsVersion === 4) {
    return Segmentation.generateToolState(imageIds, arrayBuffer, metadataProvider, skipOverlapping, tolerance);
  }
  if (cornerstoneToolsVersion === 3) {
    return Segmentation_3X_Segmentation.generateToolState(imageIds, arrayBuffer, metadataProvider);
  }
  Segmentation_cs3dLogger.warn("No generateToolState adapter for cornerstone version ".concat(cornerstoneToolsVersion, ", exiting."));
}

/**
 * fillSegmentation - Fills a derived segmentation dataset with cornerstoneTools `LabelMap3D` data.
 *
 * @param  {object[]} segmentation An empty segmentation derived dataset.
 * @param  {Object|Object[]} inputLabelmaps3D The cornerstone `Labelmap3D` object, or an array of objects.
 * @param  {Object} userOptions Options object to override default options.
 * @returns {Blob}           description
 */
function Segmentation_fillSegmentation(segmentation, inputLabelmaps3D) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    includeSliceSpacing: true
  };
  let cornerstoneToolsVersion = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 4;
  if (cornerstoneToolsVersion === 4) {
    return Segmentation.fillSegmentation(segmentation, inputLabelmaps3D, options);
  }
  Segmentation_cs3dLogger.warn("No generateSegmentation adapter for cornerstone version ".concat(cornerstoneToolsVersion, ", exiting."));
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/ParametricMap.js






const ParametricMap_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone.ParametricMap');
const ParametricMap_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
async function ParametricMap_generateToolState(imageIds, arrayBuffer, metadataProvider) {
  let tolerance = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1e-3;
  const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
  const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
  dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
  const multiframe = ParametricMap_Normalizer.normalizeToDataset([dataset]);
  const imagePlaneModule = metadataProvider.get('imagePlaneModule', imageIds[0]);
  if (!imagePlaneModule) {
    ParametricMap_cs3dLogger.warn('Insufficient metadata, imagePlaneModule missing.');
  }
  const ImageOrientationPatient = Array.isArray(imagePlaneModule.rowCosines) ? [...imagePlaneModule.rowCosines, ...imagePlaneModule.columnCosines] : [imagePlaneModule.rowCosines.x, imagePlaneModule.rowCosines.y, imagePlaneModule.rowCosines.z, imagePlaneModule.columnCosines.x, imagePlaneModule.columnCosines.y, imagePlaneModule.columnCosines.z];
  const validOrientations = [ImageOrientationPatient];
  const pixelData = getPixelData(multiframe);
  const orientation = checkOrientation(multiframe, validOrientations, [imagePlaneModule.rows, imagePlaneModule.columns, imageIds.length], tolerance);
  const sopUIDImageIdIndexMap = imageIds.reduce((acc, imageId) => {
    const _metadataProvider$get = metadataProvider.get('generalImageModule', imageId),
      sopInstanceUID = _metadataProvider$get.sopInstanceUID;
    acc[sopInstanceUID] = imageId;
    return acc;
  }, {});
  if (orientation !== 'Planar') {
    const orientationText = {
      Perpendicular: 'orthogonal',
      Oblique: 'oblique'
    };
    throw new Error("Parametric maps ".concat(orientationText[orientation], " to the acquisition plane of the source data are not yet supported."));
  }
  const imageIdMaps = imageIds.reduce((acc, curr, index) => {
    acc.indices[curr] = index;
    acc.metadata[curr] = metadataProvider.get('instance', curr);
    return acc;
  }, {
    indices: {},
    metadata: {}
  });
  await ParametricMap_insertPixelDataPlanar(pixelData, multiframe, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap, imageIdMaps);
  return {
    pixelData
  };
}
function ParametricMap_insertPixelDataPlanar(sourcePixelData, multiframe, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap, imageIdMaps) {
  const targetPixelData = new sourcePixelData.constructor(sourcePixelData.length);
  const PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  const sliceLength = Columns * Rows;
  const numSlices = PerFrameFunctionalGroupsSequence.length;
  for (let i = 0; i < numSlices; i++) {
    const sourceSliceDataView = new sourcePixelData.constructor(sourcePixelData.buffer, i * sliceLength, sliceLength);
    const imageId = ParametricMap_findReferenceSourceImageId(multiframe, i, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
    if (!imageId) {
      ParametricMap_cs3dLogger.warn("Image not present in stack, can't import frame : " + i + '.');
      continue;
    }
    const sourceImageMetadata = imageIdMaps.metadata[imageId];
    if (Rows !== sourceImageMetadata.Rows || Columns !== sourceImageMetadata.Columns) {
      throw new Error('Parametric map have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported.');
    }
    const imageIdIndex = imageIdMaps.indices[imageId];
    const byteOffset = sliceLength * imageIdIndex * targetPixelData.BYTES_PER_ELEMENT;
    const targetSliceDataView = new targetPixelData.constructor(targetPixelData.buffer, byteOffset, sliceLength);
    targetSliceDataView.set(sourceSliceDataView);
  }
  return targetPixelData;
}
function getPixelData(multiframe) {
  let TypedArrayClass;
  let data;
  if (multiframe.PixelData) {
    var _multiframe$PixelRepr;
    const validTypedArrays = multiframe.BitsAllocated === 16 ? [Uint16Array, Int16Array] : [Uint32Array, Int32Array];
    TypedArrayClass = validTypedArrays[(_multiframe$PixelRepr = multiframe.PixelRepresentation) !== null && _multiframe$PixelRepr !== void 0 ? _multiframe$PixelRepr : 0];
    data = multiframe.PixelData;
  } else if (multiframe.FloatPixelData) {
    TypedArrayClass = Float32Array;
    data = multiframe.FloatPixelData;
  } else if (multiframe.DoubleFloatPixelData) {
    TypedArrayClass = Float64Array;
    data = multiframe.DoubleFloatPixelData;
  }
  if (data === undefined) {
    dist/* .log.error */.Rm.error('This parametric map pixel data is undefined.');
  }
  if (Array.isArray(data)) {
    data = data[0];
  }
  return new TypedArrayClass(data);
}
function ParametricMap_findReferenceSourceImageId(multiframe, frameSegment, imageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap) {
  let imageId = undefined;
  if (!multiframe) {
    return imageId;
  }
  const FrameOfReferenceUID = multiframe.FrameOfReferenceUID,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    SourceImageSequence = multiframe.SourceImageSequence,
    ReferencedSeriesSequence = multiframe.ReferencedSeriesSequence;
  if (!PerFrameFunctionalGroupsSequence || PerFrameFunctionalGroupsSequence.length === 0) {
    return imageId;
  }
  const PerFrameFunctionalGroup = PerFrameFunctionalGroupsSequence[frameSegment];
  if (!PerFrameFunctionalGroup) {
    return imageId;
  }
  let frameSourceImageSequence = undefined;
  if (PerFrameFunctionalGroup.DerivationImageSequence) {
    let DerivationImageSequence = PerFrameFunctionalGroup.DerivationImageSequence;
    if (Array.isArray(DerivationImageSequence)) {
      if (DerivationImageSequence.length !== 0) {
        DerivationImageSequence = DerivationImageSequence[0];
      } else {
        DerivationImageSequence = undefined;
      }
    }
    if (DerivationImageSequence) {
      frameSourceImageSequence = DerivationImageSequence.SourceImageSequence;
      if (Array.isArray(frameSourceImageSequence)) {
        if (frameSourceImageSequence.length !== 0) {
          frameSourceImageSequence = frameSourceImageSequence[0];
        } else {
          frameSourceImageSequence = undefined;
        }
      }
    }
  } else if (SourceImageSequence && SourceImageSequence.length !== 0) {
    ParametricMap_cs3dLogger.warn('DerivationImageSequence not present, using SourceImageSequence assuming SEG has the same geometry as the source image.');
    frameSourceImageSequence = SourceImageSequence[frameSegment];
  }
  if (frameSourceImageSequence) {
    imageId = ParametricMap_getImageIdOfSourceImageBySourceImageSequence(frameSourceImageSequence, sopUIDImageIdIndexMap);
  }
  if (imageId === undefined && ReferencedSeriesSequence) {
    const referencedSeriesSequence = Array.isArray(ReferencedSeriesSequence) ? ReferencedSeriesSequence[0] : ReferencedSeriesSequence;
    const ReferencedSeriesInstanceUID = referencedSeriesSequence.SeriesInstanceUID;
    imageId = ParametricMap_getImageIdOfSourceImagebyGeometry(ReferencedSeriesInstanceUID, FrameOfReferenceUID, PerFrameFunctionalGroup, imageIds, metadataProvider, tolerance);
  }
  return imageId;
}
function ParametricMap_getImageIdOfSourceImageBySourceImageSequence(SourceImageSequence, sopUIDImageIdIndexMap) {
  const ReferencedSOPInstanceUID = SourceImageSequence.ReferencedSOPInstanceUID;
  const ReferencedFrameNumber = esm.utilities.asArrayFirst(SourceImageSequence.ReferencedFrameNumber);
  return ReferencedFrameNumber ? ParametricMap_getImageIdOfReferencedFrame(ReferencedSOPInstanceUID, ReferencedFrameNumber, sopUIDImageIdIndexMap) : sopUIDImageIdIndexMap[ReferencedSOPInstanceUID];
}
function ParametricMap_getImageIdOfSourceImagebyGeometry(ReferencedSeriesInstanceUID, FrameOfReferenceUID, PerFrameFunctionalGroup, imageIds, metadataProvider, tolerance) {
  if (ReferencedSeriesInstanceUID === undefined || PerFrameFunctionalGroup.PlanePositionSequence === undefined || PerFrameFunctionalGroup.PlanePositionSequence[0] === undefined || PerFrameFunctionalGroup.PlanePositionSequence[0].ImagePositionPatient === undefined) {
    return undefined;
  }
  for (let imageIdsIndex = 0; imageIdsIndex < imageIds.length; ++imageIdsIndex) {
    const sourceImageMetadata = metadataProvider.get('instance', imageIds[imageIdsIndex]);
    if (sourceImageMetadata === undefined || sourceImageMetadata.ImagePositionPatient === undefined || sourceImageMetadata.FrameOfReferenceUID !== FrameOfReferenceUID || sourceImageMetadata.SeriesInstanceUID !== ReferencedSeriesInstanceUID) {
      continue;
    }
    if (esm.utilities.isEqual(PerFrameFunctionalGroup.PlanePositionSequence[0].ImagePositionPatient, sourceImageMetadata.ImagePositionPatient, tolerance)) {
      return imageIds[imageIdsIndex];
    }
  }
}
function ParametricMap_getImageIdOfReferencedFrame(sopInstanceUid, frameNumber, sopUIDImageIdIndexMap) {
  const imageId = sopUIDImageIdIndexMap[sopInstanceUid];
  if (!imageId) {
    return;
  }
  const imageIdFrameNumber = Number(imageId.split('frame=')[1]);
  return imageIdFrameNumber === frameNumber - 1 ? imageId : undefined;
}
const ParametricMapObj = {
  generateToolState: ParametricMap_generateToolState
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone/index.js













const CornerstoneSR = {
  Length: Length,
  FreehandRoi: FreehandRoi,
  Bidirectional: Bidirectional,
  EllipticalRoi: EllipticalRoi,
  CircleRoi: CircleRoi,
  ArrowAnnotate: ArrowAnnotate,
  MeasurementReport: MeasurementReport,
  CobbAngle: CobbAngle,
  Angle: Angle,
  RectangleRoi: RectangleRoi
};
const CornerstoneSEG = {
  Segmentation: Segmentation_namespaceObject
};
const CornerstonePMAP = {
  ParametricMap: ParametricMapObj
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/cornerstone3DTag.js
var CORNERSTONE_3D_TAG = 'Cornerstone3DTools@^0.1.0';



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/copyStudyTags.js
const patientTags = ['PatientName', 'PatientID', 'PatientBirthDate', 'PatientBirthTime', 'IssuerOfPatientID', 'OtherPatientIDs', 'OtherPatientIDsSequence', 'PatientSex', 'PatientIdentityRemoved', 'DeidentificationMethodCodeSequence'];
const copyStudyTags_studyTags = ['StudyDate', 'StudyTime', 'StudyStatusID', 'StudyPriorityID', 'StudyInstanceUID', 'StudyDescription', 'AccessionNumber', 'StudyID', 'ReferringPhysicianName', 'TimezoneOffsetFromUTC'];
const patientStudyTags = [...patientTags, ...copyStudyTags_studyTags];
function copyStudyTags(src) {
  const study = {
    _meta: src._meta,
    _vrMap: src._vrMap
  };
  for (const tagKey of patientStudyTags) {
    const value = src[tagKey];
    if (value === undefined) {
      continue;
    }
    study[tagKey] = value;
  }
  return study;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/copySeriesTags.js
const copySeriesTags_seriesTags = ['SeriesInstanceUID', 'SeriesNumber', 'SeriesDescription', 'Modality', 'SeriesDate', 'SeriesTime', '_meta', '_vrMap'];
function copySeriesTags(src) {
  const result = {};
  for (const tagKey of copySeriesTags_seriesTags) {
    const value = src[tagKey];
    if (value === undefined) {
      continue;
    }
    result[tagKey] = value;
  }
  return result;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/toPoint3.js
function toPoint3(flatPoints) {
  const points = [];
  if (!(flatPoints !== null && flatPoints !== void 0 && flatPoints.length)) {
    return points;
  }
  const n = flatPoints.length;
  if (n % 3 !== 0) {
    throw new Error("Points array should be divisible by 3 for SCOORD3D, but contents are: ".concat(JSON.stringify(flatPoints), " of length ").concat(n));
  }
  for (let i = 0; i < n; i += 3) {
    points.push([flatPoints[i], flatPoints[i + 1], flatPoints[i + 2]]);
  }
  return points;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/CodingScheme.js
// This is a custom coding scheme defined to store some annotations from Cornerstone.
// Note: CodeMeaning is VR type LO, which means we only actually support 64 characters
// here this is fine for most labels, but may be problematic at some point.
const CodingScheme_CORNERSTONEFREETEXT = 'CORNERSTONEFREETEXT';

// Cornerstone specified coding scheme for storing findings
const CodingScheme_CodingSchemeDesignator = 'CORNERSTONEJS';
const CodingScheme = {
  CodingSchemeDesignator: CodingScheme_CodingSchemeDesignator,
  codeValues: {
    FREE_TEXT_CODE_VALUE: 'CS3DTEXT',
    CORNERSTONEFREETEXT: CodingScheme_CORNERSTONEFREETEXT
  }
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/constants/index.js


function constants_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function constants_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? constants_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : constants_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const NO_IMAGE_ID = 'none';
const CS3D_DESIGNATOR = '99CS3D';
const TEXT_ANNOTATION_POSITION = {
  schemeDesignator: CS3D_DESIGNATOR,
  meaning: 'Text Annotation Position',
  value: 'TextPosition'
};
const CONTROL_POINTS_CODE = {
  schemeDesignator: CS3D_DESIGNATOR,
  meaning: 'Control Points',
  value: 'ControlPoints'
};
const SPLINE_TYPE_CODE = {
  schemeDesignator: CS3D_DESIGNATOR,
  meaning: 'Spline Type',
  value: 'SplineType'
};
const CALIBRATION_TYPE_CODE = {
  schemeDesignator: CS3D_DESIGNATOR,
  meaning: 'Pixel Spacing Calibration Type',
  value: 'CalibrationType'
};
const CS3D_CODING_SCHEME = {
  CodingSchemeDesignator: CS3D_DESIGNATOR,
  CodingSchemeName: 'Codes used for Cornerstone3D',
  CodingSchemeVersion: '0',
  CodingSchemeResponsibleOrganization: 'https://github.com/cornerstonejs/cornerstone3D'
};
const INTENSITY_METRICS = new Set(['Mean', 'Standard Deviation', 'Maximum', 'Minimum']);
const COMMENT_CODE = {
  schemeDesignator: 'DCM',
  meaning: 'Comment',
  value: '121106'
};
const fileMetaInformationVersionArray1 = new Uint8Array(2);
fileMetaInformationVersionArray1[1] = 1;
const fileMetaInformationVersionArray2 = new Uint8Array(2);
fileMetaInformationVersionArray2[1] = 2;
const ImplementationClassUidSRAnnotation = '2.25.2470123695996825859949881583571202391.1.0.1';
const ImplementationClassRtssContours = '2.25.2470123695996825859949881583571202391.2.0.1';
const constants_fileMetaInformationVersionArray = new Uint8Array(2);
constants_fileMetaInformationVersionArray[1] = 1;
const metaSRAnnotation = {
  FileMetaInformationVersion: {
    Value: [fileMetaInformationVersionArray2.buffer],
    vr: 'OB'
  },
  TransferSyntaxUID: {
    Value: ['1.2.840.10008.1.2'],
    vr: 'UI'
  },
  ImplementationClassUID: {
    Value: [ImplementationClassUidSRAnnotation],
    vr: 'UI'
  },
  ImplementationVersionName: {
    Value: ['cs3d-4.8.4'],
    vr: 'SH'
  }
};
const metaRTSSContour = constants_objectSpread(constants_objectSpread({}, metaSRAnnotation), {}, {
  ImplementationClassUID: {
    Value: [ImplementationClassRtssContours],
    vr: 'UI'
  }
});



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/LabelData.js










const _dcmjs$sr = dcmjs_es/* ["default"].sr */.Ay.sr,
  valueTypes = _dcmjs$sr.valueTypes,
  coding = _dcmjs$sr.coding;
class LabelData {
  constructor(tid300Item, annotation) {
    this.tid300Item = tid300Item;
    this.annotation = annotation;
    this.ReferencedSOPSequence = tid300Item.ReferencedSOPSequence;
  }
  contentItem() {
    var _handles$textBox;
    const contentEntries = this.tid300Item.contentItem();
    this.fixScoordRelationships(contentEntries);
    const _this$annotation$data = this.annotation.data,
      label = _this$annotation$data.label,
      handles = _this$annotation$data.handles;
    if (label) {
      contentEntries.push(this.createQualitativeLabel(label));
      this.filterCornerstoneFreeText(contentEntries);
    }
    if (handles !== null && handles !== void 0 && (_handles$textBox = handles.textBox) !== null && _handles$textBox !== void 0 && _handles$textBox.hasMoved) {
      contentEntries.push(this.createQualitativeLabelPosition(this.annotation));
    }
    return contentEntries;
  }
  fixScoordRelationships(contentEntries) {
    const INFERRED_FROM = valueTypes.RelationshipTypes.INFERRED_FROM;
    for (const entry of contentEntries) {
      const item = entry;
      const contentSeq = item.ContentSequence;
      const children = this.normalizeContentSequence(contentSeq);
      for (const child of children) {
        if ((child.ValueType === 'SCOORD' || child.ValueType === 'SCOORD3D') && (child.RelationshipType === 'CONTAINS' || child.RelationshipType === 'Contains')) {
          child.RelationshipType = INFERRED_FROM;
        }
      }
    }
  }
  normalizeContentSequence(contentSeq) {
    if (!contentSeq) return [];
    if (Array.isArray(contentSeq)) return contentSeq;
    return [contentSeq];
  }
  filterCornerstoneFreeText(contentEntries) {
    const codeValues = CodingScheme.codeValues;
    const freeTextCodes = [codeValues.FREE_TEXT_CODE_VALUE, codeValues.CORNERSTONEFREETEXT];
    for (let i = 0; i < contentEntries.length; i++) {
      const group = contentEntries[i];
      if (!group.ConceptCodeSequence) {
        continue;
      }
      const codes = toArray(group.ConceptCodeSequence);
      const csLabel = codes.findIndex(item => freeTextCodes.includes(item.CodeValue));
      if (csLabel !== -1) {
        const remaining = codes.filter((_, index) => index !== csLabel);
        if (remaining.length === 0) {
          contentEntries.splice(i, 1);
        } else {
          group.ConceptCodeSequence = remaining;
        }
        return;
      }
    }
  }
  createQualitativeLabel(label) {
    const relationshipType = valueTypes.RelationshipTypes.CONTAINS;
    return new valueTypes.TextContentItem({
      name: new coding.CodedConcept(COMMENT_CODE),
      relationshipType,
      value: label
    });
  }
  createQualitativeLabelPosition(annotation) {
    const textBox = annotation.data.handles.textBox;
    const _annotation$metadata = annotation.metadata,
      referencedImageId = _annotation$metadata.referencedImageId,
      frameOfReferenceUID = _annotation$metadata.FrameOfReferenceUID;
    const is3DMeasurement = !referencedImageId;
    const _toScoord = toScoord({
        is3DMeasurement,
        referencedImageId
      }, textBox.worldPosition),
      x = _toScoord.x,
      y = _toScoord.y,
      z = _toScoord.z;
    const graphicType = valueTypes.GraphicTypes.POINT;
    const relationshipType = valueTypes.RelationshipTypes.CONTAINS;
    const name = new coding.CodedConcept(TEXT_ANNOTATION_POSITION);
    const scoord = is3DMeasurement ? new valueTypes.Scoord3DContentItem({
      name,
      relationshipType,
      graphicType,
      graphicData: [x, y, z],
      frameOfReferenceUID
    }) : new valueTypes.ScoordContentItem({
      name,
      relationshipType,
      graphicType,
      graphicData: [x, y]
    });
    scoord.ContentSequence = [{
      RelationshipType: valueTypes.RelationshipTypes.SELECTED_FROM,
      ValueType: valueTypes.ValueTypes.IMAGE,
      ReferencedSOPSequence: this.ReferencedSOPSequence
    }];
    return scoord;
  }
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/MeasurementReport.js



















var _MeasurementReport;
function MeasurementReport_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function MeasurementReport_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? MeasurementReport_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : MeasurementReport_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const MeasurementReport_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.MeasurementReport');
const MeasurementReport_MetadataModules = esm.Enums.MetadataModules;
const MeasurementReport_TID1500 = dcmjs_es/* .utilities.TID1500 */.BF.TID1500;
const MeasurementReport_StructuredReport = dcmjs_es/* .derivations.StructuredReport */.h4.StructuredReport;
const MeasurementReport_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
const MeasurementReport_TID1500MeasurementReport = MeasurementReport_TID1500.TID1500MeasurementReport,
  MeasurementReport_TID1501MeasurementGroup = MeasurementReport_TID1500.TID1501MeasurementGroup;
const MeasurementReport_FINDING = {
  CodingSchemeDesignator: 'DCM',
  CodeValue: '121071'
};
const COMMENT = {
  CodingSchemeDesignator: COMMENT_CODE.schemeDesignator,
  CodeValue: COMMENT_CODE.value
};
const COMMENT_POSITION = {
  CodingSchemeDesignator: TEXT_ANNOTATION_POSITION.schemeDesignator,
  CodeValue: TEXT_ANNOTATION_POSITION.value
};
const CONTROL_POINTS = {
  CodingSchemeDesignator: CONTROL_POINTS_CODE.schemeDesignator,
  CodeValue: CONTROL_POINTS_CODE.value
};
const MeasurementReport_FINDING_SITE = {
  CodingSchemeDesignator: 'SCT',
  CodeValue: '363698007'
};
const MeasurementReport_FINDING_SITE_OLD = {
  CodingSchemeDesignator: 'SRT',
  CodeValue: 'G-C0E3'
};
function isSecondaryScoordGroup(group) {
  if (group.ValueType !== 'SCOORD' && group.ValueType !== 'SCOORD3D') {
    return false;
  }
  const conceptNameCodeSequence = group.ConceptNameCodeSequence;
  const conceptCode = Array.isArray(conceptNameCodeSequence) ? conceptNameCodeSequence[0] : conceptNameCodeSequence;
  return !!conceptCode && conceptCode.CodingSchemeDesignator === CONTROL_POINTS.CodingSchemeDesignator && conceptCode.CodeValue === CONTROL_POINTS.CodeValue;
}
class MeasurementReport_MeasurementReport {
  static getTID300ContentItem(tool, ReferencedSOPSequence, toolClass, is3DMeasurement) {
    const args = toolClass.getTID300RepresentationArguments(tool, is3DMeasurement);
    args.ReferencedSOPSequence = ReferencedSOPSequence;
    if (args.use3DSpatialCoordinates) {
      args.ReferencedFrameOfReferenceUID = tool.metadata.FrameOfReferenceUID;
    }
    const tid300Measurement = new toolClass.TID300Representation(args);
    const labelMeasurement = new LabelData(tid300Measurement, tool);
    return labelMeasurement;
  }
  static getMeasurementGroup(toolType, toolData, ReferencedSOPSequence, is3DMeasurement) {
    const toolTypeData = toolData[toolType];
    const toolClass = this.measurementAdapterByToolType.get(toolType);
    if (!toolTypeData || !toolTypeData.data || !toolTypeData.data.length || !toolClass) {
      return;
    }
    const Measurements = toolTypeData.data.map(tool => {
      return this.getTID300ContentItem(tool, ReferencedSOPSequence, toolClass, is3DMeasurement);
    });
    return new MeasurementReport_TID1501MeasurementGroup(Measurements);
  }
  static getCornerstoneLabelFromDefaultState(defaultState) {
    const _defaultState$finding = defaultState.findingSites,
      findingSites = _defaultState$finding === void 0 ? [] : _defaultState$finding,
      finding = defaultState.finding,
      commentGroup = defaultState.commentGroup;
    if (commentGroup !== null && commentGroup !== void 0 && commentGroup.TextValue) {
      return commentGroup.TextValue;
    }
    const cornersoneFreeTextCodingValue = CodingScheme.codeValues.CORNERSTONEFREETEXT;
    const freeTextLabel = findingSites.find(fs => fs.CodeValue === cornersoneFreeTextCodingValue);
    if (freeTextLabel) {
      return freeTextLabel.CodeMeaning;
    }
    if (finding && finding.CodeValue === cornersoneFreeTextCodingValue) {
      return finding.CodeMeaning;
    }
  }
  static generateDatasetMeta() {
    return metaSRAnnotation;
  }
  static processSCOORDGroup(_ref) {
    let SCOORDGroup = _ref.SCOORDGroup,
      toolType = _ref.toolType,
      sopInstanceUIDToImageIdMap = _ref.sopInstanceUIDToImageIdMap,
      metadata = _ref.metadata;
    const ReferencedSOPSequence = SCOORDGroup.ContentSequence.ReferencedSOPSequence;
    const ReferencedSOPInstanceUID = ReferencedSOPSequence.ReferencedSOPInstanceUID;
    const ReferencedFrameNumber = Number(esm.utilities.asArrayFirst(ReferencedSOPSequence.ReferencedFrameNumber)) || 1;
    const referencedImageId = sopInstanceUIDToImageIdMap["".concat(ReferencedSOPInstanceUID, ":").concat(ReferencedFrameNumber)];
    const imagePlaneModule = metadata.get('imagePlaneModule', referencedImageId);
    const annotationUID = dist/* .DicomMetaDictionary.uid */.KT.uid();
    return {
      SCOORDGroup,
      ReferencedSOPSequence,
      ReferencedSOPInstanceUID,
      ReferencedFrameNumber,
      referencedImageId,
      state: {
        description: undefined,
        sopInstanceUid: ReferencedSOPInstanceUID,
        annotation: {
          data: {
            annotationUID,
            cachedStats: {},
            handles: {
              activeHandleIndex: 0,
              textBox: {
                hasMoved: false
              }
            }
          },
          annotationUID,
          metadata: {
            toolName: toolType,
            referencedImageId,
            FrameOfReferenceUID: imagePlaneModule.frameOfReferenceUID
          }
        }
      }
    };
  }
  static processSCOORD3DGroup(_ref2) {
    let SCOORD3DGroup = _ref2.SCOORD3DGroup,
      toolType = _ref2.toolType;
    const annotationUID = dist/* .DicomMetaDictionary.uid */.KT.uid();
    const toolData = {
      SCOORD3DGroup,
      FrameOfReferenceUID: SCOORD3DGroup.ReferencedFrameOfReferenceUID,
      state: {
        description: undefined,
        annotation: {
          annotationUID,
          data: {
            annotationUID,
            cachedStats: {},
            handles: {
              activeHandleIndex: 0,
              textBox: {
                hasMoved: false
              }
            }
          },
          metadata: {
            toolName: toolType,
            FrameOfReferenceUID: SCOORD3DGroup.ReferencedFrameOfReferenceUID
          }
        }
      }
    };
    esm.utilities.updatePlaneRestriction(toPoint3(SCOORD3DGroup.GraphicData), toolData.state.annotation.metadata);
    return toolData;
  }
  static getSpatialCoordinatesState(_ref3) {
    var _contentSequenceArr$f, _contentSequenceArr$f2;
    let NUMGroup = _ref3.NUMGroup,
      sopInstanceUIDToImageIdMap = _ref3.sopInstanceUIDToImageIdMap,
      metadata = _ref3.metadata,
      toolType = _ref3.toolType;
    const contentSequenceArr = toArray(NUMGroup.ContentSequence);
    const SCOORDGroup = (_contentSequenceArr$f = contentSequenceArr.find(group => group.ValueType === 'SCOORD' && !isSecondaryScoordGroup(group))) !== null && _contentSequenceArr$f !== void 0 ? _contentSequenceArr$f : contentSequenceArr.find(group => group.ValueType === 'SCOORD');
    const SCOORD3DGroup = (_contentSequenceArr$f2 = contentSequenceArr.find(group => group.ValueType === 'SCOORD3D' && !isSecondaryScoordGroup(group))) !== null && _contentSequenceArr$f2 !== void 0 ? _contentSequenceArr$f2 : contentSequenceArr.find(group => group.ValueType === 'SCOORD3D');
    const result = SCOORD3DGroup && this.processSCOORD3DGroup({
      SCOORD3DGroup,
      toolType
    }) || SCOORDGroup && this.processSCOORDGroup({
      SCOORDGroup,
      toolType,
      metadata,
      sopInstanceUIDToImageIdMap
    });
    if (!result) {
      throw new Error('No spatial coordinates group found.');
    }
    return result;
  }
  static processSpatialCoordinatesGroup(_ref4) {
    let NUMGroup = _ref4.NUMGroup,
      sopInstanceUIDToImageIdMap = _ref4.sopInstanceUIDToImageIdMap,
      metadata = _ref4.metadata,
      findingGroup = _ref4.findingGroup,
      findingSiteGroups = _ref4.findingSiteGroups,
      commentGroup = _ref4.commentGroup,
      commentPositionGroup = _ref4.commentPositionGroup,
      controlPointsGroup = _ref4.controlPointsGroup,
      toolType = _ref4.toolType;
    const _this$getSpatialCoord = this.getSpatialCoordinatesState({
        NUMGroup,
        sopInstanceUIDToImageIdMap,
        metadata,
        toolType
      }),
      state = _this$getSpatialCoord.state,
      SCOORDGroup = _this$getSpatialCoord.SCOORDGroup,
      ReferencedSOPSequence = _this$getSpatialCoord.ReferencedSOPSequence,
      ReferencedSOPInstanceUID = _this$getSpatialCoord.ReferencedSOPInstanceUID,
      ReferencedFrameNumber = _this$getSpatialCoord.ReferencedFrameNumber,
      SCOORD3DGroup = _this$getSpatialCoord.SCOORD3DGroup,
      FrameOfReferenceUID = _this$getSpatialCoord.FrameOfReferenceUID,
      referencedImageId = _this$getSpatialCoord.referencedImageId,
      textBoxPosition = _this$getSpatialCoord.textBoxPosition;
    const finding = findingGroup ? (0,dist/* .addAccessors */.uA)(findingGroup.ConceptCodeSequence) : undefined;
    const findingSites = findingSiteGroups.map(fsg => {
      return (0,dist/* .addAccessors */.uA)(fsg.ConceptCodeSequence);
    });
    if (commentPositionGroup) {
      state.commentPositionGroup = commentPositionGroup;
      const textBoxCoords = scoordToWorld({
        is3DMeasurement: !referencedImageId,
        referencedImageId
      }, commentPositionGroup);
      state.annotation.data.handles.textBox = {
        hasMoved: true,
        worldPosition: textBoxCoords[0]
      };
    }
    if (controlPointsGroup) {
      const controlPoints = scoordToWorld({
        is3DMeasurement: !referencedImageId,
        referencedImageId
      }, controlPointsGroup);
      state.annotation.data.handles.points = controlPoints;
    }
    state.finding = finding;
    state.findingSites = findingSites;
    state.commentGroup = commentGroup;
    state.commentPositionGroup = commentPositionGroup;
    if (finding) {
      state.description = finding.CodeMeaning;
    }
    state.annotation.data.label = this.getCornerstoneLabelFromDefaultState(state);
    return {
      defaultState: state,
      state,
      NUMGroup,
      scoord: SCOORD3DGroup || SCOORDGroup,
      SCOORDGroup,
      ReferencedSOPSequence,
      ReferencedSOPInstanceUID,
      referencedImageId,
      textBoxPosition,
      ReferencedFrameNumber,
      SCOORD3DGroup,
      FrameOfReferenceUID
    };
  }
  static getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, toolType) {
    const ContentSequence = MeasurementGroup.ContentSequence;
    const contentSequenceArr = toArray(ContentSequence);
    const findingGroup = contentSequenceArr.find(group => this.codeValueMatch(group, MeasurementReport_FINDING));
    const commentGroup = contentSequenceArr.find(group => this.codeValueMatch(group, COMMENT));
    const commentPositionGroup = contentSequenceArr.find(group => this.codeValueMatch(group, COMMENT_POSITION));
    let controlPointsGroup = contentSequenceArr.find(group => this.codeValueMatch(group, CONTROL_POINTS));
    const NUMGroupForLookup = contentSequenceArr.find(group => group.ValueType === 'NUM');
    if (!controlPointsGroup && NUMGroupForLookup !== null && NUMGroupForLookup !== void 0 && NUMGroupForLookup.ContentSequence) {
      controlPointsGroup = toArray(NUMGroupForLookup.ContentSequence).find(item => this.codeValueMatch(item, CONTROL_POINTS));
    }
    const findingSiteGroups = contentSequenceArr.filter(group => this.codeValueMatch(group, MeasurementReport_FINDING_SITE, MeasurementReport_FINDING_SITE_OLD)) || [];
    const NUMGroup = NUMGroupForLookup || {
      ContentSequence: contentSequenceArr.filter(group => group.ValueType === 'SCOORD' || group.ValueType === 'SCOORD3D')
    };
    const spatialGroup = this.processSpatialCoordinatesGroup({
      NUMGroup,
      sopInstanceUIDToImageIdMap,
      metadata,
      findingGroup,
      findingSiteGroups,
      commentGroup,
      commentPositionGroup,
      controlPointsGroup,
      toolType
    });
    const _spatialGroup$state$a = spatialGroup.state.annotation.metadata,
      referencedImageId = _spatialGroup$state$a.referencedImageId,
      FrameOfReferenceUID = _spatialGroup$state$a.FrameOfReferenceUID;
    const statsTargetId = referencedImageId ? "imageId:".concat(referencedImageId) : FrameOfReferenceUID && "frameOfReference:".concat(FrameOfReferenceUID);
    const is3DMeasurement = !!spatialGroup.SCOORD3DGroup;
    const scoordArgs = {
      referencedImageId,
      is3DMeasurement
    };
    const scoord = spatialGroup.SCOORD3DGroup || spatialGroup.SCOORDGroup;
    const worldCoords = scoordToWorld(scoordArgs, scoord);
    return MeasurementReport_objectSpread(MeasurementReport_objectSpread({}, spatialGroup), {}, {
      is3DMeasurement,
      scoordArgs,
      scoord,
      worldCoords,
      statsTargetId
    });
  }
  static generateReferencedSOPSequence(_ref5) {
    let toolData = _ref5.toolData,
      toolTypes = _ref5.toolTypes,
      metadataProvider = _ref5.metadataProvider,
      imageId = _ref5.imageId,
      sopInstanceUIDsToSeriesInstanceUIDMap = _ref5.sopInstanceUIDsToSeriesInstanceUIDMap,
      derivationSourceDatasets = _ref5.derivationSourceDatasets;
    const effectiveImageId = imageId === (/* inlined export .NO_IMAGE_ID */"none") ? this.getImageIdFromVolume({
      toolData,
      toolTypes
    }) : imageId;
    const sopCommonModule = metadataProvider.get('sopCommonModule', effectiveImageId);
    const instance = metadataProvider.get('instance', effectiveImageId);
    const sopInstanceUID = sopCommonModule.sopInstanceUID,
      sopClassUID = sopCommonModule.sopClassUID;
    const seriesInstanceUID = instance.SeriesInstanceUID;
    sopInstanceUIDsToSeriesInstanceUIDMap[sopInstanceUID] = seriesInstanceUID;
    if (!derivationSourceDatasets.find(dsd => dsd.SeriesInstanceUID === seriesInstanceUID)) {
      const derivationSourceDataset = MeasurementReport_MeasurementReport.generateDerivationSourceDataset(instance);
      derivationSourceDatasets.push(derivationSourceDataset);
    }
    const frameNumber = metadataProvider.get('frameNumber', effectiveImageId);
    const ReferencedSOPSequence = {
      ReferencedSOPClassUID: sopClassUID,
      ReferencedSOPInstanceUID: sopInstanceUID,
      ReferencedFrameNumber: undefined
    };
    if (instance && instance.NumberOfFrames && instance.NumberOfFrames > 1 || MeasurementReport_Normalizer.isMultiframeSOPClassUID(sopClassUID)) {
      ReferencedSOPSequence.ReferencedFrameNumber = frameNumber;
    }
    return ReferencedSOPSequence;
  }
  static getImageIdFromVolume(_ref6) {
    var _toolData$toolTypes$, _referenceToolData$me;
    let toolData = _ref6.toolData,
      toolTypes = _ref6.toolTypes;
    const referenceToolData = toolData === null || toolData === void 0 || (_toolData$toolTypes$ = toolData[toolTypes === null || toolTypes === void 0 ? void 0 : toolTypes[0]]) === null || _toolData$toolTypes$ === void 0 || (_toolData$toolTypes$ = _toolData$toolTypes$.data) === null || _toolData$toolTypes$ === void 0 ? void 0 : _toolData$toolTypes$[0];
    const volumeId = referenceToolData === null || referenceToolData === void 0 || (_referenceToolData$me = referenceToolData.metadata) === null || _referenceToolData$me === void 0 ? void 0 : _referenceToolData$me.volumeId;
    const volume = esm.cache.getVolume(volumeId);
    if (!volume) {
      throw new Error("No volume found for ".concat(volumeId));
    }
    const imageId = volume.imageIds[0];
    return imageId;
  }
  static generateReport(toolState, metadataProvider, options) {
    var _report$dataset, _report$dataset$Speci, _report$dataset2;
    let allMeasurementGroups = [];
    const sopInstanceUIDsToSeriesInstanceUIDMap = {};
    const derivationSourceDatasets = [];
    const _meta = MeasurementReport_MeasurementReport.generateDatasetMeta();
    let is3DSR = false;
    Object.keys(toolState).forEach(imageId => {
      const toolData = toolState[imageId];
      const toolTypes = Object.keys(toolData);
      const is3DMeasurement = imageId === (/* inlined export .NO_IMAGE_ID */"none");
      const ReferencedSOPSequence = this.generateReferencedSOPSequence({
        toolData,
        toolTypes,
        metadataProvider,
        imageId,
        sopInstanceUIDsToSeriesInstanceUIDMap,
        derivationSourceDatasets
      });
      if (is3DMeasurement) {
        is3DSR = true;
      }
      const measurementGroups = [];
      toolTypes.forEach(toolType => {
        const group = this.getMeasurementGroup(toolType, toolData, ReferencedSOPSequence, is3DMeasurement);
        if (group) {
          measurementGroups.push(group);
        }
      });
      allMeasurementGroups = allMeasurementGroups.concat(measurementGroups);
    });
    const tid1500MeasurementReport = new MeasurementReport_TID1500MeasurementReport({
      TID1501MeasurementGroups: allMeasurementGroups
    }, options);
    const report = new MeasurementReport_StructuredReport(derivationSourceDatasets, MeasurementReport_objectSpread(MeasurementReport_objectSpread({}, options), getWriterHeader(options)));
    const contentItem = tid1500MeasurementReport.contentItem(derivationSourceDatasets, MeasurementReport_objectSpread(MeasurementReport_objectSpread({}, options), {}, {
      sopInstanceUIDsToSeriesInstanceUIDMap
    }));
    report.dataset = Object.assign(report.dataset, contentItem);
    report.dataset._meta = _meta;
    const codingSchemes = [...toArray(report.dataset.CodingSchemeIdentificationSequence)];
    if (!codingSchemes.some(scheme => (scheme === null || scheme === void 0 ? void 0 : scheme.CodingSchemeDesignator) === CS3D_CODING_SCHEME.CodingSchemeDesignator)) {
      codingSchemes.push(CS3D_CODING_SCHEME);
    }
    report.dataset.CodingSchemeIdentificationSequence = codingSchemes;
    (_report$dataset$Speci = (_report$dataset = report.dataset).SpecificCharacterSet) !== null && _report$dataset$Speci !== void 0 ? _report$dataset$Speci : _report$dataset.SpecificCharacterSet = 'ISO_IR 192';
    (_report$dataset2 = report.dataset).InstanceNumber || (_report$dataset2.InstanceNumber = options.InstanceNumber || 1);
    if (options.predecessorImageId) {
      Object.assign(report.dataset, metadataProvider.get(MeasurementReport_MetadataModules.PREDECESSOR_SEQUENCE, options.predecessorImageId));
    }
    if (is3DSR) {
      report.dataset.SOPClassUID = dist/* .DicomMetaDictionary.sopClassUIDsByName.Comprehensive3DSR */.KT.sopClassUIDsByName.Comprehensive3DSR;
      if (!report.dataset.SOPClassUID) {
        throw new Error("NO sop class defined for Comprehensive3DSR in ".concat(JSON.stringify(dist/* .DicomMetaDictionary.sopClassUIDsByName */.KT.sopClassUIDsByName)));
      }
    }
    return report;
  }
  static generateToolState(dataset, sopInstanceUIDToImageIdMap, metadata, hooks) {
    if (dataset.ContentTemplateSequence.TemplateIdentifier !== '1500') {
      throw new Error('This package can currently only interpret DICOM SR TID 1500');
    }
    const REPORT = 'Imaging Measurements';
    const GROUP = 'Measurement Group';
    const TRACKING_IDENTIFIER = 'Tracking Identifier';
    const TRACKING_UNIQUE_IDENTIFIER = 'Tracking Unique Identifier';
    const predecessorImageId = dataset.imageId;
    const imagingMeasurementContent = toArray(dataset.ContentSequence).find(codeMeaningEquals(REPORT));
    const measurementGroups = toArray(imagingMeasurementContent.ContentSequence).filter(codeMeaningEquals(GROUP));
    const measurementData = {};
    measurementGroups.forEach(measurementGroup => {
      try {
        var _hooks$getToolClass;
        const measurementGroupContentSequence = toArray(measurementGroup.ContentSequence);
        const trackingIdentifierGroup = measurementGroupContentSequence.find(contentItem => contentItem.ConceptNameCodeSequence.CodeMeaning === TRACKING_IDENTIFIER);
        const trackingIdentifierValue = trackingIdentifierGroup.TextValue;
        const trackingUniqueIdentifierGroup = measurementGroupContentSequence.find(contentItem => contentItem.ConceptNameCodeSequence.CodeMeaning === TRACKING_UNIQUE_IDENTIFIER);
        const trackingUniqueIdentifierValue = trackingUniqueIdentifierGroup === null || trackingUniqueIdentifierGroup === void 0 ? void 0 : trackingUniqueIdentifierGroup.UID;
        const toolAdapter = (hooks === null || hooks === void 0 || (_hooks$getToolClass = hooks.getToolClass) === null || _hooks$getToolClass === void 0 ? void 0 : _hooks$getToolClass.call(hooks, measurementGroup, dataset, this.measurementAdapterByToolType)) || this.getAdapterForTrackingIdentifier(trackingIdentifierValue) || this.getAdapterForCodeType(measurementGroup);
        if (toolAdapter) {
          var _toolAdapter$toolType;
          const measurement = toolAdapter.getMeasurementData(measurementGroup, sopInstanceUIDToImageIdMap, metadata, trackingIdentifierValue);
          measurement.TrackingUniqueIdentifier = trackingUniqueIdentifierValue;
          measurement.predecessorImageId = predecessorImageId;
          MeasurementReport_cs3dLogger.info("=== ".concat(toolAdapter.toolType, " ==="));
          MeasurementReport_cs3dLogger.info(measurement);
          measurementData[_toolAdapter$toolType = toolAdapter.toolType] || (measurementData[_toolAdapter$toolType] = []);
          measurementData[toolAdapter.toolType].push(measurement);
        }
      } catch (e) {
        MeasurementReport_cs3dLogger.warn('Unable to generate tool state for', measurementGroup, e);
      }
    });
    return measurementData;
  }
  static registerTool(toolAdapter) {
    let replace = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const registerName = toolAdapter.toolType;
    if (this.measurementAdapterByToolType.has(registerName)) {
      if (!replace) {
        throw new Error("The registered tool name ".concat(registerName, " already exists in adapters, use a different toolType or use replace"));
      }
      if (typeof replace === 'function') {
        replace(this.measurementAdapterByToolType.get(registerName));
      }
    }
    this.measurementAdapterByToolType.set(toolAdapter.toolType, toolAdapter);
    this.measurementAdapterByTrackingIdentifier.set(toolAdapter.trackingIdentifierTextValue, toolAdapter);
  }
  static registerTrackingIdentifier(toolClass) {
    for (var _len = arguments.length, trackingIdentifiers = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      trackingIdentifiers[_key - 1] = arguments[_key];
    }
    for (const identifier of trackingIdentifiers) {
      this.measurementAdapterByTrackingIdentifier.set(identifier, toolClass);
    }
  }
  static getAdapterForTrackingIdentifier(trackingIdentifier) {
    const adapter = this.measurementAdapterByTrackingIdentifier.get(trackingIdentifier);
    if (adapter) {
      return adapter;
    }
    for (const adapterTest of [...this.measurementAdapterByToolType.values()]) {
      if (adapterTest.isValidCornerstoneTrackingIdentifier(trackingIdentifier)) {
        this.measurementAdapterByTrackingIdentifier.set(trackingIdentifier, adapterTest);
        return adapterTest;
      }
    }
  }
  static getAdapterForCodeType(measurementGroup) {
    for (const adapter of this.measurementAdapterByTrackingIdentifier.values()) {
      if (adapter.isValidMeasurement(measurementGroup)) {
        return adapter;
      }
    }
  }
  static registerAdapterTypes(adapter) {
    for (var _len2 = arguments.length, types = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      types[_key2 - 1] = arguments[_key2];
    }
    for (const type of types) {
      if (!this.measurementAdaptersByType.has(type)) {
        this.measurementAdaptersByType.set(type, []);
      }
      const adapters = this.measurementAdaptersByType.get(type);
      if (adapters.indexOf(adapter) === -1) {
        adapters.push(adapter);
      }
    }
  }
  static getAdaptersForTypes(graphicCode, graphicType, pointCount) {
    const adapters = [];
    MeasurementReport_appendList(adapters, this.measurementAdaptersByType.get("".concat(graphicCode, "-").concat(graphicType, "-").concat(pointCount)));
    MeasurementReport_appendList(adapters, this.measurementAdaptersByType.get("".concat(graphicCode, "-").concat(graphicType)));
    MeasurementReport_appendList(adapters, this.measurementAdaptersByType.get(graphicCode));
    MeasurementReport_appendList(adapters, this.measurementAdaptersByType.get(graphicType));
    return adapters;
  }
}
_MeasurementReport = MeasurementReport_MeasurementReport;
_MeasurementReport.CORNERSTONE_3D_TAG = CORNERSTONE_3D_TAG;
_MeasurementReport.measurementAdapterByToolType = new Map();
_MeasurementReport.measurementAdaptersByType = new Map();
_MeasurementReport.measurementAdapterByTrackingIdentifier = new Map();
_MeasurementReport.codeValueMatch = (group, code, oldCode) => {
  const ConceptNameCodeSequence = group.ConceptNameCodeSequence;
  if (!ConceptNameCodeSequence) {
    return;
  }
  const seq = Array.isArray(ConceptNameCodeSequence) ? ConceptNameCodeSequence[0] : ConceptNameCodeSequence;
  if (!seq) {
    return;
  }
  const CodingSchemeDesignator = seq.CodingSchemeDesignator,
    CodeValue = seq.CodeValue;
  return CodingSchemeDesignator == code.CodingSchemeDesignator && CodeValue == code.CodeValue || oldCode && CodingSchemeDesignator == oldCode.CodingSchemeDesignator && CodeValue == oldCode.CodeValue;
};
_MeasurementReport.generateDerivationSourceDataset = instance => {
  const studyTags = copyStudyTags(instance);
  const seriesTags = copySeriesTags(instance);
  return MeasurementReport_objectSpread(MeasurementReport_objectSpread({}, studyTags), seriesTags);
};
function MeasurementReport_appendList(list, appendList) {
  if (!(appendList !== null && appendList !== void 0 && appendList.length)) {
    return;
  }
  list.push(...appendList);
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/calibrationType.js










function calibrationType_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function calibrationType_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? calibrationType_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : calibrationType_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const CALIBRATION_CODES = {
  ERMF: {
    value: 'ERMF',
    meaning: 'Estimated radiographic magnification factor'
  },
  User: {
    value: 'User',
    meaning: 'User calibration'
  },
  Proj: {
    value: 'Proj',
    meaning: 'Projection, not corrected for magnification'
  },
  Error: {
    value: 'Error',
    meaning: 'Inconsistent calibration'
  },
  Calibrated: {
    value: 'Calibrated',
    meaning: 'Pixel spacing calibration in the image'
  },
  Unknown: {
    value: 'Unknown',
    meaning: 'Calibration unknown'
  },
  'US Region': {
    value: 'USRegion',
    meaning: 'US Region'
  },
  'ECG Region': {
    value: 'ECGRegion',
    meaning: 'ECG Region'
  }
};
function splitCalibrationType(unit) {
  if (typeof unit !== 'string') {
    return {
      unit
    };
  }
  const space = unit.indexOf(' ');
  const calibrationType = space > 0 ? unit.slice(space + 1) : undefined;
  return CALIBRATION_CODES[calibrationType] ? {
    unit: unit.slice(0, space),
    calibrationType
  } : {
    unit
  };
}
const firstCode = sequence => toArray(sequence)[0];
function getCalibrationType(numItem) {
  var _Object$keys$find;
  const modifier = toArray(numItem === null || numItem === void 0 ? void 0 : numItem.ContentSequence).find(item => {
    const name = firstCode(item.ConceptNameCodeSequence);
    return item.RelationshipType === 'HAS CONCEPT MOD' && (name === null || name === void 0 ? void 0 : name.CodingSchemeDesignator) === CALIBRATION_TYPE_CODE.schemeDesignator && (name === null || name === void 0 ? void 0 : name.CodeValue) === CALIBRATION_TYPE_CODE.value;
  });
  const code = firstCode(modifier === null || modifier === void 0 ? void 0 : modifier.ConceptCodeSequence);
  if (!code) {
    return;
  }
  return (_Object$keys$find = Object.keys(CALIBRATION_CODES).find(type => CALIBRATION_CODES[type].value === code.CodeValue)) !== null && _Object$keys$find !== void 0 ? _Object$keys$find : code.CodeMeaning;
}
function calibrationModifier(calibrationType) {
  const _CALIBRATION_CODES$ca = CALIBRATION_CODES[calibrationType],
    value = _CALIBRATION_CODES$ca.value,
    meaning = _CALIBRATION_CODES$ca.meaning;
  return {
    RelationshipType: 'HAS CONCEPT MOD',
    ValueType: 'CODE',
    ConceptNameCodeSequence: (0,dist/* .addAccessors */.uA)({
      CodeValue: CALIBRATION_TYPE_CODE.value,
      CodingSchemeDesignator: CALIBRATION_TYPE_CODE.schemeDesignator,
      CodeMeaning: CALIBRATION_TYPE_CODE.meaning
    }),
    ConceptCodeSequence: (0,dist/* .addAccessors */.uA)({
      CodeValue: value,
      CodingSchemeDesignator: (/* inlined export .CS3D_DESIGNATOR */"99CS3D"),
      CodeMeaning: meaning
    })
  };
}
function withCalibrationType(Representation) {
  var _Class;
  if (!Representation || Representation.withCalibrationType) {
    return Representation;
  }
  return _Class = class extends Representation {
    constructor(args) {
      const plainArgs = calibrationType_objectSpread({}, args);
      let calibrationType;
      for (const key of Object.keys(plainArgs)) {
        if (key === 'modalityUnit' || !(key === 'unit' || key.endsWith('Unit'))) {
          continue;
        }
        const split = splitCalibrationType(plainArgs[key]);
        plainArgs[key] = split.unit;
        calibrationType || (calibrationType = split.calibrationType);
      }
      super(plainArgs);
      this.calibrationType = calibrationType;
    }
    contentItem() {
      const items = super.contentItem(...arguments);
      if (!this.calibrationType || !Array.isArray(items)) {
        return items;
      }
      for (const item of items) {
        var _firstCode;
        const name = (_firstCode = firstCode(item.ConceptNameCodeSequence)) === null || _firstCode === void 0 ? void 0 : _firstCode.CodeMeaning;
        if (item.ValueType === 'NUM' && !INTENSITY_METRICS.has(name)) {
          item.ContentSequence = [...toArray(item.ContentSequence), calibrationModifier(this.calibrationType)];
        }
      }
      return items;
    }
  }, _Class.withCalibrationType = true, _Class;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/BaseAdapter3D.js










class BaseAdapter3D {
  static registerType() {
    let code = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    let type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    let count = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
    let key = code;
    if (type) {
      key = "".concat(key).concat(key.length ? '-' : '').concat(type);
    }
    if (count) {
      key = "".concat(key).concat(key.length ? '-' : '').concat(count);
    }
    MeasurementReport_MeasurementReport.registerAdapterTypes(this, key);
  }
  static getPointsCount(graphicItem) {
    const is3DMeasurement = graphicItem.ValueType === 'SCOORD3D';
    const pointSize = is3DMeasurement ? 3 : 2;
    return graphicItem.GraphicData.length / pointSize;
  }
  static getGraphicItems(measurementGroup, filter) {
    const items = toArray(measurementGroup.ContentSequence).filter(group => group.ValueType === 'SCOORD' || group.ValueType === 'SCOORD3D');
    return filter ? items.filter(filter) : items;
  }
  static getGraphicItem(measurementGroup) {
    let offset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    let type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    const items = this.getGraphicItems(measurementGroup, type && (group => group.ValueType === type));
    return items[offset];
  }
  static getGraphicCode(graphicItem) {
    const conceptNameItem = graphicItem.ConceptNameCodeSequence;
    const graphicValue = conceptNameItem.CodeValue,
      graphicDesignator = conceptNameItem.CodingSchemeDesignator;
    return "".concat(graphicDesignator, ":").concat(graphicValue);
  }
  static getGraphicType(graphicItem) {
    return graphicItem.GraphicType;
  }
  static isValidMeasurement(_measurementGroup) {
    return false;
  }
  static init(toolType, representation, options) {
    this.toolType = toolType;
    if (BaseAdapter3D.toolType) {
      throw new Error("Base adapter tool type set to ".concat(this.toolType, " while setting ").concat(toolType));
    }
    this.parentType = options === null || options === void 0 ? void 0 : options.parentType;
    this.trackingIdentifiers = new Set();
    this.TID300Representation = withCalibrationType(representation);
    if (this.parentType) {
      this.trackingIdentifierTextValue = "".concat(CORNERSTONE_3D_TAG, ":").concat(this.parentType, ":").concat(this.toolType);
      const alternateTrackingIdentifier = "".concat(CORNERSTONE_3D_TAG, ":").concat(this.toolType);
      this.trackingIdentifiers.add(alternateTrackingIdentifier);
    } else {
      this.trackingIdentifierTextValue = "".concat(CORNERSTONE_3D_TAG, ":").concat(toolType);
    }
    this.trackingIdentifiers.add(this.trackingIdentifierTextValue);
    MeasurementReport_MeasurementReport.registerTool(this);
  }
  static registerLegacy() {
    this.trackingIdentifiers.add("cornerstoneTools@^4.0.0:".concat(this.toolType));
  }
  static registerSubType(adapter, toolType, replace) {
    const subAdapter = Object.create(adapter);
    subAdapter.init(toolType, adapter.TID300Representation, {
      parentType: adapter.parentType || adapter.toolType,
      replace
    });
    return subAdapter;
  }
  static isValidCornerstoneTrackingIdentifier(trackingIdentifier) {
    if (this.trackingIdentifiers.has(trackingIdentifier)) {
      return true;
    }
    if (!trackingIdentifier.includes(':')) {
      return false;
    }
    return trackingIdentifier.startsWith(this.trackingIdentifierTextValue);
  }
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, trackingIdentifier) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.defaultState,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    state.annotation.data = {
      cachedStats: {},
      frameNumber: ReferencedFrameNumber,
      seriesLevel: (trackingIdentifier === null || trackingIdentifier === void 0 ? void 0 : trackingIdentifier.indexOf(':Series')) > 0
    };
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const metadata = tool.metadata;
    const finding = tool.finding,
      findingSites = tool.findingSites;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const pointsImage = toScoords(scoordProps, tool.data.handles.points);
    const tidArguments = {
      points: pointsImage,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      findingSites: findingSites || [],
      finding,
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null
    };
    return tidArguments;
  }
  static getCachedStats(cachedStats, metadata) {
    const referencedImageId = metadata.referencedImageId,
      volumeId = metadata.volumeId,
      sliceIndex = metadata.sliceIndex,
      viewPlaneNormal = metadata.viewPlaneNormal,
      FrameOfReferenceUID = metadata.FrameOfReferenceUID;
    const imageStats = cachedStats["imageId:".concat(referencedImageId)];
    if (imageStats) {
      return imageStats;
    }
    const frameOfReferenceStats = cachedStats["frameOfReference:".concat(FrameOfReferenceUID)] || {};
    if (!volumeId) {
      const targetId = viewPlaneNormal && Object.keys(cachedStats).find(key => {
        const match = key.match(/^volumeId:.*[?&]sliceIndex=([^&]*)&viewPlaneNormal=([^&]*)$/);
        return match && Number(match[1]) === sliceIndex && esm.utilities.isEqual(match[2].split(',').map(Number), viewPlaneNormal, 1e-3);
      });
      return cachedStats[targetId] || frameOfReferenceStats;
    }
    if (viewPlaneNormal) {
      const viewReferenceId = esm.utilities.getVolumeViewReferenceId({
        volumeId,
        sliceIndex,
        viewPlaneNormal
      });
      if (cachedStats[viewReferenceId]) {
        return cachedStats[viewReferenceId];
      }
    }
    const targetId = Object.keys(cachedStats).find(key => key.startsWith('volumeId:') && esm.utilities.getVolumeId(key) === volumeId);
    return cachedStats[targetId] || frameOfReferenceStats;
  }
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/ArrowAnnotate.js










var _ArrowAnnotate;
function Cornerstone3D_ArrowAnnotate_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Cornerstone3D_ArrowAnnotate_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Cornerstone3D_ArrowAnnotate_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Cornerstone3D_ArrowAnnotate_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const TID300ArrowAnnotate = dcmjs_es/* .utilities.TID300.ArrowAnnotate */.BF.TID300.ArrowAnnotate;
const ArrowAnnotate_imageToWorldCoords = esm.utilities.imageToWorldCoords;
class ArrowAnnotate_ArrowAnnotate extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, _trackingIdentifier) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      SCOORDGroup = _MeasurementReport$ge.SCOORDGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      referencedImageId = _MeasurementReport$ge.referencedImageId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const text = state.annotation.data.label;
    if (worldCoords.length === 1 && SCOORDGroup) {
      const imagePixelModule = metadata.get('imagePixelModule', referencedImageId);
      let xOffset = 10;
      let yOffset = 10;
      if (imagePixelModule) {
        const columns = imagePixelModule.columns,
          rows = imagePixelModule.rows;
        xOffset = columns / 10;
        yOffset = rows / 10;
      }
      const GraphicData = SCOORDGroup.GraphicData;
      const secondPoint = ArrowAnnotate_imageToWorldCoords(referencedImageId, [GraphicData[0] + xOffset, GraphicData[1] + yOffset]);
      worldCoords.push(secondPoint);
    }
    state.annotation.data = Cornerstone3D_ArrowAnnotate_objectSpread(Cornerstone3D_ArrowAnnotate_objectSpread({}, state.annotation.data), {}, {
      text,
      handles: Cornerstone3D_ArrowAnnotate_objectSpread(Cornerstone3D_ArrowAnnotate_objectSpread({}, state.annotation.data.handles), {}, {
        arrowFirst: true,
        points: worldCoords
      }),
      frameNumber: ReferencedFrameNumber
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      metadata = tool.metadata,
      findingSites = tool.findingSites;
    const finding = tool.finding;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const _data$handles = data.handles,
      points = _data$handles.points,
      arrowFirst = _data$handles.arrowFirst;
    const point = arrowFirst ? points[0] : points[1];
    const point2 = arrowFirst ? points[1] : points[0];
    const pointImage = toScoord(scoordProps, point);
    const pointImage2 = toScoord(scoordProps, point2);
    const TID300RepresentationArguments = {
      points: [pointImage, pointImage2],
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      findingSites: findingSites || [],
      finding,
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
    return TID300RepresentationArguments;
  }
}
_ArrowAnnotate = ArrowAnnotate_ArrowAnnotate;
(() => {
  _ArrowAnnotate.init('ArrowAnnotate', TID300ArrowAnnotate);
  _ArrowAnnotate.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/unitMapper.js
const UCUM_HOUNSFIELD_UNIT = "[hnsf'U]";
const DISPLAY_HOUNSFIELD_UNIT = 'HU';
const UCUM_SQUARE_MILLIMETER = 'mm2';
const DISPLAY_SQUARE_MILLIMETER = 'mm²';
const UCUM_SQUARE_CENTIMETER = 'cm2';
const DISPLAY_SQUARE_CENTIMETER = 'cm²';
const UCUM_SUV_BODY_WEIGHT = 'g/ml{SUVbw}';
const DISPLAY_SUV = 'SUV';
const UNIT_MAP_FROM_UCUM = {
  [UCUM_HOUNSFIELD_UNIT]: DISPLAY_HOUNSFIELD_UNIT,
  [UCUM_SQUARE_MILLIMETER]: DISPLAY_SQUARE_MILLIMETER,
  [UCUM_SQUARE_CENTIMETER]: DISPLAY_SQUARE_CENTIMETER,
  [UCUM_SUV_BODY_WEIGHT]: DISPLAY_SUV
};
const UNIT_MAP_TO_UCUM = {
  [DISPLAY_SUV]: UCUM_SUV_BODY_WEIGHT
};
function mapUnitToUCUM(unit) {
  if (!unit) {
    return unit;
  }
  return UNIT_MAP_TO_UCUM[unit] || unit;
}
const ARBITRARY_UNIT = /^\[arb'U\]\{(.*)\}$/;
function mapUnitFromUCUM(unit) {
  if (!unit) {
    return unit;
  }
  const arbitrary = ARBITRARY_UNIT.exec(unit);
  if (arbitrary) {
    return arbitrary[1];
  }
  return UNIT_MAP_FROM_UCUM[unit] || unit;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/toNumericValue.js



const toNumericValue = value => (0,dist_esm.hasNoValue)(value) ? undefined : esm.utilities.asSingleOrArray(value);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/metricHandler.js










function extractAllNUMGroups(MeasurementGroup, referencedSOPInstanceUID) {
  const numGroupsBySOPInstanceUID = {};
  if (MeasurementGroup.ContentSequence) {
    toArray(MeasurementGroup.ContentSequence).forEach(item => {
      if (item.ValueType === 'NUM' && item.ConceptNameCodeSequence) {
        var _item$MeasuredValueSe, _item$MeasuredValueSe2;
        const codeMeaning = item.ConceptNameCodeSequence.CodeMeaning;
        const numericValue = toNumericValue((_item$MeasuredValueSe = item.MeasuredValueSequence) === null || _item$MeasuredValueSe === void 0 ? void 0 : _item$MeasuredValueSe.NumericValue);
        const unitCode = (_item$MeasuredValueSe2 = item.MeasuredValueSequence) === null || _item$MeasuredValueSe2 === void 0 ? void 0 : _item$MeasuredValueSe2.MeasurementUnitsCodeSequence;
        if (numericValue !== undefined && referencedSOPInstanceUID) {
          if (!numGroupsBySOPInstanceUID[referencedSOPInstanceUID]) {
            numGroupsBySOPInstanceUID[referencedSOPInstanceUID] = {};
          }
          let unit = '';
          if (unitCode) {
            unit = resolveUnit(codeMeaning, unitCode);
          }
          numGroupsBySOPInstanceUID[referencedSOPInstanceUID][codeMeaning] = {
            value: numericValue,
            unit,
            calibrationType: getCalibrationType(item)
          };
        }
      }
    });
  }
  return numGroupsBySOPInstanceUID;
}
function restoreAdditionalMetrics(numGroups) {
  const additionalMetrics = {};
  let modalityUnit = '';
  const metricMapping = {
    Mean: 'mean',
    'Standard Deviation': 'stdDev',
    Maximum: 'max',
    Minimum: 'min',
    Area: 'area',
    Radius: 'radius',
    Perimeter: 'perimeter',
    Length: 'length',
    Width: 'width',
    'Long Axis': 'length',
    'Short Axis': 'width'
  };
  const unitCategory = {
    mean: 'modalityUnit',
    stdDev: 'modalityUnit',
    max: 'modalityUnit',
    min: 'modalityUnit',
    area: 'areaUnit',
    radius: 'radiusUnit',
    perimeter: 'unit',
    length: 'unit',
    width: 'widthUnit'
  };
  for (const _ref of Object.entries(metricMapping)) {
    var _ref2 = (0,slicedToArray/* ["default"] */.A)(_ref, 2);
    const codeMeaning = _ref2[0];
    const metricKey = _ref2[1];
    const group = numGroups[codeMeaning];
    if (!group) {
      continue;
    }
    const value = group.value,
      unit = group.unit,
      calibrationType = group.calibrationType;
    if (value == null) {
      continue;
    }
    additionalMetrics[metricKey] = value;
    if (!unit) {
      continue;
    }
    let mappedUnit = mapUnitFromUCUM(unit);
    if (!mappedUnit) {
      continue;
    }
    if (calibrationType) {
      mappedUnit = "".concat(mappedUnit, " ").concat(calibrationType);
    }
    if (INTENSITY_METRICS.has(codeMeaning) && !modalityUnit) {
      modalityUnit = mappedUnit;
    }
    const category = unitCategory[metricKey];
    if (category) {
      if (!additionalMetrics[category]) {
        additionalMetrics[category] = mappedUnit;
      }
    } else {
      additionalMetrics["".concat(metricKey, "Unit")] = mappedUnit;
    }
  }
  additionalMetrics.modalityUnit = modalityUnit;
  return additionalMetrics;
}
function resolveUnit(codeMeaning, unitCode) {
  if (!unitCode) {
    return '';
  }
  const CodeValue = unitCode.CodeValue,
    CodeMeaning = unitCode.CodeMeaning;
  if (CodeValue === '1') {
    if (!INTENSITY_METRICS.has(codeMeaning) && codeMeaning === 'Area') {
      return "".concat(CodeMeaning, "\xB2");
    }
    return INTENSITY_METRICS.has(codeMeaning) ? '' : CodeMeaning;
  }
  return CodeValue;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Bidirectional.js












var _Bidirectional;
function Bidirectional_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Bidirectional_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Bidirectional_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Bidirectional_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Bidirectional_TID300Bidirectional = dcmjs_es/* .utilities.TID300.Bidirectional */.BF.TID300.Bidirectional;
const Bidirectional_LONG_AXIS = 'Long Axis';
const Bidirectional_SHORT_AXIS = 'Short Axis';
class Bidirectional_Bidirectional extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      scoordArgs = _MeasurementReport$ge.scoordArgs,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const ContentSequence = MeasurementGroup.ContentSequence;
    const longAxisNUMGroup = toArray(ContentSequence).find(group => group.ConceptNameCodeSequence.CodeMeaning === Bidirectional_LONG_AXIS);
    const shortAxisNUMGroup = toArray(ContentSequence).find(group => group.ConceptNameCodeSequence.CodeMeaning === Bidirectional_SHORT_AXIS);
    const longAxisScoordGroup = toArray(longAxisNUMGroup.ContentSequence).find(group => group.ValueType === 'SCOORD3D' || group.ValueType === 'SCOORD');
    const shortAxisScoordGroup = toArray(shortAxisNUMGroup.ContentSequence).find(group => group.ValueType === 'SCOORD3D' || group.ValueType === 'SCOORD');
    const worldCoords = [];
    worldCoords.push(...scoordToWorld(scoordArgs, longAxisScoordGroup));
    worldCoords.push(...scoordToWorld(scoordArgs, shortAxisScoordGroup));
    state.annotation.data = Bidirectional_objectSpread(Bidirectional_objectSpread({}, state.annotation.data), {}, {
      handles: Bidirectional_objectSpread(Bidirectional_objectSpread({}, state.annotation.data.handles), {}, {
        points: [worldCoords[0], worldCoords[1], worldCoords[2], worldCoords[3]]
      }),
      frameNumber: ReferencedFrameNumber
    });
    if (statsTargetId) {
      const _restoreAdditionalMet = restoreAdditionalMetrics(extractAllNUMGroups(MeasurementGroup, statsTargetId)[statsTargetId] || {}),
        length = _restoreAdditionalMet.length,
        width = _restoreAdditionalMet.width,
        unit = _restoreAdditionalMet.unit,
        widthUnit = _restoreAdditionalMet.widthUnit;
      state.annotation.data.cachedStats = {
        [statsTargetId]: {
          length,
          width,
          unit,
          widthUnit
        }
      };
    }
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const points = handles.points;
    const firstPointPairs = [points[0], points[1]];
    const secondPointPairs = [points[2], points[3]];
    const firstPointPairsDistance = Math.sqrt(Math.pow(firstPointPairs[0][0] - firstPointPairs[1][0], 2) + Math.pow(firstPointPairs[0][1] - firstPointPairs[1][1], 2) + Math.pow(firstPointPairs[0][2] - firstPointPairs[1][2], 2));
    const secondPointPairsDistance = Math.sqrt(Math.pow(secondPointPairs[0][0] - secondPointPairs[1][0], 2) + Math.pow(secondPointPairs[0][1] - secondPointPairs[1][1], 2) + Math.pow(secondPointPairs[0][2] - secondPointPairs[1][2], 2));
    let shortAxisPoints;
    let longAxisPoints;
    if (firstPointPairsDistance > secondPointPairsDistance) {
      shortAxisPoints = firstPointPairs;
      longAxisPoints = secondPointPairs;
    } else {
      shortAxisPoints = secondPointPairs;
      longAxisPoints = firstPointPairs;
    }
    const longAxisStartImage = toScoord(scoordProps, shortAxisPoints[0]);
    const longAxisEndImage = toScoord(scoordProps, shortAxisPoints[1]);
    const shortAxisStartImage = toScoord(scoordProps, longAxisPoints[0]);
    const shortAxisEndImage = toScoord(scoordProps, longAxisPoints[1]);
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      length = _super$getCachedStats.length,
      width = _super$getCachedStats.width,
      unit = _super$getCachedStats.unit;
    return {
      longAxis: {
        point1: longAxisStartImage,
        point2: longAxisEndImage
      },
      shortAxis: {
        point1: shortAxisStartImage,
        point2: shortAxisEndImage
      },
      longAxisLength: length,
      shortAxisLength: width,
      unit,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding: finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_Bidirectional = Bidirectional_Bidirectional;
(() => {
  _Bidirectional.init('Bidirectional', Bidirectional_TID300Bidirectional);
  _Bidirectional.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Angle.js









var _Angle;
function Cornerstone3D_Angle_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Cornerstone3D_Angle_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Cornerstone3D_Angle_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Cornerstone3D_Angle_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Angle_TID300CobbAngle = dcmjs_es/* .utilities.TID300.CobbAngle */.BF.TID300.CobbAngle;
class Angle_Angle extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const cachedStats = statsTargetId ? {
      [statsTargetId]: {
        angle: NUMGroup ? toNumericValue(NUMGroup.MeasuredValueSequence.NumericValue) : null
      }
    } : {};
    state.annotation.data = Cornerstone3D_Angle_objectSpread(Cornerstone3D_Angle_objectSpread({}, state.annotation.data), {}, {
      handles: Cornerstone3D_Angle_objectSpread(Cornerstone3D_Angle_objectSpread({}, state.annotation.data.handles), {}, {
        points: [worldCoords[0], worldCoords[1], worldCoords[3]]
      }),
      cachedStats,
      frameNumber: ReferencedFrameNumber
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const point1 = toScoord(scoordProps, handles.points[0]);
    const point2 = toScoord(scoordProps, handles.points[1]);
    const point3 = toScoord(scoordProps, handles.points[1]);
    const point4 = toScoord(scoordProps, handles.points[2]);
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      angle = _super$getCachedStats.angle;
    return {
      point1,
      point2,
      point3,
      point4,
      rAngle: angle,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_Angle = Angle_Angle;
(() => {
  _Angle.init('Angle', Angle_TID300CobbAngle);
  _Angle.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/CobbAngle.js










var _CobbAngle;
function Cornerstone3D_CobbAngle_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Cornerstone3D_CobbAngle_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Cornerstone3D_CobbAngle_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Cornerstone3D_CobbAngle_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const CobbAngle_TID300CobbAngle = dcmjs_es/* .utilities.TID300.CobbAngle */.BF.TID300.CobbAngle;
class CobbAngle_CobbAngle extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, CobbAngle_CobbAngle.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      worldCoords = _MeasurementReport$ge.worldCoords,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    state.annotation.data = Cornerstone3D_CobbAngle_objectSpread(Cornerstone3D_CobbAngle_objectSpread({}, state.annotation.data), {}, {
      handles: Cornerstone3D_CobbAngle_objectSpread(Cornerstone3D_CobbAngle_objectSpread({}, state.annotation.data.handles), {}, {
        points: [worldCoords[0], worldCoords[1], worldCoords[2], worldCoords[3]]
      }),
      frameNumber: ReferencedFrameNumber
    });
    if (statsTargetId) {
      state.annotation.data.cachedStats = {
        [statsTargetId]: {
          angle: NUMGroup ? toNumericValue(NUMGroup.MeasuredValueSequence.NumericValue) : null
        }
      };
    }
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const points = toScoords(scoordProps, handles.points);
    const _points = (0,slicedToArray/* ["default"] */.A)(points, 4),
      point1 = _points[0],
      point2 = _points[1],
      point3 = _points[2],
      point4 = _points[3];
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      angle = _super$getCachedStats.angle;
    return {
      point1,
      point2,
      point3,
      point4,
      rAngle: angle,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_CobbAngle = CobbAngle_CobbAngle;
(() => {
  _CobbAngle.init('CobbAngle', CobbAngle_TID300CobbAngle);
  _CobbAngle.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/CircleROI.js











var _CircleROI;
function CircleROI_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function CircleROI_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? CircleROI_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : CircleROI_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const CircleROI_TID300Circle = dcmjs_es/* .utilities.TID300.Circle */.BF.TID300.Circle;
class CircleROI extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const allNUMGroups = extractAllNUMGroups(MeasurementGroup, statsTargetId);
    const measurementNUMGroups = allNUMGroups[statsTargetId] || {};
    state.annotation.data = CircleROI_objectSpread(CircleROI_objectSpread({}, state.annotation.data), {}, {
      handles: CircleROI_objectSpread(CircleROI_objectSpread({}, state.annotation.data.handles), {}, {
        points: worldCoords
      }),
      frameNumber: ReferencedFrameNumber
    });
    if (statsTargetId) {
      var _metrics$radius, _metrics$perimeter, _metrics$radiusUnit;
      const metrics = restoreAdditionalMetrics(measurementNUMGroups);
      const radius = (_metrics$radius = metrics.radius) !== null && _metrics$radius !== void 0 ? _metrics$radius : ((_metrics$perimeter = metrics.perimeter) !== null && _metrics$perimeter !== void 0 ? _metrics$perimeter : 0) / (2 * Math.PI);
      state.annotation.data.cachedStats = {
        [statsTargetId]: CircleROI_objectSpread(CircleROI_objectSpread({
          area: NUMGroup ? toNumericValue(NUMGroup.MeasuredValueSequence.NumericValue) : 0,
          perimeter: 0
        }, metrics), {}, {
          radius,
          radiusUnit: (_metrics$radiusUnit = metrics.radiusUnit) !== null && _metrics$radiusUnit !== void 0 ? _metrics$radiusUnit : metrics.unit
        })
      };
    }
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const center = toScoord(scoordProps, handles.points[0]);
    const end = toScoord(scoordProps, handles.points[1]);
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      area = _super$getCachedStats.area,
      radius = _super$getCachedStats.radius,
      max = _super$getCachedStats.max,
      min = _super$getCachedStats.min,
      stdDev = _super$getCachedStats.stdDev,
      mean = _super$getCachedStats.mean,
      modalityUnit = _super$getCachedStats.modalityUnit,
      radiusUnit = _super$getCachedStats.radiusUnit,
      areaUnit = _super$getCachedStats.areaUnit;
    const perimeter = 2 * Math.PI * radius;
    return {
      area,
      areaUnit,
      perimeter,
      unit: radiusUnit,
      modalityUnit: mapUnitToUCUM(modalityUnit),
      radiusUnit,
      radius,
      max,
      min,
      stdDev,
      mean,
      points: [center, end],
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_CircleROI = CircleROI;
(() => {
  _CircleROI.init('CircleROI', CircleROI_TID300Circle);
  _CircleROI.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/EllipticalROI.js











var _EllipticalROI;
function EllipticalROI_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function EllipticalROI_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? EllipticalROI_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : EllipticalROI_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const EllipticalROI_TID300Ellipse = dcmjs_es/* .utilities.TID300.Ellipse */.BF.TID300.Ellipse;
class EllipticalROI extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, EllipticalROI.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const allNUMGroups = extractAllNUMGroups(MeasurementGroup, statsTargetId);
    const measurementNUMGroups = allNUMGroups[statsTargetId] || {};
    state.annotation.data = EllipticalROI_objectSpread(EllipticalROI_objectSpread({}, state.annotation.data), {}, {
      handles: EllipticalROI_objectSpread(EllipticalROI_objectSpread({}, state.annotation.data.handles), {}, {
        points: worldCoords
      }),
      frameNumber: ReferencedFrameNumber
    });
    state.annotation.data.cachedStats = statsTargetId ? {
      [statsTargetId]: EllipticalROI_objectSpread({
        area: NUMGroup ? toNumericValue(NUMGroup.MeasuredValueSequence.NumericValue) : 0
      }, restoreAdditionalMetrics(measurementNUMGroups))
    } : {};
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const rotation = data.initialRotation || 0;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    let top, bottom, left, right;
    if (rotation == 90 || rotation == 270) {
      bottom = handles.points[2];
      top = handles.points[3];
      left = handles.points[0];
      right = handles.points[1];
    } else {
      top = handles.points[0];
      bottom = handles.points[1];
      left = handles.points[2];
      right = handles.points[3];
    }
    const topBottomLength = Math.sqrt((top[0] - bottom[0]) ** 2 + (top[1] - bottom[1]) ** 2 + (top[2] - bottom[2]) ** 2);
    const leftRightLength = Math.sqrt((left[0] - right[0]) ** 2 + (left[1] - right[1]) ** 2 + (left[2] - right[2]) ** 2);
    const points = [];
    if (topBottomLength > leftRightLength) {
      points.push(top, bottom, left, right);
    } else {
      points.push(left, right, top, bottom);
    }
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      area = _super$getCachedStats.area,
      max = _super$getCachedStats.max,
      min = _super$getCachedStats.min,
      mean = _super$getCachedStats.mean,
      stdDev = _super$getCachedStats.stdDev,
      modalityUnit = _super$getCachedStats.modalityUnit,
      areaUnit = _super$getCachedStats.areaUnit;
    const convertedPoints = points.map(point => toScoord(scoordProps, point));
    return {
      area,
      areaUnit,
      max,
      min,
      mean,
      stdDev,
      modalityUnit: mapUnitToUCUM(modalityUnit),
      points: convertedPoints,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_EllipticalROI = EllipticalROI;
_EllipticalROI.init('EllipticalROI', EllipticalROI_TID300Ellipse);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RectangleROI.js












var _RectangleROI;
function RectangleROI_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RectangleROI_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RectangleROI_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RectangleROI_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const RectangleROI_TID300Polyline = dcmjs_es/* .utilities.TID300.Polyline */.BF.TID300.Polyline;
class RectangleROI extends BaseAdapter3D {
  static isValidMeasurement(measurement) {
    const graphicItem = this.getGraphicItem(measurement);
    const pointsCount = this.getPointsCount(graphicItem);
    return this.getGraphicType(graphicItem) === 'POLYLINE' && (pointsCount === 4 || pointsCount === 5);
  }
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const points = worldCoords.length === 5 ? worldCoords.slice(0, 4) : worldCoords;
    const allNUMGroups = extractAllNUMGroups(MeasurementGroup, statsTargetId);
    const measurementNUMGroups = allNUMGroups[statsTargetId] || {};
    const cachedStats = statsTargetId ? {
      [statsTargetId]: RectangleROI_objectSpread({
        area: 0
      }, restoreAdditionalMetrics(measurementNUMGroups))
    } : {};
    const handlesPoints = [points[0], points[1], points[3], points[2]];
    state.annotation.data = RectangleROI_objectSpread(RectangleROI_objectSpread({}, state.annotation.data), {}, {
      handles: RectangleROI_objectSpread(RectangleROI_objectSpread({}, state.annotation.data.handles), {}, {
        points: handlesPoints
      }),
      cachedStats,
      frameNumber: ReferencedFrameNumber
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const corners = toScoords(scoordProps, data.handles.points);
    const _super$getCachedStats = super.getCachedStats(data.cachedStats, metadata),
      area = _super$getCachedStats.area,
      perimeter = _super$getCachedStats.perimeter,
      unit = _super$getCachedStats.unit,
      max = _super$getCachedStats.max,
      mean = _super$getCachedStats.mean,
      stdDev = _super$getCachedStats.stdDev,
      areaUnit = _super$getCachedStats.areaUnit,
      modalityUnit = _super$getCachedStats.modalityUnit;
    return {
      points: [corners[0], corners[1], corners[3], corners[2], corners[0]],
      area,
      perimeter,
      unit,
      max,
      mean,
      stdDev,
      areaUnit,
      modalityUnit: mapUnitToUCUM(modalityUnit),
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_RectangleROI = RectangleROI;
(() => {
  _RectangleROI.init('RectangleROI', RectangleROI_TID300Polyline);
  _RectangleROI.registerLegacy();
  _RectangleROI.registerType('DCM:111030', 'POLYLINE', 4);
  _RectangleROI.registerType('DCM:111030', 'POLYLINE', 5);
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Length.js











var _Length;
function Length_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Length_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Length_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Length_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Length_TID300Length = dcmjs_es/* .utilities.TID300.Length */.BF.TID300.Length;
const Length_LENGTH = 'Length';
class Length_Length extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const _restoreAdditionalMet = restoreAdditionalMetrics(extractAllNUMGroups(MeasurementGroup, statsTargetId)[statsTargetId] || {}),
      _restoreAdditionalMet2 = _restoreAdditionalMet.length,
      length = _restoreAdditionalMet2 === void 0 ? 0 : _restoreAdditionalMet2,
      unit = _restoreAdditionalMet.unit;
    const cachedStats = statsTargetId ? {
      [statsTargetId]: {
        length,
        unit
      }
    } : {};
    state.annotation.data = Length_objectSpread(Length_objectSpread({}, state.annotation.data), {}, {
      handles: Length_objectSpread(Length_objectSpread({}, state.annotation.data.handles), {}, {
        points: [worldCoords[0], worldCoords[1]],
        activeHandleIndex: 0
      }),
      cachedStats,
      frameNumber: ReferencedFrameNumber
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const _data$cachedStats = data.cachedStats,
      cachedStats = _data$cachedStats === void 0 ? {} : _data$cachedStats,
      handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const point1 = toScoord(scoordProps, handles.points[0]);
    const point2 = toScoord(scoordProps, handles.points[1]);
    const _super$getCachedStats = super.getCachedStats(cachedStats, metadata),
      distance = _super$getCachedStats.length,
      unit = _super$getCachedStats.unit;
    return {
      point1,
      point2,
      distance,
      unit,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_Length = Length_Length;
(() => {
  _Length.init(Length_LENGTH, Length_TID300Length);
  _Length.registerLegacy();
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/ControlPointPolyline.js



const ControlPointPolyline_valueTypes = dcmjs_es.sr.valueTypes;
const ControlPointPolyline_TID300Polyline = dcmjs_es/* .utilities.TID300.Polyline */.BF.TID300.Polyline;
class ControlPointPolyline extends ControlPointPolyline_TID300Polyline {
  contentItem() {
    const contentEntries = super.contentItem();
    const self = this;
    const _self$props = self.props,
      controlPoints = _self$props.controlPoints,
      use3DSpatialCoordinates = _self$props.use3DSpatialCoordinates,
      ReferencedSOPSequence = _self$props.ReferencedSOPSequence,
      ReferencedFrameOfReferenceUID = _self$props.ReferencedFrameOfReferenceUID,
      is3DMeasurement = _self$props.use3DSpatialCoordinates;
    if (!(controlPoints !== null && controlPoints !== void 0 && controlPoints.length)) {
      return contentEntries;
    }
    const GraphicData = self.flattenPoints({
      points: controlPoints,
      use3DSpatialCoordinates
    });
    const GraphicType = ControlPointPolyline_valueTypes.GraphicTypes.MULTIPOINT;
    const scoordPlain = is3DMeasurement ? {
      RelationshipType: ControlPointPolyline_valueTypes.RelationshipTypes.CONTAINS,
      ValueType: 'SCOORD3D',
      ConceptNameCodeSequence: [{
        CodeValue: CONTROL_POINTS_CODE.value,
        CodingSchemeDesignator: CONTROL_POINTS_CODE.schemeDesignator,
        CodeMeaning: CONTROL_POINTS_CODE.meaning
      }],
      GraphicType,
      GraphicData,
      ReferencedFrameOfReferenceUID,
      ContentSequence: [{
        RelationshipType: ControlPointPolyline_valueTypes.RelationshipTypes.SELECTED_FROM,
        ValueType: ControlPointPolyline_valueTypes.ValueTypes.IMAGE,
        ReferencedSOPSequence
      }]
    } : {
      RelationshipType: ControlPointPolyline_valueTypes.RelationshipTypes.CONTAINS,
      ValueType: 'SCOORD',
      ConceptNameCodeSequence: [{
        CodeValue: CONTROL_POINTS_CODE.value,
        CodingSchemeDesignator: CONTROL_POINTS_CODE.schemeDesignator,
        CodeMeaning: CONTROL_POINTS_CODE.meaning
      }],
      GraphicType,
      GraphicData,
      ContentSequence: [{
        RelationshipType: ControlPointPolyline_valueTypes.RelationshipTypes.SELECTED_FROM,
        ValueType: ControlPointPolyline_valueTypes.ValueTypes.IMAGE,
        ReferencedSOPSequence
      }]
    };
    const splineType = self.props.splineType;
    const entries = contentEntries;
    const numEntry = entries.find(e => e.ValueType === 'NUM');
    if (numEntry) {
      const inner = numEntry.ContentSequence;
      const innerArray = Array.isArray(inner) ? inner : inner ? [inner] : [];
      numEntry.ContentSequence = [...innerArray, scoordPlain];
    } else {
      entries.push(scoordPlain);
    }
    if (splineType) {
      const splineTypeObsContext = {
        RelationshipType: ControlPointPolyline_valueTypes.RelationshipTypes.HAS_OBS_CONTEXT,
        ValueType: 'TEXT',
        ConceptNameCodeSequence: {
          CodeValue: SPLINE_TYPE_CODE.value,
          CodingSchemeDesignator: SPLINE_TYPE_CODE.schemeDesignator,
          CodeMeaning: SPLINE_TYPE_CODE.meaning
        },
        TextValue: splineType
      };
      const hasObsContextIndex = entries.findIndex(e => e.RelationshipType === ControlPointPolyline_valueTypes.RelationshipTypes.HAS_OBS_CONTEXT);
      const insertIndex = hasObsContextIndex >= 0 ? hasObsContextIndex + 2 : 2;
      entries.splice(insertIndex, 0, splineTypeObsContext);
    }
    return entries;
  }
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/PlanarFreehandROI.js















const PlanarFreehandROI_excluded = ["perimeter"];
var _PlanarFreehandROI;
function PlanarFreehandROI_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function PlanarFreehandROI_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? PlanarFreehandROI_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : PlanarFreehandROI_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
class PlanarFreehandROI extends BaseAdapter3D {
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    var _state$annotation$dat, _state$annotation$dat2, _numSeq$find;
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const distanceBetweenFirstAndLastPoint = gl_matrix_esm.vec3.distance(worldCoords[worldCoords.length - 1], worldCoords[0]);
    let isOpenContour = true;
    if (distanceBetweenFirstAndLastPoint < this.closedContourThreshold) {
      worldCoords.pop();
      isOpenContour = false;
    }
    let points = (_state$annotation$dat = (_state$annotation$dat2 = state.annotation.data.handles) === null || _state$annotation$dat2 === void 0 ? void 0 : _state$annotation$dat2.points) !== null && _state$annotation$dat !== void 0 ? _state$annotation$dat : [];
    if (isOpenContour && points.length === 0) {
      points = [worldCoords[0], worldCoords[worldCoords.length - 1]];
    }
    const allNUMGroups = extractAllNUMGroups(MeasurementGroup, statsTargetId);
    const measurementNUMGroups = allNUMGroups[statsTargetId] || {};
    const SPLINE_TYPE = {
      CodingSchemeDesignator: SPLINE_TYPE_CODE.schemeDesignator,
      CodeValue: SPLINE_TYPE_CODE.value
    };
    const numSeq = NUMGroup ? toArray(NUMGroup.ContentSequence) : [];
    const mgContentSeq = toArray(MeasurementGroup.ContentSequence);
    const splineTypeItem = (_numSeq$find = numSeq.find(item => MeasurementReport_MeasurementReport.codeValueMatch(item, SPLINE_TYPE))) !== null && _numSeq$find !== void 0 ? _numSeq$find : mgContentSeq.find(item => MeasurementReport_MeasurementReport.codeValueMatch(item, SPLINE_TYPE));
    state.annotation.data = PlanarFreehandROI_objectSpread(PlanarFreehandROI_objectSpread({}, state.annotation.data), {}, {
      contour: {
        polyline: worldCoords,
        closed: !isOpenContour
      },
      handles: PlanarFreehandROI_objectSpread(PlanarFreehandROI_objectSpread({}, state.annotation.data.handles), {}, {
        points
      }),
      frameNumber: ReferencedFrameNumber
    }, splineTypeItem && {
      spline: {
        type: splineTypeItem.TextValue
      }
    });
    if (statsTargetId) {
      const _restoreAdditionalMet = restoreAdditionalMetrics(measurementNUMGroups),
        perimeter = _restoreAdditionalMet.perimeter,
        metrics = (0,objectWithoutProperties/* ["default"] */.A)(_restoreAdditionalMet, PlanarFreehandROI_excluded);
      const lengthStat = isOpenContour ? 'length' : 'perimeter';
      state.annotation.data.cachedStats = {
        [statsTargetId]: PlanarFreehandROI_objectSpread(PlanarFreehandROI_objectSpread(PlanarFreehandROI_objectSpread({}, !isOpenContour && NUMGroup ? {
          area: toNumericValue(NUMGroup.MeasuredValueSequence.NumericValue)
        } : {}), metrics), perimeter === undefined ? {} : {
          [lengthStat]: perimeter
        })
      };
    }
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    var _handles$points, _data$spline;
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const handles = data.handles;
    const _data$contour = data.contour,
      polyline = _data$contour.polyline,
      closed = _data$contour.closed;
    const isOpenContour = closed !== true;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const points = toScoords(scoordProps, polyline);
    if (!isOpenContour) {
      const firstPoint = points[0];
      points.push(firstPoint);
    }
    const controlPoints = (handles === null || handles === void 0 || (_handles$points = handles.points) === null || _handles$points === void 0 ? void 0 : _handles$points.length) && toScoords(scoordProps, handles.points);
    const _super$getCachedStats = super.getCachedStats(data.cachedStats, metadata),
      area = _super$getCachedStats.area,
      areaUnit = _super$getCachedStats.areaUnit,
      modalityUnit = _super$getCachedStats.modalityUnit,
      perimeter = _super$getCachedStats.perimeter,
      mean = _super$getCachedStats.mean,
      max = _super$getCachedStats.max,
      stdDev = _super$getCachedStats.stdDev,
      length = _super$getCachedStats.length,
      unit = _super$getCachedStats.unit;
    return {
      points,
      controlPoints,
      area,
      areaUnit,
      perimeter: perimeter !== null && perimeter !== void 0 ? perimeter : length,
      unit,
      modalityUnit: mapUnitToUCUM(modalityUnit),
      mean,
      max,
      stdDev,
      splineType: (_data$spline = data.spline) === null || _data$spline === void 0 ? void 0 : _data$spline.type,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || [],
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_PlanarFreehandROI = PlanarFreehandROI;
_PlanarFreehandROI.closedContourThreshold = 1e-5;
(() => {
  _PlanarFreehandROI.init('PlanarFreehandROI', ControlPointPolyline);
  _PlanarFreehandROI.registerSubType(_PlanarFreehandROI, 'LivewireContour');
  _PlanarFreehandROI.registerSubType(_PlanarFreehandROI, 'SplineROI');
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Probe.js









var _Probe;
function Probe_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Probe_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Probe_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Probe_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const Probe_TID300Point = dcmjs_es/* .utilities.TID300.Point */.BF.TID300.Point;
class Probe extends BaseAdapter3D {
  static isValidMeasurement(measurement) {
    const graphicItem = this.getGraphicItem(measurement);
    return this.getGraphicType(graphicItem) === 'POINT' && this.getPointsCount(graphicItem) <= 2;
  }
  static getMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, _trackingIdentifier) {
    var _NUMGroup$MeasuredVal;
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(MeasurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      NUMGroup = _MeasurementReport$ge.NUMGroup,
      worldCoords = _MeasurementReport$ge.worldCoords,
      statsTargetId = _MeasurementReport$ge.statsTargetId,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    const value = toNumericValue(NUMGroup === null || NUMGroup === void 0 || (_NUMGroup$MeasuredVal = NUMGroup.MeasuredValueSequence) === null || _NUMGroup$MeasuredVal === void 0 ? void 0 : _NUMGroup$MeasuredVal.NumericValue);
    const cachedStats = statsTargetId && value != null ? {
      [statsTargetId]: {
        value
      }
    } : {};
    state.annotation.data = Probe_objectSpread(Probe_objectSpread({}, state.annotation.data), {}, {
      handles: Probe_objectSpread(Probe_objectSpread({}, state.annotation.data.handles), {}, {
        points: worldCoords
      }),
      cachedStats,
      frameNumber: ReferencedFrameNumber,
      invalidated: true
    });
    return state;
  }
  static getTID300RepresentationArguments(tool) {
    let is3DMeasurement = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const data = tool.data,
      metadata = tool.metadata;
    const finding = tool.finding,
      findingSites = tool.findingSites;
    const referencedImageId = metadata.referencedImageId;
    const scoordProps = {
      is3DMeasurement,
      referencedImageId
    };
    const _data$handles$points = data.handles.points,
      points = _data$handles$points === void 0 ? [] : _data$handles$points;
    const pointsImage = toScoords(scoordProps, points);
    return {
      points: pointsImage,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      findingSites: findingSites || [],
      finding,
      ReferencedFrameOfReferenceUID: is3DMeasurement ? metadata.FrameOfReferenceUID : null,
      use3DSpatialCoordinates: is3DMeasurement
    };
  }
}
_Probe = Probe;
(() => {
  _Probe.init('Probe', Probe_TID300Point);
  _Probe.registerLegacy();
  _Probe.registerType('DCM:111030', 'POINT', 1);
  _Probe.registerType('DCM:111030', 'POINT', 2);
})();



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/UltrasoundDirectional.js






var _UltrasoundDirectional;
function UltrasoundDirectional_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function UltrasoundDirectional_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? UltrasoundDirectional_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : UltrasoundDirectional_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const UltrasoundDirectional_TID300Length = dcmjs_es/* .utilities.TID300.Length */.BF.TID300.Length;
const worldToImageCoords = esm.utilities.worldToImageCoords;
class UltrasoundDirectional extends BaseAdapter3D {
  static getMeasurementData(measurementGroup, sopInstanceUIDToImageIdMap, metadata) {
    const _MeasurementReport$ge = MeasurementReport_MeasurementReport.getSetupMeasurementData(measurementGroup, sopInstanceUIDToImageIdMap, metadata, this.toolType),
      state = _MeasurementReport$ge.state,
      worldCoords = _MeasurementReport$ge.worldCoords,
      ReferencedFrameNumber = _MeasurementReport$ge.ReferencedFrameNumber;
    state.annotation.data = UltrasoundDirectional_objectSpread(UltrasoundDirectional_objectSpread({}, state.annotation.data), {}, {
      handles: UltrasoundDirectional_objectSpread(UltrasoundDirectional_objectSpread({}, state.annotation.data.handles), {}, {
        points: worldCoords
      }),
      frameNumber: ReferencedFrameNumber
    });
    return state;
  }
  static getTID300RepresentationArguments(tool, is3DMeasurement) {
    const data = tool.data,
      finding = tool.finding,
      findingSites = tool.findingSites,
      metadata = tool.metadata;
    const handles = data.handles;
    const referencedImageId = metadata.referencedImageId;
    if (!referencedImageId) {
      throw new Error('UltrasoundDirectionalTool.getTID300RepresentationArguments: referencedImageId is not defined');
    }
    const start = worldToImageCoords(referencedImageId, handles.points[0]);
    const end = worldToImageCoords(referencedImageId, handles.points[1]);
    const point1 = {
      x: start[0],
      y: start[1]
    };
    const point2 = {
      x: end[0],
      y: end[1]
    };
    return {
      point1,
      point2,
      trackingIdentifierTextValue: this.trackingIdentifierTextValue,
      finding,
      findingSites: findingSites || []
    };
  }
}
_UltrasoundDirectional = UltrasoundDirectional;
_UltrasoundDirectional.init('UltrasoundDirectionalTool', UltrasoundDirectional_TID300Length);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/generateSegmentation.js















const generateSegmentation_excluded = ["SliceThickness", "SpacingBetweenSlices"];
function generateSegmentation_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function generateSegmentation_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? generateSegmentation_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : generateSegmentation_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const generateSegmentation_isEqual = dist_esm.utilities.isEqual;
const generateSegmentation_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.Segmentation.generateSegmentation');
const generateSegmentation_MetadataModules = esm.Enums.MetadataModules;
const SEGImageNormalizer = dcmjs_es/* .normalizers.SEGImageNormalizer */.z8.SEGImageNormalizer;
const generateSegmentation_SegmentationDerivation = dcmjs_es/* .derivations.Segmentation */.h4.Segmentation;
const LABELMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.7';
const BITMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.4';
const IMAGE_POSITION_PATIENT_TAG = 0x00200032;
const PLANE_POSITION_SEQUENCE_TAG = 0x00209113;
const STACK_ID_TAG = 0x00209056;
const IN_STACK_POSITION_NUMBER_TAG = 0x00209057;
const FRAME_CONTENT_SEQUENCE_TAG = 0x00209111;
function resolveTransferSyntaxUid() {
  let options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const transferSyntaxUid = options.transferSyntaxUid || options.transferSyntaxUID;
  if (!transferSyntaxUid) {
    return EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID;
  }
  return transferSyntaxUid;
}
function applySegDatasetTransferSyntax(dataset, transferSyntaxUid, pixelData, pixelDataVR) {
  dataset.PixelData = pixelData;
  dataset._vrMap = dataset._vrMap || {};
  dataset._vrMap.PixelData = pixelDataVR;
  dataset._meta = dataset._meta || {};
  dataset._meta.TransferSyntaxUID = {
    Value: [transferSyntaxUid],
    vr: 'UI'
  };
}
function hasAnySegment(pixelData) {
  for (let i = 0; i < pixelData.length; i++) {
    if (pixelData[i] !== 0) {
      return true;
    }
  }
  return false;
}
function toLabelmap3DArray(inputLabelmaps3D) {
  if (Array.isArray(inputLabelmaps3D)) {
    return inputLabelmaps3D.filter(Boolean);
  }
  return inputLabelmaps3D ? [inputLabelmaps3D] : [];
}
function collectNonEmptyFrameIndices(labelmap3DArray) {
  const indices = new Set();
  labelmap3DArray.forEach(labelmap3D => {
    var _labelmap3D$labelmaps;
    const labelmaps2D = (_labelmap3D$labelmaps = labelmap3D === null || labelmap3D === void 0 ? void 0 : labelmap3D.labelmaps2D) !== null && _labelmap3D$labelmaps !== void 0 ? _labelmap3D$labelmaps : [];
    for (let i = 0; i < labelmaps2D.length; i++) {
      const frame = labelmaps2D[i];
      if (frame !== null && frame !== void 0 && frame.pixelData && hasAnySegment(frame.pixelData)) {
        indices.add(i);
      }
    }
  });
  return Array.from(indices).sort((a, b) => a - b);
}
function resolveReferencedImagesForExport(images, frameIndices) {
  if (!frameIndices.length) {
    throw new Error('No non-empty labelmap frames found for SEG export');
  }
  return frameIndices.map(frameIndex => {
    const image = images[frameIndex];
    if (!(image !== null && image !== void 0 && image.imageId)) {
      throw new Error("Cannot resolve referenced source image for labelmap stack frame ".concat(frameIndex, " ") + "(image not loaded in cache). Load the referenced series before storing the segmentation.");
    }
    return image;
  });
}
function maxSegmentValue(labelmap3DArray, frameIndices) {
  let max = 0;
  labelmap3DArray.forEach(labelmap3D => {
    var _labelmap3D$labelmaps2;
    const labelmaps2D = (_labelmap3D$labelmaps2 = labelmap3D === null || labelmap3D === void 0 ? void 0 : labelmap3D.labelmaps2D) !== null && _labelmap3D$labelmaps2 !== void 0 ? _labelmap3D$labelmaps2 : [];
    frameIndices.forEach(frameIndex => {
      var _labelmaps2D$frameInd;
      const pixelData = (_labelmaps2D$frameInd = labelmaps2D[frameIndex]) === null || _labelmaps2D$frameInd === void 0 ? void 0 : _labelmaps2D$frameInd.pixelData;
      if (!pixelData) {
        return;
      }
      for (let i = 0; i < pixelData.length; i++) {
        const segmentIndex = pixelData[i] ? getSegmentIndexForLabel(labelmap3D, pixelData[i]) : 0;
        if (segmentIndex > max) {
          max = segmentIndex;
        }
      }
    });
  });
  return max;
}
function collectSegmentSequence(labelmap3DArray) {
  const bySegmentNumber = new Map();
  labelmap3DArray.forEach(labelmap3D => {
    var _labelmap3D$metadata;
    ((_labelmap3D$metadata = labelmap3D === null || labelmap3D === void 0 ? void 0 : labelmap3D.metadata) !== null && _labelmap3D$metadata !== void 0 ? _labelmap3D$metadata : []).forEach((segment, index) => {
      var _segment$SegmentNumbe;
      if (!segment) {
        return;
      }
      const key = Number((_segment$SegmentNumbe = segment.SegmentNumber) !== null && _segment$SegmentNumbe !== void 0 ? _segment$SegmentNumbe : index);
      if (!bySegmentNumber.has(key)) {
        bySegmentNumber.set(key, generateSegmentation_objectSpread({}, segment));
      }
    });
  });
  return Array.from(bySegmentNumber.entries()).sort((a, b) => a[0] - b[0]).map(_ref => {
    let _ref2 = (0,slicedToArray/* ["default"] */.A)(_ref, 2),
      segment = _ref2[1];
    return segment;
  });
}
function getOrientationIndex(orientations, orientation) {
  let add = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  const index = orientations.findIndex(other => generateSegmentation_isEqual(other, orientation, (/* inlined export .GEOMETRY_TOLERANCE */0.001)));
  return index === -1 && add ? orientations.push(orientation) - 1 : index;
}
const POSITION_DIMENSION = {
  DimensionIndexPointer: IMAGE_POSITION_PATIENT_TAG,
  FunctionalGroupPointer: PLANE_POSITION_SEQUENCE_TAG,
  DimensionDescriptionLabel: 'ImagePositionPatient'
};
const STACK_ID_DIMENSION = {
  DimensionIndexPointer: STACK_ID_TAG,
  FunctionalGroupPointer: FRAME_CONTENT_SEQUENCE_TAG,
  DimensionDescriptionLabel: 'StackID'
};
const IN_STACK_POSITION_DIMENSION = {
  DimensionIndexPointer: IN_STACK_POSITION_NUMBER_TAG,
  FunctionalGroupPointer: FRAME_CONTENT_SEQUENCE_TAG,
  DimensionDescriptionLabel: 'InStackPositionNumber'
};
function getLabelmapDimensions(frames) {
  const missing = frames.findIndex(_ref3 => {
    let position = _ref3.position,
      orientation = _ref3.orientation;
    return !position || !orientation;
  });
  if (missing !== -1) {
    throw new Error("Cannot write a LABELMAP SEG: the source image of frame ".concat(missing + 1, " ") + "has no ImagePositionPatient or ImageOrientationPatient.");
  }
  const orientations = [];
  const frameOrientations = frames.map(_ref4 => {
    let orientation = _ref4.orientation;
    return getOrientationIndex(orientations, orientation);
  });
  const normals = orientations.map(sliceNormal);
  const distances = frames.map((_ref5, index) => {
    let position = _ref5.position;
    return gl_matrix_esm.vec3.dot(normals[frameOrientations[index]], position);
  });
  const planes = [];
  let planeStart = 0;
  frames.map((_, index) => index).sort((a, b) => frameOrientations[a] - frameOrientations[b] || distances[a] - distances[b]).forEach((index, i, sorted) => {
    var _planes$previous;
    const previous = sorted[i - 1];
    const samePlane = i > 0 && frameOrientations[index] === frameOrientations[previous] && distances[index] - planeStart <= (/* inlined export .GEOMETRY_TOLERANCE */0.001);
    if (!samePlane) {
      planeStart = distances[index];
    }
    planes[index] = samePlane ? planes[previous] : ((_planes$previous = planes[previous]) !== null && _planes$previous !== void 0 ? _planes$previous : -1) + 1;
  });
  const planeCounts = [];
  const orientationStacks = orientations.map(() => []);
  const stacks = [];
  frames.forEach((_, index) => {
    var _planeCounts$planes$i, _stackIndexes$repeat;
    const repeat = (_planeCounts$planes$i = planeCounts[planes[index]]) !== null && _planeCounts$planes$i !== void 0 ? _planeCounts$planes$i : 0;
    planeCounts[planes[index]] = repeat + 1;
    const stackIndexes = orientationStacks[frameOrientations[index]];
    (_stackIndexes$repeat = stackIndexes[repeat]) !== null && _stackIndexes$repeat !== void 0 ? _stackIndexes$repeat : stackIndexes[repeat] = stacks.push([]) - 1;
    stacks[stackIndexes[repeat]].push(index);
  });
  const frameContents = [];
  stacks.forEach((stack, stackIndex) => {
    [...stack].sort((a, b) => planes[a] - planes[b]).forEach((frameIndex, rank) => {
      frameContents[frameIndex] = stacks.length === 1 ? {
        DimensionIndexValues: [rank + 1]
      } : {
        StackID: String(stackIndex + 1),
        InStackPositionNumber: rank + 1,
        DimensionIndexValues: [stackIndex + 1, rank + 1]
      };
    });
  });
  return {
    dimensions: stacks.length === 1 ? [POSITION_DIMENSION] : [STACK_ID_DIMENSION, IN_STACK_POSITION_DIMENSION],
    frameContents,
    orientations,
    normals,
    frameOrientations
  };
}
function getSourceSliceSpacings(sourceImages, metadata, orientations, normals) {
  const distances = orientations.map(() => []);
  sourceImages.forEach(image => {
    const _getSourceFrame = getSourceFrame(image, metadata),
      position = _getSourceFrame.position,
      orientation = _getSourceFrame.orientation;
    const index = position && orientation ? getOrientationIndex(orientations, orientation, false) : -1;
    if (index !== -1) {
      distances[index].push(gl_matrix_esm.vec3.dot(normals[index], position));
    }
  });
  return distances.map(planes => {
    planes.sort((a, b) => a - b);
    const gaps = planes.slice(1).map((distance, index) => distance - planes[index]).filter(gap => gap > (/* inlined export .GEOMETRY_TOLERANCE */0.001));
    if (!gaps.length) {
      return undefined;
    }
    const mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
    return gaps.every(gap => Math.abs(gap - mean) <= mean * 0.01) ? mean : undefined;
  });
}
const PIXEL_MEASURE_KEYS = ['PixelSpacing', 'SliceThickness', 'SpacingBetweenSlices'];
const isSameMeasure = (a, b) => a === b || generateSegmentation_isEqual(a, b, (/* inlined export .GEOMETRY_TOLERANCE */0.001));
function applyLabelmapPixelMeasures(dataset, frames, frameOrientations, sliceSpacings, includeSliceSpacing) {
  var _toArray$;
  const shared = dataset.SharedFunctionalGroupsSequence;
  const _ref6 = (_toArray$ = toArray(shared.PixelMeasuresSequence)[0]) !== null && _toArray$ !== void 0 ? _toArray$ : {};
    _ref6.SliceThickness;
    _ref6.SpacingBetweenSlices;
    const derived = (0,objectWithoutProperties/* ["default"] */.A)(_ref6, generateSegmentation_excluded);
  const derivedPixelSpacing = toFiniteVector(derived.PixelSpacing, 2);
  let spacingMissing = false;
  const pixelMeasures = frames.map((frame, index) => {
    var _frame$pixelSpacing, _frame$sliceThickness;
    const sliceSpacing = sliceSpacings[frameOrientations[index]];
    const measures = generateSegmentation_objectSpread({}, derived);
    const pixelSpacing = (_frame$pixelSpacing = frame.pixelSpacing) !== null && _frame$pixelSpacing !== void 0 ? _frame$pixelSpacing : derivedPixelSpacing;
    if (pixelSpacing) {
      measures.PixelSpacing = pixelSpacing;
    }
    const sliceThickness = (_frame$sliceThickness = frame.sliceThickness) !== null && _frame$sliceThickness !== void 0 ? _frame$sliceThickness : sliceSpacing;
    if (sliceThickness !== undefined) {
      measures.SliceThickness = sliceThickness;
    }
    if (includeSliceSpacing) {
      if (sliceSpacing === undefined) {
        spacingMissing = true;
      } else {
        measures.SpacingBetweenSlices = sliceSpacing;
      }
    }
    return measures;
  });
  if (spacingMissing) {
    generateSegmentation_cs3dLogger.warn('generateSegmentation: includeSliceSpacing is set, but the source ' + 'slices are not evenly spaced, there is only one slice, or not all ' + 'source images are loaded; the LABELMAP SEG omits Spacing Between ' + 'Slices.');
  }
  const _pixelMeasures = (0,slicedToArray/* ["default"] */.A)(pixelMeasures, 1),
    first = _pixelMeasures[0];
  const same = pixelMeasures.every(measures => PIXEL_MEASURE_KEYS.every(key => isSameMeasure(measures[key], first[key])));
  if (same) {
    shared.PixelMeasuresSequence = first;
    return undefined;
  }
  delete shared.PixelMeasuresSequence;
  return pixelMeasures;
}
function fillLabelmapSegmentation(segmentation, inputLabelmaps3D, metadata, images) {
  var _toArray$0$DimensionO, _toArray$2;
  let options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
  let sourceImages = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : images;
  const labelmap3DArray = toLabelmap3DArray(inputLabelmaps3D);
  const segmentSequence = collectSegmentSequence(labelmap3DArray);
  const validFrameIndices = collectNonEmptyFrameIndices(labelmap3DArray);
  if (!validFrameIndices.length) {
    throw new Error('No non-empty labelmap frames found for SEG export');
  }
  const firstFrame = labelmap3DArray.map(labelmap3D => {
    var _labelmap3D$labelmaps3;
    return labelmap3D === null || labelmap3D === void 0 || (_labelmap3D$labelmaps3 = labelmap3D.labelmaps2D) === null || _labelmap3D$labelmaps3 === void 0 ? void 0 : _labelmap3D$labelmaps3[validFrameIndices[0]];
  }).find(Boolean);
  const rows = firstFrame.rows;
  const columns = firstFrame.columns;
  const frameLength = rows * columns;
  const numberOfFrames = validFrameIndices.length;
  const maxValue = maxSegmentValue(labelmap3DArray, validFrameIndices);
  const useUint16 = maxValue > 255;
  const FrameArray = useUint16 ? Uint16Array : Uint8Array;
  const bitsAllocated = useUint16 ? 16 : 8;
  let overlapWarned = false;
  const buildExportFrame = frameIndex => {
    const frame = new FrameArray(frameLength);
    labelmap3DArray.forEach(labelmap3D => {
      var _labelmap3D$labelmaps4;
      const source = labelmap3D === null || labelmap3D === void 0 || (_labelmap3D$labelmaps4 = labelmap3D.labelmaps2D) === null || _labelmap3D$labelmaps4 === void 0 || (_labelmap3D$labelmaps4 = _labelmap3D$labelmaps4[frameIndex]) === null || _labelmap3D$labelmaps4 === void 0 ? void 0 : _labelmap3D$labelmaps4.pixelData;
      if (!source) {
        return;
      }
      const len = Math.min(source.length, frameLength);
      for (let i = 0; i < len; i++) {
        if (source[i] === 0) {
          continue;
        }
        const value = getSegmentIndexForLabel(labelmap3D, source[i]);
        if (frame[i] !== 0 && frame[i] !== value && !overlapWarned) {
          generateSegmentation_cs3dLogger.warn('generateSegmentation: overlapping labelmap segments detected on the ' + 'same voxel while exporting a LABELMAP SEG; the later labelmap wins.');
          overlapWarned = true;
        }
        frame[i] = value;
      }
    });
    return frame;
  };
  const sourceImageSequenceItems = getReferencedSourceImageSequenceItems([...images, ...sourceImages], metadata).slice(0, images.length);
  const frames = images.map((image, outputIndex) => {
    const sourceImageSequenceItem = sourceImageSequenceItems[outputIndex];
    if (!(sourceImageSequenceItem !== null && sourceImageSequenceItem !== void 0 && sourceImageSequenceItem.ReferencedSOPInstanceUID)) {
      throw new Error("Cannot resolve a source ReferencedSOPInstanceUID for labelmap SEG " + "frame ".concat(outputIndex + 1, ". Refusing to write a SEG with unreliable ") + "source image references.");
    }
    return generateSegmentation_objectSpread(generateSegmentation_objectSpread({}, getSourceFrame(image, metadata, true)), {}, {
      sourceImageSequenceItem
    });
  });
  const _getLabelmapDimension = getLabelmapDimensions(frames),
    dimensions = _getLabelmapDimension.dimensions,
    frameContents = _getLabelmapDimension.frameContents,
    orientations = _getLabelmapDimension.orientations,
    normals = _getLabelmapDimension.normals,
    frameOrientations = _getLabelmapDimension.frameOrientations;
  const dataset = segmentation.dataset;
  dataset.NumberOfFrames = numberOfFrames;
  dataset.Rows = rows;
  dataset.Columns = columns;
  dataset.SOPClassUID = LABELMAP_SEG_SOP_CLASS_UID;
  dataset.SegmentationType = 'LABELMAP';
  if (segmentSequence.length) {
    dataset.SegmentSequence = segmentSequence;
  }
  dataset.BitsAllocated = useUint16 ? '16' : '8';
  dataset.BitsStored = useUint16 ? '16' : '8';
  dataset.HighBit = useUint16 ? '15' : '7';
  dataset.PixelRepresentation = '0';
  delete dataset.MaximumFractionalValue;
  delete dataset.SegmentationFractionalType;
  dataset.SpecificCharacterSet = 'ISO_IR 192';
  dataset._vrMap || (dataset._vrMap = {});
  const transferSyntaxUid = resolveTransferSyntaxUid(options);
  const _encodeFramesToTransf = encodeFramesToTransferSyntax({
      transferSyntaxUID: transferSyntaxUid,
      buildFrame: outputIndex => buildExportFrame(validFrameIndices[outputIndex]),
      frameCount: validFrameIndices.length,
      bitsAllocated,
      columns
    }),
    pixelData = _encodeFramesToTransf.pixelData,
    pixelDataVR = _encodeFramesToTransf.pixelDataVR;
  applySegDatasetTransferSyntax(dataset, transferSyntaxUid, pixelData, pixelDataVR);
  dataset._meta || (dataset._meta = {});
  dataset._meta.MediaStorageSOPClassUID = {
    Value: [LABELMAP_SEG_SOP_CLASS_UID],
    vr: 'UI'
  };
  dataset.SourceImageSequence = frames.map(_ref7 => {
    let sourceImageSequenceItem = _ref7.sourceImageSequenceItem;
    return sourceImageSequenceItem;
  });
  const dimensionOrganizationUID = (_toArray$0$DimensionO = (_toArray$2 = toArray(dataset.DimensionOrganizationSequence)[0]) === null || _toArray$2 === void 0 ? void 0 : _toArray$2.DimensionOrganizationUID) !== null && _toArray$0$DimensionO !== void 0 ? _toArray$0$DimensionO : dist/* .DicomMetaDictionary.uid */.KT.uid();
  dataset.DimensionOrganizationSequence = {
    DimensionOrganizationUID: dimensionOrganizationUID
  };
  dataset.DimensionIndexSequence = dimensions.map(dimension => generateSegmentation_objectSpread({
    DimensionOrganizationUID: dimensionOrganizationUID
  }, dimension));
  normalizeSharedFunctionalGroupsSequence(dataset);
  delete dataset.SharedFunctionalGroupsSequence.PlanePositionSequence;
  const includeSliceSpacing = Boolean(options.includeSliceSpacing);
  const sliceSpacings = includeSliceSpacing || frames.some(_ref8 => {
    let sliceThickness = _ref8.sliceThickness;
    return sliceThickness === undefined;
  }) ? getSourceSliceSpacings(sourceImages, metadata, orientations, normals) : [];
  const perFramePixelMeasures = applyLabelmapPixelMeasures(dataset, frames, frameOrientations, sliceSpacings, includeSliceSpacing);
  dataset.PerFrameFunctionalGroupsSequence = [];
  applyPerFrameFunctionalGroups(dataset, frames.map((_ref9, index) => {
    let position = _ref9.position,
      sourceImageSequenceItem = _ref9.sourceImageSequenceItem;
    return {
      sourceImageSequenceItem,
      planePositionSequence: {
        ImagePositionPatient: position
      },
      pixelMeasuresSequence: perFramePixelMeasures === null || perFramePixelMeasures === void 0 ? void 0 : perFramePixelMeasures[index],
      frameContent: frameContents[index]
    };
  }));
  setPlaneOrientations(dataset, frames.map(_ref0 => {
    let orientation = _ref0.orientation;
    return orientation;
  }));
  const sopInstanceUIDs = new Set(frames.map(_ref1 => {
    let sourceImageSequenceItem = _ref1.sourceImageSequenceItem;
    return sourceImageSequenceItem.ReferencedSOPInstanceUID;
  }));
  const referencedSeriesSequence = dataset.ReferencedSeriesSequence;
  const referencedSeries = Array.isArray(referencedSeriesSequence) ? referencedSeriesSequence[0] : referencedSeriesSequence;
  if (referencedSeries !== null && referencedSeries !== void 0 && referencedSeries.ReferencedInstanceSequence && sopInstanceUIDs.size) {
    const referencedInstances = Array.isArray(referencedSeries.ReferencedInstanceSequence) ? referencedSeries.ReferencedInstanceSequence : [referencedSeries.ReferencedInstanceSequence];
    referencedSeries.ReferencedInstanceSequence = referencedInstances.filter(instance => (instance === null || instance === void 0 ? void 0 : instance.ReferencedSOPInstanceUID) && sopInstanceUIDs.has(instance.ReferencedSOPInstanceUID));
  }
  return segmentation;
}
function generateSegmentation_generateSegmentation(images, labelmaps, metadata) {
  let options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  const requestedSOPClassUID = (options === null || options === void 0 ? void 0 : options.sopClassUID) || BITMAP_SEG_SOP_CLASS_UID;
  const shouldExportBitmap = requestedSOPClassUID === BITMAP_SEG_SOP_CLASS_UID;
  if (shouldExportBitmap) {
    var _segmentationResult$d;
    const transferSyntaxUid = resolveTransferSyntaxUid(options);
    const segmentation = _createMultiframeSegmentationFromReferencedImages(images, metadata, options);
    const segmentationResult = fillSegmentation(segmentation, labelmaps, generateSegmentation_objectSpread(generateSegmentation_objectSpread({}, options), {}, {
      transferSyntaxUid: EXPLICIT_VR_LITTLE_ENDIAN_TRANSFER_SYNTAX_UID,
      skipTransferSyntaxMeta: true
    }), images, metadata);
    const _getBitmapFramesFromD = getBitmapFramesFromDataset(segmentationResult.dataset),
      frames = _getBitmapFramesFromD.frames,
      bitsAllocated = _getBitmapFramesFromD.bitsAllocated;
    const _encodeFramesToTransf2 = encodeFramesToTransferSyntax({
        transferSyntaxUID: transferSyntaxUid,
        frames,
        bitsAllocated,
        columns: Number(segmentationResult.dataset.Columns) || undefined
      }),
      pixelData = _encodeFramesToTransf2.pixelData,
      pixelDataVR = _encodeFramesToTransf2.pixelDataVR;
    applySegDatasetTransferSyntax(segmentationResult.dataset, transferSyntaxUid, pixelData, pixelDataVR);
    segmentationResult.dataset.SOPClassUID = BITMAP_SEG_SOP_CLASS_UID;
    (_segmentationResult$d = segmentationResult.dataset)._meta || (_segmentationResult$d._meta = {});
    segmentationResult.dataset._meta.MediaStorageSOPClassUID = {
      Value: [BITMAP_SEG_SOP_CLASS_UID],
      vr: 'UI'
    };
    const predecessorImageId = options === null || options === void 0 ? void 0 : options.predecessorImageId;
    if (predecessorImageId) {
      const predecessor = metadata.get(generateSegmentation_MetadataModules.PREDECESSOR_SEQUENCE, predecessorImageId);
      Object.assign(segmentationResult.dataset, predecessor);
    }
    return segmentationResult;
  }
  const nonEmptyFrameIndices = collectNonEmptyFrameIndices(toLabelmap3DArray(labelmaps));
  const filteredImages = resolveReferencedImagesForExport(images, nonEmptyFrameIndices);
  const segmentation = _createMultiframeSegmentationFromReferencedImages(filteredImages, metadata, options);
  const segmentationResult = fillLabelmapSegmentation(segmentation, labelmaps, metadata, filteredImages, options, images.every(image => image === null || image === void 0 ? void 0 : image.imageId) ? images : []);
  const predecessorImageId = options === null || options === void 0 ? void 0 : options.predecessorImageId;
  if (predecessorImageId) {
    const predecessor = metadata.get(generateSegmentation_MetadataModules.PREDECESSOR_SEQUENCE, predecessorImageId);
    Object.assign(segmentationResult.dataset, predecessor);
  }
  return segmentationResult;
}
function _createMultiframeSegmentationFromReferencedImages(images, metadata, options) {
  var _images$, _multiframe$SharedFun;
  if (!(images !== null && images !== void 0 && images.length) || !((_images$ = images[0]) !== null && _images$ !== void 0 && _images$.imageId)) {
    throw new Error('Cannot create SEG derivation: no referenced source images were resolved.');
  }
  const studyImageId = (options === null || options === void 0 ? void 0 : options.predecessorImageId) || images[0].imageId;
  const studyData = metadata.get(generateSegmentation_MetadataModules.STUDY_DATA, studyImageId);
  const datasets = images.map(image => {
    const imageId = image.imageId;
    const seriesData = metadata.get(generateSegmentation_MetadataModules.SERIES_DATA, imageId);
    const imageData = metadata.get(generateSegmentation_MetadataModules.IMAGE_DATA, imageId);
    return generateSegmentation_objectSpread(generateSegmentation_objectSpread(generateSegmentation_objectSpread(generateSegmentation_objectSpread({}, studyData), seriesData), imageData), {}, {
      NumberOfFrames: 1,
      PixelData: image.voxelManager.getScalarData(),
      BitsAllocated: 16,
      _vrMap: {
        PixelData: 'OW'
      },
      _meta: {}
    });
  });
  const isSingleNonMultiFrame = datasets.length === 1 && !(datasets[0].NumberOfFrames > 1);
  if (isSingleNonMultiFrame) {
    datasets.push(datasets[0]);
  }
  const normalizer = new SEGImageNormalizer(datasets);
  normalizer.normalize();
  const multiframe = normalizer.dataset;
  if (!multiframe) {
    throw new Error('Failed to normalize the multiframe dataset, the data is not multi-frame.');
  }
  normalizeSharedFunctionalGroupsSequence(multiframe);
  (_multiframe$SharedFun = multiframe.SharedFunctionalGroupsSequence).PixelMeasuresSequence || (_multiframe$SharedFun.PixelMeasuresSequence = {});
  multiframe.PerFrameFunctionalGroupsSequence || (multiframe.PerFrameFunctionalGroupsSequence = []);
  for (let index = 0; index < images.length; index++) {
    var _multiframe$PerFrameF, _index;
    (_multiframe$PerFrameF = multiframe.PerFrameFunctionalGroupsSequence)[_index = index] || (_multiframe$PerFrameF[_index] = {
      PlanePositionSequence: {},
      PlaneOrientationSequence: {}
    });
  }
  if (isSingleNonMultiFrame) {
    multiframe.PerFrameFunctionalGroupsSequence = [multiframe.PerFrameFunctionalGroupsSequence[0]];
    multiframe.NumberOfFrames = 1;
  }
  return new generateSegmentation_SegmentationDerivation([multiframe], generateSegmentation_objectSpread(generateSegmentation_objectSpread({}, options), getWriterHeader(options)));
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/generateLabelMaps2DFrom3D.js
function generateLabelMaps2DFrom3D(labelmap3D) {
  const scalarData = labelmap3D.scalarData,
    dimensions = labelmap3D.dimensions;
  const labelmaps2D = [];
  const segmentsOnLabelmap3D = new Set();
  for (let z = 0; z < dimensions[2]; z++) {
    const pixelData = scalarData.slice(z * dimensions[0] * dimensions[1], (z + 1) * dimensions[0] * dimensions[1]);
    const segmentsOnLabelmap = [];
    for (let i = 0; i < pixelData.length; i++) {
      const segment = pixelData[i];
      if (!segmentsOnLabelmap.includes(segment) && segment !== 0) {
        segmentsOnLabelmap.push(segment);
      }
    }
    const labelmap2D = {
      segmentsOnLabelmap,
      pixelData,
      rows: dimensions[1],
      columns: dimensions[0]
    };
    if (segmentsOnLabelmap.length === 0) {
      continue;
    }
    segmentsOnLabelmap.forEach(segmentIndex => {
      segmentsOnLabelmap3D.add(segmentIndex);
    });
    labelmaps2D[dimensions[2] - 1 - z] = labelmap2D;
  }
  labelmap3D.segmentsOnLabelmap = Array.from(segmentsOnLabelmap3D);
  labelmap3D.labelmaps2D = labelmaps2D;
  return labelmap3D;
}



// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var tools_dist_esm = __webpack_require__(17819);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/compactMergeSegData.js
const checkHasOverlapping = _ref => {
  let largerArray = _ref.largerArray,
    currentTestedArray = _ref.currentTestedArray,
    newArray = _ref.newArray;
  return largerArray.some((_, currentImageIndex) => {
    const originalImagePixelData = currentTestedArray[currentImageIndex];
    const newImagePixelData = newArray[currentImageIndex];
    if (!originalImagePixelData || !newImagePixelData) {
      return false;
    }
    return originalImagePixelData.some((originalPixel, currentPixelIndex) => {
      const newPixel = newImagePixelData[currentPixelIndex];
      return originalPixel && newPixel;
    });
  });
};
const compactMergeSegmentDataWithoutInformationLoss = _ref2 => {
  let arrayOfSegmentData = _ref2.arrayOfSegmentData,
    newSegmentData = _ref2.newSegmentData;
  if (arrayOfSegmentData.length === 0) {
    arrayOfSegmentData.push(newSegmentData);
    return;
  }
  for (let currentTestedIndex = 0; currentTestedIndex < arrayOfSegmentData.length; currentTestedIndex++) {
    const currentTestedArray = arrayOfSegmentData[currentTestedIndex];
    const originalArrayIsLarger = currentTestedArray.length > newSegmentData.length;
    const largerArray = originalArrayIsLarger ? currentTestedArray : newSegmentData;
    const hasOverlapping = checkHasOverlapping({
      currentTestedArray,
      largerArray,
      newArray: newSegmentData
    });
    if (hasOverlapping) {
      continue;
    }
    const mergeLength = Math.max(currentTestedArray.length, newSegmentData.length);
    for (let currentImageIndex = 0; currentImageIndex < mergeLength; currentImageIndex++) {
      const originalImagePixelData = currentTestedArray[currentImageIndex];
      const newImagePixelData = newSegmentData[currentImageIndex];
      if (!newImagePixelData) {
        continue;
      }
      if (!originalImagePixelData) {
        currentTestedArray[currentImageIndex] = newImagePixelData;
        continue;
      }
      const mergedPixelData = originalImagePixelData.map((originalPixel, currentPixelIndex) => {
        const newPixel = newImagePixelData[currentPixelIndex];
        return originalPixel || newPixel;
      });
      currentTestedArray[currentImageIndex] = mergedPixelData;
    }
    return;
  }
  arrayOfSegmentData.push(newSegmentData);
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/labelmapImagesFromBuffer.js















function labelmapImagesFromBuffer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function labelmapImagesFromBuffer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? labelmapImagesFromBuffer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : labelmapImagesFromBuffer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const labelmapImagesFromBuffer_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.Segmentation.labelmapImagesFromBuffer');
const labelmapImagesFromBuffer_Normalizer = dcmjs_es/* .normalizers.Normalizer */.z8.Normalizer;
const labelmapImagesFromBuffer_LABELMAP_SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.7';
const BUFFER_SEG_IMAGE_ID = 'cornerstone-adapters-buffer-seg:0';
function stripFrameQualifiersFromImageId(imageId) {
  if (!imageId) {
    return imageId;
  }
  if (imageId.includes('/frames/')) {
    return imageId.replace(/\/frames\/\d+.*$/, '');
  }
  return imageId.split('&frame=')[0].split('?frame=')[0];
}
function prepareSegMultiframeMetadata(multiframe) {
  normalizeSharedFunctionalGroupsSequence(multiframe);
  const perFrame = multiframe.PerFrameFunctionalGroupsSequence;
  if (perFrame && !Array.isArray(perFrame)) {
    multiframe.PerFrameFunctionalGroupsSequence = [perFrame];
  }
  const coerceIop = group => {
    const seq = group === null || group === void 0 ? void 0 : group.PlaneOrientationSequence;
    if (seq && Array.isArray(seq.ImageOrientationPatient)) {
      seq.ImageOrientationPatient = seq.ImageOrientationPatient.map(Number);
    }
  };
  coerceIop(multiframe.SharedFunctionalGroupsSequence);
  const perFrameGroups = multiframe.PerFrameFunctionalGroupsSequence;
  if (Array.isArray(perFrameGroups)) {
    perFrameGroups.forEach(coerceIop);
  }
}
function getFrameNumberFromImageId(imageId) {
  const frameQueryMatch = imageId.match(/(?:&|\?)frame=(\d+)/);
  if (frameQueryMatch) {
    return Number(frameQueryMatch[1]);
  }
  const wadorsFrameMatch = imageId.match(/\/frames\/(\d+)/);
  if (wadorsFrameMatch) {
    return Number(wadorsFrameMatch[1]);
  }
  return undefined;
}
function isPseudoBinaryFractional(pixelData, maximumFractionalValue) {
  const max = Number(maximumFractionalValue);
  if (!Number.isFinite(max)) {
    return false;
  }
  for (let i = 0; i < pixelData.length; i++) {
    const value = pixelData[i];
    if (value !== 0 && value !== max) {
      return false;
    }
  }
  return true;
}
function isPseudoBinaryFractionalFromChunks(chunks, maximumFractionalValue) {
  for (const chunk of chunks) {
    if (!isPseudoBinaryFractional(chunk, maximumFractionalValue)) {
      return false;
    }
  }
  return true;
}
function resolveStackImageId(imageId, referencedImageIds, metadataProvider) {
  if (!imageId) {
    return undefined;
  }
  if (referencedImageIds.includes(imageId)) {
    return imageId;
  }
  const strippedTarget = stripFrameQualifiersFromImageId(imageId);
  const targetFrame = getFrameNumberFromImageId(imageId);
  for (const refId of referencedImageIds) {
    var _getFrameNumberFromIm;
    if (stripFrameQualifiersFromImageId(refId) !== strippedTarget) {
      continue;
    }
    if (targetFrame === undefined) {
      return refId;
    }
    const refFrame = (_getFrameNumberFromIm = getFrameNumberFromImageId(refId)) !== null && _getFrameNumberFromIm !== void 0 ? _getFrameNumberFromIm : 1;
    if (refFrame === targetFrame) {
      return refId;
    }
  }
  if (metadataProvider !== null && metadataProvider !== void 0 && metadataProvider.get) {
    const _ref = metadataProvider.get('generalImageModule', imageId) || {},
      sopInstanceUID = _ref.sopInstanceUID;
    if (sopInstanceUID) {
      for (const refId of referencedImageIds) {
        var _metadataProvider$get, _getFrameNumberFromIm2;
        const refSop = (_metadataProvider$get = metadataProvider.get('generalImageModule', refId)) === null || _metadataProvider$get === void 0 ? void 0 : _metadataProvider$get.sopInstanceUID;
        if (refSop !== sopInstanceUID) {
          continue;
        }
        if (targetFrame === undefined) {
          return refId;
        }
        const refFrame = (_getFrameNumberFromIm2 = getFrameNumberFromImageId(refId)) !== null && _getFrameNumberFromIm2 !== void 0 ? _getFrameNumberFromIm2 : 1;
        if (refFrame === targetFrame) {
          return refId;
        }
      }
    }
  }
  return undefined;
}
function ensureImageIdMapsEntry(imageId, referencedImageIds, imageIdMaps, metadataProvider) {
  const stackImageId = resolveStackImageId(imageId, referencedImageIds, metadataProvider);
  if (!stackImageId) {
    return undefined;
  }
  if (imageIdMaps.indices[stackImageId] === undefined) {
    const index = referencedImageIds.indexOf(stackImageId);
    if (index === -1) {
      return undefined;
    }
    imageIdMaps.indices[stackImageId] = index;
    imageIdMaps.metadata[stackImageId] = imageIdMaps.metadata[stackImageId] || metadataProvider.get('instance', stackImageId);
  }
  return stackImageId;
}
function chunkPixelData(pixelData) {
  let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const _options$maxBytesPerC = options.maxBytesPerChunk,
    maxBytesPerChunk = _options$maxBytesPerC === void 0 ? Number.POSITIVE_INFINITY : _options$maxBytesPerC;
  if (pixelData.length <= maxBytesPerChunk) {
    return [pixelData];
  }
  const chunks = [];
  for (let offset = 0; offset < pixelData.length; offset += maxBytesPerChunk) {
    chunks.push(pixelData.subarray(offset, offset + maxBytesPerChunk));
  }
  return chunks;
}
function normalizeDecodedPixelData(pixelData) {
  if (Array.isArray(pixelData)) {
    if (pixelData.length === 1) {
      return normalizeDecodedPixelData(pixelData[0]);
    }
    const hasUint16Frame = pixelData.some(frame => frame instanceof Uint16Array);
    if (hasUint16Frame) {
      const normalizedFrames = pixelData.map(frame => frame instanceof Uint16Array ? frame : new Uint16Array(frame));
      const totalLength = normalizedFrames.reduce((acc, frame) => acc + frame.length, 0);
      const combined = new Uint16Array(totalLength);
      let offset = 0;
      for (const frame of normalizedFrames) {
        combined.set(frame, offset);
        offset += frame.length;
      }
      return combined;
    }
    const normalizedFrames = pixelData.map(frame => frame instanceof Uint8Array ? frame : new Uint8Array(frame));
    const totalLength = normalizedFrames.reduce((acc, frame) => acc + frame.length, 0);
    const combined = new Uint8Array(totalLength);
    let offset = 0;
    for (const frame of normalizedFrames) {
      combined.set(frame, offset);
      offset += frame.length;
    }
    return combined;
  }
  if (pixelData instanceof Uint8Array || pixelData instanceof Uint16Array) {
    return pixelData;
  }
  return new Uint8Array(pixelData);
}
function getExpectedVoxelCount(multiframe) {
  var _multiframe$PerFrameF;
  const numberOfFrames = Number(multiframe.NumberOfFrames) || ((_multiframe$PerFrameF = multiframe.PerFrameFunctionalGroupsSequence) === null || _multiframe$PerFrameF === void 0 ? void 0 : _multiframe$PerFrameF.length) || 1;
  return multiframe.Rows * multiframe.Columns * numberOfFrames;
}
const DEFAULT_SEG_FRAME_DECODE_CONCURRENCY = 16;
async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let nextIndex = 0;
  const worker = async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await fn(items[index], index);
    }
  };
  const poolSize = Math.max(1, Math.min(limit, items.length));
  await Promise.all(Array.from({
    length: poolSize
  }, worker));
  return results;
}
function getSegNumberOfFrames(multiframe) {
  const fromTag = Number(multiframe.NumberOfFrames);
  if (fromTag > 0) {
    return fromTag;
  }
  const perFrame = multiframe.PerFrameFunctionalGroupsSequence;
  if (Array.isArray(perFrame) && perFrame.length > 0) {
    return perFrame.length;
  }
  return 1;
}
function expandWadorsFrameImageIds(segImageId, numberOfFrames) {
  const frameMatch = segImageId.match(/(.*\/frames\/)(\d+)(.*)$/);
  if (!frameMatch || numberOfFrames <= 1) {
    return [segImageId];
  }
  const prefix = frameMatch[1];
  const suffix = frameMatch[3] || '';
  const frameImageIds = [];
  for (let frameNumber = 1; frameNumber <= numberOfFrames; frameNumber++) {
    frameImageIds.push("".concat(prefix).concat(frameNumber).concat(suffix));
  }
  return frameImageIds;
}
const WADO_URI_FRAME_SCHEME = /^(wadouri:|dicomfile:)/;
function expandWadoUriFrameImageIds(segImageId, numberOfFrames) {
  if (numberOfFrames <= 1 || !WADO_URI_FRAME_SCHEME.test(segImageId)) {
    return [segImageId];
  }
  const base = segImageId.split('&frame=')[0].split('?frame=')[0];
  const separator = base.includes('?') ? '&' : '?';
  const frameImageIds = [];
  for (let frameNumber = 1; frameNumber <= numberOfFrames; frameNumber++) {
    frameImageIds.push("".concat(base).concat(separator, "frame=").concat(frameNumber));
  }
  return frameImageIds;
}
function resolveFrameImageIds(_ref2) {
  let segImageId = _ref2.segImageId,
    numberOfFrames = _ref2.numberOfFrames,
    frameImageIds = _ref2.frameImageIds,
    getFrameImageId = _ref2.getFrameImageId;
  if (frameImageIds !== null && frameImageIds !== void 0 && frameImageIds.length) {
    return frameImageIds;
  }
  if (getFrameImageId) {
    return Array.from({
      length: numberOfFrames
    }, (_, index) => getFrameImageId(segImageId, index + 1));
  }
  const wadorsFrameIds = expandWadorsFrameImageIds(segImageId, numberOfFrames);
  if (wadorsFrameIds.length > 1) {
    return wadorsFrameIds;
  }
  const wadoUriFrameIds = expandWadoUriFrameImageIds(segImageId, numberOfFrames);
  if (wadoUriFrameIds.length > 1) {
    return wadoUriFrameIds;
  }
  if (numberOfFrames > 1) {
    throw new Error("Cannot derive per-frame imageIds for multiframe SEG \"".concat(segImageId, "\" ") + "(".concat(numberOfFrames, " frames): its imageId scheme is not WADO-RS ") + "(\".../frames/N\") or WADO-URI (\"?frame=N\"/\"&frame=N\"). Supply " + "options.frameImageIds or options.getFrameImageId for this data source.");
  }
  return [segImageId];
}
function unpackFramePixelDataIfNeeded(framePixelData, multiframe, sliceLength) {
  const bitsStored = Number(multiframe.BitsStored);
  if (bitsStored === 1 && framePixelData.length < sliceLength) {
    const packed = framePixelData instanceof Uint8Array ? framePixelData : new Uint8Array(framePixelData);
    return unpackBinaryFrameFromPacked(packed, sliceLength);
  }
  return framePixelData;
}
function ensureInstanceOnMetadataProvider(metadataProvider, segImageId, multiframe) {
  if (metadataProvider.get('instance', segImageId)) {
    return;
  }
  if (metadataProvider.addCustomMetadata) {
    metadataProvider.addCustomMetadata(segImageId, 'instance', multiframe);
    return;
  }
  if (metadataProvider.add) {
    metadataProvider.add(segImageId, 'instance', multiframe);
  }
}
async function defaultDecodeFrameImageData(frameImageId, _frameNumber) {
  var _segImage$getPixelDat;
  const segImage = await esm.imageLoader.loadImage(frameImageId);
  return segImage === null || segImage === void 0 || (_segImage$getPixelDat = segImage.getPixelData) === null || _segImage$getPixelDat === void 0 ? void 0 : _segImage$getPixelDat.call(segImage);
}
async function decodeSegPixelDataFromFrameIds(_ref3) {
  let segImageId = _ref3.segImageId,
    multiframe = _ref3.multiframe,
    frameImageIds = _ref3.frameImageIds,
    getFrameImageId = _ref3.getFrameImageId,
    _ref3$decodeImageData = _ref3.decodeImageData,
    decodeImageData = _ref3$decodeImageData === void 0 ? defaultDecodeFrameImageData : _ref3$decodeImageData,
    _ref3$concurrency = _ref3.concurrency,
    concurrency = _ref3$concurrency === void 0 ? DEFAULT_SEG_FRAME_DECODE_CONCURRENCY : _ref3$concurrency;
  const rows = Number(multiframe.Rows);
  const columns = Number(multiframe.Columns);
  const sliceLength = rows * columns;
  const numberOfFrames = getSegNumberOfFrames(multiframe);
  const expectedVoxelCount = getExpectedVoxelCount(multiframe);
  const resolvedFrameImageIds = resolveFrameImageIds({
    segImageId,
    numberOfFrames,
    frameImageIds,
    getFrameImageId
  });
  if (numberOfFrames <= 1) {
    const frameImageId = resolvedFrameImageIds[0] || segImageId;
    const framePixelData = await decodeImageData(frameImageId, 1);
    if (!framePixelData) {
      throw new Error("No decoded pixel data found for SEG imageId: ".concat(frameImageId));
    }
    const normalized = normalizeDecodedPixelData(framePixelData);
    const decodedPixelData = unpackFramePixelDataIfNeeded(normalized, multiframe, sliceLength);
    return {
      pixelDataChunks: [decodedPixelData],
      expectedVoxelCount
    };
  }
  const perFramePixelData = await mapWithConcurrency(resolvedFrameImageIds.slice(0, numberOfFrames), concurrency, async (frameImageId, frameIndex) => {
    const frameNumber = frameIndex + 1;
    if (!frameImageId) {
      throw new Error("Missing SEG frame imageId at frame ".concat(frameNumber, " (expected ").concat(numberOfFrames, " frame imageIds)"));
    }
    const framePixelData = await decodeImageData(frameImageId, frameNumber);
    if (!framePixelData) {
      throw new Error("No decoded pixel data found for SEG frame imageId: ".concat(frameImageId));
    }
    let normalizedFrame = normalizeDecodedPixelData(framePixelData);
    normalizedFrame = unpackFramePixelDataIfNeeded(normalizedFrame, multiframe, sliceLength);
    return normalizedFrame.subarray(0, sliceLength);
  });
  return {
    pixelDataChunks: perFramePixelData,
    expectedVoxelCount
  };
}
const updateSegmentsOnFrame = _ref4 => {
  let segmentsOnFrame = _ref4.segmentsOnFrame,
    imageIdIndex = _ref4.imageIdIndex,
    segmentIndex = _ref4.segmentIndex;
  if (!segmentsOnFrame[imageIdIndex]) {
    segmentsOnFrame[imageIdIndex] = [];
  }
  segmentsOnFrame[imageIdIndex].push(segmentIndex);
};
const updateSegmentsPixelIndices = _ref5 => {
  let segmentsPixelIndices = _ref5.segmentsPixelIndices,
    segmentIndex = _ref5.segmentIndex,
    imageIdIndex = _ref5.imageIdIndex,
    indexCache = _ref5.indexCache;
  if (!segmentsPixelIndices.has(segmentIndex)) {
    segmentsPixelIndices.set(segmentIndex, {});
  }
  const segmentIndexObject = segmentsPixelIndices.get(segmentIndex);
  segmentIndexObject[imageIdIndex] = indexCache;
  segmentsPixelIndices.set(segmentIndex, segmentIndexObject);
};
async function createLabelmapsFromSegImageIds(referencedImageIds, segImageId, metadataProvider, options) {
  var _imagePlaneModule$row, _imagePlaneModule$col;
  const _ref6 = options !== null && options !== void 0 ? options : {},
    _ref6$tolerance = _ref6.tolerance,
    tolerance = _ref6$tolerance === void 0 ? 1e-3 : _ref6$tolerance,
    _ref6$TypedArrayConst = _ref6.TypedArrayConstructor,
    TypedArrayConstructor = _ref6$TypedArrayConst === void 0 ? Uint8Array : _ref6$TypedArrayConst,
    maxBytesPerChunk = _ref6.maxBytesPerChunk,
    _ref6$parserType = _ref6.parserType,
    parserType = _ref6$parserType === void 0 ? 'bitmap' : _ref6$parserType,
    frameImageIds = _ref6.frameImageIds,
    getFrameImageId = _ref6.getFrameImageId,
    _ref6$decodeImageData = _ref6.decodeImageData,
    decodeImageData = _ref6$decodeImageData === void 0 ? defaultDecodeFrameImageData : _ref6$decodeImageData,
    _ref6$concurrency = _ref6.concurrency,
    concurrency = _ref6$concurrency === void 0 ? DEFAULT_SEG_FRAME_DECODE_CONCURRENCY : _ref6$concurrency,
    _ref6$multiframe = _ref6.multiframe,
    providedMultiframe = _ref6$multiframe === void 0 ? undefined : _ref6$multiframe;
  let multiframe = providedMultiframe;
  if (!multiframe) {
    var _instanceMeta$dataset;
    const instanceMeta = metadataProvider.get('instance', segImageId);
    if (!instanceMeta) {
      throw new Error("No instance metadata found for SEG imageId: ".concat(segImageId, ". Ensure the SEG instance is registered in the metadata provider (e.g. after loading the image)."));
    }
    multiframe = (_instanceMeta$dataset = instanceMeta.dataset) !== null && _instanceMeta$dataset !== void 0 ? _instanceMeta$dataset : instanceMeta;
  }
  prepareSegMultiframeMetadata(multiframe);
  const imagePlaneModule = metadataProvider.get('imagePlaneModule', referencedImageIds[0]);
  const generalSeriesModule = metadataProvider.get('generalSeriesModule', referencedImageIds[0]);
  const SeriesInstanceUID = generalSeriesModule.seriesInstanceUID;
  if (!imagePlaneModule) {
    labelmapImagesFromBuffer_cs3dLogger.warn('Insufficient metadata, imagePlaneModule missing.');
  }
  const _ref7 = imagePlaneModule !== null && imagePlaneModule !== void 0 ? imagePlaneModule : {},
    rowCosines = _ref7.rowCosines,
    columnCosines = _ref7.columnCosines;
  const ImageOrientationPatient = !rowCosines ? [1, 0, 0, 0, 1, 0] : Array.isArray(rowCosines) ? [...rowCosines, ...columnCosines] : [rowCosines.x, rowCosines.y, rowCosines.z, columnCosines.x, columnCosines.y, columnCosines.z];
  const validOrientations = getValidOrientations(ImageOrientationPatient);
  const segMetadata = getSegmentMetadata(multiframe, SeriesInstanceUID);
  const _await$decodeSegPixel = await decodeSegPixelDataFromFrameIds({
      segImageId,
      multiframe,
      frameImageIds,
      getFrameImageId,
      decodeImageData,
      concurrency
    }),
    pixelDataChunks = _await$decodeSegPixel.pixelDataChunks,
    expectedVoxelCount = _await$decodeSegPixel.expectedVoxelCount;
  const sliceLength = multiframe.Rows * multiframe.Columns;
  let resolvedPixelDataChunks = pixelDataChunks;
  if (Number(multiframe.BitsStored) === 1 && pixelDataChunks.length === 1 && pixelDataChunks[0].length < expectedVoxelCount) {
    const packed = pixelDataChunks[0];
    const unpacked = unpackBinaryFrameFromPacked(packed instanceof Uint8Array ? packed : new Uint8Array(packed), sliceLength);
    resolvedPixelDataChunks = chunkPixelData(unpacked, {
      maxBytesPerChunk
    });
  }
  const totalSamples = resolvedPixelDataChunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const decodedFrameCount = Math.max(1, Math.floor(totalSamples / sliceLength));
  if (multiframe.SegmentationType === 'FRACTIONAL' && !isPseudoBinaryFractionalFromChunks(resolvedPixelDataChunks, multiframe.MaximumFractionalValue)) {
    throw new Error('Fractional segmentations are not yet supported');
  }
  let finalPixelDataChunks = resolvedPixelDataChunks;
  if (maxBytesPerChunk && maxBytesPerChunk < Number.POSITIVE_INFINITY) {
    finalPixelDataChunks = resolvedPixelDataChunks.flatMap(chunk => chunkPixelData(chunk, {
      maxBytesPerChunk
    }));
  }
  const orientation = checkOrientation(multiframe, validOrientations, [(_imagePlaneModule$row = imagePlaneModule === null || imagePlaneModule === void 0 ? void 0 : imagePlaneModule.rows) !== null && _imagePlaneModule$row !== void 0 ? _imagePlaneModule$row : multiframe.Rows, (_imagePlaneModule$col = imagePlaneModule === null || imagePlaneModule === void 0 ? void 0 : imagePlaneModule.columns) !== null && _imagePlaneModule$col !== void 0 ? _imagePlaneModule$col : multiframe.Columns, referencedImageIds.length], tolerance);
  const sopUIDImageIdIndexMap = buildSopUIDImageIdIndexMap(referencedImageIds, metadataProvider);
  let insertFunction;
  switch (orientation) {
    case 'Planar':
      insertFunction = labelmapImagesFromBuffer_insertPixelDataPlanar;
      break;
    case 'Perpendicular':
      throw new Error('Segmentations orthogonal to the acquisition plane of the source data are not yet supported.');
    case 'Oblique':
      throw new Error('Segmentations oblique to the acquisition plane of the source data are not yet supported.');
  }
  const segmentsOnFrame = [];
  const imageIdMaps = {
    indices: {},
    metadata: {}
  };
  const labelMapImages = [];
  for (let i = 0; i < referencedImageIds.length; i++) {
    const referenceImageId = referencedImageIds[i];
    imageIdMaps.indices[referenceImageId] = i;
    imageIdMaps.metadata[referenceImageId] = metadataProvider.get('instance', referenceImageId);
    const labelMapImage = esm.imageLoader.createAndCacheDerivedLabelmapImage(referenceImageId);
    labelMapImages.push(labelMapImage);
  }
  const segmentsPixelIndices = new Map();
  const _await$insertFunction = await insertFunction({
      segmentsOnFrame,
      labelMapImages,
      pixelDataChunks: finalPixelDataChunks,
      multiframe,
      referencedImageIds,
      validOrientations,
      metadataProvider,
      tolerance,
      segmentsPixelIndices,
      sopUIDImageIdIndexMap,
      imageIdMaps,
      TypedArrayConstructor,
      parserType,
      decodedFrameCount
    }),
    hasOverlappingSegments = _await$insertFunction.hasOverlappingSegments,
    arrayOfLabelMapImages = _await$insertFunction.arrayOfLabelMapImages;
  const centroidXYZ = new Map();
  segmentsPixelIndices.forEach((imageIdIndexBufferIndex, segmentIndex) => {
    const centroids = calculateCentroid(imageIdIndexBufferIndex, multiframe, metadataProvider, referencedImageIds);
    centroidXYZ.set(segmentIndex, centroids);
  });
  return {
    labelMapImages: arrayOfLabelMapImages,
    segMetadata,
    segmentsOnFrame,
    centroids: centroidXYZ,
    overlappingSegments: hasOverlappingSegments
  };
}
const throttledTriggerLoadProgressEvent = tools_dist_esm.utilities.throttle(percentComplete => {
  (0,esm.triggerEvent)(esm.eventTarget, Events_Events.SEGMENTATION_LOAD_PROGRESS, {
    percentComplete
  });
}, 200);
function labelmapImagesFromBuffer_insertPixelDataPlanar(_ref8) {
  let segmentsOnFrame = _ref8.segmentsOnFrame,
    labelMapImages = _ref8.labelMapImages,
    pixelDataChunks = _ref8.pixelDataChunks,
    multiframe = _ref8.multiframe,
    referencedImageIds = _ref8.referencedImageIds,
    validOrientations = _ref8.validOrientations,
    metadataProvider = _ref8.metadataProvider,
    tolerance = _ref8.tolerance,
    segmentsPixelIndices = _ref8.segmentsPixelIndices,
    sopUIDImageIdIndexMap = _ref8.sopUIDImageIdIndexMap,
    imageIdMaps = _ref8.imageIdMaps,
    parserType = _ref8.parserType,
    decodedFrameCount = _ref8.decodedFrameCount;
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = Columns * Rows;
  const metadataFrameCount = Number(multiframe.NumberOfFrames) || PerFrameFunctionalGroupsSequence.length;
  const groupsLenFromMetadata = PerFrameFunctionalGroupsSequence.length || metadataFrameCount;
  const groupsLen = typeof decodedFrameCount === 'number' ? Math.min(groupsLenFromMetadata, decodedFrameCount) : groupsLenFromMetadata;
  let overlapping = false;
  return new Promise(resolve => {
    const percentImagesPerChunk = 0.1;
    const imagesPerChunk = Math.ceil(groupsLen * percentImagesPerChunk);
    const processChunk = firstIndex => {
      for (let i = firstIndex; i < firstIndex + imagesPerChunk && i < groupsLen; i++) {
        var _PerFrameFunctionalGr;
        const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[i];
        const ImageOrientationPatientI = sharedImageOrientationPatient || (PerFrameFunctionalGroups === null || PerFrameFunctionalGroups === void 0 || (_PerFrameFunctionalGr = PerFrameFunctionalGroups.PlaneOrientationSequence) === null || _PerFrameFunctionalGr === void 0 ? void 0 : _PerFrameFunctionalGr.ImageOrientationPatient) || validOrientations[0];
        const view = readFromUnpackedChunks(pixelDataChunks, i * sliceLength, sliceLength);
        const pixelDataI2D = ndarray(view, [Rows, Columns]);
        const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
        if (!alignedPixelDataI) {
          throw new Error('Individual SEG frames are out of plane with respect to the first SEG frame. ' + 'This is not yet supported. Aborting segmentation loading.');
        }
        const segmentIndex = getSegmentIndex(multiframe, i);
        if (segmentIndex === undefined) {
          throw new Error('Could not retrieve the segment index. Aborting segmentation loading.');
        }
        if (!segmentsPixelIndices.has(segmentIndex)) {
          segmentsPixelIndices.set(segmentIndex, {});
        }
        let imageId = findReferenceSourceImageId(multiframe, i, referencedImageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
        if (!imageId) {
          labelmapImagesFromBuffer_cs3dLogger.warn("Image not present in stack, can't import frame : " + i + '.');
          continue;
        }
        const stackImageId = ensureImageIdMapsEntry(imageId, referencedImageIds, imageIdMaps, metadataProvider);
        if (!stackImageId) {
          labelmapImagesFromBuffer_cs3dLogger.warn("Image not present in stack, can't import frame : ".concat(i, "."));
          continue;
        }
        const sourceImageMetadata = imageIdMaps.metadata[stackImageId];
        if (!sourceImageMetadata) {
          labelmapImagesFromBuffer_cs3dLogger.warn("No instance metadata for referenced image at frame : ".concat(i, "."));
          continue;
        }
        if (alignedPixelDataI.shape[0] !== sourceImageMetadata.Rows || alignedPixelDataI.shape[1] !== sourceImageMetadata.Columns) {
          throw new Error('Individual SEG frames have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported. ' + 'Aborting segmentation loading. ');
        }
        const imageIdIndex = imageIdMaps.indices[stackImageId];
        const labelmapImage = labelMapImages[imageIdIndex];
        const imageVoxelManager = labelmapImage.voxelManager;
        const labelmap2DView = imageVoxelManager ? imageVoxelManager.getWritableScalarData() : labelmapImage.getPixelData();
        const data = alignedPixelDataI.data;
        const indexCache = [];
        for (let k = 0, len = alignedPixelDataI.data.length; k < len; ++k) {
          if (data[k]) {
            for (let x = k; x < len; ++x) {
              if (data[x]) {
                if (!overlapping && (labelmap2DView ? labelmap2DView[x] : imageVoxelManager.getAtIndex(x)) !== 0) {
                  overlapping = true;
                  return resolve(labelmapImagesFromBuffer_insertOverlappingPixelDataPlanar({
                    segmentsOnFrame,
                    labelMapImages,
                    pixelDataChunks,
                    multiframe,
                    referencedImageIds,
                    validOrientations,
                    metadataProvider,
                    tolerance,
                    segmentsPixelIndices,
                    sopUIDImageIdIndexMap,
                    imageIdMaps
                  }));
                }
                if (imageVoxelManager) {
                  imageVoxelManager.setAtIndex(x, segmentIndex);
                } else {
                  labelmap2DView[x] = segmentIndex;
                }
                indexCache.push(x);
              }
            }
            if (!segmentsOnFrame[imageIdIndex]) {
              segmentsOnFrame[imageIdIndex] = [];
            }
            segmentsOnFrame[imageIdIndex].push(segmentIndex);
            break;
          }
        }
        const segmentIndexObject = segmentsPixelIndices.get(segmentIndex);
        segmentIndexObject[imageIdIndex] = indexCache;
        segmentsPixelIndices.set(segmentIndex, segmentIndexObject);
      }
      const percentComplete = Math.round(firstIndex / groupsLen * 100);
      throttledTriggerLoadProgressEvent(percentComplete);
      if (firstIndex < groupsLen) {
        setTimeout(() => processChunk(firstIndex + imagesPerChunk), 0);
      } else {
        resolve({
          hasOverlappingSegments: false,
          arrayOfLabelMapImages: [labelMapImages]
        });
      }
    };
    const processLabelmapChunk = firstIndex => {
      var _multiframe$SharedFun;
      const pfSeq = multiframe.PerFrameFunctionalGroupsSequence;
      const sharedPlaneOrientation = (_multiframe$SharedFun = multiframe.SharedFunctionalGroupsSequence.PlaneOrientationSequence) === null || _multiframe$SharedFun === void 0 ? void 0 : _multiframe$SharedFun.ImageOrientationPatient;
      for (let i = firstIndex; i < firstIndex + imagesPerChunk && i < groupsLen; i++) {
        var _PerFrameFunctionalGr2;
        const PerFrameFunctionalGroups = pfSeq[i];
        const ImageOrientationPatientI = sharedPlaneOrientation || (PerFrameFunctionalGroups === null || PerFrameFunctionalGroups === void 0 || (_PerFrameFunctionalGr2 = PerFrameFunctionalGroups.PlaneOrientationSequence) === null || _PerFrameFunctionalGr2 === void 0 ? void 0 : _PerFrameFunctionalGr2.ImageOrientationPatient) || validOrientations[0];
        const view = readFromUnpackedChunks(pixelDataChunks, i * sliceLength, sliceLength);
        const pixelDataI2D = ndarray(view, [Rows, Columns]);
        const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
        if (!alignedPixelDataI) {
          throw new Error('Individual Labelmap SEG frames are out of plane with respect to the first SEG frame. ' + 'This is not yet supported. Aborting segmentation loading.');
        }
        let imageId = findReferenceSourceImageId(multiframe, i, referencedImageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap);
        if (!imageId) {
          labelmapImagesFromBuffer_cs3dLogger.warn("Image not present in stack, can't import frame : ".concat(i, "."));
          continue;
        }
        const stackImageId = ensureImageIdMapsEntry(imageId, referencedImageIds, imageIdMaps, metadataProvider);
        if (!stackImageId) {
          labelmapImagesFromBuffer_cs3dLogger.warn("Image not present in stack, can't import frame : ".concat(i, "."));
          continue;
        }
        const sourceImageMetadata = imageIdMaps.metadata[stackImageId];
        if (!sourceImageMetadata) {
          labelmapImagesFromBuffer_cs3dLogger.warn("No instance metadata for referenced image at frame : ".concat(i, "."));
          continue;
        }
        if (alignedPixelDataI.shape[0] !== sourceImageMetadata.Rows || alignedPixelDataI.shape[1] !== sourceImageMetadata.Columns) {
          throw new Error('Individual Labelmap SEG frames have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported. ' + 'Aborting segmentation loading. ');
        }
        const imageIdIndex = imageIdMaps.indices[stackImageId];
        const labelmapImage = labelMapImages[imageIdIndex];
        const imageVoxelManager = labelmapImage.voxelManager;
        const labelmap2DView = imageVoxelManager ? undefined : labelmapImage.getPixelData();
        const data = alignedPixelDataI.data;
        let segmentsOnFrameArr = segmentsOnFrame[imageIdIndex];
        if (!segmentsOnFrameArr) {
          segmentsOnFrameArr = [];
          segmentsOnFrame[imageIdIndex] = segmentsOnFrameArr;
        }
        const segSet = new Set(segmentsOnFrameArr);
        for (let k = 0, len = data.length; k < len; ++k) {
          const segIdx = data[k];
          if (segIdx !== 0) {
            if (imageVoxelManager) {
              imageVoxelManager.setAtIndex(k, segIdx);
            } else {
              labelmap2DView[k] = segIdx;
            }
            if (!segSet.has(segIdx)) {
              segmentsOnFrameArr.push(segIdx);
              segSet.add(segIdx);
            }
            if (!segmentsPixelIndices.has(segIdx)) {
              segmentsPixelIndices.set(segIdx, {});
            }
            const segmentPixelInfo = segmentsPixelIndices.get(segIdx);
            if (!segmentPixelInfo[imageIdIndex]) {
              segmentPixelInfo[imageIdIndex] = [];
            }
            segmentPixelInfo[imageIdIndex].push(k);
          }
        }
      }
      const percentComplete = Math.round(firstIndex / groupsLen * 100);
      throttledTriggerLoadProgressEvent(percentComplete);
      if (firstIndex < groupsLen) {
        setTimeout(() => processLabelmapChunk(firstIndex + imagesPerChunk), 0);
      } else {
        resolve({
          hasOverlappingSegments: false,
          arrayOfLabelMapImages: [labelMapImages]
        });
      }
    };
    const isLabelmapSegmentation = parserType === 'labelmap' || multiframe.SOPClassUID === labelmapImagesFromBuffer_LABELMAP_SEG_SOP_CLASS_UID || multiframe.SegmentationType === 'LABELMAP';
    if (isLabelmapSegmentation) {
      processLabelmapChunk(0);
    } else {
      processChunk(0);
    }
  });
}
const getAlignedPixelData = _ref9 => {
  var _PerFrameFunctionalGr3;
  let sharedImageOrientationPatient = _ref9.sharedImageOrientationPatient,
    PerFrameFunctionalGroups = _ref9.PerFrameFunctionalGroups,
    pixelDataChunks = _ref9.pixelDataChunks,
    sequenceIndex = _ref9.sequenceIndex,
    sliceLength = _ref9.sliceLength,
    Rows = _ref9.Rows,
    Columns = _ref9.Columns,
    validOrientations = _ref9.validOrientations,
    tolerance = _ref9.tolerance;
  const ImageOrientationPatientI = sharedImageOrientationPatient || (PerFrameFunctionalGroups === null || PerFrameFunctionalGroups === void 0 || (_PerFrameFunctionalGr3 = PerFrameFunctionalGroups.PlaneOrientationSequence) === null || _PerFrameFunctionalGr3 === void 0 ? void 0 : _PerFrameFunctionalGr3.ImageOrientationPatient) || validOrientations[0];
  const view = readFromUnpackedChunks(pixelDataChunks, sequenceIndex * sliceLength, sliceLength);
  const pixelDataI2D = ndarray(view, [Rows, Columns]);
  const alignedPixelDataI = alignPixelDataWithSourceData(pixelDataI2D, ImageOrientationPatientI, validOrientations, tolerance);
  if (!alignedPixelDataI) {
    throw new Error('Individual SEG frames are out of plane with respect to the first SEG frame. ' + 'This is not yet supported. Aborting segmentation loading.');
  }
  return alignedPixelDataI;
};
const checkImageDimensions = _ref0 => {
  let metadataProvider = _ref0.metadataProvider,
    imageId = _ref0.imageId,
    Rows = _ref0.Rows,
    Columns = _ref0.Columns;
  const sourceImageMetadata = metadataProvider.get('instance', imageId);
  if (Rows !== sourceImageMetadata.Rows || Columns !== sourceImageMetadata.Columns) {
    throw new Error('Individual SEG frames have different geometry dimensions (Rows and Columns) ' + 'respect to the source image reference frame. This is not yet supported. ' + 'Aborting segmentation loading. ');
  }
};
const getArrayOfLabelMapImagesWithSegmentData = _ref1 => {
  let arrayOfSegmentData = _ref1.arrayOfSegmentData,
    referencedImageIds = _ref1.referencedImageIds;
  let largestArray = [];
  for (let i = 0; i < arrayOfSegmentData.length; i++) {
    const segmentData = arrayOfSegmentData[i];
    if (segmentData.length > largestArray.length) {
      largestArray = segmentData;
    }
  }
  return arrayOfSegmentData.map(arr => {
    const labelMapImages = referencedImageIds.map((referencedImageId, i) => {
      const hasEmptySegmentData = !arr[i];
      const labelMapImage = esm.imageLoader.createAndCacheDerivedLabelmapImage(referencedImageId);
      if (!hasEmptySegmentData) {
        const segmentData = arr[i];
        const voxelManager = labelMapImage.voxelManager;
        const frame = voxelManager ? voxelManager.getWritableScalarData() : labelMapImage.getPixelData();
        if (frame) {
          const length = Math.min(frame.length, segmentData.length);
          for (let j = 0; j < length; j++) {
            frame[j] = segmentData[j];
          }
        } else {
          for (let j = 0; j < segmentData.length; j++) {
            if (segmentData[j]) {
              voxelManager.setAtIndex(j, segmentData[j]);
            }
          }
        }
      }
      return labelMapImage;
    }).filter(Boolean);
    return labelMapImages;
  });
};
function labelmapImagesFromBuffer_insertOverlappingPixelDataPlanar(_ref10) {
  let segmentsOnFrame = _ref10.segmentsOnFrame,
    labelMapImages = _ref10.labelMapImages,
    pixelDataChunks = _ref10.pixelDataChunks,
    multiframe = _ref10.multiframe,
    referencedImageIds = _ref10.referencedImageIds,
    validOrientations = _ref10.validOrientations,
    metadataProvider = _ref10.metadataProvider,
    tolerance = _ref10.tolerance,
    segmentsPixelIndices = _ref10.segmentsPixelIndices,
    sopUIDImageIdIndexMap = _ref10.sopUIDImageIdIndexMap,
    imageIdMaps = _ref10.imageIdMaps;
  const SharedFunctionalGroupsSequence = multiframe.SharedFunctionalGroupsSequence,
    PerFrameFunctionalGroupsSequence = multiframe.PerFrameFunctionalGroupsSequence,
    Rows = multiframe.Rows,
    Columns = multiframe.Columns;
  const sharedImageOrientationPatient = SharedFunctionalGroupsSequence.PlaneOrientationSequence ? SharedFunctionalGroupsSequence.PlaneOrientationSequence.ImageOrientationPatient : undefined;
  const sliceLength = Columns * Rows;
  const frameSourceImageIds = PerFrameFunctionalGroupsSequence.map((_group, frameIndex) => findReferenceSourceImageId(multiframe, frameIndex, referencedImageIds, metadataProvider, tolerance, sopUIDImageIdIndexMap));
  const arrayOfSegmentData = getArrayOfSegmentData({
    sliceLength,
    Rows,
    Columns,
    validOrientations,
    metadataProvider,
    imageIdMaps,
    segmentsOnFrame,
    tolerance,
    pixelDataChunks,
    PerFrameFunctionalGroupsSequence,
    labelMapImages,
    frameSourceImageIds,
    multiframe,
    sharedImageOrientationPatient,
    segmentsPixelIndices
  });
  const arrayOfLabelMapImagesWithSegmentData = getArrayOfLabelMapImagesWithSegmentData({
    arrayOfSegmentData,
    referencedImageIds
  });
  return {
    arrayOfLabelMapImages: arrayOfLabelMapImagesWithSegmentData,
    hasOverlappingSegments: true
  };
}
const getArrayOfSegmentData = _ref11 => {
  let sliceLength = _ref11.sliceLength,
    Rows = _ref11.Rows,
    Columns = _ref11.Columns,
    validOrientations = _ref11.validOrientations,
    metadataProvider = _ref11.metadataProvider,
    imageIdMaps = _ref11.imageIdMaps,
    segmentsOnFrame = _ref11.segmentsOnFrame,
    tolerance = _ref11.tolerance,
    pixelDataChunks = _ref11.pixelDataChunks,
    PerFrameFunctionalGroupsSequence = _ref11.PerFrameFunctionalGroupsSequence,
    labelMapImages = _ref11.labelMapImages,
    frameSourceImageIds = _ref11.frameSourceImageIds,
    multiframe = _ref11.multiframe,
    sharedImageOrientationPatient = _ref11.sharedImageOrientationPatient,
    segmentsPixelIndices = _ref11.segmentsPixelIndices;
  const arrayOfSegmentData = [];
  const numberOfSegments = toArray(multiframe.SegmentSequence).length;
  for (let currentSegmentIndex = 1; currentSegmentIndex <= numberOfSegments; ++currentSegmentIndex) {
    const segmentData = getSegmentData({
      PerFrameFunctionalGroupsSequence,
      labelMapImages,
      frameSourceImageIds,
      multiframe,
      segmentIndex: currentSegmentIndex,
      sliceLength,
      Rows,
      Columns,
      validOrientations,
      tolerance,
      pixelDataChunks,
      sharedImageOrientationPatient,
      metadataProvider,
      imageIdMaps,
      segmentsOnFrame,
      segmentsPixelIndices
    });
    compactMergeSegmentDataWithoutInformationLoss({
      arrayOfSegmentData,
      newSegmentData: segmentData
    });
  }
  return arrayOfSegmentData;
};
const getSegmentData = _ref12 => {
  let PerFrameFunctionalGroupsSequence = _ref12.PerFrameFunctionalGroupsSequence,
    labelMapImages = _ref12.labelMapImages,
    frameSourceImageIds = _ref12.frameSourceImageIds,
    multiframe = _ref12.multiframe,
    segmentIndex = _ref12.segmentIndex,
    sliceLength = _ref12.sliceLength,
    Rows = _ref12.Rows,
    Columns = _ref12.Columns,
    validOrientations = _ref12.validOrientations,
    tolerance = _ref12.tolerance,
    pixelDataChunks = _ref12.pixelDataChunks,
    sharedImageOrientationPatient = _ref12.sharedImageOrientationPatient,
    metadataProvider = _ref12.metadataProvider,
    imageIdMaps = _ref12.imageIdMaps,
    segmentsOnFrame = _ref12.segmentsOnFrame,
    segmentsPixelIndices = _ref12.segmentsPixelIndices;
  const segmentData = [];
  for (let currentLabelMapImageIndex = 0; currentLabelMapImageIndex < labelMapImages.length; currentLabelMapImageIndex++) {
    const currentLabelMapImage = labelMapImages[currentLabelMapImageIndex];
    const referencedImageId = currentLabelMapImage.referencedImageId;
    const PerFrameFunctionalGroupsIndex = PerFrameFunctionalGroupsSequence.findIndex((_group, frameIndex) => getSegmentIndex(multiframe, frameIndex) === segmentIndex && frameSourceImageIds[frameIndex] === referencedImageId);
    if (PerFrameFunctionalGroupsIndex === -1) {
      continue;
    }
    const PerFrameFunctionalGroups = PerFrameFunctionalGroupsSequence[PerFrameFunctionalGroupsIndex];
    const alignedPixelDataI = getAlignedPixelData({
      sharedImageOrientationPatient,
      PerFrameFunctionalGroups,
      pixelDataChunks,
      sequenceIndex: PerFrameFunctionalGroupsIndex,
      sliceLength,
      Rows,
      Columns,
      validOrientations,
      tolerance
    });
    checkImageDimensions({
      metadataProvider,
      Rows: alignedPixelDataI.shape[0],
      Columns: alignedPixelDataI.shape[1],
      imageId: referencedImageId
    });
    const indexCache = [];
    const segmentationDataForImageId = alignedPixelDataI.data.map((pixel, pixelIndex) => {
      const pixelValue = pixel ? segmentIndex : 0;
      if (pixelValue) {
        indexCache.push(pixelIndex);
      }
      return pixel ? segmentIndex : 0;
    });
    const hasWrittenSegmentationData = indexCache.length > 0;
    if (hasWrittenSegmentationData) {
      segmentData[currentLabelMapImageIndex] = segmentationDataForImageId;
    }
    const imageIdIndex = imageIdMaps.indices[referencedImageId];
    updateSegmentsOnFrame({
      imageIdIndex,
      segmentIndex,
      segmentsOnFrame
    });
    updateSegmentsPixelIndices({
      imageIdIndex,
      segmentIndex,
      segmentsPixelIndices,
      indexCache
    });
  }
  return segmentData;
};
async function createLabelmapsFromDICOMBuffer(referencedImageIds, arrayBuffer, metadataProvider) {
  var _options$segImageId;
  let options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  const dicomData = legacy_dist/* .DicomMessage.readFile */.wU.readFile(arrayBuffer);
  const dataset = dist/* .DicomMetaDictionary.naturalizeDataset */.KT.naturalizeDataset(dicomData.dict);
  dataset._meta = dist/* .DicomMetaDictionary.namifyDataset */.KT.namifyDataset(dicomData.meta);
  const multiframe = labelmapImagesFromBuffer_Normalizer.normalizeToDataset([dataset]);
  const segImageId = (_options$segImageId = options.segImageId) !== null && _options$segImageId !== void 0 ? _options$segImageId : BUFFER_SEG_IMAGE_ID;
  ensureInstanceOnMetadataProvider(metadataProvider, segImageId, multiframe);
  const numberOfFrames = getSegNumberOfFramesFromDataset(multiframe);
  const frameImageIds = Array.from({
    length: numberOfFrames
  }, (_, index) => "".concat(segImageId, "#frame=").concat(index + 1));
  const decodeImageData = createDecodeImageDataFromMultiframe(multiframe);
  return createLabelmapsFromSegImageIds(referencedImageIds, segImageId, metadataProvider, labelmapImagesFromBuffer_objectSpread(labelmapImagesFromBuffer_objectSpread({}, options), {}, {
    frameImageIds,
    decodeImageData,
    multiframe
  }));
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/generateToolState.js



function generateToolState_generateToolState(imageIds, arrayBuffer, metadataProvider) {
  let skipOverlapping = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
  let tolerance = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1e-3;
  let cs3dVersion = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 4;
  if (cs3dVersion !== 4) {
    return Segmentation_generateToolState(imageIds, arrayBuffer, metadataProvider, skipOverlapping, tolerance, cs3dVersion);
  }
  return createLabelmapsFromDICOMBuffer(imageIds, arrayBuffer, metadataProvider, {
    tolerance,
    parserType: 'bitmap'
  });
}
function createFromDicomSegImageId(referencedImageIds, segImageId, _ref) {
  let metadataProvider = _ref.metadataProvider,
    _ref$tolerance = _ref.tolerance,
    tolerance = _ref$tolerance === void 0 ? 1e-3 : _ref$tolerance,
    _ref$parserType = _ref.parserType,
    parserType = _ref$parserType === void 0 ? 'bitmap' : _ref$parserType,
    _ref$frameImageIds = _ref.frameImageIds,
    frameImageIds = _ref$frameImageIds === void 0 ? undefined : _ref$frameImageIds,
    _ref$getFrameImageId = _ref.getFrameImageId,
    getFrameImageId = _ref$getFrameImageId === void 0 ? undefined : _ref$getFrameImageId,
    _ref$decodeImageData = _ref.decodeImageData,
    decodeImageData = _ref$decodeImageData === void 0 ? undefined : _ref$decodeImageData,
    _ref$concurrency = _ref.concurrency,
    concurrency = _ref$concurrency === void 0 ? undefined : _ref$concurrency;
  return createLabelmapsFromSegImageIds(referencedImageIds, segImageId, metadataProvider, {
    tolerance,
    parserType,
    frameImageIds,
    getFrameImageId,
    decodeImageData,
    concurrency
  });
}
function createFromDICOMSegBuffer(referencedImageIds, arrayBuffer, _ref2) {
  let metadataProvider = _ref2.metadataProvider,
    _ref2$tolerance = _ref2.tolerance,
    tolerance = _ref2$tolerance === void 0 ? 1e-3 : _ref2$tolerance;
  return createLabelmapsFromDICOMBuffer(referencedImageIds, arrayBuffer, metadataProvider, {
    tolerance,
    parserType: 'bitmap'
  });
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/Segmentation/index.js





;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/ParametricMap/generateToolState.js


const ParametricMap = CornerstonePMAP.ParametricMap;
const generateToolStateCornerstone = ParametricMap.generateToolState;
function ParametricMap_generateToolState_generateToolState(imageIds, arrayBuffer, metadataProvider) {
  let skipOverlapping = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
  let tolerance = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1e-3;
  return generateToolStateCornerstone(imageIds, arrayBuffer, metadataProvider, skipOverlapping, tolerance);
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/ParametricMap/index.js


;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/utilities/getReferencedFrameOfReferenceSequence.js
function getReferencedFrameOfReferenceSequence(referencedFrameOfReferenceSequence, metadata, _options) {
  const FrameOfReferenceUID = metadata.FrameOfReferenceUID;
  referencedFrameOfReferenceSequence || (referencedFrameOfReferenceSequence = []);
  let referencedItem = referencedFrameOfReferenceSequence.find(it => it.FrameOfReferenceUID === FrameOfReferenceUID);
  if (!referencedItem) {
    referencedItem = {
      FrameOfReferenceUID
    };
    referencedFrameOfReferenceSequence.push(referencedItem);
  }
  return referencedFrameOfReferenceSequence;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/utilities/getReferencedSeriesSequence.js



const getReferencedSeriesSequence_MetadataModules = esm.Enums.MetadataModules;
function getReferencedSeriesSequence(referencedSeriesSequence, metadata, options) {
  const metadataProvider = (options === null || options === void 0 ? void 0 : options.metadataProvider) || esm.metaData;
  const imageId = metadata.referencedImageId;
  const newReferenceSeq = metadataProvider.get(getReferencedSeriesSequence_MetadataModules.REFERENCED_SERIES_REFERENCE, imageId);
  referencedSeriesSequence || (referencedSeriesSequence = []);
  if (newReferenceSeq) {
    const newSeriesUid = newReferenceSeq.ReferencedSeriesInstanceUID,
      _newReferenceSeq$Refe = (0,slicedToArray/* ["default"] */.A)(newReferenceSeq.ReferencedInstanceSequence, 1),
      newSopUID = _newReferenceSeq$Refe[0].ReferencedSOPInstanceUID;
    const existingSeries = referencedSeriesSequence.find(it => it.ReferencedSeriesInstanceUID === newSeriesUid);
    if (!existingSeries) {
      referencedSeriesSequence.push(newReferenceSeq);
      return referencedSeriesSequence;
    }
    if (existingSeries.ReferencedInstanceSequence.find(it => it.ReferencedSOPInstanceUID === newSopUID)) {
      return referencedSeriesSequence;
    }
    const referencedInstanceSeq = newReferenceSeq.ReferencedInstanceSequence;
    existingSeries.ReferencedInstanceSequence.push(Array.isArray(referencedInstanceSeq) ? referencedInstanceSeq[0] : referencedInstanceSeq);
  }
  return referencedSeriesSequence;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/utilities/getRTROIObservationsSequence.js
function getRTROIObservationsSequence(segment, index, options) {
  var _segment$segmentIndex;
  return {
    ObservationNumber: index + 1,
    ReferencedROINumber: (_segment$segmentIndex = segment.segmentIndex) !== null && _segment$segmentIndex !== void 0 ? _segment$segmentIndex : index + 1,
    RTROIInterpretedType: (options === null || options === void 0 ? void 0 : options.interpretedType) || 'ORGAN',
    ROIInterpreter: (options === null || options === void 0 ? void 0 : options.observerName) || ''
  };
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/utilities/getStructureSetModule.js
function getStructureSetModule(contour, segment) {
  const FrameOfReferenceUID = contour.metadata.FrameOfReferenceUID;
  return {
    ROINumber: segment.segmentIndex,
    ROIName: segment.label,
    ROIDescription: segment.label,
    ROIGenerationAlgorithm: 'MANUAL',
    ReferencedFrameOfReferenceUID: FrameOfReferenceUID
  };
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/utilities/referencedMetadataProvider.js







function referencedMetadataProvider_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function referencedMetadataProvider_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? referencedMetadataProvider_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : referencedMetadataProvider_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const referencedMetadataProvider_MetadataModules = esm.Enums.MetadataModules;
const definedAttributesOf = dist_esm.utilities.definedAttributesOf;
const referencedMetadataProvider_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('utilities.referencedMetadataProvider');
const STUDY_MODULES = [referencedMetadataProvider_MetadataModules.GENERAL_STUDY, referencedMetadataProvider_MetadataModules.PATIENT_STUDY, referencedMetadataProvider_MetadataModules.PATIENT];
const SERIES_MODULES = [referencedMetadataProvider_MetadataModules.GENERAL_SERIES];
const IMAGE_MODULES = [referencedMetadataProvider_MetadataModules.GENERAL_IMAGE, referencedMetadataProvider_MetadataModules.IMAGE_PLANE, referencedMetadataProvider_MetadataModules.CINE, referencedMetadataProvider_MetadataModules.VOI_LUT, referencedMetadataProvider_MetadataModules.MODALITY_LUT, referencedMetadataProvider_MetadataModules.SOP_COMMON];
const referencedMetadataProvider_metadataProvider = {
  get: function (type, imageId, options) {
    var _metadataProvider$typ;
    return (_metadataProvider$typ = referencedMetadataProvider_metadataProvider[type]) === null || _metadataProvider$typ === void 0 ? void 0 : _metadataProvider$typ.call(referencedMetadataProvider_metadataProvider, imageId, options);
  },
  [referencedMetadataProvider_MetadataModules.IMAGE_SOP_INSTANCE_REFERENCE]: function (imageId) {
    const frameModule = esm.metaData.get(referencedMetadataProvider_MetadataModules.FRAME_MODULE, imageId);
    const sopClassUID = frameModule.sopClassUID,
      sopInstanceUID = frameModule.sopInstanceUID,
      frameNumber = frameModule.frameNumber,
      numberOfFrames = frameModule.numberOfFrames;
    if (numberOfFrames > 1) {
      return {
        ReferencedSOPClassUID: sopClassUID,
        ReferencedSOPInstanceUID: sopInstanceUID,
        ReferencedFrameNumber: frameNumber
      };
    }
    return {
      ReferencedSOPClassUID: frameModule.sopClassUID,
      ReferencedSOPInstanceUID: frameModule.sopInstanceUID
    };
  },
  [referencedMetadataProvider_MetadataModules.REFERENCED_SERIES_REFERENCE]: imageId => {
    const sopModule = esm.metaData.get(referencedMetadataProvider_MetadataModules.SOP_COMMON, imageId);
    const seriesModule = esm.metaData.get(referencedMetadataProvider_MetadataModules.GENERAL_SERIES, imageId);
    return {
      SeriesInstanceUID: seriesModule.seriesInstanceUID,
      ReferencedInstanceSequence: [{
        ReferencedSOPClassUID: sopModule.sopClassUID,
        ReferencedSOPInstanceUID: sopModule.sopInstanceUID
      }]
    };
  },
  [referencedMetadataProvider_MetadataModules.PREDECESSOR_SEQUENCE]: imageId => {
    var _metaData$get, _metaData$get2;
    const sopModule = esm.metaData.get(referencedMetadataProvider_MetadataModules.SOP_COMMON, imageId);
    if (!(sopModule !== null && sopModule !== void 0 && sopModule.sopInstanceUID) || !sopModule.sopClassUID) {
      referencedMetadataProvider_cs3dLogger.warn("No metadata provider holds the predecessor ".concat(imageId, ", so the ") + "instance names no predecessor and joins no existing series. " + "The instance goes into the new series that the derivation made.");
      return undefined;
    }
    const generalImage = (_metaData$get = esm.metaData.get(referencedMetadataProvider_MetadataModules.GENERAL_IMAGE, imageId)) !== null && _metaData$get !== void 0 ? _metaData$get : {};
    const study = (_metaData$get2 = esm.metaData.get(referencedMetadataProvider_MetadataModules.GENERAL_STUDY, imageId)) !== null && _metaData$get2 !== void 0 ? _metaData$get2 : {};
    const result = definedAttributesOf(esm.metaData.get(referencedMetadataProvider_MetadataModules.SERIES_DATA, imageId));
    if (result.SeriesInstanceUID === undefined) {
      throw new Error("The predecessor ".concat(imageId, " carries no SeriesInstanceUID, which ") + "PredecessorDocumentsSequence requires. Refusing to write an " + "instance that names an incomplete predecessor.");
    }
    if (study.studyInstanceUID === undefined) {
      throw new Error("The predecessor ".concat(imageId, " carries no StudyInstanceUID, which ") + "PredecessorDocumentsSequence requires. Refusing to write an " + "instance that names an incomplete predecessor.");
    }
    const predecessorNumber = Number(generalImage.instanceNumber);
    result.InstanceNumber = Number.isFinite(predecessorNumber) ? 1 + predecessorNumber : 1;
    result.PredecessorDocumentsSequence = {
      StudyInstanceUID: study.studyInstanceUID,
      ReferencedSeriesSequence: {
        SeriesInstanceUID: result.SeriesInstanceUID,
        ReferencedSOPSequence: {
          ReferencedSOPClassUID: sopModule.sopClassUID,
          ReferencedSOPInstanceUID: sopModule.sopInstanceUID
        }
      }
    };
    return result;
  },
  [referencedMetadataProvider_MetadataModules.STUDY_DATA]: imageId => {
    return esm.metaData.getNormalized(imageId, STUDY_MODULES);
  },
  [referencedMetadataProvider_MetadataModules.SERIES_DATA]: imageId => {
    return esm.metaData.getNormalized(imageId, SERIES_MODULES);
  },
  [referencedMetadataProvider_MetadataModules.IMAGE_DATA]: imageId => {
    return esm.metaData.getNormalized(imageId, IMAGE_MODULES);
  },
  [referencedMetadataProvider_MetadataModules.RTSS_INSTANCE_DATA]: imageId => {
    const newInstanceData = esm.metaData.get(referencedMetadataProvider_MetadataModules.NEW_INSTANCE_DATA, imageId);
    return referencedMetadataProvider_objectSpread(referencedMetadataProvider_objectSpread({}, newInstanceData), {}, {
      SeriesNumber: '3201',
      StructureSetROISequence: [],
      ROIContourSequence: [],
      RTROIObservationsSequence: [],
      ReferencedFrameOfReferenceSequence: [],
      Modality: 'RTSTRUCT',
      SOPClassUID: '1.2.840.10008.5.1.4.1.1.481.3',
      PositionReferenceIndicator: '',
      StructureSetLabel: '',
      StructureSetName: '',
      StructureSetDate: dist/* .DicomMetaDictionary.date */.KT.date(),
      StructureSetTime: dist/* .DicomMetaDictionary.time */.KT.time()
    });
  },
  [referencedMetadataProvider_MetadataModules.NEW_INSTANCE_DATA]: imageId => {
    const studyData = esm.metaData.get(referencedMetadataProvider_MetadataModules.STUDY_DATA, imageId);
    return referencedMetadataProvider_objectSpread(referencedMetadataProvider_objectSpread(referencedMetadataProvider_objectSpread({}, studyData), {}, {
      SeriesNumber: '50000',
      InstanceNumber: '1',
      OperatorsName: '',
      ReferringPhysicianName: '',
      SpecificCharacterSet: 'ISO_IR 192'
    }, getWriterHeader()), {}, {
      SOPInstanceUID: dist/* .DicomMetaDictionary.uid */.KT.uid(),
      SeriesInstanceUID: dist/* .DicomMetaDictionary.uid */.KT.uid()
    });
  },
  [referencedMetadataProvider_MetadataModules.RTSS_CONTOUR]: () => metaRTSSContour,
  [referencedMetadataProvider_MetadataModules.SR_ANNOTATION]: () => metaSRAnnotation
};
esm.metaData.addProvider(referencedMetadataProvider_metadataProvider.get, 9023);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/utilities/createInstance.js




const createInstance_MetadataModules = esm.Enums.MetadataModules;
const createInstance_definedAttributesOf = dist_esm.utilities.definedAttributesOf;
function createInstance(instanceKey, studyExemplarImageId, base, options) {
  const _options$metadataProv = options.metadataProvider,
    metadataProvider = _options$metadataProv === void 0 ? esm.metaData : _options$metadataProv,
    predecessorImageId = options.predecessorImageId;
  const result = {};
  const instanceBase = metadataProvider.get(instanceKey, studyExemplarImageId);
  Object.assign(result, instanceBase, createInstance_definedAttributesOf(base));
  const instance = result;
  for (const _ref of Object.entries(createInstance_definedAttributesOf(options))) {
    var _ref2 = (0,slicedToArray/* ["default"] */.A)(_ref, 2);
    const key = _ref2[0];
    const value = _ref2[1];
    if (instance[key] !== undefined) {
      instance[key] = value;
    }
  }
  if (predecessorImageId) {
    const predecessor = metadataProvider.get(createInstance_MetadataModules.PREDECESSOR_SEQUENCE, predecessorImageId);
    Object.assign(result, predecessor);
  }
  return result;
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/RTSS.js











function RTSS_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RTSS_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RTSS_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* ["default"] */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RTSS_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const RTSS_cs3dLogger = esm.utilities.logger.adaptersLog.getLogger('Cornerstone3D.RTStruct.RTSS');
const _utilities$contours = tools_dist_esm.utilities.contours,
  generateContourSetsFromLabelmap = _utilities$contours.generateContourSetsFromLabelmap,
  AnnotationToPointData = _utilities$contours.AnnotationToPointData;
const RTSS_MetadataModules = esm.Enums.MetadataModules;
function generateRTSSFromSegmentations(segmentation, metadataProvider, _DicomMetadataStore) {
  return generateRTSSFromLabelmap(segmentation, {
    metadataProvider,
    _DicomMetadataStore
  });
}
async function generateRTSSFromLabelmap(segmentations, options) {
  var _dataset$ReferencedFr;
  const _options$metadataProv = options.metadataProvider,
    metadataProvider = _options$metadataProv === void 0 ? esm.metaData : _options$metadataProv;
  const roiContours = [];
  const contourSets = await generateContourSetsFromLabelmap({
    segmentations
  });
  contourSets.forEach((contourSet, segIndex) => {
    if (contourSet) {
      const contourSequence = [];
      contourSet.sliceContours.forEach(sliceContour => {
        const ContourImageSequence = metadataProvider.get('ImageSopInstanceReference', sliceContour.referencedImageId);
        const polyDataPoints = sliceContour.polyData.points;
        sliceContour.contours.forEach((contour, index) => {
          const ContourGeometricType = contour.type;
          const NumberOfContourPoints = contour.contourPoints.length;
          const ContourData = [];
          contour.contourPoints.forEach(point => {
            const pointData = polyDataPoints[point];
            ContourData.push(...pointData.map(v => v.toFixed(2)));
          });
          contourSequence.push({
            ContourImageSequence,
            ContourGeometricType,
            NumberOfContourPoints,
            ContourNumber: index + 1,
            ContourData
          });
        });
      });
      const segLabel = contourSet.label || "Segment ".concat(segIndex + 1);
      const ROIContour = {
        name: segLabel,
        description: segLabel,
        contourSequence,
        color: contourSet.color.slice(0, 3),
        metadata: contourSet.metadata
      };
      roiContours.push(ROIContour);
    }
  });
  const dataset = _initializeDataset(segmentations, roiContours[0].metadata, options);
  roiContours.forEach((contour, index) => {
    const roiContour = {
      ROIDisplayColor: contour.color || [255, 0, 0],
      ContourSequence: contour.contourSequence,
      ReferencedROINumber: index + 1
    };
    const segment = segmentations.segments[index + 1];
    dataset.StructureSetROISequence.push(getStructureSetModule(contour, segment));
    dataset.RTROIObservationsSequence.push(getRTROIObservationsSequence(segment, index, options));
    dataset.ROIContourSequence.push(roiContour);
    dataset.ReferencedSeriesSequence = getReferencedSeriesSequence(dataset.ReferencedSeriesSequence, contour.metadata, options);
    dataset.ReferencedFrameOfReferenceSequence = getReferencedFrameOfReferenceSequence(dataset.ReferencedFrameOfReferenceSequence, contour.metadata);
  });
  if (((_dataset$ReferencedFr = dataset.ReferencedFrameOfReferenceSequence) === null || _dataset$ReferencedFr === void 0 ? void 0 : _dataset$ReferencedFr.length) === 1) {
    dataset.FrameOfReferenceUID = dataset.ReferencedFrameOfReferenceSequence[0].FrameOfReferenceUID;
  }
  return dataset;
}
function generateRTSSFromAnnotations(segmentations, annotations, options) {
  var _dataset$ReferencedFr2;
  const dataset = _initializeDataset(segmentations, annotations[0].metadata, options);
  const segmentsContour = new Map();
  annotations.forEach((annotation, index) => {
    const segmentation = annotation.data.segmentation;
    if (!segmentation) {
      RTSS_cs3dLogger.warn('Annotation is not a segmentation:', annotation);
      return;
    }
    const segmentationId = segmentation.segmentationId,
      segmentIndex = segmentation.segmentIndex;
    const key = "".concat(segmentationId, ":").concat(segmentIndex);
    let segmentAnnotation = segmentsContour.get(key);
    if (!segmentAnnotation) {
      const segment = segmentations.segments[segmentIndex];
      const structureSetModule = getStructureSetModule(annotation, segment);
      dataset.StructureSetROISequence.push(structureSetModule);
      dataset.RTROIObservationsSequence.push(getRTROIObservationsSequence(segment, index, options));
      segmentAnnotation = RTSS_objectSpread(RTSS_objectSpread({}, segmentation), {}, {
        annotations: [],
        structureSetModule,
        segment,
        roiContourSequence: null
      });
      segmentsContour.set(key, segmentAnnotation);
    }
    const roiContourSequence = AnnotationToPointData.convert(annotation, segmentAnnotation.segment, esm.metaData);
    if (segmentAnnotation.roiContourSequence) {
      segmentAnnotation.roiContourSequence.ContourSequence.push(...roiContourSequence.ContourSequence);
    } else {
      dataset.ROIContourSequence.push(roiContourSequence);
      segmentAnnotation.roiContourSequence = roiContourSequence;
    }
    dataset.ReferencedSeriesSequence = getReferencedSeriesSequence(dataset.ReferencedSeriesSequence, annotation.metadata, options);
    dataset.ReferencedFrameOfReferenceSequence = getReferencedFrameOfReferenceSequence(dataset.ReferencedFrameOfReferenceSequence, annotation.metadata);
  });
  if (((_dataset$ReferencedFr2 = dataset.ReferencedFrameOfReferenceSequence) === null || _dataset$ReferencedFr2 === void 0 ? void 0 : _dataset$ReferencedFr2.length) === 1) {
    dataset.FrameOfReferenceUID = dataset.ReferencedFrameOfReferenceSequence[0].FrameOfReferenceUID;
  }
  return dataset;
}
function _initializeDataset(segmentation, imgMetadata, options) {
  const studyExemplarImageId = imgMetadata.referencedImageId;
  const writerHeader = getWriterHeader(options);
  return createInstance(RTSS_MetadataModules.RTSS_INSTANCE_DATA, studyExemplarImageId, RTSS_objectSpread({
    StructureSetLabel: segmentation.label,
    StructureSetName: segmentation.label,
    SeriesDescription: segmentation.label,
    _meta: esm.metaData.get(RTSS_MetadataModules.RTSS_CONTOUR, studyExemplarImageId)
  }, writerHeader), RTSS_objectSpread(RTSS_objectSpread({}, options), writerHeader));
}
function generateRTSSFromContour(segmentations, options) {
  const annotationUIDsMap = segmentations.representationData.Contour.annotationUIDsMap;
  const annotations = [];
  for (const annotationSet of annotationUIDsMap.values()) {
    for (const annotationUID of annotationSet.values()) {
      const annotation$1 = tools_dist_esm.annotation.state.getAnnotation(annotationUID);
      if (!annotation$1) {
        RTSS_cs3dLogger.error('Unable to find an annotation for UID', annotationUID);
        continue;
      }
      annotations.push(annotation$1);
    }
  }
  return generateRTSSFromAnnotations(segmentations, annotations, options);
}
function generateRTSSFromRepresentation(segmentations) {
  let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (segmentations.representationData.Labelmap) {
    return generateRTSSFromLabelmap(segmentations, options);
  }
  if (segmentations.representationData.Contour) {
    return generateRTSSFromContour(segmentations, options);
  }
  throw new Error("No representation available to save to RTSS: ".concat(Object.keys(segmentations.representationData)));
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/RTStruct/index.js



const RTStruct_generateContourSetsFromLabelmap = tools_dist_esm.utilities.contours.generateContourSetsFromLabelmap;



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/KeyImage.js




var _KeyImage;
const KeyImage_TID300Point = dcmjs_es/* .utilities.TID300.Point */.BF.TID300.Point;
class KeyImage extends Probe {
  static getMeasurementData(measurementGroup, sopInstanceUIDToImageIdMap, metadata, trackingIdentifier) {
    const baseData = super.getMeasurementData(measurementGroup, sopInstanceUIDToImageIdMap, metadata, trackingIdentifier);
    const data = baseData.annotation.data;
    data.isPoint = trackingIdentifier.indexOf('Point') !== -1;
    data.seriesLevel = trackingIdentifier.indexOf(':Series') > 0;
    return baseData;
  }
  static getTID300RepresentationArguments(tool) {
    const tid300Arguments = super.getTID300RepresentationArguments(tool);
    const data = tool.data;
    if (data.isPoint) {
      if (data.seriesLevel) {
        tid300Arguments.trackingIdentifierTextValue = this.trackingSeriesPointIdentifier;
      } else {
        tid300Arguments.trackingIdentifierTextValue = this.trackingPointIdentifier;
      }
    } else if (data.seriesLevel) {
      tid300Arguments.trackingIdentifierTextValue = this.trackingSeriesIdentifier;
    }
    if (!tid300Arguments.points.length) {
      tid300Arguments.points.push({
        x: 0,
        y: 0
      });
    }
    return tid300Arguments;
  }
}
_KeyImage = KeyImage;
_KeyImage.init('KeyImage', KeyImage_TID300Point, {
  parentType: Probe.toolType
});
_KeyImage.trackingSeriesIdentifier = "".concat(_KeyImage.trackingIdentifierTextValue, ":Series");
_KeyImage.trackingPointIdentifier = "".concat(_KeyImage.trackingIdentifierTextValue, ":Point");
_KeyImage.trackingSeriesPointIdentifier = "".concat(_KeyImage.trackingIdentifierTextValue, ":SeriesPoint");
MeasurementReport_MeasurementReport.registerTrackingIdentifier(_KeyImage, _KeyImage.trackingPointIdentifier, _KeyImage.trackingSeriesIdentifier, _KeyImage.trackingSeriesPointIdentifier);



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/Cornerstone3D/index.js





















const Cornerstone3DSR = {
  BaseAdapter3D: BaseAdapter3D,
  Bidirectional: Bidirectional_Bidirectional,
  CobbAngle: CobbAngle_CobbAngle,
  Angle: Angle_Angle,
  Length: Length_Length,
  CircleROI: CircleROI,
  EllipticalROI: EllipticalROI,
  RectangleROI: RectangleROI,
  ArrowAnnotate: ArrowAnnotate_ArrowAnnotate,
  Probe: Probe,
  PlanarFreehandROI: PlanarFreehandROI,
  UltrasoundDirectional: UltrasoundDirectional,
  KeyImage: KeyImage,
  MeasurementReport: MeasurementReport_MeasurementReport,
  CodeScheme: CodingScheme,
  CORNERSTONE_3D_TAG: CORNERSTONE_3D_TAG,
  COMMENT_CODE: COMMENT_CODE,
  NO_IMAGE_ID: (/* inlined export .NO_IMAGE_ID */"none"),
  TEXT_ANNOTATION_POSITION: TEXT_ANNOTATION_POSITION
};
const Cornerstone3DSEG = {
  Segmentation: Cornerstone3D_Segmentation_namespaceObject
};
const Cornerstone3DPMAP = {
  ParametricMap: Cornerstone3D_ParametricMap_namespaceObject
};
const Cornerstone3DRT = {
  RTSS: RTStruct_namespaceObject
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/VTKjs/Segmentation.js








const Colors = dcmjs_es/* .data.Colors */.p.Colors,
  Segmentation_BitArray = dcmjs_es/* .data.BitArray */.p.BitArray;

// TODO: Is there a better name for this? RGBAInt?
// Should we move it to Colors.js
function dicomlab2RGBA(cielab) {
  const rgba = Colors.dicomlab2RGB(cielab).map(x => Math.round(x * 255));
  rgba.push(255);
  return rgba;
}

// TODO: Copied these functions in from VTK Math so we don't need a dependency.
// I guess we should put them somewhere
// https://github.com/Kitware/vtk-js/blob/master/Sources/Common/Core/Math/index.js
function cross(x, y, out) {
  const Zx = x[1] * y[2] - x[2] * y[1];
  const Zy = x[2] * y[0] - x[0] * y[2];
  const Zz = x[0] * y[1] - x[1] * y[0];
  out[0] = Zx;
  out[1] = Zy;
  out[2] = Zz;
}
function norm(x) {
  let n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
  switch (n) {
    case 1:
      return Math.abs(x);
    case 2:
      return Math.sqrt(x[0] * x[0] + x[1] * x[1]);
    case 3:
      return Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]);
    default:
      {
        let sum = 0;
        for (let i = 0; i < n; i++) {
          sum += x[i] * x[i];
        }
        return Math.sqrt(sum);
      }
  }
}
function normalize(x) {
  const den = norm(x);
  if (den !== 0.0) {
    x[0] /= den;
    x[1] /= den;
    x[2] /= den;
  }
  return den;
}
function subtract(a, b, out) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
}

// TODO: This is a useful utility on its own. We should move it somewhere?
// dcmjs.adapters.vtk.Multiframe? dcmjs.utils?
function geometryFromFunctionalGroups(dataset, PerFrameFunctionalGroups) {
  const geometry = {};
  const pixelMeasures = dataset.SharedFunctionalGroupsSequence.PixelMeasuresSequence;
  const planeOrientation = dataset.SharedFunctionalGroupsSequence.PlaneOrientationSequence;

  // Find the origin of the volume from the PerFrameFunctionalGroups' ImagePositionPatient values
  //
  // TODO: assumes sorted frames. This should read the ImagePositionPatient from each frame and
  // sort them to obtain the first and last position along the acquisition axis.
  const firstFunctionalGroup = PerFrameFunctionalGroups[0];
  const lastFunctionalGroup = PerFrameFunctionalGroups[PerFrameFunctionalGroups.length - 1];
  const firstPosition = firstFunctionalGroup.PlanePositionSequence.ImagePositionPatient.map(Number);
  const lastPosition = lastFunctionalGroup.PlanePositionSequence.ImagePositionPatient.map(Number);
  geometry.origin = firstPosition;

  // NB: DICOM PixelSpacing is defined as Row then Column,
  // unlike ImageOrientationPatient
  geometry.spacing = [pixelMeasures.PixelSpacing[1], pixelMeasures.PixelSpacing[0], pixelMeasures.SpacingBetweenSlices].map(Number);
  geometry.dimensions = [dataset.Columns, dataset.Rows, PerFrameFunctionalGroups.length].map(Number);
  const orientation = planeOrientation.ImageOrientationPatient.map(Number);
  const columnStepToPatient = orientation.slice(0, 3);
  const rowStepToPatient = orientation.slice(3, 6);
  geometry.planeNormal = [];
  cross(columnStepToPatient, rowStepToPatient, geometry.planeNormal);
  geometry.sliceStep = [];
  subtract(lastPosition, firstPosition, geometry.sliceStep);
  normalize(geometry.sliceStep);
  geometry.direction = columnStepToPatient.concat(rowStepToPatient).concat(geometry.sliceStep);
  return geometry;
}
class Segmentation_Segmentation {
  constructor() {}

  /**
   * Produces an array of Segments from an input DICOM Segmentation dataset
   *
   * Segments are returned with Geometry values that can be used to create
   * VTK Image Data objects.
   *
   * @example Example usage to create VTK Volume actors from each segment:
   *
   * const actors = [];
   * const segments = generateToolState(dataset);
   * segments.forEach(segment => {
   *   // now make actors using the segment information
   *   const scalarArray = vtk.Common.Core.vtkDataArray.newInstance({
   *        name: "Scalars",
   *        numberOfComponents: 1,
   *        values: segment.pixelData,
   *    });
   *
   *    const imageData = vtk.Common.DataModel.vtkImageData.newInstance();
   *    imageData.getPointData().setScalars(scalarArray);
   *    imageData.setDimensions(geometry.dimensions);
   *    imageData.setSpacing(geometry.spacing);
   *    imageData.setOrigin(geometry.origin);
   *    imageData.setDirection(geometry.direction);
   *
   *    const mapper = vtk.Rendering.Core.vtkVolumeMapper.newInstance();
   *    mapper.setInputData(imageData);
   *    mapper.setSampleDistance(2.);
   *
   *    const actor = vtk.Rendering.Core.vtkVolume.newInstance();
   *    actor.setMapper(mapper);
   *
   *    actors.push(actor);
   * });
   *
   * @param dataset
   * @return {{}}
   */
  static generateSegments(dataset) {
    if (dataset.SegmentSequence.constructor.name !== 'Array') {
      dataset.SegmentSequence = [dataset.SegmentSequence];
    }
    dataset.SegmentSequence.forEach(segment => {
      // TODO: other interesting fields could be extracted from the segment
      // TODO: Read SegmentsOverlay field
      // http://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.20.2.html

      // TODO: Looks like vtkColor only wants RGB in 0-1 values.
      // Why was this example converting to RGBA with 0-255 values?
      const color = dicomlab2RGBA(segment.RecommendedDisplayCIELabValue);
      segments[segment.SegmentNumber] = {
        color,
        functionalGroups: [],
        offset: null,
        size: null,
        pixelData: null
      };
    });

    // make a list of functional groups per segment
    toArray(dataset.PerFrameFunctionalGroupsSequence).forEach(functionalGroup => {
      // VM 1-n: dcmjs 1.0 naturalizes it as a list, also for one value.
      const segmentNumber = esm.utilities.asArrayFirst(functionalGroup.SegmentIdentificationSequence.ReferencedSegmentNumber);
      segments[segmentNumber].functionalGroups.push(functionalGroup);
    });

    // determine per-segment index into the pixel data
    // TODO: only handles one-bit-per pixel
    const frameSize = Math.ceil(dataset.Rows * dataset.Columns / 8);
    let nextOffset = 0;
    Object.keys(segments).forEach(segmentNumber => {
      const segment = segments[segmentNumber];
      segment.numberOfFrames = segment.functionalGroups.length;
      segment.size = segment.numberOfFrames * frameSize;
      segment.offset = nextOffset;
      nextOffset = segment.offset + segment.size;
      const packedSegment = dataset.PixelData.slice(segment.offset, nextOffset);
      segment.pixelData = Segmentation_BitArray.unpack(packedSegment);
      const geometry = geometryFromFunctionalGroups(dataset, segment.functionalGroups);
      segment.geometry = geometry;
    });
    return segments;
  }
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/VTKjs/index.js


const VTKjsSEG = {
  Segmentation: Segmentation_Segmentation
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/index.js











const adaptersSR = {
  Cornerstone: CornerstoneSR,
  Cornerstone3D: Cornerstone3DSR
};
const adaptersSEG = {
  Cornerstone: CornerstoneSEG,
  Cornerstone3D: Cornerstone3DSEG,
  VTKjs: VTKjsSEG
};
const adaptersPMAP = {
  Cornerstone: CornerstonePMAP,
  Cornerstone3D: Cornerstone3DPMAP
};
const adaptersRT = {
  Cornerstone3D: Cornerstone3DRT
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/utilities/index.js




;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/enums/index.js


;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/graphicTypeEquals.js
const graphicTypeEquals = graphicType => {
  return contentItem => {
    return contentItem && contentItem.GraphicType === graphicType;
  };
};



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/downloadDICOMData.js


function downloadDICOMData(bufferOrDataset, filename) {
  let blob;
  if (bufferOrDataset instanceof ArrayBuffer) {
    blob = new Blob([bufferOrDataset], {
      type: 'application/dicom'
    });
  } else {
    if (!bufferOrDataset._meta) {
      throw new Error('Dataset must have a _meta property');
    }
    blob = datasetToBlob(bufferOrDataset);
  }
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}



;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/adapters/helpers/index.js











;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/adapters/dist/esm/index.js











},
69544() {
"use strict";
const version = '5.29.8';




},

}]);