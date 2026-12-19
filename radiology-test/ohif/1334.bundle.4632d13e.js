"use strict";
(globalThis["rspackChunk_ohif_app"] ||= []).push([[1334], {
45878(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _common_js__rspack_import_0 = __webpack_require__(23172);

/**
 * 3x3 Matrix
 * @module mat3
 */

/**
 * Creates a new identity mat3
 *
 * @returns {mat3} a new 3x3 matrix
 */

function create() {
  var out = new _common_js__rspack_import_0.ARRAY_TYPE(9);

  if (_common_js__rspack_import_0.ARRAY_TYPE != Float32Array) {
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
  }

  out[0] = 1;
  out[4] = 1;
  out[8] = 1;
  return out;
}
/**
 * Copies the upper-left 3x3 values into the given mat3.
 *
 * @param {mat3} out the receiving 3x3 matrix
 * @param {ReadonlyMat4} a   the source 4x4 matrix
 * @returns {mat3} out
 */

function fromMat4(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[4];
  out[4] = a[5];
  out[5] = a[6];
  out[6] = a[8];
  out[7] = a[9];
  out[8] = a[10];
  return out;
}
/**
 * Creates a new mat3 initialized with values from an existing matrix
 *
 * @param {ReadonlyMat3} a matrix to clone
 * @returns {mat3} a new 3x3 matrix
 */

function clone(a) {
  var out = new _common_js__rspack_import_0.ARRAY_TYPE(9);
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
/**
 * Copy the values from one mat3 to another
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the source matrix
 * @returns {mat3} out
 */

function copy(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
/**
 * Create a new mat3 with the given values
 *
 * @param {Number} m00 Component in column 0, row 0 position (index 0)
 * @param {Number} m01 Component in column 0, row 1 position (index 1)
 * @param {Number} m02 Component in column 0, row 2 position (index 2)
 * @param {Number} m10 Component in column 1, row 0 position (index 3)
 * @param {Number} m11 Component in column 1, row 1 position (index 4)
 * @param {Number} m12 Component in column 1, row 2 position (index 5)
 * @param {Number} m20 Component in column 2, row 0 position (index 6)
 * @param {Number} m21 Component in column 2, row 1 position (index 7)
 * @param {Number} m22 Component in column 2, row 2 position (index 8)
 * @returns {mat3} A new mat3
 */

function fromValues(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  var out = new _common_js__rspack_import_0.ARRAY_TYPE(9);
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m10;
  out[4] = m11;
  out[5] = m12;
  out[6] = m20;
  out[7] = m21;
  out[8] = m22;
  return out;
}
/**
 * Set the components of a mat3 to the given values
 *
 * @param {mat3} out the receiving matrix
 * @param {Number} m00 Component in column 0, row 0 position (index 0)
 * @param {Number} m01 Component in column 0, row 1 position (index 1)
 * @param {Number} m02 Component in column 0, row 2 position (index 2)
 * @param {Number} m10 Component in column 1, row 0 position (index 3)
 * @param {Number} m11 Component in column 1, row 1 position (index 4)
 * @param {Number} m12 Component in column 1, row 2 position (index 5)
 * @param {Number} m20 Component in column 2, row 0 position (index 6)
 * @param {Number} m21 Component in column 2, row 1 position (index 7)
 * @param {Number} m22 Component in column 2, row 2 position (index 8)
 * @returns {mat3} out
 */

function set(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m10;
  out[4] = m11;
  out[5] = m12;
  out[6] = m20;
  out[7] = m21;
  out[8] = m22;
  return out;
}
/**
 * Set a mat3 to the identity matrix
 *
 * @param {mat3} out the receiving matrix
 * @returns {mat3} out
 */

function identity(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
/**
 * Transpose the values of a mat3
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the source matrix
 * @returns {mat3} out
 */

function transpose(out, a) {
  // If we are transposing ourselves we can skip a few steps but have to cache some values
  if (out === a) {
    var a01 = a[1],
        a02 = a[2],
        a12 = a[5];
    out[1] = a[3];
    out[2] = a[6];
    out[3] = a01;
    out[5] = a[7];
    out[6] = a02;
    out[7] = a12;
  } else {
    out[0] = a[0];
    out[1] = a[3];
    out[2] = a[6];
    out[3] = a[1];
    out[4] = a[4];
    out[5] = a[7];
    out[6] = a[2];
    out[7] = a[5];
    out[8] = a[8];
  }

  return out;
}
/**
 * Inverts a mat3
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the source matrix
 * @returns {mat3} out
 */

function invert(out, a) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2];
  var a10 = a[3],
      a11 = a[4],
      a12 = a[5];
  var a20 = a[6],
      a21 = a[7],
      a22 = a[8];
  var b01 = a22 * a11 - a12 * a21;
  var b11 = -a22 * a10 + a12 * a20;
  var b21 = a21 * a10 - a11 * a20; // Calculate the determinant

  var det = a00 * b01 + a01 * b11 + a02 * b21;

  if (!det) {
    return null;
  }

  det = 1.0 / det;
  out[0] = b01 * det;
  out[1] = (-a22 * a01 + a02 * a21) * det;
  out[2] = (a12 * a01 - a02 * a11) * det;
  out[3] = b11 * det;
  out[4] = (a22 * a00 - a02 * a20) * det;
  out[5] = (-a12 * a00 + a02 * a10) * det;
  out[6] = b21 * det;
  out[7] = (-a21 * a00 + a01 * a20) * det;
  out[8] = (a11 * a00 - a01 * a10) * det;
  return out;
}
/**
 * Calculates the adjugate of a mat3
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the source matrix
 * @returns {mat3} out
 */

function adjoint(out, a) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2];
  var a10 = a[3],
      a11 = a[4],
      a12 = a[5];
  var a20 = a[6],
      a21 = a[7],
      a22 = a[8];
  out[0] = a11 * a22 - a12 * a21;
  out[1] = a02 * a21 - a01 * a22;
  out[2] = a01 * a12 - a02 * a11;
  out[3] = a12 * a20 - a10 * a22;
  out[4] = a00 * a22 - a02 * a20;
  out[5] = a02 * a10 - a00 * a12;
  out[6] = a10 * a21 - a11 * a20;
  out[7] = a01 * a20 - a00 * a21;
  out[8] = a00 * a11 - a01 * a10;
  return out;
}
/**
 * Calculates the determinant of a mat3
 *
 * @param {ReadonlyMat3} a the source matrix
 * @returns {Number} determinant of a
 */

function determinant(a) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2];
  var a10 = a[3],
      a11 = a[4],
      a12 = a[5];
  var a20 = a[6],
      a21 = a[7],
      a22 = a[8];
  return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
}
/**
 * Multiplies two mat3's
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the first operand
 * @param {ReadonlyMat3} b the second operand
 * @returns {mat3} out
 */

function multiply(out, a, b) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2];
  var a10 = a[3],
      a11 = a[4],
      a12 = a[5];
  var a20 = a[6],
      a21 = a[7],
      a22 = a[8];
  var b00 = b[0],
      b01 = b[1],
      b02 = b[2];
  var b10 = b[3],
      b11 = b[4],
      b12 = b[5];
  var b20 = b[6],
      b21 = b[7],
      b22 = b[8];
  out[0] = b00 * a00 + b01 * a10 + b02 * a20;
  out[1] = b00 * a01 + b01 * a11 + b02 * a21;
  out[2] = b00 * a02 + b01 * a12 + b02 * a22;
  out[3] = b10 * a00 + b11 * a10 + b12 * a20;
  out[4] = b10 * a01 + b11 * a11 + b12 * a21;
  out[5] = b10 * a02 + b11 * a12 + b12 * a22;
  out[6] = b20 * a00 + b21 * a10 + b22 * a20;
  out[7] = b20 * a01 + b21 * a11 + b22 * a21;
  out[8] = b20 * a02 + b21 * a12 + b22 * a22;
  return out;
}
/**
 * Translate a mat3 by the given vector
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the matrix to translate
 * @param {ReadonlyVec2} v vector to translate by
 * @returns {mat3} out
 */

function translate(out, a, v) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2],
      a10 = a[3],
      a11 = a[4],
      a12 = a[5],
      a20 = a[6],
      a21 = a[7],
      a22 = a[8],
      x = v[0],
      y = v[1];
  out[0] = a00;
  out[1] = a01;
  out[2] = a02;
  out[3] = a10;
  out[4] = a11;
  out[5] = a12;
  out[6] = x * a00 + y * a10 + a20;
  out[7] = x * a01 + y * a11 + a21;
  out[8] = x * a02 + y * a12 + a22;
  return out;
}
/**
 * Rotates a mat3 by the given angle
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the matrix to rotate
 * @param {Number} rad the angle to rotate the matrix by
 * @returns {mat3} out
 */

function rotate(out, a, rad) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2],
      a10 = a[3],
      a11 = a[4],
      a12 = a[5],
      a20 = a[6],
      a21 = a[7],
      a22 = a[8],
      s = Math.sin(rad),
      c = Math.cos(rad);
  out[0] = c * a00 + s * a10;
  out[1] = c * a01 + s * a11;
  out[2] = c * a02 + s * a12;
  out[3] = c * a10 - s * a00;
  out[4] = c * a11 - s * a01;
  out[5] = c * a12 - s * a02;
  out[6] = a20;
  out[7] = a21;
  out[8] = a22;
  return out;
}
/**
 * Scales the mat3 by the dimensions in the given vec2
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the matrix to rotate
 * @param {ReadonlyVec2} v the vec2 to scale the matrix by
 * @returns {mat3} out
 **/

function scale(out, a, v) {
  var x = v[0],
      y = v[1];
  out[0] = x * a[0];
  out[1] = x * a[1];
  out[2] = x * a[2];
  out[3] = y * a[3];
  out[4] = y * a[4];
  out[5] = y * a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
/**
 * Creates a matrix from a vector translation
 * This is equivalent to (but much faster than):
 *
 *     mat3.identity(dest);
 *     mat3.translate(dest, dest, vec);
 *
 * @param {mat3} out mat3 receiving operation result
 * @param {ReadonlyVec2} v Translation vector
 * @returns {mat3} out
 */

function fromTranslation(out, v) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = v[0];
  out[7] = v[1];
  out[8] = 1;
  return out;
}
/**
 * Creates a matrix from a given angle
 * This is equivalent to (but much faster than):
 *
 *     mat3.identity(dest);
 *     mat3.rotate(dest, dest, rad);
 *
 * @param {mat3} out mat3 receiving operation result
 * @param {Number} rad the angle to rotate the matrix by
 * @returns {mat3} out
 */

function fromRotation(out, rad) {
  var s = Math.sin(rad),
      c = Math.cos(rad);
  out[0] = c;
  out[1] = s;
  out[2] = 0;
  out[3] = -s;
  out[4] = c;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
/**
 * Creates a matrix from a vector scaling
 * This is equivalent to (but much faster than):
 *
 *     mat3.identity(dest);
 *     mat3.scale(dest, dest, vec);
 *
 * @param {mat3} out mat3 receiving operation result
 * @param {ReadonlyVec2} v Scaling vector
 * @returns {mat3} out
 */

function fromScaling(out, v) {
  out[0] = v[0];
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = v[1];
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
/**
 * Copies the values from a mat2d into a mat3
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat2d} a the matrix to copy
 * @returns {mat3} out
 **/

function fromMat2d(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = 0;
  out[3] = a[2];
  out[4] = a[3];
  out[5] = 0;
  out[6] = a[4];
  out[7] = a[5];
  out[8] = 1;
  return out;
}
/**
 * Calculates a 3x3 matrix from the given quaternion
 *
 * @param {mat3} out mat3 receiving operation result
 * @param {ReadonlyQuat} q Quaternion to create matrix from
 *
 * @returns {mat3} out
 */

function fromQuat(out, q) {
  var x = q[0],
      y = q[1],
      z = q[2],
      w = q[3];
  var x2 = x + x;
  var y2 = y + y;
  var z2 = z + z;
  var xx = x * x2;
  var yx = y * x2;
  var yy = y * y2;
  var zx = z * x2;
  var zy = z * y2;
  var zz = z * z2;
  var wx = w * x2;
  var wy = w * y2;
  var wz = w * z2;
  out[0] = 1 - yy - zz;
  out[3] = yx - wz;
  out[6] = zx + wy;
  out[1] = yx + wz;
  out[4] = 1 - xx - zz;
  out[7] = zy - wx;
  out[2] = zx - wy;
  out[5] = zy + wx;
  out[8] = 1 - xx - yy;
  return out;
}
/**
 * Calculates a 3x3 normal matrix (transpose inverse) from the 4x4 matrix
 *
 * @param {mat3} out mat3 receiving operation result
 * @param {ReadonlyMat4} a Mat4 to derive the normal matrix from
 *
 * @returns {mat3} out
 */

function normalFromMat4(out, a) {
  var a00 = a[0],
      a01 = a[1],
      a02 = a[2],
      a03 = a[3];
  var a10 = a[4],
      a11 = a[5],
      a12 = a[6],
      a13 = a[7];
  var a20 = a[8],
      a21 = a[9],
      a22 = a[10],
      a23 = a[11];
  var a30 = a[12],
      a31 = a[13],
      a32 = a[14],
      a33 = a[15];
  var b00 = a00 * a11 - a01 * a10;
  var b01 = a00 * a12 - a02 * a10;
  var b02 = a00 * a13 - a03 * a10;
  var b03 = a01 * a12 - a02 * a11;
  var b04 = a01 * a13 - a03 * a11;
  var b05 = a02 * a13 - a03 * a12;
  var b06 = a20 * a31 - a21 * a30;
  var b07 = a20 * a32 - a22 * a30;
  var b08 = a20 * a33 - a23 * a30;
  var b09 = a21 * a32 - a22 * a31;
  var b10 = a21 * a33 - a23 * a31;
  var b11 = a22 * a33 - a23 * a32; // Calculate the determinant

  var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;

  if (!det) {
    return null;
  }

  det = 1.0 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  return out;
}
/**
 * Generates a 2D projection matrix with the given bounds
 *
 * @param {mat3} out mat3 frustum matrix will be written into
 * @param {number} width Width of your gl context
 * @param {number} height Height of gl context
 * @returns {mat3} out
 */

function projection(out, width, height) {
  out[0] = 2 / width;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = -2 / height;
  out[5] = 0;
  out[6] = -1;
  out[7] = 1;
  out[8] = 1;
  return out;
}
/**
 * Returns a string representation of a mat3
 *
 * @param {ReadonlyMat3} a matrix to represent as a string
 * @returns {String} string representation of the matrix
 */

function str(a) {
  return "mat3(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ")";
}
/**
 * Returns Frobenius norm of a mat3
 *
 * @param {ReadonlyMat3} a the matrix to calculate Frobenius norm of
 * @returns {Number} Frobenius norm
 */

function frob(a) {
  return Math.hypot(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8]);
}
/**
 * Adds two mat3's
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the first operand
 * @param {ReadonlyMat3} b the second operand
 * @returns {mat3} out
 */

function add(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  out[4] = a[4] + b[4];
  out[5] = a[5] + b[5];
  out[6] = a[6] + b[6];
  out[7] = a[7] + b[7];
  out[8] = a[8] + b[8];
  return out;
}
/**
 * Subtracts matrix b from matrix a
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the first operand
 * @param {ReadonlyMat3} b the second operand
 * @returns {mat3} out
 */

function subtract(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  out[3] = a[3] - b[3];
  out[4] = a[4] - b[4];
  out[5] = a[5] - b[5];
  out[6] = a[6] - b[6];
  out[7] = a[7] - b[7];
  out[8] = a[8] - b[8];
  return out;
}
/**
 * Multiply each element of the matrix by a scalar.
 *
 * @param {mat3} out the receiving matrix
 * @param {ReadonlyMat3} a the matrix to scale
 * @param {Number} b amount to scale the matrix's elements by
 * @returns {mat3} out
 */

function multiplyScalar(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  out[4] = a[4] * b;
  out[5] = a[5] * b;
  out[6] = a[6] * b;
  out[7] = a[7] * b;
  out[8] = a[8] * b;
  return out;
}
/**
 * Adds two mat3's after multiplying each element of the second operand by a scalar value.
 *
 * @param {mat3} out the receiving vector
 * @param {ReadonlyMat3} a the first operand
 * @param {ReadonlyMat3} b the second operand
 * @param {Number} scale the amount to scale b's elements by before adding
 * @returns {mat3} out
 */

function multiplyScalarAndAdd(out, a, b, scale) {
  out[0] = a[0] + b[0] * scale;
  out[1] = a[1] + b[1] * scale;
  out[2] = a[2] + b[2] * scale;
  out[3] = a[3] + b[3] * scale;
  out[4] = a[4] + b[4] * scale;
  out[5] = a[5] + b[5] * scale;
  out[6] = a[6] + b[6] * scale;
  out[7] = a[7] + b[7] * scale;
  out[8] = a[8] + b[8] * scale;
  return out;
}
/**
 * Returns whether or not the matrices have exactly the same elements in the same position (when compared with ===)
 *
 * @param {ReadonlyMat3} a The first matrix.
 * @param {ReadonlyMat3} b The second matrix.
 * @returns {Boolean} True if the matrices are equal, false otherwise.
 */

function exactEquals(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8];
}
/**
 * Returns whether or not the matrices have approximately the same elements in the same position.
 *
 * @param {ReadonlyMat3} a The first matrix.
 * @param {ReadonlyMat3} b The second matrix.
 * @returns {Boolean} True if the matrices are equal, false otherwise.
 */

function equals(a, b) {
  var a0 = a[0],
      a1 = a[1],
      a2 = a[2],
      a3 = a[3],
      a4 = a[4],
      a5 = a[5],
      a6 = a[6],
      a7 = a[7],
      a8 = a[8];
  var b0 = b[0],
      b1 = b[1],
      b2 = b[2],
      b3 = b[3],
      b4 = b[4],
      b5 = b[5],
      b6 = b[6],
      b7 = b[7],
      b8 = b[8];
  return Math.abs(a0 - b0) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= _common_js__rspack_import_0.EPSILON * Math.max(1.0, Math.abs(a8), Math.abs(b8));
}
/**
 * Alias for {@link mat3.multiply}
 * @function
 */

var mul = multiply;
/**
 * Alias for {@link mat3.subtract}
 * @function
 */

var sub = subtract;
__webpack_require__.d(__webpack_exports__, {
  add: () => (add),
  adjoint: () => (adjoint),
  clone: () => (clone),
  copy: () => (copy),
  create: () => (create),
  determinant: () => (determinant),
  equals: () => (equals),
  exactEquals: () => (exactEquals),
  frob: () => (frob),
  fromMat2d: () => (fromMat2d),
  fromMat4: () => (fromMat4),
  fromQuat: () => (fromQuat),
  fromRotation: () => (fromRotation),
  fromScaling: () => (fromScaling),
  fromTranslation: () => (fromTranslation),
  fromValues: () => (fromValues),
  identity: () => (identity),
  invert: () => (invert),
  mul: () => (mul),
  multiply: () => (multiply),
  multiplyScalar: () => (multiplyScalar),
  multiplyScalarAndAdd: () => (multiplyScalarAndAdd),
  normalFromMat4: () => (normalFromMat4),
  projection: () => (projection),
  rotate: () => (rotate),
  scale: () => (scale),
  set: () => (set),
  str: () => (str),
  sub: () => (sub),
  subtract: () => (subtract),
  translate: () => (translate),
  transpose: () => (transpose)
});


},
65752(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _BaseRenderingEngine_js__rspack_import_0 = __webpack_require__(65477);
/* import */ var _enums_Events_js__rspack_import_1 = __webpack_require__(33635);
/* import */ var _eventTarget_js__rspack_import_2 = __webpack_require__(45340);
/* import */ var _utilities_triggerEvent_js__rspack_import_3 = __webpack_require__(84444);
/* import */ var _utilities_logger_js__rspack_import_4 = __webpack_require__(34040);
/* import */ var _helpers_viewportTypeUsesCustomRenderingPipeline_js__rspack_import_5 = __webpack_require__(6167);
/* import */ var _helpers_getOrCreateCanvas_js__rspack_import_6 = __webpack_require__(567);
/* import */ var _vtkClasses_index_js__rspack_import_7 = __webpack_require__(44418);
/* import */ var _helpers_attachWebGLContextEvents_js__rspack_import_8 = __webpack_require__(60696);
/* import */ var _helpers_isWebGLContextLost_js__rspack_import_9 = __webpack_require__(34778);
/* import */ var _helpers_elementTouchAction_js__rspack_import_10 = __webpack_require__(39745);
/* import */ var _helpers_viewportTypeToViewportClass_js__rspack_import_11 = __webpack_require__(35586);












const log = _utilities_logger_js__rspack_import_4.coreLog.getLogger('RenderingEngine', 'TiledRenderingEngine');
class TiledRenderingEngine extends _BaseRenderingEngine_js__rspack_import_0/* ["default"] */.A {
    constructor(id) {
        super(id);
        this._skippedByLostContext = new Set();
        this._renderFlaggedViewports = () => {
            this._throwIfDestroyed();
            this._skippedByLostContext.clear();
            const renderStart = performance.now();
            const viewports = this._getViewportsAsArray();
            const eventDetailArray = [];
            const renderedViewports = [];
            try {
                if (this.offscreenMultiRenderWindow) {
                    this.performVtkDrawCall();
                }
                for (let i = 0; i < viewports.length; i++) {
                    const viewport = viewports[i];
                    if (this._needsRender.has(viewport.id)) {
                        const eventDetail = this.renderViewportUsingCustomOrVtkPipeline(viewport);
                        const skipped = this._skippedByLostContext.has(viewport.id);
                        if (!skipped && !this._waitsForStorage(viewport, renderStart)) {
                            eventDetailArray.push(eventDetail);
                            renderedViewports.push(viewport);
                        }
                        if (!skipped) {
                            viewport.setRendered();
                        }
                        this._needsRender.delete(viewport.id);
                        if (this._needsRender.size === 0) {
                            break;
                        }
                    }
                }
            }
            finally {
                this._animationFrameSet = false;
                this._animationFrameHandle = null;
            }
            eventDetailArray.forEach((eventDetail) => {
                if (!eventDetail?.element) {
                    return;
                }
                (0,_utilities_triggerEvent_js__rspack_import_3/* ["default"] */.A)(eventDetail.element, _enums_Events_js__rspack_import_1/* ["default"].IMAGE_RENDERED */.A.IMAGE_RENDERED, eventDetail);
            });
            this._notifyFidelityOfRenderedViewports(renderedViewports);
        };
        if (!this.useCPURendering) {
            this.ensureOffscreenResources();
        }
    }
    ensureOffscreenResources() {
        if (!this.offscreenMultiRenderWindow) {
            this.offscreenMultiRenderWindow =
                _vtkClasses_index_js__rspack_import_7/* .vtkOffscreenMultiRenderWindow.newInstance */.Ig.newInstance();
            this.offScreenCanvasContainer = Object.assign(document.createElement('div'), { width: 0, height: 0 });
            this.offscreenMultiRenderWindow.setContainer(this.offScreenCanvasContainer);
            (0,_helpers_attachWebGLContextEvents_js__rspack_import_8/* .attachWebGLContextEvents */.V)(this.offscreenMultiRenderWindow, this.id);
        }
    }
    enableVTKjsDrivenViewport(viewportInputEntry) {
        this.ensureOffscreenResources();
        const viewports = this._getViewportsAsArray();
        const viewportsDrivenByVtkJs = viewports.filter((vp) => (0,_helpers_viewportTypeUsesCustomRenderingPipeline_js__rspack_import_5/* ["default"] */.A)(vp.type) === false);
        const canvasesDrivenByVtkJs = viewportsDrivenByVtkJs.map((vp) => vp.canvas);
        const canvas = (0,_helpers_getOrCreateCanvas_js__rspack_import_6/* ["default"] */.Ay)(viewportInputEntry.element);
        canvasesDrivenByVtkJs.push(canvas);
        const { offScreenCanvasWidth, offScreenCanvasHeight } = this._resizeOffScreenCanvas(canvasesDrivenByVtkJs);
        const xOffset = this._resize(viewportsDrivenByVtkJs, offScreenCanvasWidth, offScreenCanvasHeight);
        const internalViewportEntry = { ...viewportInputEntry, canvas };
        this.addVtkjsDrivenViewport(internalViewportEntry, {
            offScreenCanvasWidth,
            offScreenCanvasHeight,
            xOffset,
        });
    }
    addVtkjsDrivenViewport(viewportInputEntry, offscreenCanvasProperties) {
        this.ensureOffscreenResources();
        const { element, canvas, viewportId, type, defaultOptions } = viewportInputEntry;
        element.tabIndex = -1;
        (0,_helpers_elementTouchAction_js__rspack_import_10/* .setElementTouchActionNone */.u)(element);
        const { offScreenCanvasWidth, offScreenCanvasHeight, xOffset } = offscreenCanvasProperties;
        const { sxStartDisplayCoords, syStartDisplayCoords, sxEndDisplayCoords, syEndDisplayCoords, sx, sy, sWidth, sHeight, } = this._getViewportCoordsOnOffScreenCanvas(viewportInputEntry, offScreenCanvasWidth, offScreenCanvasHeight, xOffset);
        this.offscreenMultiRenderWindow.addRenderer({
            viewport: [
                sxStartDisplayCoords,
                syStartDisplayCoords,
                sxEndDisplayCoords,
                syEndDisplayCoords,
            ],
            id: viewportId,
            background: defaultOptions.background
                ? defaultOptions.background
                : [0, 0, 0],
        });
        const viewportInput = {
            id: viewportId,
            element,
            renderingEngineId: this.id,
            type,
            canvas,
            sx,
            sy,
            sWidth,
            sHeight,
            defaultOptions: defaultOptions || {},
        };
        const ViewportClass = (0,_helpers_viewportTypeToViewportClass_js__rspack_import_11/* .getViewportClassForInput */.aZ)(viewportInputEntry);
        if (!ViewportClass) {
            throw new Error(`Viewport Type ${type} is not supported`);
        }
        const viewport = new ViewportClass(viewportInput);
        viewport.requestedType = viewportInputEntry.requestedType ?? type;
        this._viewports.set(viewportId, viewport);
        const eventDetail = {
            element,
            viewportId,
            renderingEngineId: this.id,
        };
        if (!viewport.suppressEvents) {
            (0,_utilities_triggerEvent_js__rspack_import_3/* ["default"] */.A)(_eventTarget_js__rspack_import_2/* ["default"] */.A, _enums_Events_js__rspack_import_1/* ["default"].ELEMENT_ENABLED */.A.ELEMENT_ENABLED, eventDetail);
        }
    }
    setVtkjsDrivenViewports(viewportInputEntries) {
        if (viewportInputEntries.length) {
            const vtkDrivenCanvases = viewportInputEntries.map((vp) => (0,_helpers_getOrCreateCanvas_js__rspack_import_6/* ["default"] */.Ay)(vp.element));
            vtkDrivenCanvases.forEach((canvas) => {
                const devicePixelRatio = window.devicePixelRatio || 1;
                const rect = canvas.getBoundingClientRect();
                canvas.width = rect.width * devicePixelRatio;
                canvas.height = rect.height * devicePixelRatio;
            });
            const { offScreenCanvasWidth, offScreenCanvasHeight } = this._resizeOffScreenCanvas(vtkDrivenCanvases);
            let xOffset = 0;
            for (let i = 0; i < viewportInputEntries.length; i++) {
                const vtkDrivenViewportInputEntry = viewportInputEntries[i];
                const canvas = vtkDrivenCanvases[i];
                const internalViewportEntry = {
                    ...vtkDrivenViewportInputEntry,
                    canvas,
                };
                this.addVtkjsDrivenViewport(internalViewportEntry, {
                    offScreenCanvasWidth,
                    offScreenCanvasHeight,
                    xOffset,
                });
                xOffset += canvas.width;
            }
        }
    }
    _resizeVTKViewports(vtkDrivenViewports, keepCamera = true, immediate = true) {
        const canvasesDrivenByVtkJs = vtkDrivenViewports.map((vp) => {
            return (0,_helpers_getOrCreateCanvas_js__rspack_import_6/* ["default"] */.Ay)(vp.element);
        });
        canvasesDrivenByVtkJs.forEach((canvas) => {
            const devicePixelRatio = window.devicePixelRatio || 1;
            canvas.width = canvas.clientWidth * devicePixelRatio;
            canvas.height = canvas.clientHeight * devicePixelRatio;
        });
        if (canvasesDrivenByVtkJs.length) {
            const { offScreenCanvasWidth, offScreenCanvasHeight } = this._resizeOffScreenCanvas(canvasesDrivenByVtkJs);
            this._resize(vtkDrivenViewports, offScreenCanvasWidth, offScreenCanvasHeight);
        }
        vtkDrivenViewports.forEach((vp) => {
            const prevCamera = vp.getCamera();
            const rotation = vp.getRotation();
            const { flipHorizontal } = prevCamera;
            const resizeResetViewport = vp;
            if (resizeResetViewport.resetViewStateForResize) {
                resizeResetViewport.resetViewStateForResize();
            }
            else {
                resizeResetViewport.resetCameraForResize();
            }
            const displayArea = vp.getDisplayArea();
            if (keepCamera) {
                if (displayArea) {
                    if (flipHorizontal) {
                        vp.setCamera({ flipHorizontal });
                    }
                    if (rotation) {
                        vp.setViewPresentation({ rotation });
                    }
                }
                else {
                    vp.setCamera(prevCamera);
                }
            }
        });
        if (immediate) {
            this.render();
        }
    }
    performVtkDrawCall() {
        const { offscreenMultiRenderWindow } = this;
        if ((0,_helpers_isWebGLContextLost_js__rspack_import_9/* ["default"] */.A)(offscreenMultiRenderWindow)) {
            return;
        }
        const renderWindow = offscreenMultiRenderWindow.getRenderWindow();
        const renderers = offscreenMultiRenderWindow.getRenderers();
        if (!renderers.length) {
            return;
        }
        for (let i = 0; i < renderers.length; i++) {
            const { renderer, id } = renderers[i];
            const viewportId = id.split('::')[0];
            if (this._needsRender.has(viewportId)) {
                renderer.setDraw(true);
            }
            else {
                renderer.setDraw(false);
            }
        }
        try {
            renderWindow.render();
        }
        catch (error) {
            if (!(0,_helpers_isWebGLContextLost_js__rspack_import_9/* ["default"] */.A)(offscreenMultiRenderWindow)) {
                throw error;
            }
            log.warn('a draw ended because its WebGL context was lost during it', error);
        }
        finally {
            for (let i = 0; i < renderers.length; i++) {
                renderers[i].renderer.setDraw(false);
            }
        }
    }
    renderViewportUsingCustomOrVtkPipeline(viewport) {
        let eventDetail;
        if (viewport.sWidth < (/* inlined export .VIEWPORT_MIN_SIZE */2) ||
            viewport.sHeight < (/* inlined export .VIEWPORT_MIN_SIZE */2)) {
            log.warn('Viewport is too small', viewport.sWidth, viewport.sHeight);
            return;
        }
        if ((0,_helpers_viewportTypeUsesCustomRenderingPipeline_js__rspack_import_5/* ["default"] */.A)(viewport.type) === true) {
            eventDetail =
                viewport.customRenderViewportToCanvas();
        }
        else {
            if (!this.offscreenMultiRenderWindow) {
                throw new Error('GPU not available, and using a viewport with no custom render pipeline.');
            }
            const { offscreenMultiRenderWindow } = this;
            if ((0,_helpers_isWebGLContextLost_js__rspack_import_9/* ["default"] */.A)(offscreenMultiRenderWindow)) {
                this._skippedByLostContext.add(viewport.id);
                return;
            }
            const openGLRenderWindow = offscreenMultiRenderWindow.getOpenGLRenderWindow();
            const context = openGLRenderWindow.get3DContext();
            if (!context) {
                this._skippedByLostContext.add(viewport.id);
                return;
            }
            eventDetail = this._renderViewportFromVtkCanvasToOnscreenCanvas(viewport, context.canvas);
        }
        return eventDetail;
    }
    _renderViewportFromVtkCanvasToOnscreenCanvas(viewport, offScreenCanvas) {
        const { element, canvas, sx, sy, sWidth, sHeight, id: viewportId, renderingEngineId, suppressEvents, } = viewport;
        const { width: dWidth, height: dHeight } = canvas;
        const onScreenContext = canvas.getContext('2d');
        onScreenContext.drawImage(offScreenCanvas, sx, sy, sWidth, sHeight, 0, 0, dWidth, dHeight);
        return {
            element,
            suppressEvents,
            viewportId,
            renderingEngineId,
            viewportStatus: viewport.viewportStatus,
        };
    }
    _resizeOffScreenCanvas(canvasesDrivenByVtkJs) {
        const { offScreenCanvasContainer, offscreenMultiRenderWindow } = this;
        const offScreenCanvasHeight = Math.max(...canvasesDrivenByVtkJs.map((canvas) => canvas.height));
        let offScreenCanvasWidth = 0;
        canvasesDrivenByVtkJs.forEach((canvas) => {
            offScreenCanvasWidth += canvas.width;
        });
        offScreenCanvasContainer.width = offScreenCanvasWidth;
        offScreenCanvasContainer.height = offScreenCanvasHeight;
        offscreenMultiRenderWindow.resize();
        return { offScreenCanvasWidth, offScreenCanvasHeight };
    }
    _resize(viewportsDrivenByVtkJs, offScreenCanvasWidth, offScreenCanvasHeight) {
        let _xOffset = 0;
        for (let i = 0; i < viewportsDrivenByVtkJs.length; i++) {
            const viewport = viewportsDrivenByVtkJs[i];
            const { sxStartDisplayCoords, syStartDisplayCoords, sxEndDisplayCoords, syEndDisplayCoords, sx, sy, sWidth, sHeight, } = this._getViewportCoordsOnOffScreenCanvas(viewport, offScreenCanvasWidth, offScreenCanvasHeight, _xOffset);
            _xOffset += viewport.canvas.width;
            viewport.sx = sx;
            viewport.sy = sy;
            viewport.sWidth = sWidth;
            viewport.sHeight = sHeight;
            const renderer = this.offscreenMultiRenderWindow.getRenderer(viewport.id);
            renderer.setViewport(sxStartDisplayCoords, syStartDisplayCoords, sxEndDisplayCoords, syEndDisplayCoords);
        }
        return _xOffset;
    }
    _getViewportCoordsOnOffScreenCanvas(viewport, offScreenCanvasWidth, offScreenCanvasHeight, _xOffset) {
        const { canvas } = viewport;
        const { width: sWidth, height: sHeight } = canvas;
        const sx = _xOffset;
        const sy = 0;
        const sxStartDisplayCoords = sx / offScreenCanvasWidth;
        const syStartDisplayCoords = sy + (offScreenCanvasHeight - sHeight) / offScreenCanvasHeight;
        const sWidthDisplayCoords = sWidth / offScreenCanvasWidth;
        const sHeightDisplayCoords = sHeight / offScreenCanvasHeight;
        return {
            sxStartDisplayCoords,
            syStartDisplayCoords,
            sxEndDisplayCoords: sxStartDisplayCoords + sWidthDisplayCoords,
            syEndDisplayCoords: syStartDisplayCoords + sHeightDisplayCoords,
            sx,
            sy,
            sWidth,
            sHeight,
        };
    }
}
/* export default */ __webpack_exports__.A = (TiledRenderingEngine);


},
2448(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _renderingEngineCache_js__rspack_import_0 = __webpack_require__(91878);

function getRenderingEngine(id) {
    return _renderingEngineCache_js__rspack_import_0/* ["default"].get */.A.get(id);
}
function getRenderingEngines() {
    return _renderingEngineCache_js__rspack_import_0/* ["default"].getAll */.A.getAll();
}
/* export default */ __webpack_exports__.Ay = (getRenderingEngine);

__webpack_require__.d(__webpack_exports__, {
  lD: () => (getRenderingEngine),
  qO: () => (getRenderingEngines)
});


},
45892(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _now_js__rspack_import_0 = __webpack_require__(49650);
/* import */ var _generateColorLUT_js__rspack_import_1 = __webpack_require__(83199);
/* import */ var _storedColorPixelDataToCanvasImageData_js__rspack_import_2 = __webpack_require__(5026);
/* import */ var _storedRGBAPixelDataToCanvasImageData_js__rspack_import_3 = __webpack_require__(90171);
/* import */ var _setToPixelCoordinateSystem_js__rspack_import_4 = __webpack_require__(70608);
/* import */ var _doesImageNeedToBeRendered_js__rspack_import_5 = __webpack_require__(1601);
/* import */ var _initializeRenderCanvas_js__rspack_import_6 = __webpack_require__(32514);
/* import */ var _saveLastRendered_js__rspack_import_7 = __webpack_require__(31688);
/* import */ var _getOrCreateCanvas_js__rspack_import_8 = __webpack_require__(567);
/* import */ var _enums_VOILUTFunctionType_js__rspack_import_9 = __webpack_require__(49221);
/* import */ var _utilities_voiLUTFunction_js__rspack_import_10 = __webpack_require__(29795);











function getLut(image, viewport) {
    if (image.cachedLut !== undefined &&
        image.cachedLut.windowCenter === viewport.voi.windowCenter &&
        image.cachedLut.windowWidth === viewport.voi.windowWidth &&
        image.cachedLut.voiLUTFunction === viewport.voi.voiLUTFunction &&
        image.cachedLut.invert === viewport.invert) {
        return image.cachedLut.lutArray;
    }
    (0,_generateColorLUT_js__rspack_import_1/* ["default"] */.A)(image, viewport.voi.windowWidth, viewport.voi.windowCenter, viewport.invert, undefined, viewport.voi.voiLUTFunction);
    image.cachedLut.windowWidth = viewport.voi.windowWidth;
    image.cachedLut.windowCenter = viewport.voi.windowCenter;
    image.cachedLut.voiLUTFunction = viewport.voi.voiLUTFunction;
    image.cachedLut.invert = viewport.invert;
    return image.cachedLut.lutArray;
}
function fillColorImageData(image, viewport, data) {
    const start = (0,_now_js__rspack_import_0/* ["default"] */.A)();
    const colorLUT = getLut(image, viewport);
    image.stats = image.stats || {};
    image.stats.lastLutGenerateTime = (0,_now_js__rspack_import_0/* ["default"] */.A)() - start;
    if (image.rgba) {
        (0,_storedRGBAPixelDataToCanvasImageData_js__rspack_import_3/* ["default"] */.A)(image, colorLUT, data);
    }
    else {
        (0,_storedColorPixelDataToCanvasImageData_js__rspack_import_2/* ["default"] */.A)(image, colorLUT, data);
    }
}
function getRenderCanvas(enabledElement, image, invalidated) {
    const canvasWasColor = enabledElement.renderingTools.lastRenderedIsColor;
    if (!enabledElement.renderingTools.renderCanvas || !canvasWasColor) {
        enabledElement.renderingTools.renderCanvas = (0,_getOrCreateCanvas_js__rspack_import_8/* .createCanvas */.Nw)(null, image.width, image.height);
    }
    const renderCanvas = enabledElement.renderingTools.renderCanvas;
    const { windowWidth, windowCenter, voiLUTFunction } = enabledElement.viewport.voi;
    if ((windowWidth === 256 || windowWidth === 255) &&
        (windowCenter === 128 || windowCenter === 127) &&
        (0,_utilities_voiLUTFunction_js__rspack_import_10/* .getValidVOILUTFunction */.y)(voiLUTFunction) === _enums_VOILUTFunctionType_js__rspack_import_9/* ["default"].LINEAR */.A.LINEAR &&
        !enabledElement.viewport.invert &&
        image.getCanvas &&
        image.getCanvas()) {
        return image.getCanvas();
    }
    if (!(0,_doesImageNeedToBeRendered_js__rspack_import_5/* ["default"] */.A)(enabledElement, image) && !invalidated) {
        return renderCanvas;
    }
    if (!enabledElement.renderingTools.renderCanvasContext ||
        renderCanvas.width !== image.width ||
        renderCanvas.height !== image.height) {
        (0,_initializeRenderCanvas_js__rspack_import_6/* ["default"] */.A)(enabledElement, image);
    }
    const renderCanvasData = enabledElement.renderingTools.renderCanvasData;
    const renderCanvasContext = enabledElement.renderingTools.renderCanvasContext;
    fillColorImageData(image, enabledElement.viewport, renderCanvasData.data);
    const start = (0,_now_js__rspack_import_0/* ["default"] */.A)();
    renderCanvasContext.putImageData(renderCanvasData, 0, 0);
    image.stats.lastPutImageDataTime = (0,_now_js__rspack_import_0/* ["default"] */.A)() - start;
    return renderCanvas;
}
function renderColorImage(enabledElement, invalidated) {
    if (enabledElement === undefined) {
        throw new Error('renderColorImage: enabledElement parameter must not be undefined');
    }
    const image = enabledElement.image;
    if (image === undefined) {
        throw new Error('renderColorImage: image must be loaded before it can be drawn');
    }
    const context = enabledElement.canvas.getContext('2d');
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = 'black';
    context.fillRect(0, 0, enabledElement.canvas.width, enabledElement.canvas.height);
    context.imageSmoothingEnabled = !enabledElement.viewport.pixelReplication;
    (0,_setToPixelCoordinateSystem_js__rspack_import_4/* ["default"] */.A)(enabledElement, context);
    const renderCanvas = getRenderCanvas(enabledElement, image, invalidated);
    const sx = enabledElement.viewport.displayedArea.tlhc.x - 1;
    const sy = enabledElement.viewport.displayedArea.tlhc.y - 1;
    const width = enabledElement.viewport.displayedArea.brhc.x - sx;
    const height = enabledElement.viewport.displayedArea.brhc.y - sy;
    context.drawImage(renderCanvas, sx, sy, width, height, 0, 0, width, height);
    enabledElement.renderingTools = (0,_saveLastRendered_js__rspack_import_7/* ["default"] */.A)(enabledElement);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (fillColorImageData),
  f: () => (renderColorImage)
});


},
62252(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _storedPixelDataToCanvasImageData_js__rspack_import_0 = __webpack_require__(69033);
/* import */ var _storedPixelDataToCanvasImageDataPET_js__rspack_import_1 = __webpack_require__(88152);
/* import */ var _storedPixelDataToCanvasImageDataRGBA_js__rspack_import_2 = __webpack_require__(58503);
/* import */ var _setToPixelCoordinateSystem_js__rspack_import_3 = __webpack_require__(70608);
/* import */ var _now_js__rspack_import_4 = __webpack_require__(49650);
/* import */ var _getLut_js__rspack_import_5 = __webpack_require__(2320);
/* import */ var _doesImageNeedToBeRendered_js__rspack_import_6 = __webpack_require__(1601);
/* import */ var _initializeRenderCanvas_js__rspack_import_7 = __webpack_require__(32514);
/* import */ var _saveLastRendered_js__rspack_import_8 = __webpack_require__(31688);
/* import */ var _getVOILut_js__rspack_import_9 = __webpack_require__(13293);
/* import */ var _getOrCreateCanvas_js__rspack_import_10 = __webpack_require__(567);











function getPreScaledVOIFunction(viewport) {
    const { windowWidth, windowCenter, voiLUTFunction } = viewport.voi;
    const voiFunction = (0,_getVOILut_js__rspack_import_9/* ["default"] */.A)(windowWidth, windowCenter, viewport.voiLUT, voiLUTFunction);
    return viewport.invert ? (value) => 255 - voiFunction(value) : voiFunction;
}
function fillGrayscaleImageData(image, viewport, invalidated, data, useAlphaChannel = true) {
    image.stats = image.stats || {};
    if (viewport.modality === 'PT' && image.isPreScaled) {
        (0,_storedPixelDataToCanvasImageDataPET_js__rspack_import_1/* ["default"] */.A)(image, getPreScaledVOIFunction(viewport), data);
    }
    else {
        const lut = (0,_getLut_js__rspack_import_5/* ["default"] */.A)(image, viewport, invalidated);
        if (useAlphaChannel) {
            (0,_storedPixelDataToCanvasImageData_js__rspack_import_0/* ["default"] */.A)(image, lut, data);
        }
        else {
            (0,_storedPixelDataToCanvasImageDataRGBA_js__rspack_import_2/* ["default"] */.A)(image, lut, data);
        }
    }
}
function getRenderCanvas(enabledElement, image, invalidated, useAlphaChannel = true) {
    const canvasWasColor = enabledElement.renderingTools.lastRenderedIsColor;
    if (!enabledElement.renderingTools.renderCanvas || canvasWasColor) {
        enabledElement.renderingTools.renderCanvas = (0,_getOrCreateCanvas_js__rspack_import_10/* .createCanvas */.Nw)(null, image.width, image.height);
        (0,_initializeRenderCanvas_js__rspack_import_7/* ["default"] */.A)(enabledElement, image);
    }
    const renderCanvas = enabledElement.renderingTools.renderCanvas;
    if (!(0,_doesImageNeedToBeRendered_js__rspack_import_6/* ["default"] */.A)(enabledElement, image) && !invalidated) {
        return renderCanvas;
    }
    if (renderCanvas.width !== image.width ||
        renderCanvas.height !== image.height) {
        (0,_initializeRenderCanvas_js__rspack_import_7/* ["default"] */.A)(enabledElement, image);
    }
    image.stats = image.stats || {};
    const renderCanvasData = enabledElement.renderingTools.renderCanvasData;
    const renderCanvasContext = enabledElement.renderingTools.renderCanvasContext;
    let start = (0,_now_js__rspack_import_4/* ["default"] */.A)();
    image.stats.lastLutGenerateTime = (0,_now_js__rspack_import_4/* ["default"] */.A)() - start;
    fillGrayscaleImageData(image, enabledElement.viewport, invalidated, renderCanvasData.data, useAlphaChannel);
    start = (0,_now_js__rspack_import_4/* ["default"] */.A)();
    renderCanvasContext.putImageData(renderCanvasData, 0, 0);
    image.stats.lastPutImageDataTime = (0,_now_js__rspack_import_4/* ["default"] */.A)() - start;
    return renderCanvas;
}
function renderGrayscaleImage(enabledElement, invalidated) {
    if (enabledElement === undefined) {
        throw new Error('drawImage: enabledElement parameter must not be undefined');
    }
    const image = enabledElement.image;
    if (image === undefined) {
        throw new Error('drawImage: image must be loaded before it can be drawn');
    }
    const context = enabledElement.canvas.getContext('2d');
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = 'black';
    context.fillRect(0, 0, enabledElement.canvas.width, enabledElement.canvas.height);
    context.imageSmoothingEnabled = !enabledElement.viewport.pixelReplication;
    (0,_setToPixelCoordinateSystem_js__rspack_import_3/* ["default"] */.A)(enabledElement, context);
    const renderCanvas = getRenderCanvas(enabledElement, image, invalidated);
    const sx = enabledElement.viewport.displayedArea.tlhc.x - 1;
    const sy = enabledElement.viewport.displayedArea.tlhc.y - 1;
    const width = enabledElement.viewport.displayedArea.brhc.x - sx;
    const height = enabledElement.viewport.displayedArea.brhc.y - sy;
    context.drawImage(renderCanvas, sx, sy, width, height, 0, 0, width, height);
    enabledElement.renderingTools = (0,_saveLastRendered_js__rspack_import_8/* ["default"] */.A)(enabledElement);
}

__webpack_require__.d(__webpack_exports__, {
  GY: () => (fillGrayscaleImageData),
  jr: () => (renderGrayscaleImage)
});


},
74518(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _setToPixelCoordinateSystem_js__rspack_import_0 = __webpack_require__(70608);
/* import */ var _now_js__rspack_import_1 = __webpack_require__(49650);
/* import */ var _initializeRenderCanvas_js__rspack_import_2 = __webpack_require__(32514);
/* import */ var _getLut_js__rspack_import_3 = __webpack_require__(2320);
/* import */ var _saveLastRendered_js__rspack_import_4 = __webpack_require__(31688);
/* import */ var _doesImageNeedToBeRendered_js__rspack_import_5 = __webpack_require__(1601);
/* import */ var _storedPixelDataToCanvasImageDataPseudocolorLUT_js__rspack_import_6 = __webpack_require__(63083);
/* import */ var _storedPixelDataToCanvasImageDataPseudocolorLUTPET_js__rspack_import_7 = __webpack_require__(79606);
/* import */ var _colors_index_js__rspack_import_8 = __webpack_require__(65191);
/* import */ var _computeAutoVoi_js__rspack_import_9 = __webpack_require__(61996);
/* import */ var _enums_VOILUTFunctionType_js__rspack_import_10 = __webpack_require__(49221);
/* import */ var _utilities_voiLUTFunction_js__rspack_import_11 = __webpack_require__(29795);
/* import */ var _utilities_clamp_js__rspack_import_12 = __webpack_require__(20637);
/* import */ var _utilities_windowLevel_js__rspack_import_13 = __webpack_require__(30344);
/* import */ var _getOrCreateCanvas_js__rspack_import_14 = __webpack_require__(567);
/* import */ var _utilities_logger_js__rspack_import_15 = __webpack_require__(34040);
















const log = _utilities_logger_js__rspack_import_15.coreLog.getLogger('RenderingEngine', 'renderPseudoColorImage');
function getColormapLut(image, viewport, invalidated) {
    const lutViewport = { ...viewport, voiLUT: undefined };
    (0,_computeAutoVoi_js__rspack_import_9/* ["default"] */.A)(lutViewport, image);
    viewport.voi = lutViewport.voi;
    const { voiLUTFunction } = viewport.voi;
    const isSigmoid = (0,_utilities_voiLUTFunction_js__rspack_import_11/* .getValidVOILUTFunction */.y)(voiLUTFunction) ===
        _enums_VOILUTFunctionType_js__rspack_import_10/* ["default"].SAMPLED_SIGMOID */.A.SAMPLED_SIGMOID;
    lutViewport.voi = {
        ...viewport.voi,
        voiLUTFunction: isSigmoid ? _enums_VOILUTFunctionType_js__rspack_import_10/* ["default"].LINEAR */.A.LINEAR : voiLUTFunction,
    };
    return (0,_getLut_js__rspack_import_3/* ["default"] */.A)(image, lutViewport, invalidated);
}
function getRenderCanvas(enabledElement, image, invalidated) {
    if (!enabledElement.renderingTools.renderCanvas) {
        enabledElement.renderingTools.renderCanvas = (0,_getOrCreateCanvas_js__rspack_import_14/* .createCanvas */.Nw)(null, image.width, image.height);
    }
    const renderCanvas = enabledElement.renderingTools.renderCanvas;
    const colormap = resolveColormap(enabledElement);
    const colormapId = colormap.getId();
    if (!(0,_doesImageNeedToBeRendered_js__rspack_import_5/* ["default"] */.A)(enabledElement, image) &&
        !invalidated &&
        enabledElement.renderingTools.colormapId === colormapId) {
        return renderCanvas;
    }
    if (!enabledElement.renderingTools.renderCanvasContext ||
        renderCanvas.width !== image.width ||
        renderCanvas.height !== image.height) {
        (0,_initializeRenderCanvas_js__rspack_import_2/* ["default"] */.A)(enabledElement, image);
    }
    const renderCanvasData = enabledElement.renderingTools.renderCanvasData;
    const renderCanvasContext = enabledElement.renderingTools.renderCanvasContext;
    fillPseudoColorImageData(enabledElement, colormap, invalidated, renderCanvasData.data);
    const start = (0,_now_js__rspack_import_1/* ["default"] */.A)();
    renderCanvasContext.putImageData(renderCanvasData, 0, 0);
    image.stats.lastPutImageDataTime = (0,_now_js__rspack_import_1/* ["default"] */.A)() - start;
    return renderCanvas;
}
function resolveColormap(enabledElement) {
    let colormap = enabledElement.viewport.colormap || enabledElement.options.colormap;
    if (enabledElement.options && enabledElement.options.colormap) {
        log.warn('enabledElement.options.colormap is deprecated. Use enabledElement.viewport.colormap instead');
    }
    if (colormap && typeof colormap === 'string') {
        colormap = _colors_index_js__rspack_import_8/* .resolveCPUFallbackColormap */.Qu(colormap);
    }
    else if (colormap &&
        typeof colormap === 'object' &&
        typeof colormap.getId !== 'function') {
        colormap = _colors_index_js__rspack_import_8/* .resolveCPUFallbackColormap */.Qu(colormap);
    }
    if (!colormap) {
        throw new Error('renderPseudoColorImage: colormap not found.');
    }
    return colormap;
}
function fillPseudoColorImageData(enabledElement, colormap, invalidated, data) {
    const { image, viewport } = enabledElement;
    image.stats = image.stats || {};
    const colormapId = colormap.getId();
    const start = (0,_now_js__rspack_import_1/* ["default"] */.A)();
    if (!enabledElement.renderingTools.colorLUT ||
        invalidated ||
        enabledElement.renderingTools.colormapId !== colormapId) {
        colormap.setNumberOfColors(256);
        enabledElement.renderingTools.colorLUT = colormap.createLookupTable();
        enabledElement.renderingTools.colormapId = colormapId;
    }
    const colorLUT = enabledElement.renderingTools.colorLUT;
    if (viewport.modality === 'PT') {
        const { windowWidth, windowCenter, voiLUTFunction } = viewport.voi;
        const { lower: minimum, upper: maximum } = (0,_utilities_windowLevel_js__rspack_import_13.toLowHighRange)(windowWidth, windowCenter, voiLUTFunction);
        const range = maximum - minimum;
        const collectedMultiplierTerms = 255.0 / range;
        const ramp = range > 0
            ? (value) => (value - minimum) * collectedMultiplierTerms
            : (value) => (value > minimum ? 255 : 0);
        let petVOILutFunction;
        if (viewport.invert) {
            petVOILutFunction = (value) => {
                return (0,_utilities_clamp_js__rspack_import_12/* .clamp */.q)(Math.floor(255 - ramp(value)), 0, 255);
            };
        }
        else {
            petVOILutFunction = (value) => {
                return (0,_utilities_clamp_js__rspack_import_12/* .clamp */.q)(Math.floor(ramp(value)), 0, 255);
            };
        }
        (0,_storedPixelDataToCanvasImageDataPseudocolorLUTPET_js__rspack_import_7/* ["default"] */.A)(image, petVOILutFunction, colorLUT, data);
    }
    else {
        const lut = getColormapLut(image, viewport, invalidated);
        image.stats.lastLutGenerateTime = (0,_now_js__rspack_import_1/* ["default"] */.A)() - start;
        (0,_storedPixelDataToCanvasImageDataPseudocolorLUT_js__rspack_import_6/* ["default"] */.A)(image, lut, colorLUT, data);
    }
}
function renderPseudoColorImage(enabledElement, invalidated) {
    if (enabledElement === undefined) {
        throw new Error('drawImage: enabledElement parameter must not be undefined');
    }
    const image = enabledElement.image;
    if (image === undefined) {
        throw new Error('drawImage: image must be loaded before it can be drawn');
    }
    const context = enabledElement.canvas.getContext('2d');
    context.setTransform(1, 0, 0, 1, 0, 0);
    if (enabledElement.options?.transparentBackground) {
        context.clearRect(0, 0, enabledElement.canvas.width, enabledElement.canvas.height);
    }
    else {
        context.fillStyle = 'black';
        context.fillRect(0, 0, enabledElement.canvas.width, enabledElement.canvas.height);
    }
    context.imageSmoothingEnabled = !enabledElement.viewport.pixelReplication;
    (0,_setToPixelCoordinateSystem_js__rspack_import_0/* ["default"] */.A)(enabledElement, context);
    const renderCanvas = getRenderCanvas(enabledElement, image, invalidated);
    const sx = enabledElement.viewport.displayedArea.tlhc.x - 1;
    const sy = enabledElement.viewport.displayedArea.tlhc.y - 1;
    const width = enabledElement.viewport.displayedArea.brhc.x - sx;
    const height = enabledElement.viewport.displayedArea.brhc.y - sy;
    context.drawImage(renderCanvas, sx, sy, width, height, 0, 0, width, height);
    enabledElement.renderingTools = (0,_saveLastRendered_js__rspack_import_4/* ["default"] */.A)(enabledElement);
}

__webpack_require__.d(__webpack_exports__, {
  Gh: () => (fillPseudoColorImageData),
  ei: () => (resolveColormap),
  lD: () => (renderPseudoColorImage)
});


},
19564(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _kitware_vtk_js_Common_DataModel_ImageData_js__rspack_import_0 = __webpack_require__(41698);
/* import */ var _utilities_imageIdToURI_js__rspack_import_1 = __webpack_require__(60465);
/* import */ var _utilities_VoxelManager_js__rspack_import_2 = __webpack_require__(60719);
/* import */ var _utilities_CompositeVoxelManager_js__rspack_import_3 = __webpack_require__(86998);
/* import */ var _volumeTextureStore_js__rspack_import_4 = __webpack_require__(82340);
/* import */ var _utilities_voxelGrid_index_js__rspack_import_5 = __webpack_require__(49617);
/* import */ var _RenderingEngine_vtkClasses_index_js__rspack_import_6 = __webpack_require__(44418);
/* import */ var _enums_ImageQualityStatus_js__rspack_import_7 = __webpack_require__(7330);
/* import */ var _enums_VoxelStatistics_js__rspack_import_8 = __webpack_require__(10475);
/* import */ var _enums_Events_js__rspack_import_9 = __webpack_require__(33635);
/* import */ var _eventTarget_js__rspack_import_10 = __webpack_require__(45340);
/* import */ var _utilities_triggerEvent_js__rspack_import_11 = __webpack_require__(84444);
/* import */ var _cache_js__rspack_import_12 = __webpack_require__(73998);
/* import */ var _utilities_logger_js__rspack_import_13 = __webpack_require__(34040);














const log = _utilities_logger_js__rspack_import_13.coreLog.getLogger('cache', 'ImageVolume');
const FULL_RESOLUTION_TEXTURE_SET = 'full-resolution/full-extent';
function markSlice(slot, slice) {
    slot.texture.setUpdatedFrame(slice);
}
class ImageVolume {
    get numTimePoints() {
        return typeof this.numDimensionGroups === 'number'
            ? this.numDimensionGroups
            : 1;
    }
    constructor(props) {
        this._imageIdsIndexMap = new Map();
        this._imageURIsIndexMap = new Map();
        this.cornerstoneImageMetaData = null;
        this.isPreScaled = false;
        this.numFrames = null;
        const { imageIds, scaling, dimensions, spacing, origin, direction, dataType, volumeId, referencedVolumeId, metadata, referencedImageIds, additionalDetails, voxelManager, numberOfComponents, reductionStatistic, } = props;
        if (!dataType) {
            throw new Error('Data type is required, please provide a data type as string such as "Uint8Array", "Float32Array", etc.');
        }
        let { imageData } = props;
        this.suppressWarnings = true;
        this.imageIds = imageIds;
        this.volumeId = volumeId;
        this.metadata = metadata;
        this.dimensions = dimensions;
        this.spacing = spacing;
        this.origin = origin;
        this.direction = direction;
        this.dataType = dataType;
        this.reductionStatistic = reductionStatistic;
        this._numberOfComponents = numberOfComponents || 1;
        this.hasPixelSpacing =
            Number.isFinite(spacing[0]) &&
                spacing[0] > 0 &&
                Number.isFinite(spacing[1]) &&
                spacing[1] > 0;
        this.voxelManager =
            voxelManager ??
                _utilities_VoxelManager_js__rspack_import_2/* ["default"].createImageVolumeVoxelManager */.A.createImageVolumeVoxelManager({
                    dimensions,
                    imageIds,
                    numberOfComponents,
                    id: volumeId,
                    dataType,
                });
        this.numVoxels =
            this.dimensions[0] * this.dimensions[1] * this.dimensions[2];
        if (!imageData) {
            imageData = _kitware_vtk_js_Common_DataModel_ImageData_js__rspack_import_0/* ["default"].newInstance */.Ay.newInstance();
            imageData.setDimensions(dimensions);
            imageData.setSpacing(spacing);
            imageData.setDirection(direction);
            imageData.setOrigin(origin);
        }
        imageData.set({
            dataType: dataType,
            voxelManager: this.voxelManager,
            id: volumeId,
            numberOfComponents: numberOfComponents || 1,
        }, this.suppressWarnings);
        imageData.set({
            hasScalarVolume: false,
        }, this.suppressWarnings);
        this.imageData = imageData;
        this.numFrames = this._getNumFrames();
        this._reprocessImageIds();
        if (scaling) {
            this.scaling = scaling;
        }
        if (referencedVolumeId) {
            this.referencedVolumeId = referencedVolumeId;
        }
        if (referencedImageIds) {
            this.referencedImageIds = referencedImageIds;
        }
        if (additionalDetails) {
            this.additionalDetails = additionalDetails;
        }
    }
    get sizeInBytes() {
        return this.voxelManager.sizeInBytes;
    }
    get voxelGrid() {
        return {
            origin: [...this.origin],
            direction: [...this.direction],
            spacing: [...this.spacing],
            dimensions: [...this.dimensions],
        };
    }
    deliveredRegions() {
        return undefined;
    }
    get reductionStatistic() {
        return this._reductionStatistic;
    }
    set reductionStatistic(statistic) {
        if (statistic === this._reductionStatistic) {
            return;
        }
        const effective = statistic ?? _enums_VoxelStatistics_js__rspack_import_8/* ["default"].Average */.A.Average;
        const reducedWithAnother = this.textureSets.some((set) => set.name !== FULL_RESOLUTION_TEXTURE_SET && set.statistic !== effective);
        if (reducedWithAnother) {
            log.warn(`reductionStatistic of ${this.volumeId} changed to ${statistic} after a reduction with another statistic; existing reduced textures do not match it.`);
        }
        this._reductionStatistic = statistic;
    }
    resetCompositeVoxelManager() {
        this._compositeVoxelManager = undefined;
    }
    get compositeVoxelManager() {
        const primary = this.voxelManager;
        if (!this._compositeVoxelManager ||
            this._compositeVoxelManager.primary !== primary) {
            const delivered = this.deliveredRegions();
            this._compositeVoxelManager = new _utilities_CompositeVoxelManager_js__rspack_import_3/* ["default"] */.Ay({
                primary,
                grid: this.voxelGrid,
                delivered,
                quality: delivered === undefined
                    ? _enums_ImageQualityStatus_js__rspack_import_7/* ["default"].FULL_RESOLUTION */.A.FULL_RESOLUTION
                    : undefined,
                id: `composite-${this.volumeId}`,
            });
        }
        return this._compositeVoxelManager;
    }
    getVoxelRepresentations() {
        return this.compositeVoxelManager.getRepresentations();
    }
    selectVoxelRepresentation(selector = {}) {
        return this.compositeVoxelManager.selectRepresentation(selector);
    }
    getVoxelQuality(selector = {}) {
        return this.compositeVoxelManager.getQuality(selector);
    }
    getGridQuality(grid, statistic) {
        return this.compositeVoxelManager.getGridQuality(grid, { statistic });
    }
    static get textureBytesUsed() {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].bytesUsed */.Ay.bytesUsed;
    }
    static get textureBudget() {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].budget */.Ay.budget;
    }
    static setTextureBudget(bytes) {
        _volumeTextureStore_js__rspack_import_4/* ["default"].setBudget */.Ay.setBudget(bytes);
        (0,_utilities_triggerEvent_js__rspack_import_11/* ["default"] */.A)(_eventTarget_js__rspack_import_10/* ["default"] */.A, _enums_Events_js__rspack_import_9/* ["default"].VOLUME_TEXTURE_LIMITS_CHANGED */.A.VOLUME_TEXTURE_LIMITS_CHANGED);
    }
    static clearTextureSets() {
        _volumeTextureStore_js__rspack_import_4/* ["default"].clear */.Ay.clear();
    }
    get textureSets() {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].setsOfVolume */.Ay.setsOfVolume(this.volumeId);
    }
    getTextureSet(name) {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].getSet */.Ay.getSet(this.volumeId, name);
    }
    provisionTextureSet(options) {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].provision */.Ay.provision({
            volumeId: this.volumeId,
            volumeGrid: this.voxelGrid,
            dataType: this.dataType,
            numberOfComponents: this._numberOfComponents,
            createTexture: ({ grid, statistic }) => {
                const texture = _RenderingEngine_vtkClasses_index_js__rspack_import_6/* .vtkStreamingOpenGLTexture.newInstance */.uT.newInstance();
                texture.setVolumeId(this.volumeId);
                texture.setGrid(grid);
                texture.setStatistic(statistic);
                return texture;
            },
            destroyTexture: (texture) => {
                texture.releaseGraphicsResources();
                texture.delete();
            },
            applyGrid: (texture, grid) => {
                texture.setGrid(grid);
                texture.markAllFramesUpdated();
            },
            markTextureSlice: markSlice,
            ...options,
        });
    }
    claimTextureSet(name) {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].claim */.Ay.claim(this.volumeId, name);
    }
    releaseTextureSet(name) {
        return _volumeTextureStore_js__rspack_import_4/* ["default"].release */.Ay.release(this.volumeId, name);
    }
    getFullResolutionTexture() {
        if (this.vtkOpenGLTexture) {
            return this.vtkOpenGLTexture;
        }
        this.provisionTextureSet({
            name: FULL_RESOLUTION_TEXTURE_SET,
            grids: [this.voxelGrid],
            coverage: 'full-extent',
            backstop: true,
        });
        return this.vtkOpenGLTexture;
    }
    get vtkOpenGLTexture() {
        const member = this.getTextureSet(FULL_RESOLUTION_TEXTURE_SET)?.members()[0];
        return member?.texture;
    }
    markFrameTexturesDirty(frameIndex) {
        this.voxelManager?.invalidateSlice?.(frameIndex);
        for (const set of this.textureSets) {
            set.markDirty((0,_utilities_voxelGrid_index_js__rspack_import_5.boundsOfFrame)(this.voxelGrid, frameIndex), markSlice);
        }
    }
    recordFrameDelivery(frameIndex, quality) {
        this.compositeVoxelManager.acceptData({
            grid: this.voxelGrid,
            frameIndex,
            quality,
        });
    }
    markFrameModified(frameIndex) {
        this.markFrameTexturesDirty(frameIndex);
    }
    markAllTexturesDirty() {
        for (const set of this.textureSets) {
            set.markAllDirty(markSlice);
        }
    }
    getImageQuality(_imageIdIndex) {
        return _enums_ImageQualityStatus_js__rspack_import_7/* ["default"].FULL_RESOLUTION */.A.FULL_RESOLUTION;
    }
    get imageIds() {
        return this._imageIds;
    }
    set imageIds(newImageIds) {
        this._imageIds = newImageIds;
        this._reprocessImageIds();
    }
    _reprocessImageIds() {
        this._imageIdsIndexMap.clear();
        this._imageURIsIndexMap.clear();
        this._imageIds.forEach((imageId, i) => {
            const imageURI = (0,_utilities_imageIdToURI_js__rspack_import_1/* ["default"] */.A)(imageId);
            this._imageIdsIndexMap.set(imageId, i);
            this._imageURIsIndexMap.set(imageURI, i);
        });
    }
    isDynamicVolume() {
        if (this.numTimePoints) {
            return this.numTimePoints > 1;
        }
        return false;
    }
    getImageIdIndex(imageId) {
        return this._imageIdsIndexMap.get(imageId);
    }
    getImageIdByIndex(imageIdIndex) {
        return this._imageIds[imageIdIndex];
    }
    getImageURIIndex(imageURI) {
        return this._imageURIsIndexMap.get(imageURI);
    }
    load(callback) {
    }
    destroy() {
        this.imageData.delete();
        this.imageData = null;
        this.voxelManager.clear();
        this.resetCompositeVoxelManager();
        _volumeTextureStore_js__rspack_import_4/* ["default"].evictVolume */.Ay.evictVolume(this.volumeId);
    }
    invalidate() {
        this.markAllTexturesDirty();
        this.imageData.modified();
    }
    modified() {
        this.imageData.modified();
        this.markAllTexturesDirty();
        this.numFrames = this._getNumFrames();
    }
    removeFromCache() {
        _cache_js__rspack_import_12/* ["default"].removeVolumeLoadObject */.Ay.removeVolumeLoadObject(this.volumeId);
    }
    getScalarDataLength() {
        return this.voxelManager.getScalarDataLength();
    }
    _getNumFrames() {
        if (!this.isDynamicVolume()) {
            return this.imageIds.length;
        }
        return this.numTimePoints;
    }
    imageIdIndexToFrameIndex(imageIdIndex) {
        return imageIdIndex % this.numFrames;
    }
    getCornerstoneImages() {
        const { imageIds } = this;
        return imageIds.map((imageId) => {
            return _cache_js__rspack_import_12/* ["default"].getImage */.Ay.getImage(imageId);
        });
    }
}
/* export default */ __webpack_exports__.Ay = (ImageVolume);

__webpack_require__.d(__webpack_exports__, {
  QV: () => (ImageVolume)
}, {
  gl: FULL_RESOLUTION_TEXTURE_SET
});


},
22046(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_getRenderingEngine_js__rspack_import_0 = __webpack_require__(2448);
/* import */ var _RenderingEngine_GenericViewport_ViewportArchitectureTypes_js__rspack_import_1 = __webpack_require__(77806);


function getEnabledElement(element) {
    if (!element) {
        return;
    }
    const { viewportUid, renderingEngineUid } = element.dataset;
    return getEnabledElementByIds(viewportUid, renderingEngineUid);
}
function getEnabledElementByIds(viewportId, renderingEngineId) {
    if (!renderingEngineId || !viewportId) {
        return;
    }
    const renderingEngine = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* ["default"] */.Ay)(renderingEngineId);
    if (!renderingEngine || renderingEngine.hasBeenDestroyed) {
        return;
    }
    const viewport = renderingEngine.getViewport(viewportId);
    if (!viewport) {
        return;
    }
    const FrameOfReferenceUID = (0,_RenderingEngine_GenericViewport_ViewportArchitectureTypes_js__rspack_import_1/* .viewportHasFrameOfReferenceUID */.IU)(viewport)
        ? viewport.getFrameOfReferenceUID()
        : undefined;
    return {
        viewport,
        renderingEngine,
        viewportId,
        renderingEngineId,
        FrameOfReferenceUID,
    };
}
function getEnabledElementByViewportId(viewportId) {
    const renderingEngines = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* .getRenderingEngines */.qO)();
    for (let i = 0; i < renderingEngines.length; i++) {
        const renderingEngine = renderingEngines[i];
        const viewport = renderingEngine.getViewport(viewportId);
        if (viewport) {
            return getEnabledElementByIds(viewportId, renderingEngine.id);
        }
    }
}
function getEnabledElements() {
    const enabledElements = [];
    const renderingEngines = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* .getRenderingEngines */.qO)();
    renderingEngines.forEach((renderingEngine) => {
        const viewports = renderingEngine.getViewports();
        viewports.forEach(({ element }) => {
            enabledElements.push(getEnabledElement(element));
        });
    });
    return enabledElements;
}

__webpack_require__.d(__webpack_exports__, {
  Ay: () => (getEnabledElement),
  b1: () => (getEnabledElementByIds),
  yj: () => (getEnabledElementByViewportId),
  zb: () => (getEnabledElements)
});


},
24511(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _enums_index_js__rspack_import_0 = __webpack_require__(71088);
/* import */ var _metaData_js__rspack_import_1 = __webpack_require__(52284);


const ECG_SECONDS_WIDTH = 150;
const ECG_CHANNEL_SPACING = 5;
const ECG_RENDERING_COLORS = {
    gridMajor: '#7f0000',
    gridMinor: '#3f0000',
    baseline: '#7f4c00',
    trace: '#ffffff',
    label: '#ffff00',
    background: '#000000',
};
async function loadECGWaveform(dataId) {
    const ecgModule = _metaData_js__rspack_import_1.get(_enums_index_js__rspack_import_0.MetadataModules.ECG, dataId);
    if (!ecgModule?.waveformData?.retrieveBulkData) {
        throw new Error(`[ECG] No ECG waveform data for ${dataId}`);
    }
    const { numberOfWaveformChannels: numberOfChannels, numberOfWaveformSamples: numberOfSamples, samplingFrequency, waveformBitsAllocated: bitsAllocated = 16, waveformSampleInterpretation: sampleInterpretation = 'SS', multiplexGroupLabel, channelDefinitionSequence: channelDefinitions = [], } = ecgModule;
    const channelArrays = await ecgModule.waveformData.retrieveBulkData();
    const calibration = _metaData_js__rspack_import_1.get(_enums_index_js__rspack_import_0.MetadataModules.CALIBRATION, dataId);
    const channels = [];
    for (let index = 0; index < numberOfChannels; index++) {
        const channelDefinition = channelDefinitions[index] || {};
        const name = channelDefinition.channelSourceSequence?.codeMeaning ||
            channelDefinition.ChannelSourceSequence?.CodeMeaning ||
            `Channel ${index + 1}`;
        const data = channelArrays[index] || new Int16Array(0);
        const { min, max } = computeECGMinMax(data);
        channels.push({
            name,
            data,
            min,
            max,
        });
    }
    return {
        waveform: {
            channels,
            numberOfChannels,
            numberOfSamples,
            samplingFrequency,
            bitsAllocated,
            sampleInterpretation,
            multiplexGroupLabel,
            calibration,
        },
        calibration,
    };
}
function computeECGMinMax(data) {
    let min = 0;
    let max = 0;
    for (let index = 0; index < data.length; index++) {
        if (data[index] < min) {
            min = data[index];
        }
        if (data[index] > max) {
            max = data[index];
        }
    }
    return { min, max };
}
function getDefaultECGValueRange(waveform) {
    let min = 0;
    let max = 0;
    waveform.channels.forEach((channel) => {
        min = Math.min(min, channel.min);
        max = Math.max(max, channel.max);
    });
    if (min === max) {
        return [-1, 1];
    }
    return [min, max];
}
function getVisibleECGChannels(channels, visibleChannels) {
    if (!visibleChannels) {
        return channels.filter((channel) => channel.data.length > 0);
    }
    const visible = new Set(visibleChannels);
    return channels.filter((_channel, index) => visible.has(index) && channels[index].data.length > 0);
}
function getVisibleECGChannelsByFlag(channels) {
    return channels.filter((channel) => channel.visible !== false && channel.data.length > 0);
}
function computeECGHeight(visibleChannels, channelScale) {
    let totalHeight = 0;
    visibleChannels.forEach((channel) => {
        totalHeight += (channel.max - channel.min) * channelScale * 1.25;
        totalHeight += ECG_CHANNEL_SPACING;
    });
    return totalHeight || 1;
}
function computeECGChannelLayouts(args) {
    const { visibleChannels, channelScale } = args;
    const layouts = [];
    let yOffset = 0;
    visibleChannels.forEach((channel) => {
        const itemHeight = (channel.max - channel.min) * channelScale * 1.25;
        yOffset += itemHeight + ECG_CHANNEL_SPACING;
        const baseline = yOffset + channel.min * channelScale;
        layouts.push({
            channel,
            itemHeight,
            yOffset,
            baseline,
        });
    });
    return layouts;
}
function computeECGRenderMetrics(args) {
    const { canvas, visibleChannels, windowMs, valueRange } = args;
    const ecgWidth = Math.max(1, Math.ceil((windowMs / 1000) * ECG_SECONDS_WIDTH));
    const [minValue, maxValue] = valueRange;
    const range = Math.max(1, maxValue - minValue);
    const canvasAspect = canvas.clientHeight && canvas.clientWidth
        ? canvas.clientHeight / canvas.clientWidth
        : 2 / 3;
    const targetTotalHeight = ecgWidth * canvasAspect;
    const totalSpacing = ECG_CHANNEL_SPACING * Math.max(1, visibleChannels.length);
    const heightPerChannel = (targetTotalHeight - totalSpacing) / Math.max(1, visibleChannels.length);
    const channelScale = heightPerChannel / (range * 1.25);
    const ecgHeight = computeECGHeight(visibleChannels, channelScale);
    const worldToCanvasRatio = Math.min(canvas.clientWidth / Math.max(1, ecgWidth), canvas.clientHeight / Math.max(1, ecgHeight));
    const drawWidth = ecgWidth * worldToCanvasRatio;
    const drawHeight = ecgHeight * worldToCanvasRatio;
    return {
        ecgWidth,
        ecgHeight,
        channelScale,
        worldToCanvasRatio,
        xOffsetCanvas: (canvas.clientWidth - drawWidth) / 2,
        yOffsetCanvas: (canvas.clientHeight - drawHeight) / 2,
    };
}
function drawECGGrid(ctx, metrics, options) {
    if (options?.showGrid === false || metrics.channelScale <= 0) {
        return;
    }
    const { ecgWidth, ecgHeight, channelScale } = metrics;
    const minLineSpacing = 8;
    let horizontalGridUnit = 100;
    while (horizontalGridUnit * channelScale < minLineSpacing) {
        horizontalGridUnit *= 2;
    }
    const minorH = horizontalGridUnit * channelScale;
    const majorH = minorH * 5;
    const minorV = ECG_SECONDS_WIDTH / 25;
    const majorV = ECG_SECONDS_WIDTH / 5;
    ctx.strokeStyle = ECG_RENDERING_COLORS.gridMinor;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let y = minorH; y <= ecgHeight; y += minorH) {
        if (Math.round(y / minorH) % 5 !== 0) {
            ctx.moveTo(0, y);
            ctx.lineTo(ecgWidth, y);
        }
    }
    for (let x = minorV; x <= ecgWidth; x += minorV) {
        if (Math.round(x / minorV) % 5 !== 0) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, ecgHeight);
        }
    }
    ctx.stroke();
    ctx.strokeStyle = ECG_RENDERING_COLORS.gridMajor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = majorH; y <= ecgHeight; y += majorH) {
        ctx.moveTo(0, y);
        ctx.lineTo(ecgWidth, y);
    }
    for (let x = majorV; x <= ecgWidth; x += majorV) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ecgHeight);
    }
    ctx.stroke();
}
function drawECGTraces(args) {
    const { ctx, layouts, ecgWidth, channelScale, startIndex = 0, endIndex, lineWidth = 1, amplitudeScale = 1, } = args;
    layouts.forEach(({ channel, baseline }) => {
        const resolvedEndIndex = Math.min(endIndex ?? channel.data.length, channel.data.length);
        const resolvedStartIndex = Math.max(0, Math.min(startIndex, resolvedEndIndex - 1));
        const sampleCount = Math.max(1, resolvedEndIndex - resolvedStartIndex);
        ctx.strokeStyle = ECG_RENDERING_COLORS.baseline;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, baseline);
        ctx.lineTo(ecgWidth, baseline);
        ctx.stroke();
        ctx.strokeStyle = ECG_RENDERING_COLORS.trace;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        for (let index = resolvedStartIndex; index < resolvedEndIndex; index++) {
            const x = ((index - resolvedStartIndex) * ecgWidth) / sampleCount;
            const y = baseline - channel.data[index] * channelScale * amplitudeScale;
            if (index === resolvedStartIndex) {
                ctx.moveTo(x, y);
            }
            else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    });
}
function drawECGLabels(ctx, layouts, worldToCanvasRatio) {
    const fontSize = 14 / (worldToCanvasRatio || 1);
    layouts.forEach(({ channel, itemHeight, yOffset }) => {
        const labelY = yOffset - itemHeight + fontSize;
        ctx.font = `${fontSize}px monospace`;
        const textWidth = ctx.measureText(channel.name).width;
        ctx.fillStyle = ECG_RENDERING_COLORS.background;
        ctx.fillRect(5, labelY - fontSize, textWidth + 4, fontSize + 4);
        ctx.fillStyle = ECG_RENDERING_COLORS.label;
        ctx.fillText(channel.name, 5, labelY);
    });
}
function ensureECGCanvasSize(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(1, canvas.clientWidth || canvas.width || 1);
    const height = Math.max(1, canvas.clientHeight || canvas.height || 1);
    const nextWidth = Math.floor(width * dpr);
    const nextHeight = Math.floor(height * dpr);
    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
    }
}

__webpack_require__.d(__webpack_exports__, {
  computeECGChannelLayouts: () => (computeECGChannelLayouts),
  computeECGHeight: () => (computeECGHeight),
  computeECGMinMax: () => (computeECGMinMax),
  computeECGRenderMetrics: () => (computeECGRenderMetrics),
  drawECGGrid: () => (drawECGGrid),
  drawECGLabels: () => (drawECGLabels),
  drawECGTraces: () => (drawECGTraces),
  ensureECGCanvasSize: () => (ensureECGCanvasSize),
  getDefaultECGValueRange: () => (getDefaultECGValueRange),
  getVisibleECGChannels: () => (getVisibleECGChannels),
  getVisibleECGChannelsByFlag: () => (getVisibleECGChannelsByFlag),
  loadECGWaveform: () => (loadECGWaveform)
}, {
  ECG_CHANNEL_SPACING: ECG_CHANNEL_SPACING,
  ECG_RENDERING_COLORS: ECG_RENDERING_COLORS,
  ECG_SECONDS_WIDTH: ECG_SECONDS_WIDTH
});


},
18421(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(71088);
/* import */ var _metaData_js__rspack_import_2 = __webpack_require__(52284);
/* import */ var _isVideoTransferSyntax_js__rspack_import_3 = __webpack_require__(15793);




function getVideoImageDataMetadata(imageId) {
    const imagePlaneModule = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.IMAGE_PLANE, imageId);
    let rowCosines = imagePlaneModule.rowCosines;
    let columnCosines = imagePlaneModule.columnCosines;
    const usingDefaultValues = imagePlaneModule.usingDefaultValues;
    if (usingDefaultValues || rowCosines == null || columnCosines == null) {
        rowCosines = [1, 0, 0];
        columnCosines = [0, 1, 0];
    }
    const rowCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(rowCosines[0], rowCosines[1], rowCosines[2]);
    const colCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(columnCosines[0], columnCosines[1], columnCosines[2]);
    const scanAxisNormal = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.cross(scanAxisNormal, rowCosineVec, colCosineVec);
    const rows = imagePlaneModule.rows;
    const columns = imagePlaneModule.columns;
    const origin = (imagePlaneModule.imagePositionPatient || [0, 0, 0]);
    const xSpacing = imagePlaneModule.columnPixelSpacing || 1;
    const ySpacing = imagePlaneModule.rowPixelSpacing || 1;
    const zSpacing = 1;
    const xVoxels = imagePlaneModule.columns;
    const yVoxels = imagePlaneModule.rows;
    const zVoxels = 1;
    return {
        bitsAllocated: 8,
        numberOfComponents: 3,
        origin,
        rows,
        columns,
        direction: [...rowCosineVec, ...colCosineVec, ...scanAxisNormal],
        dimensions: [xVoxels, yVoxels, zVoxels],
        spacing: [xSpacing, ySpacing, zSpacing],
        hasPixelSpacing: !!imagePlaneModule.columnPixelSpacing,
        numVoxels: xVoxels * yVoxels * zVoxels,
        imagePlaneModule,
    };
}
function loadVideoStreamMetadata(imageId) {
    const renderedUrl = getRenderedVideoUrl(imageId);
    if (!renderedUrl) {
        throw new Error(`Video Image ID ${imageId} does not have a rendered video view`);
    }
    const generalSeries = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.GENERAL_SERIES, imageId);
    const cine = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.CINE, imageId) || {};
    const instance = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.INSTANCE, imageId);
    const frameTime = cine.frameTime ?? cine.FrameTime;
    return {
        renderedUrl,
        modality: generalSeries?.Modality ?? generalSeries?.modality,
        metadata: getVideoImageDataMetadata(imageId),
        cineRate: cine.cineRate ??
            cine.recommendedDisplayFrameRate ??
            (frameTime ? 1000 / Number(frameTime) : undefined),
        numberOfFrames: cine.numberOfFrames ?? instance?.NumberOfFrames,
    };
}
function getRenderedVideoUrl(imageId) {
    const imageUrlModule = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.IMAGE_URL, imageId);
    if (imageUrlModule?.rendered) {
        return imageUrlModule.rendered;
    }
    const transferSyntax = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_1.MetadataModules.TRANSFER_SYNTAX, imageId);
    const isVideo = transferSyntax?.isVideo ||
        (0,_isVideoTransferSyntax_js__rspack_import_3/* ["default"] */.A)(transferSyntax?.transferSyntaxUID);
    if (!isVideo) {
        return;
    }
    const imageUrl = imageId.startsWith('wadors:')
        ? imageId.substring(7)
        : imageId;
    if (!imageUrl.includes('/frames/')) {
        return;
    }
    return imageUrl
        .replace('/frames/', '/rendered/')
        .replace(/\/rendered\/\d+($|[?#])/, '/rendered$1');
}
function normalizeVideoPlaybackInfo(args) {
    const durationSeconds = Math.max(args.durationSeconds || 0, 0.001);
    let numberOfFrames = args.numberOfFrames;
    let fps = args.cineRate;
    if (!numberOfFrames || numberOfFrames === 1) {
        numberOfFrames = Math.max(1, Math.round(durationSeconds * (fps || 30)));
    }
    if (!fps) {
        fps = Math.max(1, Math.round(numberOfFrames / durationSeconds));
    }
    return {
        fps,
        numberOfFrames,
        frameRange: [1, numberOfFrames],
    };
}
function frameNumberToTimeSeconds(frameNumber, fps) {
    return Math.max(0, frameNumber - 1) / Math.max(1, fps);
}
function timeSecondsToFrameNumber(timeSeconds, fps) {
    return 1 + Math.round(Math.max(0, timeSeconds) * Math.max(1, fps));
}

__webpack_require__.d(__webpack_exports__, {
  frameNumberToTimeSeconds: () => (frameNumberToTimeSeconds),
  getVideoImageDataMetadata: () => (getVideoImageDataMetadata),
  loadVideoStreamMetadata: () => (loadVideoStreamMetadata),
  normalizeVideoPlaybackInfo: () => (normalizeVideoPlaybackInfo),
  timeSecondsToFrameNumber: () => (timeSecondsToFrameNumber)
});


},
60719(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cache_cache_js__rspack_import_0 = __webpack_require__(73998);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(71088);
/* import */ var gl_matrix__rspack_import_2 = __webpack_require__(50341);
/* import */ var _getBufferConfiguration_js__rspack_import_3 = __webpack_require__(25752);
/* import */ var _RLEVoxelMap_js__rspack_import_4 = __webpack_require__(71325);
/* import */ var _isEqual_js__rspack_import_5 = __webpack_require__(3886);
/* import */ var _pointInShapeCallback_js__rspack_import_6 = __webpack_require__(87169);
/* import */ var _logger_js__rspack_import_7 = __webpack_require__(34040);








const log = _logger_js__rspack_import_7.coreLog.getLogger('utilities', 'VoxelManager');
const DEFAULT_RLE_SIZE = 5 * 1024;
const worldToIndexDeltaScratch = [0, 0, 0];
const worldToIndexResultScratch = [0, 0, 0];
const worldToIndexTransformCache = new WeakMap();
class VoxelManager {
    get id() {
        return this._id;
    }
    constructor(dimensions, options) {
        this.modifiedSlices = new Set();
        this.boundsIJK = [
            [Infinity, -Infinity],
            [Infinity, -Infinity],
            [Infinity, -Infinity],
        ];
        this.scalarData = null;
        this._scalarDataIsCachedExpansion = false;
        this._sliceDataCache = null;
        this.getAtIJK = (i, j, k) => {
            return this._get(i + j * this.width + k * this.frameSize);
        };
        this.setAtIJK = (i, j, k, v) => {
            const index = i + j * this.width + k * this.frameSize;
            const changed = this._set(index, v);
            if (changed !== false) {
                this.modifiedSlices.add(k);
                VoxelManager.addBounds(this.boundsIJK, [i, j, k]);
                this.invalidateCachedScalarExpansion();
            }
            return changed;
        };
        this.getAtIJKPoint = ([i, j, k]) => this.getAtIJK(i, j, k);
        this.setAtIJKPoint = ([i, j, k], v) => {
            this.setAtIJK(i, j, k, v);
        };
        this.getAtIndex = (index) => this._get(index);
        this.setAtIndex = (index, v) => {
            const changed = this._set(index, v);
            if (changed !== false) {
                const pointIJK = this.toIJK(index);
                this.modifiedSlices.add(pointIJK[2]);
                VoxelManager.addBounds(this.boundsIJK, pointIJK);
                this.invalidateCachedScalarExpansion();
            }
            return changed;
        };
        this.getMiddleSliceData = () => {
            const middleSliceIndex = Math.floor(this.dimensions[2] / 2);
            return this.getSliceData({
                sliceIndex: middleSliceIndex,
                slicePlane: 2,
            });
        };
        this.forEach = (callback, options = {}) => {
            const isInObjectBoundsIJK = options.boundsIJK || this.getBoundsIJK();
            const isInObject = options.isInObject || this.isInObject || (() => true);
            const returnPoints = options.returnPoints || false;
            const useLPSTransform = options.imageData;
            const iMin = Math.min(isInObjectBoundsIJK[0][0], isInObjectBoundsIJK[0][1]);
            const iMax = Math.max(isInObjectBoundsIJK[0][0], isInObjectBoundsIJK[0][1]);
            const jMin = Math.min(isInObjectBoundsIJK[1][0], isInObjectBoundsIJK[1][1]);
            const jMax = Math.max(isInObjectBoundsIJK[1][0], isInObjectBoundsIJK[1][1]);
            const kMin = Math.min(isInObjectBoundsIJK[2][0], isInObjectBoundsIJK[2][1]);
            const kMax = Math.max(isInObjectBoundsIJK[2][0], isInObjectBoundsIJK[2][1]);
            const pointsInShape = [];
            if (useLPSTransform) {
                const pointsInShape = (0,_pointInShapeCallback_js__rspack_import_6/* .iterateOverPointsInShapeVoxelManager */.X6)({
                    voxelManager: this,
                    imageData: options.imageData,
                    bounds: [
                        [iMin, iMax],
                        [jMin, jMax],
                        [kMin, kMax],
                    ],
                    pointInShapeFn: isInObject,
                    callback,
                    returnPoints,
                });
                return pointsInShape;
            }
            if (this.map) {
                if (this.map instanceof _RLEVoxelMap_js__rspack_import_4/* ["default"] */.A) {
                    return this.rleForEach(callback, options);
                }
                for (const index of this.map.keys()) {
                    const pointIJK = this.toIJK(index);
                    if (!isInObject(null, pointIJK)) {
                        continue;
                    }
                    const value = this._get(index);
                    if (returnPoints) {
                        pointsInShape.push({
                            value,
                            index,
                            pointIJK,
                            pointLPS: null,
                        });
                    }
                    callback({ value, index, pointIJK, pointLPS: null });
                }
                return pointsInShape;
            }
            else {
                for (let k = kMin; k <= kMax; k++) {
                    const kIndex = k * this.frameSize;
                    for (let j = jMin; j <= jMax; j++) {
                        const jIndex = kIndex + j * this.width;
                        for (let i = iMin, index = jIndex + i; i <= iMax; i++, index++) {
                            const value = this.getAtIndex(index);
                            const pointIJK = [i, j, k];
                            if (!isInObject(null, pointIJK)) {
                                continue;
                            }
                            if (returnPoints) {
                                pointsInShape.push({
                                    value,
                                    index,
                                    pointIJK,
                                    pointLPS: null,
                                });
                            }
                            callback({ value, index, pointIJK: [i, j, k], pointLPS: null });
                        }
                    }
                }
                return pointsInShape;
            }
        };
        this.getSliceData = ({ sliceIndex, slicePlane, }) => {
            const direct = this._getSliceData?.({ sliceIndex, slicePlane });
            if (direct) {
                return direct;
            }
            const [width, height, depth] = this.dimensions;
            const frameSize = width * height;
            const startIndex = sliceIndex * frameSize;
            let sliceSize;
            const SliceDataConstructor = this.getConstructor();
            function isValidConstructor(ctor) {
                return typeof ctor === 'function';
            }
            if (!isValidConstructor(SliceDataConstructor)) {
                return new Uint8Array(0);
            }
            let sliceData;
            switch (slicePlane) {
                case 0:
                    sliceSize = height * depth;
                    sliceData = new SliceDataConstructor(sliceSize);
                    for (let i = 0; i < height; i++) {
                        for (let j = 0; j < depth; j++) {
                            const index = sliceIndex + i * width + j * frameSize;
                            this.setSliceDataValue(sliceData, i + j * height, this._get(index));
                        }
                    }
                    break;
                case 1:
                    sliceSize = width * depth;
                    sliceData = new SliceDataConstructor(sliceSize);
                    for (let i = 0; i < width; i++) {
                        for (let j = 0; j < depth; j++) {
                            const index = i + sliceIndex * width + j * frameSize;
                            this.setSliceDataValue(sliceData, i + j * width, this._get(index));
                        }
                    }
                    break;
                case 2:
                    sliceSize = width * height;
                    sliceData = new SliceDataConstructor(sliceSize);
                    for (let i = 0; i < sliceSize; i++) {
                        this.setSliceDataValue(sliceData, i, this._get(startIndex + i));
                    }
                    break;
                default:
                    throw new Error('Oblique plane - todo - implement as ortho normal vector');
            }
            return sliceData;
        };
        this.dimensions = dimensions;
        this.width = dimensions[0];
        this.frameSize = this.width * dimensions[1];
        this._get = options._get;
        this._set = options._set;
        this._id = options._id || '';
        this._getConstructor = options._getConstructor;
        this.numberOfComponents = options.numberOfComponents || 1;
        this.scalarData = options.scalarData;
        this._getScalarData = options._getScalarData;
        this._updateScalarData = options._updateScalarData;
    }
    getMinMax() {
        let min, max;
        const callback = ({ value: v }) => {
            const isArray = Array.isArray(v);
            if (min === undefined) {
                min = isArray ? [...v] : v;
                max = isArray ? [...v] : v;
            }
            if (isArray) {
                for (let i = 0; i < v.length; i++) {
                    min[i] = Math.min(min[i], v[i]);
                    max[i] = Math.max(max[i], v[i]);
                }
            }
            else {
                min = Math.min(min, v);
                max = Math.max(max, v);
            }
        };
        this.forEach(callback, { boundsIJK: this.getDefaultBounds() });
        return { min, max };
    }
    invalidateCachedScalarExpansion() {
        if (this._scalarDataIsCachedExpansion) {
            this.scalarData = null;
            this._scalarDataIsCachedExpansion = false;
        }
    }
    toIJK(index) {
        return [
            index % this.width,
            Math.floor((index % this.frameSize) / this.width),
            Math.floor(index / this.frameSize),
        ];
    }
    toIndex(ijk) {
        return ijk[0] + ijk[1] * this.width + ijk[2] * this.frameSize;
    }
    getDefaultBounds() {
        return this.dimensions.map((dimension) => [0, dimension - 1]);
    }
    getBoundsIJK() {
        if (this.boundsIJK[0][0] < this.dimensions[0]) {
            return this.boundsIJK;
        }
        return this.getDefaultBounds();
    }
    rleForEach(callback, options) {
        const boundsIJK = options?.boundsIJK || this.getBoundsIJK();
        const { isWithinObject } = options || {};
        const map = this.map;
        if (!map) {
            log.warn('No map found, you need to use a map voxel manager to use rleForEach');
            return;
        }
        for (let k = boundsIJK[2][0]; k <= boundsIJK[2][1]; k++) {
            for (let j = boundsIJK[1][0]; j <= boundsIJK[1][1]; j++) {
                const row = map.getRun(j, k);
                if (!row) {
                    continue;
                }
                for (const rle of row) {
                    const { start, end, value } = rle;
                    const baseIndex = this.toIndex([0, j, k]);
                    for (let i = start; i < end; i++) {
                        const callbackArguments = {
                            value,
                            index: baseIndex + i,
                            pointIJK: [i, j, k],
                        };
                        if (isWithinObject?.(callbackArguments) === false) {
                            continue;
                        }
                        callback(callbackArguments);
                    }
                }
            }
        }
    }
    getScalarData(storeScalarData = false) {
        if (this.scalarData) {
            this._updateScalarData?.(this.scalarData);
            return this.scalarData;
        }
        if (this._getScalarData) {
            const scalarData = this._getScalarData();
            if (storeScalarData) {
                this.scalarData = scalarData;
                this._scalarDataIsCachedExpansion = true;
            }
            return scalarData;
        }
        throw new Error('No scalar data available');
    }
    setScalarData(newScalarData) {
        this.scalarData = newScalarData;
        this._scalarDataIsCachedExpansion = false;
    }
    getWritableScalarData() {
        return this._scalarDataIsCachedExpansion
            ? undefined
            : (this.scalarData ?? undefined);
    }
    setFromScalarData(scalarData) {
        const map = this.map;
        if (map instanceof _RLEVoxelMap_js__rspack_import_4/* ["default"] */.A) {
            const [width, height, depth] = this.dimensions;
            const sparseValue = (map.defaultValue ?? 0);
            map.clear();
            map.fillFrom((i, j, k) => {
                const value = scalarData[i + j * width + k * this.frameSize];
                return (value === sparseValue ? undefined : value);
            }, [
                [0, width - 1],
                [0, height - 1],
                [0, (depth ?? 1) - 1],
            ]);
            this.invalidateCachedScalarExpansion();
            return;
        }
        this.getScalarData().set(scalarData);
    }
    getScalarDataLength() {
        if (this.scalarData) {
            return this.scalarData.length;
        }
        if (this._getScalarDataLength) {
            return this._getScalarDataLength();
        }
        const [width, height, depth] = this.dimensions ?? [];
        if (width && height) {
            return width * height * (depth || 1) * this.numberOfComponents;
        }
        throw new Error('No scalar data available');
    }
    get sizeInBytes() {
        return this.getScalarDataLength() * this.bytePerVoxel;
    }
    get bytePerVoxel() {
        if (this.scalarData) {
            return this.scalarData.BYTES_PER_ELEMENT;
        }
        const Constructor = this._getConstructor?.();
        if (Constructor?.BYTES_PER_ELEMENT) {
            return Constructor.BYTES_PER_ELEMENT;
        }
        if (this.map instanceof _RLEVoxelMap_js__rspack_import_4/* ["default"] */.A) {
            const ExpansionConstructor = this.map.pixelDataConstructor
                ? this.map.pixelDataConstructor
                : Uint8ClampedArray;
            return ExpansionConstructor.BYTES_PER_ELEMENT;
        }
        const value = this._get(0);
        return value.BYTES_PER_ELEMENT;
    }
    clearBounds() {
        this.boundsIJK.map((bound) => {
            bound[0] = Infinity;
            bound[1] = -Infinity;
        });
    }
    clear() {
        this.map?.clear();
        this.clearBounds();
        this.modifiedSlices.clear();
        this.points?.clear();
    }
    getConstructor() {
        if (this.scalarData) {
            return this.scalarData.constructor;
        }
        if (this._getConstructor) {
            const Constructor = this._getConstructor();
            if (Constructor) {
                return Constructor;
            }
        }
        log.warn('No scalar data available or can be used to get the constructor');
        return Float32Array;
    }
    getArrayOfModifiedSlices() {
        return Array.from(this.modifiedSlices);
    }
    resetModifiedSlices() {
        this.modifiedSlices.clear();
    }
    setBounds(bounds) {
        this.boundsIJK = bounds;
    }
    static addBounds(bounds, point) {
        if (!bounds) {
            bounds = [
                [Infinity, -Infinity],
                [Infinity, -Infinity],
                [Infinity, -Infinity],
            ];
        }
        bounds[0][0] = Math.min(point[0], bounds[0][0]);
        bounds[0][1] = Math.max(point[0], bounds[0][1]);
        bounds[1][0] = Math.min(point[1], bounds[1][0]);
        bounds[1][1] = Math.max(point[1], bounds[1][1]);
        bounds[2][0] = Math.min(point[2], bounds[2][0]);
        bounds[2][1] = Math.max(point[2], bounds[2][1]);
    }
    static getWorldToIndexTransform(volumeGeometry) {
        const cachedTransform = worldToIndexTransformCache.get(volumeGeometry);
        if (cachedTransform) {
            return cachedTransform;
        }
        const direction = volumeGeometry.direction;
        const spacing = volumeGeometry.spacing;
        const transform = gl_matrix__rspack_import_2.mat3.fromValues(direction[0] / spacing[0], direction[3] / spacing[1], direction[6] / spacing[2], direction[1] / spacing[0], direction[4] / spacing[1], direction[7] / spacing[2], direction[2] / spacing[0], direction[5] / spacing[1], direction[8] / spacing[2]);
        worldToIndexTransformCache.set(volumeGeometry, transform);
        return transform;
    }
    static worldToIndexContinuous(volumeGeometry, worldPos) {
        const origin = volumeGeometry.origin;
        worldToIndexDeltaScratch[0] = worldPos[0] - origin[0];
        worldToIndexDeltaScratch[1] = worldPos[1] - origin[1];
        worldToIndexDeltaScratch[2] = worldPos[2] - origin[2];
        const continuousIndex = gl_matrix__rspack_import_2.vec3.transformMat3(worldToIndexResultScratch, worldToIndexDeltaScratch, VoxelManager.getWorldToIndexTransform(volumeGeometry));
        return [continuousIndex[0], continuousIndex[1], continuousIndex[2]];
    }
    static sampleAtWorldCoordinates(volume, worldX, worldY, worldZ, interpolationType = _enums_index_js__rspack_import_1.InterpolationType.LINEAR) {
        if (!volume.voxelManager) {
            return NaN;
        }
        const origin = volume.origin;
        worldToIndexDeltaScratch[0] = worldX - origin[0];
        worldToIndexDeltaScratch[1] = worldY - origin[1];
        worldToIndexDeltaScratch[2] = worldZ - origin[2];
        const continuousIndex = gl_matrix__rspack_import_2.vec3.transformMat3(worldToIndexResultScratch, worldToIndexDeltaScratch, VoxelManager.getWorldToIndexTransform(volume));
        return VoxelManager.sampleAtContinuousCoordinates(volume.voxelManager, volume.dimensions, continuousIndex[0], continuousIndex[1], continuousIndex[2], interpolationType);
    }
    static sampleAtWorld(volume, worldPos, interpolationType = _enums_index_js__rspack_import_1.InterpolationType.LINEAR) {
        return VoxelManager.sampleAtWorldCoordinates(volume, worldPos[0], worldPos[1], worldPos[2], interpolationType);
    }
    static sampleAtContinuousIndex(voxelManager, dimensions, continuousIndex, interpolationType = _enums_index_js__rspack_import_1.InterpolationType.LINEAR) {
        return VoxelManager.sampleAtContinuousCoordinates(voxelManager, dimensions, continuousIndex[0], continuousIndex[1], continuousIndex[2], interpolationType);
    }
    static sampleAtContinuousCoordinates(voxelManager, dimensions, iC, jC, kC, interpolationType) {
        return interpolationType === _enums_index_js__rspack_import_1.InterpolationType.NEAREST
            ? VoxelManager.sampleNearestAtContinuousCoordinates(voxelManager, dimensions, iC, jC, kC)
            : VoxelManager.sampleLinearAtContinuousCoordinates(voxelManager, dimensions, iC, jC, kC);
    }
    static sampleNearestAtContinuousCoordinates(voxelManager, dimensions, iC, jC, kC) {
        const i = Math.floor(iC + 0.5 - 1e-6);
        const j = Math.floor(jC + 0.5 - 1e-6);
        const k = Math.floor(kC + 0.5 - 1e-6);
        const dx = dimensions[0];
        const dy = dimensions[1];
        const dz = dimensions[2];
        if (i < 0 || i >= dx || j < 0 || j >= dy || k < 0 || k >= dz) {
            return NaN;
        }
        return Number(voxelManager.getAtIJK(i, j, k));
    }
    static sampleLinearAtContinuousCoordinates(voxelManager, dimensions, i, j, k) {
        const dx = dimensions[0];
        const dy = dimensions[1];
        const dz = dimensions[2];
        if (i < 0 || i > dx - 1 || j < 0 || j > dy - 1 || k < 0 || k > dz - 1) {
            return NaN;
        }
        const i0 = Math.floor(i);
        const j0 = Math.floor(j);
        const k0 = Math.floor(k);
        const i1 = Math.min(i0 + 1, dx - 1);
        const j1 = Math.min(j0 + 1, dy - 1);
        const k1 = Math.min(k0 + 1, dz - 1);
        const di = i - i0;
        const dj = j - j0;
        const dk = k - k0;
        const oneMinusDi = 1 - di;
        const oneMinusDj = 1 - dj;
        const oneMinusDk = 1 - dk;
        const c000 = Number(voxelManager.getAtIJK(i0, j0, k0));
        const c100 = Number(voxelManager.getAtIJK(i1, j0, k0));
        const c010 = Number(voxelManager.getAtIJK(i0, j1, k0));
        const c110 = Number(voxelManager.getAtIJK(i1, j1, k0));
        const c001 = Number(voxelManager.getAtIJK(i0, j0, k1));
        const c101 = Number(voxelManager.getAtIJK(i1, j0, k1));
        const c011 = Number(voxelManager.getAtIJK(i0, j1, k1));
        const c111 = Number(voxelManager.getAtIJK(i1, j1, k1));
        const c00 = c000 * oneMinusDi + c100 * di;
        const c10 = c010 * oneMinusDi + c110 * di;
        const c01 = c001 * oneMinusDi + c101 * di;
        const c11 = c011 * oneMinusDi + c111 * di;
        const c0 = c00 * oneMinusDj + c10 * dj;
        const c1 = c01 * oneMinusDj + c11 * dj;
        return c0 * oneMinusDk + c1 * dk;
    }
    addPoint(point) {
        const index = Array.isArray(point)
            ? point[0] + this.width * point[1] + this.frameSize * point[2]
            : point;
        if (!this.points) {
            this.points = new Set();
        }
        this.points.add(index);
    }
    getPoints() {
        return this.points
            ? [...this.points].map((index) => this.toIJK(index))
            : [];
    }
    setSliceDataValue(sliceData, index, value) {
        if (Array.isArray(value)) {
            for (let i = 0; i < value.length; i++) {
                sliceData[index * value.length + i] = this.toNumber(value[i]);
            }
        }
        else {
            sliceData[index] = this.toNumber(value);
        }
    }
    toNumber(value) {
        if (typeof value === 'number') {
            return value;
        }
        if (Array.isArray(value)) {
            return value[0] || 0;
        }
        return 0;
    }
    static _createRGBScalarVolumeVoxelManager({ dimensions, scalarData, numberOfComponents = 3, id, }) {
        const voxels = new VoxelManager(dimensions, {
            _get: (index) => {
                index *= numberOfComponents;
                return [
                    scalarData[index++],
                    scalarData[index++],
                    scalarData[index++],
                ];
            },
            _id: id || '_createRGBScalarVolumeVoxelManager',
            _set: (index, v) => {
                index *= 3;
                const isChanged = !(0,_isEqual_js__rspack_import_5/* ["default"] */.Ay)(scalarData[index], v);
                scalarData[index++] = v[0];
                scalarData[index++] = v[1];
                scalarData[index++] = v[2];
                return isChanged;
            },
            numberOfComponents,
            scalarData,
        });
        voxels.clear = () => {
            scalarData.fill(0);
        };
        return voxels;
    }
    static createImageVolumeVoxelManager({ dimensions, imageIds, numberOfComponents = 1, id, dataType, }) {
        const [width, height, depth] = dimensions;
        const pixelsPerSlice = width * height;
        const sliceVoxelManagers = new Array(depth);
        const sliceMissGenerations = new Array(depth);
        let lastSliceIndex = -1;
        let lastSliceVoxelManager = null;
        const warnedMissingImageIds = new Set();
        const warnedMissingImages = new Set();
        const sliceScalings = new Array(depth);
        const scalingsBySize = new Map();
        const scalingFor = (imageWidth, imageHeight) => {
            const key = `${imageWidth}x${imageHeight}`;
            const cached = scalingsBySize.get(key);
            if (cached) {
                return cached;
            }
            const columns = new Int32Array(width);
            const rows = new Int32Array(height);
            for (let i = 0; i < width; i++) {
                columns[i] =
                    width > 1 ? Math.floor((i * (imageWidth - 1)) / (width - 1)) : 0;
            }
            for (let j = 0; j < height; j++) {
                const row = height > 1 ? Math.floor((j * (imageHeight - 1)) / (height - 1)) : 0;
                rows[j] = row * imageWidth;
            }
            const scaling = { columns, rows };
            scalingsBySize.set(key, scaling);
            return scaling;
        };
        const scaleIndex = (scaling, pixelIndex) => {
            const row = Math.floor(pixelIndex / width);
            return scaling.rows[row] + scaling.columns[pixelIndex - row * width];
        };
        const resolveSliceVoxelManager = (sliceIndex) => {
            if (sliceIndex < 0 || sliceIndex >= depth) {
                return null;
            }
            const cachedVoxelManager = sliceVoxelManagers[sliceIndex];
            if (cachedVoxelManager) {
                return cachedVoxelManager;
            }
            if (cachedVoxelManager === null &&
                sliceMissGenerations[sliceIndex] === _cache_cache_js__rspack_import_0/* ["default"].getImageGeneration */.Ay.getImageGeneration()) {
                return null;
            }
            const imageId = imageIds[sliceIndex];
            if (!imageId) {
                if (!warnedMissingImageIds.has(sliceIndex)) {
                    warnedMissingImageIds.add(sliceIndex);
                    log.warn(`ImageId not found for sliceIndex: ${sliceIndex}`);
                }
                sliceVoxelManagers[sliceIndex] = null;
                sliceMissGenerations[sliceIndex] = _cache_cache_js__rspack_import_0/* ["default"].getImageGeneration */.Ay.getImageGeneration();
                return null;
            }
            const image = _cache_cache_js__rspack_import_0/* ["default"].getImage */.Ay.getImage(imageId);
            if (!image?.voxelManager) {
                if (!warnedMissingImages.has(imageId)) {
                    warnedMissingImages.add(imageId);
                    log.debug(`Image not found for imageId: ${imageId}`);
                }
                sliceVoxelManagers[sliceIndex] = null;
                sliceMissGenerations[sliceIndex] = _cache_cache_js__rspack_import_0/* ["default"].getImageGeneration */.Ay.getImageGeneration();
                return null;
            }
            const imageVoxelManager = image.voxelManager;
            const imageWidth = image.width ?? imageVoxelManager.dimensions?.[0];
            const imageHeight = image.height ?? imageVoxelManager.dimensions?.[1];
            sliceVoxelManagers[sliceIndex] = imageVoxelManager;
            sliceScalings[sliceIndex] =
                imageWidth === width && imageHeight === height
                    ? null
                    : scalingFor(imageWidth, imageHeight);
            return imageVoxelManager;
        };
        const imageIndexOf = (sliceIndex, pixelIndex) => {
            const scaling = sliceScalings[sliceIndex];
            return scaling ? scaleIndex(scaling, pixelIndex) : pixelIndex;
        };
        function getVoxelValue(index) {
            const sliceIndex = Math.floor(index / pixelsPerSlice);
            if (sliceIndex < 0 || sliceIndex >= depth) {
                return null;
            }
            let imageVoxelManager;
            if (sliceIndex === lastSliceIndex && lastSliceVoxelManager) {
                imageVoxelManager = lastSliceVoxelManager;
            }
            else {
                imageVoxelManager = resolveSliceVoxelManager(sliceIndex);
                lastSliceIndex = sliceIndex;
                lastSliceVoxelManager = imageVoxelManager;
            }
            if (!imageVoxelManager) {
                return null;
            }
            const pixelIndex = imageIndexOf(sliceIndex, index - sliceIndex * pixelsPerSlice);
            return imageVoxelManager.getAtIndex(pixelIndex);
        }
        function setVoxelValue(index, v) {
            const sliceIndex = Math.floor(index / pixelsPerSlice);
            if (sliceIndex < 0 || sliceIndex >= depth) {
                return false;
            }
            let imageVoxelManager;
            if (sliceIndex === lastSliceIndex && lastSliceVoxelManager) {
                imageVoxelManager = lastSliceVoxelManager;
            }
            else {
                imageVoxelManager = resolveSliceVoxelManager(sliceIndex);
                lastSliceIndex = sliceIndex;
                lastSliceVoxelManager = imageVoxelManager;
            }
            if (!imageVoxelManager) {
                return false;
            }
            const pixelIndex = imageIndexOf(sliceIndex, index - sliceIndex * pixelsPerSlice);
            const currentValue = imageVoxelManager.getAtIndex(pixelIndex);
            const isChanged = !(0,_isEqual_js__rspack_import_5/* ["default"] */.Ay)(v, currentValue);
            if (!isChanged) {
                return isChanged;
            }
            imageVoxelManager.setAtIndex(pixelIndex, v);
            return true;
        }
        const _getConstructor = () => {
            const imageVoxelManager = resolveSliceVoxelManager(0);
            if (imageVoxelManager) {
                return imageVoxelManager.getConstructor();
            }
            return dataType ? (0,_getBufferConfiguration_js__rspack_import_3/* .getConstructorFromType */.j5)(dataType, false) : null;
        };
        const voxelManager = new VoxelManager(dimensions, {
            _get: getVoxelValue,
            _set: setVoxelValue,
            numberOfComponents,
            _getConstructor,
            _id: id || 'createImageVolumeVoxelManager',
        });
        voxelManager.invalidateCache = () => {
            sliceVoxelManagers.fill(undefined);
            sliceScalings.fill(undefined);
            lastSliceIndex = -1;
            lastSliceVoxelManager = null;
        };
        voxelManager.invalidateSlice = (sliceIndex) => {
            if (sliceIndex < 0 || sliceIndex >= depth) {
                return;
            }
            sliceVoxelManagers[sliceIndex] = undefined;
            sliceScalings[sliceIndex] = undefined;
            if (lastSliceIndex === sliceIndex) {
                lastSliceIndex = -1;
                lastSliceVoxelManager = null;
            }
        };
        voxelManager._getSliceData = ({ sliceIndex, slicePlane }) => {
            if (slicePlane !== 2) {
                return undefined;
            }
            const imageVoxelManager = resolveSliceVoxelManager(sliceIndex);
            if (!imageVoxelManager || numberOfComponents !== 1) {
                return undefined;
            }
            const stored = imageVoxelManager.scalarData;
            const scalarData = stored ??
                (imageVoxelManager._getScalarData
                    ? imageVoxelManager.getScalarData()
                    : undefined);
            if (!scalarData) {
                return undefined;
            }
            const scaling = sliceScalings[sliceIndex];
            if (!scaling) {
                return (stored ? stored.slice() : scalarData);
            }
            const slice = new scalarData.constructor(pixelsPerSlice);
            for (let j = 0; j < height; j++) {
                const sourceRow = scaling.rows[j];
                const targetRow = j * width;
                for (let i = 0; i < width; i++) {
                    slice[targetRow + i] = scalarData[sourceRow + scaling.columns[i]];
                }
            }
            return slice;
        };
        voxelManager._getSliceView = (sliceIndex) => {
            if (numberOfComponents !== 1) {
                return undefined;
            }
            const scalarData = resolveSliceVoxelManager(sliceIndex)?.scalarData;
            return sliceScalings[sliceIndex] ? undefined : scalarData;
        };
        voxelManager.getMiddleSliceData = () => {
            const middleSliceIndex = Math.floor(dimensions[2] / 2);
            return voxelManager.getSliceData({
                sliceIndex: middleSliceIndex,
                slicePlane: 2,
            });
        };
        voxelManager.clear = () => {
            for (const imageId of imageIds) {
                const image = _cache_cache_js__rspack_import_0/* ["default"].getImage */.Ay.getImage(imageId);
                image.voxelManager.clear();
            }
        };
        voxelManager.getRange = () => {
            let minValue = Infinity;
            let maxValue = -Infinity;
            for (const imageId of imageIds) {
                const image = _cache_cache_js__rspack_import_0/* ["default"].getImage */.Ay.getImage(imageId);
                if (!image) {
                    continue;
                }
                if (image.minPixelValue < minValue) {
                    minValue = image.minPixelValue;
                }
                if (image.maxPixelValue > maxValue) {
                    maxValue = image.maxPixelValue;
                }
            }
            if (minValue === Infinity && maxValue === -Infinity) {
                return [0, 0];
            }
            return [minValue, maxValue];
        };
        voxelManager._getScalarDataLength = () => resolveSliceVoxelManager(0)
            ? dimensions[0] * dimensions[1] * dimensions[2] * numberOfComponents
            : 0;
        voxelManager.getCompleteScalarDataArray = () => {
            const ScalarDataConstructor = voxelManager._getConstructor();
            if (!ScalarDataConstructor) {
                return new Uint8Array(0);
            }
            const dataLength = voxelManager.getScalarDataLength();
            const scalarData = new ScalarDataConstructor(dataLength);
            const sliceSize = dimensions[0] * dimensions[1] * numberOfComponents;
            for (let sliceIndex = 0; sliceIndex < dimensions[2]; sliceIndex++) {
                const imageVoxelManager = resolveSliceVoxelManager(sliceIndex);
                if (imageVoxelManager) {
                    const sliceStart = sliceIndex * sliceSize;
                    const pixelData = sliceScalings[sliceIndex]
                        ? voxelManager.getSliceData({ sliceIndex, slicePlane: 2 })
                        : imageVoxelManager.getScalarData();
                    if (numberOfComponents === 1) {
                        scalarData.set(pixelData, sliceStart);
                    }
                    else {
                        for (let i = 0; i < pixelData.length; i += numberOfComponents) {
                            for (let j = 0; j < numberOfComponents; j++) {
                                scalarData[sliceStart + i + j] = pixelData[i + j];
                            }
                        }
                    }
                }
            }
            return scalarData;
        };
        voxelManager.setCompleteScalarDataArray = (scalarData) => {
            const sliceSize = dimensions[0] * dimensions[1] * numberOfComponents;
            const SliceDataConstructor = voxelManager._getConstructor();
            let minValue = Infinity;
            let maxValue = -Infinity;
            for (let sliceIndex = 0; sliceIndex < dimensions[2]; sliceIndex++) {
                const imageVoxelManager = resolveSliceVoxelManager(sliceIndex);
                if (imageVoxelManager && SliceDataConstructor) {
                    const sliceStart = sliceIndex * sliceSize;
                    const sliceEnd = sliceStart + sliceSize;
                    const sliceData = new SliceDataConstructor(sliceSize);
                    sliceData.set(scalarData.subarray(sliceStart, sliceEnd));
                    if (imageVoxelManager.scalarData &&
                        imageVoxelManager.scalarData.length >= sliceSize) {
                        imageVoxelManager.scalarData.set(sliceData);
                        imageVoxelManager.modifiedSlices.add(sliceIndex);
                    }
                    else {
                        for (let i = 0; i < sliceSize; i++) {
                            voxelManager.setAtIndex(sliceStart + i, sliceData[i]);
                        }
                    }
                    for (let i = 0; i < sliceData.length; i++) {
                        const value = sliceData[i];
                        minValue = Math.min(minValue, value);
                        maxValue = Math.max(maxValue, value);
                    }
                    const imageId = imageIds[sliceIndex];
                    const image = _cache_cache_js__rspack_import_0/* ["default"].getImage */.Ay.getImage(imageId);
                    if (image) {
                        image.minPixelValue = minValue;
                        image.maxPixelValue = maxValue;
                    }
                }
            }
            for (let k = 0; k < dimensions[2]; k++) {
                voxelManager.modifiedSlices.add(k);
            }
            voxelManager.boundsIJK = [
                [0, dimensions[0] - 1],
                [0, dimensions[1] - 1],
                [0, dimensions[2] - 1],
            ];
        };
        return voxelManager;
    }
    static createScalarVolumeVoxelManager({ dimensions, scalarData, numberOfComponents, id, }) {
        if (dimensions.length !== 3) {
            throw new Error('Dimensions must be provided as [number, number, number] for [width, height, depth]');
        }
        if (!numberOfComponents) {
            numberOfComponents =
                scalarData.length / dimensions[0] / dimensions[1] / dimensions[2];
            if (numberOfComponents > 4 ||
                numberOfComponents < 1 ||
                numberOfComponents === 2) {
                throw new Error(`Number of components ${numberOfComponents} must be 1, 3 or 4`);
            }
        }
        if (numberOfComponents > 1) {
            return VoxelManager._createRGBScalarVolumeVoxelManager({
                dimensions,
                scalarData,
                numberOfComponents,
                id,
            });
        }
        return VoxelManager._createNumberVolumeVoxelManager({
            dimensions,
            scalarData,
            id,
        });
    }
    static createScalarDynamicVolumeVoxelManager({ imageIdGroups, dimensions, dimensionGroupNumber = 1, timePoint = 0, numberOfComponents = 1, id, }) {
        let activeDimensionGroup = 0;
        if (dimensionGroupNumber !== undefined) {
            activeDimensionGroup = dimensionGroupNumber - 1;
        }
        else if (timePoint !== undefined) {
            log.warn('Warning: timePoint parameter is deprecated. Please use dimensionGroupNumber instead. timePoint is zero-based while dimensionGroupNumber starts at 1.');
            activeDimensionGroup = timePoint;
        }
        if (!numberOfComponents) {
            const firstImage = _cache_cache_js__rspack_import_0/* ["default"].getImage */.Ay.getImage(imageIdGroups[0][0]);
            if (!firstImage) {
                throw new Error('Unable to determine number of components: No image found');
            }
            numberOfComponents =
                firstImage.getPixelData().length / (dimensions[0] * dimensions[1]);
            if (numberOfComponents > 4 ||
                numberOfComponents < 1 ||
                numberOfComponents === 2) {
                throw new Error(`Number of components ${numberOfComponents} must be 1, 3 or 4`);
            }
        }
        const voxelGroups = imageIdGroups.map((imageIds) => {
            return VoxelManager.createImageVolumeVoxelManager({
                dimensions,
                imageIds,
                numberOfComponents,
                id,
            });
        });
        const voxelManager = new VoxelManager(dimensions, {
            _get: (index) => voxelGroups[activeDimensionGroup]._get(index),
            _set: (index, v) => voxelGroups[activeDimensionGroup]._set(index, v),
            numberOfComponents,
            _id: id || 'createScalarDynamicVolumeVoxelManager',
        });
        voxelManager.getScalarDataLength = () => {
            return voxelGroups[activeDimensionGroup].getScalarDataLength();
        };
        voxelManager.getConstructor = () => {
            return voxelGroups[activeDimensionGroup].getConstructor();
        };
        voxelManager.getRange = () => {
            return voxelGroups[activeDimensionGroup].getRange();
        };
        voxelManager.getMiddleSliceData = () => {
            return voxelGroups[activeDimensionGroup].getMiddleSliceData();
        };
        voxelManager.invalidateSlice = (sliceIndex) => {
            voxelGroups.forEach((group) => group.invalidateSlice?.(sliceIndex));
        };
        voxelManager.setTimePoint = (newTimePoint) => {
            log.warn('Warning: setTimePoint is deprecated. Please use setDimensionGroupNumber instead. Note that timePoint is zero-based while dimensionGroupNumber starts at 1.');
            voxelManager.setDimensionGroupNumber(newTimePoint + 1);
        };
        voxelManager.setDimensionGroupNumber = (newDimensionGroupNumber) => {
            activeDimensionGroup = newDimensionGroupNumber - 1;
            voxelManager._get = (index) => voxelGroups[activeDimensionGroup]._get(index);
            voxelManager._set = (index, v) => voxelGroups[activeDimensionGroup]._set(index, v);
        };
        voxelManager.getAtIndexAndTimePoint = (index, tp) => {
            log.warn('Warning: getAtIndexAndTimePoint is deprecated. Please use getAtIndexAndDimensionGroup instead. Note that timePoint is zero-based while dimensionGroupNumber starts at 1.');
            return voxelManager.getAtIndexAndDimensionGroup(index, tp + 1);
        };
        voxelManager.getAtIndexAndDimensionGroup = (index, dimensionGroupNumber) => {
            return voxelGroups[dimensionGroupNumber - 1]._get(index);
        };
        voxelManager.getTimePointScalarData = (tp) => {
            log.warn('Warning: getTimePointScalarData is deprecated. Please use getDimensionGroupScalarData instead. Note that timePoint is zero-based while dimensionGroupNumber starts at 1.');
            return voxelManager.getDimensionGroupScalarData(tp + 1);
        };
        voxelManager.getDimensionGroupScalarData = (dimensionGroupNumber) => {
            return voxelGroups[dimensionGroupNumber - 1].getCompleteScalarDataArray();
        };
        voxelManager.getCurrentTimePointScalarData = () => {
            log.warn('Warning: getCurrentTimePointScalarData is deprecated. Please use getCurrentDimensionGroupScalarData instead.');
            return voxelManager.getCurrentDimensionGroupScalarData();
        };
        voxelManager.getCurrentDimensionGroupScalarData = () => {
            return voxelGroups[activeDimensionGroup].getCompleteScalarDataArray();
        };
        voxelManager.getCompleteScalarDataArray = () => {
            return voxelGroups[activeDimensionGroup].getCompleteScalarDataArray();
        };
        voxelManager.setCompleteScalarDataArray = (scalarData) => {
            voxelGroups[activeDimensionGroup].setCompleteScalarDataArray(scalarData);
        };
        voxelManager.invalidateCache = () => {
            voxelGroups[activeDimensionGroup].invalidateCache?.();
        };
        voxelManager.getCurrentTimePoint = () => {
            log.warn('Warning: getCurrentTimePoint is deprecated. Please use getCurrentDimensionGroupNumber instead. Note that timePoint is zero-based while dimensionGroupNumber starts at 1.');
            return activeDimensionGroup;
        };
        voxelManager.getCurrentDimensionGroupNumber = () => {
            return activeDimensionGroup + 1;
        };
        return voxelManager;
    }
    static createImageVoxelManager({ width, height, scalarData, numberOfComponents = 1, id, }) {
        const dimensions = [width, height, 1];
        if (!numberOfComponents) {
            numberOfComponents = scalarData.length / width / height;
            if (numberOfComponents > 4 ||
                numberOfComponents < 1 ||
                numberOfComponents === 2) {
                throw new Error(`Number of components ${numberOfComponents} must be 1, 3 or 4`);
            }
        }
        if (numberOfComponents > 1) {
            return VoxelManager._createRGBScalarVolumeVoxelManager({
                dimensions,
                scalarData,
                numberOfComponents,
                id,
            });
        }
        return VoxelManager._createNumberVolumeVoxelManager({
            dimensions,
            scalarData,
            id,
        });
    }
    static _createNumberVolumeVoxelManager({ dimensions, scalarData, id, }) {
        const voxels = new VoxelManager(dimensions, {
            _get: (index) => scalarData[index],
            _set: (index, v) => {
                const isChanged = scalarData[index] !== v;
                scalarData[index] = v;
                return isChanged;
            },
            _getConstructor: () => scalarData.constructor,
            _id: id || '_createNumberVolumeVoxelManager',
        });
        voxels.scalarData = scalarData;
        voxels.clear = () => {
            voxels.scalarData.fill(0);
        };
        voxels.getMiddleSliceData = () => {
            const middleSliceIndex = Math.floor(dimensions[2] / 2);
            return voxels.getSliceData({
                sliceIndex: middleSliceIndex,
                slicePlane: 2,
            });
        };
        return voxels;
    }
    static createMapVoxelManager({ dimension, id, }) {
        const map = new Map();
        const voxelManager = new VoxelManager(dimension, {
            _get: map.get.bind(map),
            _set: (index, v) => map.set(index, v) && true,
            _id: id || 'createMapVoxelManager',
        });
        voxelManager.map = map;
        return voxelManager;
    }
    static createHistoryVoxelManager(sourceVoxelManager, id) {
        const map = new Map();
        const { dimensions } = sourceVoxelManager;
        const voxelManager = new VoxelManager(dimensions, {
            _get: (index) => map.get(index),
            _set: function (index, v) {
                if (!map.has(index)) {
                    const oldV = this.sourceVoxelManager.getAtIndex(index);
                    if (oldV === v) {
                        return false;
                    }
                    map.set(index, oldV);
                }
                else if (v === map.get(index)) {
                    map.delete(index);
                }
                this.sourceVoxelManager.setAtIndex(index, v);
            },
            _id: id || 'createHistoryVoxelManager',
        });
        voxelManager.map = map;
        voxelManager.scalarData = sourceVoxelManager.scalarData;
        voxelManager.sourceVoxelManager = sourceVoxelManager;
        return voxelManager;
    }
    static createRLEHistoryVoxelManager(sourceVoxelManager, id) {
        const { dimensions } = sourceVoxelManager;
        const map = new _RLEVoxelMap_js__rspack_import_4/* ["default"] */.A(dimensions[0], dimensions[1], dimensions[2]);
        const voxelManager = new VoxelManager(dimensions, {
            _get: (index) => map.get(index),
            _set: function (index, v) {
                const originalV = map.get(index);
                if (originalV === undefined) {
                    const oldV = this.sourceVoxelManager.getAtIndex(index);
                    if (oldV === v || (oldV === undefined && v === 0) || v === null) {
                        return false;
                    }
                    map.set(index, oldV ?? 0);
                }
                else if (v === originalV || v === null) {
                    map.delete(index);
                    v = originalV;
                }
                this.sourceVoxelManager.setAtIndex(index, v);
            },
            _getScalarData: _RLEVoxelMap_js__rspack_import_4/* ["default"].getScalarData */.A.getScalarData,
            _updateScalarData: (scalarData) => {
                map.updateScalarData(scalarData);
                return scalarData;
            },
            _id: id || 'createRLEHistoryVoxelManager',
        });
        voxelManager.map = map;
        voxelManager.sourceVoxelManager = sourceVoxelManager;
        return voxelManager;
    }
    static createLazyVoxelManager({ dimensions, planeFactory, id, }) {
        const map = new Map();
        const [width, height] = dimensions;
        const planeSize = width * height;
        const voxelManager = new VoxelManager(dimensions, {
            _get: (index) => map.get(Math.floor(index / planeSize))[index % planeSize],
            _set: (index, v) => {
                const k = Math.floor(index / planeSize);
                let layer = map.get(k);
                if (!layer) {
                    layer = planeFactory(width, height);
                    map.set(k, layer);
                }
                layer[index % planeSize] = v;
                return true;
            },
            _id: id || 'createLazyVoxelManager',
        });
        voxelManager.map = map;
        return voxelManager;
    }
    static createRLEVolumeVoxelManager({ dimensions, id, pixelDataConstructor, defaultValue, }) {
        const [width, height, depth] = dimensions;
        const map = new _RLEVoxelMap_js__rspack_import_4/* ["default"] */.A(width, height, depth);
        if (pixelDataConstructor) {
            map.pixelDataConstructor =
                pixelDataConstructor;
        }
        if (defaultValue !== undefined) {
            map.defaultValue = defaultValue;
        }
        const voxelManager = new VoxelManager(dimensions, {
            _get: (index) => map.get(index),
            _set: (index, v) => {
                map.set(index, v);
                return true;
            },
            _getScalarData: _RLEVoxelMap_js__rspack_import_4/* ["default"].getScalarData */.A.getScalarData,
            _getConstructor: pixelDataConstructor
                ? () => map.pixelDataConstructor
                : undefined,
            _updateScalarData: (scalarData) => {
                map.updateScalarData(scalarData);
                return scalarData;
            },
            _id: id || 'createRLEVolumeVoxelManager',
        });
        voxelManager.map = map;
        voxelManager.getPixelData = map.getPixelData.bind(map);
        return voxelManager;
    }
    static createRLEImageVoxelManager({ dimensions, id, pixelDataConstructor, defaultValue, }) {
        const [width, height] = dimensions;
        return VoxelManager.createRLEVolumeVoxelManager({
            dimensions: [width, height, 1],
            id,
            pixelDataConstructor,
            defaultValue,
        });
    }
    static addInstanceToImage(image) {
        const { width, height } = image;
        const scalarData = image.voxelManager.getScalarData();
        if (scalarData.length >= width * height) {
            image.voxelManager = VoxelManager.createScalarVolumeVoxelManager({
                dimensions: [width, height, 1],
                scalarData,
            });
            return;
        }
        image.voxelManager = VoxelManager.createRLEVolumeVoxelManager({
            dimensions: [width, height, 1],
        });
        image.getPixelData = image.voxelManager.getPixelData;
        image.sizeInBytes = DEFAULT_RLE_SIZE;
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (VoxelManager)
});


},
15975(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _enums_index_js__rspack_import_1 = __webpack_require__(71088);
/* import */ var _init_js__rspack_import_2 = __webpack_require__(90934);
/* import */ var _metaData_js__rspack_import_3 = __webpack_require__(52284);
/* import */ var _constants_microscopyViewportCss_js__rspack_import_4 = __webpack_require__(38690);
/* import */ var _imageIdToURI_js__rspack_import_5 = __webpack_require__(60465);
/* import */ var _asArray_js__rspack_import_6 = __webpack_require__(22779);







const overlayCssId = 'wsiViewportOverlayCss';
async function getDicomMicroscopyViewer() {
    return (0,_init_js__rspack_import_2/* .peerImport */.a)('dicom-microscopy-viewer');
}
function addWSIMiniNavigationOverlayCss() {
    if (document.getElementById(overlayCssId)) {
        return;
    }
    const overlayCss = document.createElement('style');
    overlayCss.innerText = _constants_microscopyViewportCss_js__rspack_import_4/* ["default"] */.A;
    overlayCss.setAttribute('id', overlayCssId);
    document.getElementsByTagName('head')[0].append(overlayCss);
}
function getWSIImageDataMetadata(args) {
    const { metadataDicomweb, imageIds, imageIndex = 0 } = args;
    const maxImage = metadataDicomweb.reduce((currentMax, image) => {
        return currentMax?.NumberOfFrames < image.NumberOfFrames
            ? image
            : currentMax;
    });
    const { TotalPixelMatrixColumns: columns, TotalPixelMatrixRows: rows, ImageOrientationSlide, ImagedVolumeWidth: width, ImagedVolumeHeight: height, ImagedVolumeDepth: depth, } = maxImage;
    const imagePlaneModule = _metaData_js__rspack_import_3.get(_enums_index_js__rspack_import_1.MetadataModules.IMAGE_PLANE, imageIds[imageIndex]);
    let rowCosines = ImageOrientationSlide.slice(0, 3);
    let columnCosines = ImageOrientationSlide.slice(3, 6);
    if (rowCosines == null || columnCosines == null) {
        rowCosines = [1, 0, 0];
        columnCosines = [0, 1, 0];
    }
    const rowCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(rowCosines[0], rowCosines[1], rowCosines[2]);
    const colCosineVec = gl_matrix__rspack_import_0.vec3.fromValues(columnCosines[0], columnCosines[1], columnCosines[2]);
    const scanAxisNormal = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.cross(scanAxisNormal, rowCosineVec, colCosineVec);
    const { XOffsetInSlideCoordinateSystem = 0, YOffsetInSlideCoordinateSystem = 0, ZOffsetInSlideCoordinateSystem = 0, } = maxImage.TotalPixelMatrixOriginSequence?.[0] || {};
    const origin = [
        XOffsetInSlideCoordinateSystem,
        YOffsetInSlideCoordinateSystem,
        ZOffsetInSlideCoordinateSystem,
    ];
    const xSpacing = width / columns;
    const ySpacing = height / rows;
    const zSpacing = depth || 1;
    const xVoxels = columns;
    const yVoxels = rows;
    const zVoxels = 1;
    return {
        bitsAllocated: 8,
        numberOfComponents: 3,
        origin,
        direction: [...rowCosineVec, ...colCosineVec, ...scanAxisNormal],
        dimensions: [xVoxels, yVoxels, zVoxels],
        spacing: [xSpacing, ySpacing, zSpacing],
        hasPixelSpacing: !!(width && height),
        numVoxels: xVoxels * yVoxels * zVoxels,
        imagePlaneModule,
    };
}
async function loadWSIData(args) {
    const { imageIds, client, dicomMicroscopyViewer } = args;
    const DicomMicroscopyViewer = dicomMicroscopyViewer || (await getDicomMicroscopyViewer());
    let frameOfReferenceUID = null;
    const metadataDicomweb = imageIds.map((imageId) => {
        const imageMetadata = client.getDICOMwebMetadata(imageId);
        Object.defineProperty(imageMetadata, 'isMultiframe', {
            value: imageMetadata.isMultiframe,
            enumerable: false,
        });
        Object.defineProperty(imageMetadata, 'frameNumber', {
            value: undefined,
            enumerable: false,
        });
        const imageType = imageMetadata['00080008']?.Value;
        if (imageType) {
            imageMetadata['00080008'].Value = (0,_asArray_js__rspack_import_6/* .asMultiValueArray */.ug)(imageType);
        }
        const imageFrameOfReference = imageMetadata['00200052']?.Value?.[0];
        if (!frameOfReferenceUID) {
            frameOfReferenceUID = imageFrameOfReference;
        }
        else if (imageFrameOfReference !== frameOfReferenceUID) {
            imageMetadata['00200052'].Value = [frameOfReferenceUID];
        }
        return imageMetadata;
    });
    const volumeImages = [];
    metadataDicomweb.forEach((metadata) => {
        const image = new DicomMicroscopyViewer.metadata.VLWholeSlideMicroscopyImage({
            metadata,
        });
        const imageFlavor = image.ImageType[2];
        if (imageFlavor === 'VOLUME' || imageFlavor === 'THUMBNAIL') {
            volumeImages.push(image);
        }
    });
    return {
        volumeImages,
        metadataDicomweb,
        metadata: getWSIImageDataMetadata({
            metadataDicomweb: volumeImages,
            imageIds,
        }),
        frameOfReferenceUID,
        imageURISet: new Set(imageIds.map((imageId) => (0,_imageIdToURI_js__rspack_import_5/* ["default"] */.A)(imageId))),
    };
}

__webpack_require__.d(__webpack_exports__, {
  addWSIMiniNavigationOverlayCss: () => (addWSIMiniNavigationOverlayCss),
  getDicomMicroscopyViewer: () => (getDicomMicroscopyViewer),
  getWSIImageDataMetadata: () => (getWSIImageDataMetadata),
  loadWSIData: () => (loadWSIData)
});


},
22779(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_utils__rspack_import_0 = __webpack_require__(20325);


__webpack_require__.d(__webpack_exports__, {
  BU: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.asSingleOrArray),
  _j: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.asArray),
  mm: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.asArrayFirst),
  ug: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.asMultiValueArray)
});


},
69123(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function calculateNeighborhoodStats(scalarData, dimensions, centerIjk, radius) {
    const [width, height, numSlices] = dimensions;
    const numPixelsPerSlice = width * height;
    let sum = 0;
    let sumSq = 0;
    let count = 0;
    const [cx, cy, cz] = centerIjk.map(Math.round);
    for (let z = cz - radius; z <= cz + radius; z++) {
        if (z < 0 || z >= numSlices) {
            continue;
        }
        for (let y = cy - radius; y <= cy + radius; y++) {
            if (y < 0 || y >= height) {
                continue;
            }
            for (let x = cx - radius; x <= cx + radius; x++) {
                if (x < 0 || x >= width) {
                    continue;
                }
                const index = z * numPixelsPerSlice + y * width + x;
                const value = scalarData[index];
                sum += value;
                sumSq += value * value;
                count++;
            }
        }
    }
    if (count === 0) {
        const centerIndex = cz * numPixelsPerSlice + cy * width + cx;
        if (centerIndex >= 0 && centerIndex < scalarData.length) {
            const centerValue = scalarData[centerIndex];
            return { mean: centerValue, stdDev: 0, count: 1 };
        }
        else {
            return { mean: 0, stdDev: 0, count: 0 };
        }
    }
    const mean = sum / count;
    const variance = sumSq / count - mean * mean;
    const stdDev = Math.sqrt(Math.max(0, variance));
    return { mean, stdDev, count };
}

__webpack_require__.d(__webpack_exports__, {
  c: () => (calculateNeighborhoodStats)
});


},
14598(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _spatialRegistrationMetadataProvider_js__rspack_import_1 = __webpack_require__(40367);
/* import */ var _metaData_js__rspack_import_2 = __webpack_require__(52284);
/* import */ var _logger_js__rspack_import_3 = __webpack_require__(34040);




const log = _logger_js__rspack_import_3.coreLog.getLogger('utilities', 'calculateViewportsSpatialRegistration');
const ALLOWED_DELTA = 0.05;
function calculateViewportsSpatialRegistration(viewport1, viewport2) {
    const imageId1 = viewport1.getCurrentImageId();
    const imageId2 = viewport2.getCurrentImageId();
    const imagePlaneModule1 = (0,_metaData_js__rspack_import_2.get)('imagePlaneModule', imageId1);
    const imagePlaneModule2 = (0,_metaData_js__rspack_import_2.get)('imagePlaneModule', imageId2);
    if (!imagePlaneModule1 || !imagePlaneModule2) {
        log.info('Viewport spatial registration requires image plane module');
        return;
    }
    const { imageOrientationPatient: iop2 } = imagePlaneModule2;
    const isSameImagePlane = imagePlaneModule1.imageOrientationPatient.every((v, i) => Math.abs(v - iop2[i]) < ALLOWED_DELTA);
    if (!isSameImagePlane) {
        log.info('Viewport spatial registration only supported for same orientation (hence translation only) for now', imagePlaneModule1?.imageOrientationPatient, imagePlaneModule2?.imageOrientationPatient);
        return;
    }
    const imagePositionPatient1 = imagePlaneModule1.imagePositionPatient;
    const imagePositionPatient2 = imagePlaneModule2.imagePositionPatient;
    const translation = gl_matrix__rspack_import_0.vec3.subtract(gl_matrix__rspack_import_0.vec3.create(), imagePositionPatient1, imagePositionPatient2);
    const mat = gl_matrix__rspack_import_0.mat4.fromTranslation(gl_matrix__rspack_import_0.mat4.create(), translation);
    _spatialRegistrationMetadataProvider_js__rspack_import_1/* ["default"].add */.A.add([viewport1.id, viewport2.id], mat);
}
/* export default */ __webpack_exports__.A = (calculateViewportsSpatialRegistration);


},
14974(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);

/* export default */ __webpack_exports__.A = (_cornerstonejs_metadata__rspack_import_0.utilities.calibratedPixelSpacingMetadataProvider);


},
22462(__unused_rspack___webpack_module__, __webpack_exports__) {
function clip(val, low, high) {
    return Math.min(Math.max(low, val), high);
}
function clipToBox(point, box) {
    point.x = clip(point.x, 0, box.width);
    point.y = clip(point.y, 0, box.height);
}
/* export default */ __webpack_exports__.Ay = (clip);


},
94152(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_helpers_index_js__rspack_import_0 = __webpack_require__(83582);
/* import */ var _loaders_volumeLoader_js__rspack_import_1 = __webpack_require__(66441);
/* import */ var _enums_index_js__rspack_import_2 = __webpack_require__(71088);
/* import */ var _uuidv4_js__rspack_import_3 = __webpack_require__(92157);




async function convertStackToVolumeViewport({ viewport, options = {}, }) {
    const renderingEngine = viewport.getRenderingEngine();
    let volumeId = options.volumeId || `${(0,_uuidv4_js__rspack_import_3/* ["default"] */.A)()}`;
    if (volumeId.split(':').length === 0) {
        const schema = (0,_loaders_volumeLoader_js__rspack_import_1.getUnknownVolumeLoaderSchema)();
        volumeId = `${schema}:${volumeId}`;
    }
    const { id, element } = viewport;
    const viewportId = options.viewportId || id;
    const imageIds = viewport.getImageIds();
    const prevViewPresentation = viewport.getViewPresentation();
    const prevViewReference = viewport.getViewReference();
    renderingEngine.enableElement({
        viewportId,
        type: _enums_index_js__rspack_import_2.ViewportType.ORTHOGRAPHIC,
        element,
        defaultOptions: {
            background: options.background,
            orientation: options.orientation,
        },
    });
    const volume = (await (0,_loaders_volumeLoader_js__rspack_import_1.createAndCacheVolume)(volumeId, {
        imageIds,
    }));
    volume.load();
    const volumeViewport = renderingEngine.getViewport(viewportId);
    await (0,_RenderingEngine_helpers_index_js__rspack_import_0/* .setVolumesForViewports */.A7)(renderingEngine, [
        {
            volumeId,
        },
    ], [viewportId]);
    const volumeViewportNewVolumeHandler = () => {
        volumeViewport.render();
        element.removeEventListener(_enums_index_js__rspack_import_2.Events.VOLUME_VIEWPORT_NEW_VOLUME, volumeViewportNewVolumeHandler);
    };
    const addVolumeViewportNewVolumeListener = () => {
        element.addEventListener(_enums_index_js__rspack_import_2.Events.VOLUME_VIEWPORT_NEW_VOLUME, volumeViewportNewVolumeHandler);
    };
    addVolumeViewportNewVolumeListener();
    volumeViewport.setViewPresentation(prevViewPresentation);
    volumeViewport.setViewReference(prevViewReference);
    volumeViewport.render();
    return volumeViewport;
}


__webpack_require__.d(__webpack_exports__, {
  h: () => (convertStackToVolumeViewport)
});


},
53373(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function convertToGrayscale(scalarData, width, height) {
    const isRGBA = scalarData.length === width * height * 4;
    const isRGB = scalarData.length === width * height * 3;
    if (isRGBA || isRGB) {
        const newScalarData = new Float32Array(width * height);
        let offset = 0;
        let destOffset = 0;
        const increment = isRGBA ? 4 : 3;
        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const r = scalarData[offset];
                const g = scalarData[offset + 1];
                const b = scalarData[offset + 2];
                newScalarData[destOffset] = (r + g + b) / 3;
                offset += increment;
                destOffset++;
            }
        }
        return newScalarData;
    }
    else {
        return scalarData;
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (convertToGrayscale)
});


},
66802(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cache_cache_js__rspack_import_0 = __webpack_require__(73998);
/* import */ var _cache_classes_ImageVolume_js__rspack_import_1 = __webpack_require__(19564);
/* import */ var _enums_index_js__rspack_import_2 = __webpack_require__(71088);



async function convertVolumeToStackViewport({ viewport, options, }) {
    const volumeViewport = viewport;
    const { id, element } = volumeViewport;
    const renderingEngine = viewport.getRenderingEngine();
    const { background } = options;
    const viewportId = options.viewportId || id;
    const volume = _cache_cache_js__rspack_import_0/* ["default"].getVolume */.Ay.getVolume(volumeViewport.getVolumeId());
    if (!(volume instanceof _cache_classes_ImageVolume_js__rspack_import_1/* .ImageVolume */.QV)) {
        throw new Error('Currently, you cannot decache a volume that is not an ImageVolume. So, unfortunately, volumes such as nifti  (which are basic Volume, without imageIds) cannot be decached.');
    }
    const viewportInput = {
        viewportId,
        type: _enums_index_js__rspack_import_2.ViewportType.STACK,
        element,
        defaultOptions: {
            background,
        },
    };
    const prevView = volumeViewport.getViewReference();
    renderingEngine.enableElement(viewportInput);
    const stackViewport = renderingEngine.getViewport(viewportId);
    await stackViewport.setStack(volume.imageIds);
    stackViewport.setViewReference(prevView);
    stackViewport.render();
    return stackViewport;
}


__webpack_require__.d(__webpack_exports__, {
  n: () => (convertVolumeToStackViewport)
});


},
63554(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _transformWorldToIndex_js__rspack_import_0 = __webpack_require__(13837);
/* import */ var _transformIndexToWorld_js__rspack_import_1 = __webpack_require__(51189);
/* import */ var _uuidv4_js__rspack_import_2 = __webpack_require__(92157);
/* import */ var _loaders_volumeLoader_js__rspack_import_3 = __webpack_require__(66441);
/* import */ var _cache_cache_js__rspack_import_4 = __webpack_require__(73998);





function createSubVolume(referencedVolumeId, boundsIJK, options = {}) {
    const referencedVolume = _cache_cache_js__rspack_import_4/* ["default"].getVolume */.Ay.getVolume(referencedVolumeId);
    if (!referencedVolume) {
        throw new Error(`Referenced volume with id ${referencedVolumeId} does not exist.`);
    }
    const { metadata, spacing, direction, dimensions: refVolumeDim, } = referencedVolume;
    const { minX, maxX, minY, maxY, minZ, maxZ } = boundsIJK;
    const ijkTopLeft = [
        Math.min(minX, maxX),
        Math.min(minY, maxY),
        Math.min(minZ, maxZ),
    ];
    const boundingBoxOriginWorld = (0,_transformIndexToWorld_js__rspack_import_1/* ["default"] */.A)(referencedVolume.imageData, ijkTopLeft);
    const dimensions = [
        Math.abs(maxX - minX) + 1,
        Math.abs(maxY - minY) + 1,
        Math.abs(maxZ - minZ) + 1,
    ];
    const { targetBuffer } = options;
    const subVolumeOptions = {
        metadata,
        dimensions,
        spacing,
        origin: boundingBoxOriginWorld,
        direction,
        targetBuffer,
        scalarData: targetBuffer?.type === 'Float32Array'
            ? new Float32Array(dimensions[0] * dimensions[1] * dimensions[2])
            : undefined,
    };
    const subVolume = (0,_loaders_volumeLoader_js__rspack_import_3.createLocalVolume)((0,_uuidv4_js__rspack_import_2/* ["default"] */.A)(), subVolumeOptions);
    const subVolumeData = subVolume.voxelManager.getCompleteScalarDataArray();
    const subVolumeSliceSize = dimensions[0] * dimensions[1];
    const refVolumeSliceSize = refVolumeDim[0] * refVolumeDim[1];
    const refVolumeData = referencedVolume.voxelManager.getCompleteScalarDataArray();
    for (let z = 0; z < dimensions[2]; z++) {
        for (let y = 0; y < dimensions[1]; y++) {
            const rowStartWorld = (0,_transformIndexToWorld_js__rspack_import_1/* ["default"] */.A)(subVolume.imageData, [
                0,
                y,
                z,
            ]);
            const refVolumeRowStartIJK = (0,_transformWorldToIndex_js__rspack_import_0/* ["default"] */.A)(referencedVolume.imageData, rowStartWorld);
            const refVolumeRowStartOffset = refVolumeRowStartIJK[2] * refVolumeSliceSize +
                refVolumeRowStartIJK[1] * refVolumeDim[0] +
                refVolumeRowStartIJK[0];
            const rowData = refVolumeData.slice(refVolumeRowStartOffset, refVolumeRowStartOffset + dimensions[0]);
            const subVolumeLineStartOffset = z * subVolumeSliceSize + y * dimensions[0];
            subVolumeData.set(rowData, subVolumeLineStartOffset);
        }
    }
    subVolume.voxelManager.setCompleteScalarDataArray(subVolumeData);
    return subVolume;
}


__webpack_require__.d(__webpack_exports__, {
  A: () => (createSubVolume)
});


},
85353(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_0 = __webpack_require__(1282);
/* import */ var _kitware_vtk_js_Common_Core_DataArray_js__rspack_import_1 = __webpack_require__(84472);


const DEFAULT_MAX_NODES = 1024;
const TOLERANCE = 1 / 512;
function isRenderableVOILUT(voiLUT) {
    return (!!voiLUT &&
        !!voiLUT.lut &&
        voiLUT.lut.length > 1 &&
        Number.isFinite(voiLUT.firstValueMapped) &&
        getVOILUTOutputScale(voiLUT.lut) > 0);
}
const outputScales = new WeakMap();
function getVOILUTSequenceRange(voiLUT) {
    return {
        lower: voiLUT.firstValueMapped,
        upper: voiLUT.firstValueMapped + voiLUT.lut.length - 1,
    };
}
function getVOILUTOutputScale(lut) {
    const cached = outputScales.get(lut);
    if (cached !== undefined) {
        return cached;
    }
    const scale = computeVOILUTOutputScale(lut);
    outputScales.set(lut, scale);
    return scale;
}
function computeVOILUTOutputScale(lut) {
    let maxEntry = -Infinity;
    for (let i = 0; i < lut.length; i++) {
        if (lut[i] > maxEntry) {
            maxEntry = lut[i];
        }
    }
    if (maxEntry <= 0) {
        return 0;
    }
    return Math.pow(2, Math.ceil(Math.log2(maxEntry + 1))) - 1;
}
function sampleVOILUT(voiLUT, value, voiRange) {
    return createVOILUTSampler(voiLUT, voiRange)(value);
}
function createVOILUTSampler(voiLUT, voiRange) {
    const { lut } = voiLUT;
    const scale = getVOILUTOutputScale(lut);
    if (!scale) {
        return () => 0;
    }
    const lastIndex = lut.length - 1;
    const domain = resolveDomain(voiLUT, voiRange);
    const span = domain.upper - domain.lower;
    if (span <= 0) {
        return (value) => {
            if (value < domain.lower) {
                return lut[0] / scale;
            }
            return lut[lastIndex] / scale;
        };
    }
    return (value) => {
        const position = Math.min(Math.max(((value - domain.lower) / span) * lastIndex, 0), lastIndex);
        const index = Math.floor(position);
        const entry = lut[index];
        const fraction = position - index;
        return fraction
            ? (entry + (lut[index + 1] - entry) * fraction) / scale
            : entry / scale;
    };
}
function invertVOILUTSample(voiLUT, output01, voiRange) {
    const { lut } = voiLUT;
    const domain = resolveDomain(voiLUT, voiRange);
    const scale = getVOILUTOutputScale(lut);
    const target = output01 * scale;
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    for (let i = 0; i < lut.length; i++) {
        const distance = Math.abs(lut[i] - target);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = i;
        }
    }
    return (domain.lower +
        (nearestIndex / (lut.length - 1)) * (domain.upper - domain.lower));
}
function invertVOILUTBand(voiLUT, low01, high01, voiRange) {
    const { lut } = voiLUT;
    const scale = getVOILUTOutputScale(lut);
    let first = -1;
    let last = -1;
    for (let i = 0; scale && i < lut.length; i++) {
        const output = lut[i] / scale;
        if (output >= low01 && output <= high01) {
            first = first < 0 ? i : first;
            last = i;
        }
    }
    if (first < 0) {
        return undefined;
    }
    const domain = resolveDomain(voiLUT, voiRange);
    const inputAt = (index) => domain.lower + (index / (lut.length - 1)) * (domain.upper - domain.lower);
    return { lower: inputAt(first), upper: inputAt(last) };
}
function resolveDomain(voiLUT, voiRange) {
    if (!voiRange || voiRange.upper === voiRange.lower) {
        return getVOILUTSequenceRange(voiLUT);
    }
    return voiRange.upper > voiRange.lower
        ? voiRange
        : { lower: voiRange.upper, upper: voiRange.lower };
}
function createVOILUTSequenceTransferFunction(voiLUT, options = {}) {
    if (!isRenderableVOILUT(voiLUT)) {
        return undefined;
    }
    const { voiRange, maxNodes = DEFAULT_MAX_NODES } = options;
    const { lut } = voiLUT;
    const length = lut.length;
    const domain = resolveDomain(voiLUT, voiRange);
    const inputAt = (index) => domain.lower + (index / (length - 1)) * (domain.upper - domain.lower);
    const scale = getVOILUTOutputScale(lut);
    if (!scale) {
        return undefined;
    }
    const step = Math.max(1, Math.ceil(length / maxNodes));
    const table = [];
    let lastPushed = -1;
    const pushNode = (index) => {
        if (index <= lastPushed || index < 0 || index > length - 1) {
            return;
        }
        const y = Math.min(Math.max(lut[index] / scale, 0), 1);
        table.push(inputAt(index), y, y, y, 0.5, 0.0);
        lastPushed = index;
    };
    const refineSpan = (start, end) => {
        const spread = lut[end] - lut[start];
        let worstIndex = -1;
        let worstDeviation = 0;
        for (let i = start + 1; i < end; i++) {
            const interpolated = lut[start] + (spread * (i - start)) / (end - start);
            const deviation = Math.abs(lut[i] - interpolated);
            if (deviation > worstDeviation) {
                worstDeviation = deviation;
                worstIndex = i;
            }
        }
        if (worstIndex < 0 || worstDeviation / scale <= TOLERANCE) {
            return;
        }
        refineSpan(start, worstIndex - 1);
        pushNode(worstIndex - 1);
        pushNode(worstIndex);
        pushNode(worstIndex + 1);
        refineSpan(worstIndex + 1, end);
    };
    for (let i = 0; i < length; i += step) {
        pushNode(i);
        if (step > 1) {
            refineSpan(i, Math.min(i + step, length - 1));
        }
    }
    pushNode(length - 1);
    const cfun = _kitware_vtk_js_Rendering_Core_ColorTransferFunction_js__rspack_import_0/* ["default"].newInstance */.Ay.newInstance();
    cfun.buildFunctionFromArray(_kitware_vtk_js_Common_Core_DataArray_js__rspack_import_1/* ["default"].newInstance */.Ay.newInstance({
        values: table,
        numberOfComponents: 6,
    }));
    return cfun;
}

__webpack_require__.d(__webpack_exports__, {
  Ay: () => (createVOILUTSequenceTransferFunction),
  EY: () => (isRenderableVOILUT),
  Ge: () => (sampleVOILUT),
  kj: () => (invertVOILUTSample),
  ml: () => (createVOILUTSampler),
  o8: () => (getVOILUTSequenceRange),
  z3: () => (invertVOILUTBand),
  zN: () => (getVOILUTOutputScale)
});


},
46492(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _logger_js__rspack_import_0 = __webpack_require__(34040);

const log = _logger_js__rspack_import_0.coreLog.getLogger('utilities', 'deepEqual');
function deepEqual(obj1, obj2) {
    if (obj1 === obj2) {
        return true;
    }
    if (obj1 == null || obj2 == null) {
        return false;
    }
    try {
        return JSON.stringify(obj1) === JSON.stringify(obj2);
    }
    catch (error) {
        log.debug('Error in JSON.stringify during deep comparison:', error);
        return obj1 === obj2;
    }
}

__webpack_require__.d(__webpack_exports__, {
  b: () => (deepEqual)
});


},
23964(__unused_rspack___webpack_module__, __webpack_exports__) {
const isMergeableObject = (val) => {
    const nonNullObject = val && typeof val === 'object';
    return (nonNullObject &&
        Object.prototype.toString.call(val) !== '[object RegExp]' &&
        Object.prototype.toString.call(val) !== '[object Date]');
};
const emptyTarget = (val) => {
    const isEmpty = Array.isArray(val) ? [] : {};
    return isEmpty;
};
const cloneIfNecessary = (value, optionsArgument) => {
    const clone = optionsArgument && optionsArgument.clone === true;
    return clone && isMergeableObject(value)
        ? deepMerge(emptyTarget(value), value, optionsArgument)
        : value;
};
const defaultArrayMerge = (target, source, optionsArgument) => {
    const destination = target.slice();
    source.forEach(function (e, i) {
        if (typeof destination[i] === 'undefined') {
            destination[i] = cloneIfNecessary(e, optionsArgument);
        }
        else if (isMergeableObject(e)) {
            destination[i] = deepMerge(target[i], e, optionsArgument);
        }
        else if (target.indexOf(e) === -1) {
            destination[i] = cloneIfNecessary(e, optionsArgument);
        }
    });
    return destination;
};
const mergeObject = (target, source, optionsArgument) => {
    const destination = {};
    if (isMergeableObject(target)) {
        Object.keys(target).forEach(function (key) {
            destination[key] = cloneIfNecessary(target[key], optionsArgument);
        });
    }
    Object.keys(source).forEach(function (key) {
        if (!isMergeableObject(source[key]) || !target[key]) {
            destination[key] = cloneIfNecessary(source[key], optionsArgument);
        }
        else {
            destination[key] = deepMerge(target[key], source[key], optionsArgument);
        }
    });
    return destination;
};
const deepMerge = (target = {}, source = {}, optionsArgument = undefined) => {
    const array = Array.isArray(source);
    const options = optionsArgument || { arrayMerge: defaultArrayMerge };
    const arrayMerge = options.arrayMerge || defaultArrayMerge;
    if (array) {
        return Array.isArray(target)
            ? arrayMerge(target, source, optionsArgument)
            : cloneIfNecessary(source, optionsArgument);
    }
    return mergeObject(target, source, optionsArgument);
};
/* export default */ __webpack_exports__.A = (deepMerge);


},
51706(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _TargetEventListeners_js__rspack_import_0 = __webpack_require__(23953);

class MultiTargetEventListenerManager {
    constructor() {
        this._targetsEventListeners = new Map();
    }
    addEventListener(target, type, callback, options) {
        let eventListeners = this._targetsEventListeners.get(target);
        if (!eventListeners) {
            eventListeners = new _TargetEventListeners_js__rspack_import_0/* ["default"] */.A(target);
            this._targetsEventListeners.set(target, eventListeners);
        }
        eventListeners.addEventListener(type, callback, options);
    }
    removeEventListener(target, type, callback, options) {
        const eventListeners = this._targetsEventListeners.get(target);
        if (!eventListeners) {
            return;
        }
        eventListeners.removeEventListener(type, callback, options);
        if (eventListeners.isEmpty) {
            this._targetsEventListeners.delete(target);
        }
    }
    reset() {
        Array.from(this._targetsEventListeners.entries()).forEach(([target, targetEventListeners]) => {
            targetEventListeners.reset();
            this._targetsEventListeners.delete(target);
        });
    }
}


__webpack_require__.d(__webpack_exports__, {
  I: () => (MultiTargetEventListenerManager)
});


},
23953(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _logger_js__rspack_import_0 = __webpack_require__(34040);

const log = _logger_js__rspack_import_0.coreLog.getLogger('utilities', 'TargetEventListeners');
var EventListenerPhases;
(function (EventListenerPhases) {
    EventListenerPhases[EventListenerPhases["None"] = 0] = "None";
    EventListenerPhases[EventListenerPhases["Capture"] = 1] = "Capture";
    EventListenerPhases[EventListenerPhases["Bubble"] = 2] = "Bubble";
})(EventListenerPhases || (EventListenerPhases = {}));
class TargetEventListeners {
    constructor(target) {
        this._eventListeners = new Map();
        this._children = new Map();
        this._target = target;
    }
    get isEmpty() {
        return this._eventListeners.size === 0 && this._children.size === 0;
    }
    addEventListener(type, callback, options) {
        const dotIndex = type.indexOf('.');
        const isNamespace = dotIndex !== -1;
        if (isNamespace) {
            const namespaceToken = type.substring(0, dotIndex);
            let childElementEventListener = this._children.get(namespaceToken);
            if (!childElementEventListener) {
                childElementEventListener = new TargetEventListeners(this._target);
                this._children.set(namespaceToken, childElementEventListener);
            }
            type = type.substring(dotIndex + 1);
            childElementEventListener.addEventListener(type, callback, options);
        }
        else {
            this._addEventListener(type, callback, options);
        }
    }
    removeEventListener(type, callback, options) {
        const dotIndex = type.indexOf('.');
        const isNamespace = dotIndex !== -1;
        if (isNamespace) {
            const namespaceToken = type.substring(0, dotIndex);
            const childElementEventListener = this._children.get(namespaceToken);
            if (!childElementEventListener) {
                return;
            }
            type = type.substring(dotIndex + 1);
            childElementEventListener.removeEventListener(type, callback, options);
            if (childElementEventListener.isEmpty) {
                this._children.delete(namespaceToken);
            }
        }
        else {
            this._removeEventListener(type, callback, options);
        }
    }
    reset() {
        Array.from(this._children.entries()).forEach(([namespace, child]) => {
            child.reset();
            if (child.isEmpty) {
                this._children.delete(namespace);
            }
            else {
                throw new Error('Child is not empty and cannot be removed');
            }
        });
        this._unregisterAllEvents();
    }
    _addEventListener(type, callback, options) {
        let listenersMap = this._eventListeners.get(type);
        if (!listenersMap) {
            listenersMap = new Map();
            this._eventListeners.set(type, listenersMap);
        }
        const useCapture = options?.capture ?? false;
        const listenerPhase = useCapture
            ? EventListenerPhases.Capture
            : EventListenerPhases.Bubble;
        const registeredPhases = listenersMap.get(callback) ?? EventListenerPhases.None;
        if (registeredPhases & listenerPhase) {
            log.warn('A listener is already registered for this phase');
            return;
        }
        listenersMap.set(callback, registeredPhases | listenerPhase);
        this._target.addEventListener(type, callback, options);
    }
    _removeEventListener(type, callback, options) {
        const useCapture = options?.capture ?? false;
        const listenerPhase = useCapture
            ? EventListenerPhases.Capture
            : EventListenerPhases.Bubble;
        const listenersMap = this._eventListeners.get(type);
        if (!listenersMap) {
            return;
        }
        const callbacks = callback ? [callback] : Array.from(listenersMap.keys());
        callbacks.forEach((callbackItem) => {
            const registeredPhases = listenersMap.get(callbackItem) ?? EventListenerPhases.None;
            const phaseRegistered = !!(registeredPhases & listenerPhase);
            if (!phaseRegistered) {
                return;
            }
            this._target.removeEventListener(type, callbackItem, options);
            const newListenerPhase = registeredPhases ^ listenerPhase;
            if (newListenerPhase === EventListenerPhases.None) {
                listenersMap.delete(callbackItem);
            }
            else {
                listenersMap.set(callbackItem, newListenerPhase);
            }
        });
        if (!listenersMap.size) {
            this._eventListeners.delete(type);
        }
    }
    _unregisterAllListeners(type, listenersMap) {
        Array.from(listenersMap.entries()).forEach(([listener, eventPhases]) => {
            const startPhase = EventListenerPhases.Capture;
            for (let currentPhase = startPhase; eventPhases; currentPhase <<= 1) {
                if (!(eventPhases & currentPhase)) {
                    continue;
                }
                const useCapture = currentPhase === EventListenerPhases.Capture ? true : false;
                this.removeEventListener(type, listener, { capture: useCapture });
                eventPhases ^= currentPhase;
            }
        });
    }
    _unregisterAllEvents() {
        Array.from(this._eventListeners.entries()).forEach(([type, listenersMap]) => {
            this._unregisterAllListeners(type, listenersMap);
        });
    }
}


__webpack_require__.d(__webpack_exports__, {
  A: () => (TargetEventListeners),
  f: () => (TargetEventListeners)
});


},
73615(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _metaData_js__rspack_import_0 = __webpack_require__(52284);
/* import */ var _deepClone_js__rspack_import_1 = __webpack_require__(46765);


let state = {};
const metadataProvider = {
    add: (imageId, payload) => {
        metadataProvider.addRaw(imageId, {
            ...payload,
            metadata: (0,_deepClone_js__rspack_import_1/* .deepClone */.G)(payload.metadata),
        });
    },
    addRaw: (imageId, payload) => {
        const type = payload.type;
        if (!state[imageId]) {
            state[imageId] = {};
        }
        state[imageId][type] = payload.metadata;
    },
    get: (type, imageId) => {
        return state[imageId]?.[type];
    },
    clear: () => {
        state = {};
    },
};
(0,_metaData_js__rspack_import_0.addProvider)(metadataProvider.get);
/* export default */ __webpack_exports__.A = (metadataProvider);


},
25752(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _logger_js__rspack_import_0 = __webpack_require__(34040);

const log = _logger_js__rspack_import_0.coreLog.getLogger('utilities', 'getBufferConfiguration');
function getConstructorFromType(bufferType, isVolumeBuffer) {
    switch (bufferType) {
        case 'Float32Array':
            return Float32Array;
        case 'Uint8Array':
            return Uint8Array;
        case 'Uint32Array':
            return Uint32Array;
        case 'Uint16Array':
        case 'Int16Array':
            if (!isVolumeBuffer) {
                return bufferType === 'Uint16Array' ? Uint16Array : Int16Array;
            }
            else {
                log.debug(`${bufferType} is not supported for volume rendering, switching back to Float32Array`);
                return Float32Array;
            }
        default:
            if (bufferType) {
                throw new Error('TargetBuffer should be Float32Array, Uint8Array, Uint16Array, Int16Array, or Uint32Array');
            }
            else {
                return Float32Array;
            }
    }
}
function getBufferConfiguration(targetBufferType, length, options = {}) {
    const { isVolumeBuffer = false } = options;
    const TypedArrayConstructor = getConstructorFromType(targetBufferType, isVolumeBuffer);
    const bytesPerElement = TypedArrayConstructor.BYTES_PER_ELEMENT;
    const numBytes = length * bytesPerElement;
    return { numBytes, TypedArrayConstructor };
}
function volumeTextureBytes(voxelCount, dataType, numberOfComponents = 1) {
    const values = voxelCount * Math.max(numberOfComponents || 1, 1);
    if (!dataType) {
        return values;
    }
    return getBufferConfiguration(dataType, values, { isVolumeBuffer: true })
        .numBytes;
}


__webpack_require__.d(__webpack_exports__, {
  hI: () => (getBufferConfiguration),
  j5: () => (getConstructorFromType)
});


},
10259(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _planar_js__rspack_import_1 = __webpack_require__(30828);
/* import */ var _metaData_js__rspack_import_2 = __webpack_require__(52284);
/* import */ var _enums_index_js__rspack_import_3 = __webpack_require__(71088);




function getClosestStackImageIndexForPoint(point, viewport) {
    const minimalDistance = calculateMinimalDistanceForStackViewport(point, viewport);
    return minimalDistance ? minimalDistance.index : null;
}
function calculateMinimalDistanceForStackViewport(point, viewport) {
    const imageIds = viewport.getImageIds();
    const currentImageIdIndex = viewport.getCurrentImageIdIndex();
    if (imageIds.length === 0) {
        return null;
    }
    const getDistance = (imageId) => {
        const planeMetadata = getPlaneMetadata(imageId);
        if (!planeMetadata) {
            return null;
        }
        const plane = _planar_js__rspack_import_1.planeEquation(planeMetadata.planeNormal, planeMetadata.imagePositionPatient);
        const distance = _planar_js__rspack_import_1.planeDistanceToPoint(plane, point);
        return distance;
    };
    const closestStack = {
        distance: getDistance(imageIds[currentImageIdIndex]) ?? Infinity,
        index: currentImageIdIndex,
    };
    const higherImageIds = imageIds.slice(currentImageIdIndex + 1);
    for (let i = 0; i < higherImageIds.length; i++) {
        const id = higherImageIds[i];
        const distance = getDistance(id);
        if (distance === null) {
            continue;
        }
        if (distance <= closestStack.distance) {
            closestStack.distance = distance;
            closestStack.index = i + currentImageIdIndex + 1;
        }
        else {
            break;
        }
    }
    const lowerImageIds = imageIds.slice(0, currentImageIdIndex);
    for (let i = lowerImageIds.length - 1; i >= 0; i--) {
        const id = lowerImageIds[i];
        const distance = getDistance(id);
        if (distance === null || distance === closestStack.distance) {
            continue;
        }
        if (distance < closestStack.distance) {
            closestStack.distance = distance;
            closestStack.index = i;
        }
        else {
            break;
        }
    }
    return closestStack.distance === Infinity ? null : closestStack;
}
function getPlaneMetadata(imageId) {
    const targetImagePlane = _metaData_js__rspack_import_2.get(_enums_index_js__rspack_import_3.MetadataModules.IMAGE_PLANE, imageId);
    if (!targetImagePlane ||
        !(targetImagePlane.rowCosines instanceof Array &&
            targetImagePlane.rowCosines.length === 3) ||
        !(targetImagePlane.columnCosines instanceof Array &&
            targetImagePlane.columnCosines.length === 3) ||
        !(targetImagePlane.imagePositionPatient instanceof Array &&
            targetImagePlane.imagePositionPatient.length === 3)) {
        return null;
    }
    const { rowCosines, columnCosines, imagePositionPatient, } = targetImagePlane;
    const rowVec = gl_matrix__rspack_import_0.vec3.set(gl_matrix__rspack_import_0.vec3.create(), ...rowCosines);
    const colVec = gl_matrix__rspack_import_0.vec3.set(gl_matrix__rspack_import_0.vec3.create(), ...columnCosines);
    const planeNormal = gl_matrix__rspack_import_0.vec3.cross(gl_matrix__rspack_import_0.vec3.create(), rowVec, colVec);
    return { rowCosines, columnCosines, imagePositionPatient, planeNormal };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getClosestStackImageIndexForPoint),
  M: () => (calculateMinimalDistanceForStackViewport)
});


},
67419(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _transformCanvasToIJK_js__rspack_import_1 = __webpack_require__(12367);


function getCurrentVolumeViewportSlice(viewport) {
    const { width: canvasWidth, height: canvasHeight } = viewport.getCanvas();
    const { sliceToIndexMatrix, indexToSliceMatrix } = viewport.getSliceViewInfo();
    const ijkOriginPoint = (0,_transformCanvasToIJK_js__rspack_import_1/* .transformCanvasToIJK */.e)(viewport, [0, 0]);
    const ijkRowPoint = (0,_transformCanvasToIJK_js__rspack_import_1/* .transformCanvasToIJK */.e)(viewport, [canvasWidth - 1, 0]);
    const ijkColPoint = (0,_transformCanvasToIJK_js__rspack_import_1/* .transformCanvasToIJK */.e)(viewport, [0, canvasHeight - 1]);
    const ijkRowVec = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), ijkRowPoint, ijkOriginPoint);
    const ijkColVec = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), ijkColPoint, ijkOriginPoint);
    const ijkSliceVec = gl_matrix__rspack_import_0.vec3.cross(gl_matrix__rspack_import_0.vec3.create(), ijkRowVec, ijkColVec);
    gl_matrix__rspack_import_0.vec3.normalize(ijkRowVec, ijkRowVec);
    gl_matrix__rspack_import_0.vec3.normalize(ijkColVec, ijkColVec);
    gl_matrix__rspack_import_0.vec3.normalize(ijkSliceVec, ijkSliceVec);
    const maxIJKRowVec = Math.max(Math.abs(ijkRowVec[0]), Math.abs(ijkRowVec[1]), Math.abs(ijkRowVec[2]));
    const maxIJKColVec = Math.max(Math.abs(ijkColVec[0]), Math.abs(ijkColVec[1]), Math.abs(ijkColVec[2]));
    if (!gl_matrix__rspack_import_0.glMatrix.equals(1, maxIJKRowVec) || !gl_matrix__rspack_import_0.glMatrix.equals(1, maxIJKColVec)) {
        throw new Error('getCurrentVolumeViewportSlice is not available for rotate/oblique viewports');
    }
    const { voxelManager } = viewport.getImageData();
    const sliceViewInfo = viewport.getSliceViewInfo();
    const scalarData = voxelManager.getSliceData(sliceViewInfo);
    return {
        width: sliceViewInfo.width,
        height: sliceViewInfo.height,
        scalarData,
        sliceToIndexMatrix,
        indexToSliceMatrix,
    };
}


__webpack_require__.d(__webpack_exports__, {
  A: () => (getCurrentVolumeViewportSlice)
});


},
27790(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

function getEffectiveSpacingAlongDirection(volume, direction) {
    const { direction: volumeDirection, spacing } = volume;
    const iVector = volumeDirection.slice(0, 3);
    const jVector = volumeDirection.slice(3, 6);
    const kVector = volumeDirection.slice(6, 9);
    const dotI = gl_matrix__rspack_import_0.vec3.dot(iVector, direction) / spacing[0];
    const dotJ = gl_matrix__rspack_import_0.vec3.dot(jVector, direction) / spacing[1];
    const dotK = gl_matrix__rspack_import_0.vec3.dot(kVector, direction) / spacing[2];
    return 1 / Math.sqrt(dotI * dotI + dotJ * dotJ + dotK * dotK);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getEffectiveSpacingAlongDirection)
});


},
73290(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_StackViewport_js__rspack_import_0 = __webpack_require__(69991);
/* import */ var _getEnabledElement_js__rspack_import_1 = __webpack_require__(22046);


function getImageLegacy(element) {
    const enabledElement = (0,_getEnabledElement_js__rspack_import_1/* ["default"] */.Ay)(element);
    if (!enabledElement) {
        return;
    }
    const { viewport } = enabledElement;
    if (!(viewport instanceof _RenderingEngine_StackViewport_js__rspack_import_0/* ["default"] */.A)) {
        throw new Error(`An image can only be fetched for a stack viewport and not for a viewport of type: ${viewport.type}`);
    }
    return viewport.getCornerstoneImage();
}
/* export default */ __webpack_exports__.A = (getImageLegacy);


},
61293(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);

const { getPixelSpacingInformation, calculateRadiographicPixelSpacing, getERMF, } = _cornerstonejs_metadata__rspack_import_0.utilities;

/* unused export default */ var __rspack_default_export = (_cornerstonejs_metadata__rspack_import_0.utilities.getPixelSpacingInformation);

__webpack_require__.d(__webpack_exports__, {
}, {
  Cc: getPixelSpacingInformation,
  VD: calculateRadiographicPixelSpacing,
  lJ: getERMF
});


},
62742(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function getRandomSampleFromArray(array, size) {
    const clonedArray = [...array];
    if (size >= clonedArray.length) {
        shuffleArray(clonedArray);
        return clonedArray;
    }
    shuffleArray(clonedArray);
    return clonedArray.slice(0, size);
}
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

__webpack_require__.d(__webpack_exports__, {
  p: () => (getRandomSampleFromArray)
});


},
55489(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const LAST_RUNTIME_ID = Symbol('LastRuntimeId');
const GLOBAL_CONTEXT = {};
const DEFAULT_MAX = 0xffffffff;
const DEFAULT_SEPARATOR = '-';
function getRuntimeId(context, separator, max) {
    return getNextRuntimeId(context !== null && typeof context === 'object' ? context : GLOBAL_CONTEXT, LAST_RUNTIME_ID, (typeof max === 'number' && max > 0 ? max : DEFAULT_MAX) >>> 0).join(typeof separator === 'string' ? separator : DEFAULT_SEPARATOR);
}
function getNextRuntimeId(context, symbol, max) {
    let idComponents = context[symbol];
    if (!(idComponents instanceof Array)) {
        idComponents = [0];
        Object.defineProperty(context, symbol, { value: idComponents });
    }
    for (let carry = true, i = 0; carry && i < idComponents.length; ++i) {
        let n = idComponents[i] | 0;
        if (n < max) {
            carry = false;
            n = n + 1;
        }
        else {
            n = 0;
            if (i + 1 === idComponents.length) {
                idComponents.push(0);
            }
        }
        idComponents[i] = n;
    }
    return idComponents;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getRuntimeId)
});


},
67372(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _viewportCapabilities_js__rspack_import_0 = __webpack_require__(73224);
/* import */ var _getVolumeId_js__rspack_import_1 = __webpack_require__(65237);
/* import */ var _resolveGenericViewportVolumeId_js__rspack_import_2 = __webpack_require__(25464);



function _getScalingDescriptor(viewport, targetId, getVolume) {
    if (!getVolume) {
        throw new Error('getVolume is required, use the utilities export instead');
    }
    if ((0,_viewportCapabilities_js__rspack_import_0/* .isGenericViewport */.oX)(viewport)) {
        const resolvedVolumeId = (0,_resolveGenericViewportVolumeId_js__rspack_import_2/* .resolveGenericViewportVolumeId */.d)(viewport, targetId);
        const volume = resolvedVolumeId ? getVolume(resolvedVolumeId) : undefined;
        const imageData = viewport.getImageData?.();
        return {
            modality: volume?.metadata?.Modality ?? imageData?.metadata?.Modality,
            isPreScaled: isScalingPresent(volume?.scaling),
        };
    }
    if (typeof viewport.setVolumes === 'function') {
        const volumeViewport = viewport;
        const volumeId = targetId
            ? (0,_getVolumeId_js__rspack_import_1/* .getVolumeId */.A)(targetId)
            : volumeViewport.getVolumeId();
        const volume = volumeId ? getVolume(volumeId) : undefined;
        return {
            modality: volume?.metadata?.Modality,
            isPreScaled: isScalingPresent(volume?.scaling),
        };
    }
    if (typeof viewport.setStack === 'function') {
        const stackViewport = viewport;
        const { preScale } = stackViewport.getImageData() || {};
        return {
            modality: stackViewport.modality,
            isPreScaled: !!preScale?.scaled,
        };
    }
    return undefined;
}
function isScalingPresent(scaling) {
    return !!scaling && Object.keys(scaling).length > 0;
}


__webpack_require__.d(__webpack_exports__, {
  c: () => (_getScalingDescriptor)
});


},
32640(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function getViewportImageCornersInWorld(viewport) {
    const { imageData, dimensions } = viewport.getImageData() || {};
    if (!imageData || !dimensions) {
        return [];
    }
    const { canvas } = viewport;
    const ratio = window.devicePixelRatio;
    const topLeftCanvas = [0, 0];
    const topRightCanvas = [canvas.width / ratio, 0];
    const bottomRightCanvas = [
        canvas.width / ratio,
        canvas.height / ratio,
    ];
    const bottomLeftCanvas = [0, canvas.height / ratio];
    const topLeftWorld = viewport.canvasToWorld(topLeftCanvas);
    const topRightWorld = viewport.canvasToWorld(topRightCanvas);
    const bottomRightWorld = viewport.canvasToWorld(bottomRightCanvas);
    const bottomLeftWorld = viewport.canvasToWorld(bottomLeftCanvas);
    const topLeftImage = imageData.worldToIndex(topLeftWorld);
    const topRightImage = imageData.worldToIndex(topRightWorld);
    const bottomRightImage = imageData.worldToIndex(bottomRightWorld);
    const bottomLeftImage = imageData.worldToIndex(bottomLeftWorld);
    return _getStackViewportImageCorners({
        dimensions,
        imageData,
        topLeftImage,
        topRightImage,
        bottomRightImage,
        bottomLeftImage,
        topLeftWorld,
        topRightWorld,
        bottomRightWorld,
        bottomLeftWorld,
    });
}
function _getStackViewportImageCorners({ dimensions, imageData, topLeftImage, topRightImage, bottomRightImage, bottomLeftImage, topLeftWorld, topRightWorld, bottomRightWorld, bottomLeftWorld, }) {
    const topLeftImageWorld = _isInBounds(topLeftImage, dimensions)
        ? topLeftWorld
        : imageData.indexToWorld([0, 0, 0]);
    const topRightImageWorld = _isInBounds(topRightImage, dimensions)
        ? topRightWorld
        : imageData.indexToWorld([dimensions[0] - 1, 0, 0]);
    const bottomRightImageWorld = _isInBounds(bottomRightImage, dimensions)
        ? bottomRightWorld
        : imageData.indexToWorld([
            dimensions[0] - 1,
            dimensions[1] - 1,
            0,
        ]);
    const bottomLeftImageWorld = _isInBounds(bottomLeftImage, dimensions)
        ? bottomLeftWorld
        : imageData.indexToWorld([0, dimensions[1] - 1, 0]);
    return [
        topLeftImageWorld,
        topRightImageWorld,
        bottomLeftImageWorld,
        bottomRightImageWorld,
    ];
}
function _isInBounds(imageCoord, dimensions) {
    return (imageCoord[0] > 0 ||
        imageCoord[0] < dimensions[0] - 1 ||
        imageCoord[1] > 0 ||
        imageCoord[1] < dimensions[1] - 1 ||
        imageCoord[2] > 0 ||
        imageCoord[2] < dimensions[2] - 1);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getViewportImageCornersInWorld)
});


},
41109(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_VolumeViewport_js__rspack_import_0 = __webpack_require__(69662);
/* import */ var _cache_cache_js__rspack_import_1 = __webpack_require__(73998);


function getViewportImageIds(viewport) {
    if (viewport instanceof _RenderingEngine_VolumeViewport_js__rspack_import_0/* ["default"] */.A) {
        const volume = _cache_cache_js__rspack_import_1/* ["default"].getVolume */.Ay.getVolume(viewport.getVolumeId());
        return volume.imageIds;
    }
    else if (viewport.getImageIds) {
        return viewport.getImageIds();
    }
}
/* export default */ __webpack_exports__.A = (getViewportImageIds);


},
37191(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getScalingDescriptor_js__rspack_import_0 = __webpack_require__(67372);

function _getViewportModality(viewport, volumeId, getVolume) {
    const descriptor = (0,_getScalingDescriptor_js__rspack_import_0/* ._getScalingDescriptor */.c)(viewport, volumeId, getVolume);
    if (!descriptor) {
        throw new Error('Invalid viewport type');
    }
    return descriptor.modality;
}


__webpack_require__.d(__webpack_exports__, {
  p: () => (_getViewportModality)
});


},
76742(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_getRenderingEngine_js__rspack_import_0 = __webpack_require__(2448);
/* import */ var _viewportCapabilities_js__rspack_import_1 = __webpack_require__(73224);


function getViewportsWithImageURI(imageURI) {
    const renderingEngines = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* .getRenderingEngines */.qO)();
    const viewports = [];
    renderingEngines.forEach((renderingEngine) => {
        const viewportsForRenderingEngine = renderingEngine
            .getViewports()
            .filter(_viewportCapabilities_js__rspack_import_1/* .viewportSupportsImageSlices */.hz);
        viewportsForRenderingEngine.forEach((viewport) => {
            if (viewport.hasImageURI(imageURI)) {
                viewports.push(viewport);
            }
        });
    });
    return viewports;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (getViewportsWithImageURI)
});


},
72707(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _transformWorldToIndex_js__rspack_import_1 = __webpack_require__(13837);


function getVolumeDirectionVectors(imageData, camera) {
    const { viewUp, viewPlaneNormal } = camera;
    const ijkOrigin = (0,_transformWorldToIndex_js__rspack_import_1/* .transformWorldToIndexContinuous */.p)(imageData, [0, 0, 0]);
    const worldVecColDir = gl_matrix__rspack_import_0.vec3.negate(gl_matrix__rspack_import_0.vec3.create(), viewUp);
    const worldVecSliceDir = gl_matrix__rspack_import_0.vec3.negate(gl_matrix__rspack_import_0.vec3.create(), viewPlaneNormal);
    const worldVecRowDir = gl_matrix__rspack_import_0.vec3.cross(gl_matrix__rspack_import_0.vec3.create(), worldVecColDir, worldVecSliceDir);
    const ijkVecColDir = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), (0,_transformWorldToIndex_js__rspack_import_1/* .transformWorldToIndexContinuous */.p)(imageData, worldVecColDir), ijkOrigin);
    const ijkVecSliceDir = gl_matrix__rspack_import_0.vec3.sub(gl_matrix__rspack_import_0.vec3.create(), (0,_transformWorldToIndex_js__rspack_import_1/* .transformWorldToIndexContinuous */.p)(imageData, worldVecSliceDir), ijkOrigin);
    gl_matrix__rspack_import_0.vec3.normalize(ijkVecColDir, ijkVecColDir);
    gl_matrix__rspack_import_0.vec3.normalize(ijkVecSliceDir, ijkVecSliceDir);
    const ijkVecRowDir = gl_matrix__rspack_import_0.vec3.cross(gl_matrix__rspack_import_0.vec3.create(), ijkVecColDir, ijkVecSliceDir);
    return {
        worldVecRowDir,
        worldVecColDir,
        worldVecSliceDir,
        ijkVecRowDir,
        ijkVecColDir,
        ijkVecSliceDir,
    };
}


__webpack_require__.d(__webpack_exports__, {
  A: () => (getVolumeDirectionVectors)
});


},
92188(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_getRenderingEngine_js__rspack_import_0 = __webpack_require__(2448);
/* import */ var _viewportCapabilities_js__rspack_import_1 = __webpack_require__(73224);


function getVolumeViewportsContainingSameVolumes(targetViewport, renderingEngineId) {
    let renderingEngines;
    if (renderingEngineId) {
        renderingEngines = [(0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* .getRenderingEngine */.lD)(renderingEngineId)];
    }
    else {
        renderingEngines = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_0/* .getRenderingEngines */.qO)();
    }
    const sameVolumesViewports = [];
    renderingEngines.forEach((renderingEngine) => {
        const targetActors = targetViewport.getActors();
        const viewports = renderingEngine
            .getViewports()
            .filter(_viewportCapabilities_js__rspack_import_1/* .viewportSupportsVolumeActors */.$O);
        for (const vp of viewports) {
            const vpActors = vp.getActors();
            if (vpActors.length !== targetActors.length) {
                continue;
            }
            const sameVolumes = targetActors.every(({ uid }) => vpActors.find((vpActor) => uid === vpActor.uid));
            if (sameVolumes) {
                sameVolumesViewports.push(vp);
            }
        }
    });
    return sameVolumesViewports;
}
/* export default */ __webpack_exports__.A = (getVolumeViewportsContainingSameVolumes);


},
69583(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _eventTarget_js__rspack_import_0 = __webpack_require__(45340);
/* import */ var _asArray_js__rspack_import_1 = __webpack_require__(22779);


const Events = {
    HISTORY_UNDO: 'CORNERSTONE_TOOLS_HISTORY_UNDO',
    HISTORY_REDO: 'CORNERSTONE_TOOLS_HISTORY_REDO',
};
class HistoryMemo {
    constructor(label = 'Tools', size = 50) {
        this.position = -1;
        this.redoAvailable = 0;
        this.undoAvailable = 0;
        this.ring = new Array();
        this.isRecordingGrouped = false;
        this.label = label;
        this._size = size;
    }
    get size() {
        return this._size;
    }
    set size(newSize) {
        this.ring = new Array(newSize);
        this._size = newSize;
        this.position = -1;
        this.redoAvailable = 0;
        this.undoAvailable = 0;
    }
    get canUndo() {
        return this.undoAvailable > 0;
    }
    get canRedo() {
        return this.redoAvailable > 0;
    }
    undo(items = 1) {
        while (items > 0 && this.undoAvailable > 0) {
            const item = this.ring[this.position];
            for (const subitem of (0,_asArray_js__rspack_import_1/* .asArray */._j)(item).reverse()) {
                subitem.restoreMemo(true);
                this.dispatchHistoryEvent({ item: subitem, isUndo: true });
            }
            items--;
            this.redoAvailable++;
            this.undoAvailable--;
            this.position = (this.position - 1 + this.size) % this.size;
        }
    }
    undoIf(condition) {
        if (this.undoAvailable > 0 && condition(this.ring[this.position])) {
            this.undo();
            return true;
        }
        return false;
    }
    dispatchHistoryEvent({ item, isUndo }) {
        if (item.id) {
            _eventTarget_js__rspack_import_0/* ["default"].dispatchEvent */.A.dispatchEvent(new CustomEvent(isUndo ? Events.HISTORY_UNDO : Events.HISTORY_REDO, {
                detail: {
                    isUndo,
                    id: item.id,
                    operationType: item.operationType || 'annotation',
                    memo: item,
                },
            }));
        }
    }
    redo(items = 1) {
        while (items > 0 && this.redoAvailable > 0) {
            const newPosition = (this.position + 1) % this.size;
            const item = this.ring[newPosition];
            for (const subitem of (0,_asArray_js__rspack_import_1/* .asArray */._j)(item).reverse()) {
                subitem.restoreMemo(false);
                this.dispatchHistoryEvent({ item: subitem, isUndo: false });
            }
            items--;
            this.position = newPosition;
            this.undoAvailable++;
            this.redoAvailable--;
        }
    }
    initializeGroupItem() {
        this.redoAvailable = 0;
        if (this.undoAvailable < this._size) {
            this.undoAvailable++;
        }
        this.position = (this.position + 1) % this._size;
        this.ring[this.position] = [];
    }
    startGroupRecording() {
        this.isRecordingGrouped = true;
        this.initializeGroupItem();
    }
    rollbackUnusedGroupItem() {
        this.ring[this.position] = undefined;
        this.position = (this.position - 1) % this._size;
        this.undoAvailable--;
    }
    endGroupRecording() {
        this.isRecordingGrouped = false;
        const lastItem = this.ring[this.position];
        const lastItemIsEmpty = Array.isArray(lastItem) && lastItem.length === 0;
        if (lastItemIsEmpty) {
            this.rollbackUnusedGroupItem();
        }
    }
    pushGrouped(memo) {
        const lastMemo = this.ring[this.position];
        if (Array.isArray(lastMemo)) {
            lastMemo.push(memo);
            return memo;
        }
        throw new Error('Last item should be an array for grouped memos.');
    }
    push(item) {
        if (!item) {
            return;
        }
        const memo = item.restoreMemo
            ? item
            : item.createMemo?.();
        if (!memo) {
            return;
        }
        if (this.isRecordingGrouped) {
            return this.pushGrouped(memo);
        }
        this.redoAvailable = 0;
        if (this.undoAvailable < this._size) {
            this.undoAvailable++;
        }
        this.position = (this.position + 1) % this._size;
        this.ring[this.position] = memo;
        return memo;
    }
    replaceCurrentMemo(item, condition) {
        if (!item || this.undoAvailable === 0) {
            return false;
        }
        const currentItem = this.ring[this.position];
        const currentMemos = (0,_asArray_js__rspack_import_1/* .asArray */._j)(currentItem);
        const memoIndex = currentMemos.findIndex(condition);
        if (memoIndex === -1) {
            return false;
        }
        const memo = item.restoreMemo
            ? item
            : item.createMemo?.();
        if (!memo) {
            return false;
        }
        if (Array.isArray(currentItem)) {
            currentItem[memoIndex] = memo;
        }
        else {
            this.ring[this.position] = memo;
        }
        return true;
    }
}
const DefaultHistoryMemo = new HistoryMemo();


__webpack_require__.d(__webpack_exports__, {
  HistoryMemo: () => (HistoryMemo)
}, {
  DefaultHistoryMemo: DefaultHistoryMemo
});


},
35518(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _metaData_js__rspack_import_1 = __webpack_require__(52284);


function imageToWorldCoords(imageId, imageCoords) {
    const imagePlaneModule = (0,_metaData_js__rspack_import_1.get)('imagePlaneModule', imageId);
    if (!imagePlaneModule) {
        throw new Error(`No imagePlaneModule found for imageId: ${imageId}`);
    }
    const { columnCosines, rowCosines, imagePositionPatient: origin, } = imagePlaneModule;
    let { columnPixelSpacing, rowPixelSpacing } = imagePlaneModule;
    columnPixelSpacing ||= 1;
    rowPixelSpacing ||= 1;
    const imageCoordsInWorld = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.scaleAndAdd(imageCoordsInWorld, origin, rowCosines, rowPixelSpacing * (imageCoords[0] - 0.5));
    gl_matrix__rspack_import_0.vec3.scaleAndAdd(imageCoordsInWorld, imageCoordsInWorld, columnCosines, columnPixelSpacing * (imageCoords[1] - 0.5));
    return Array.from(imageCoordsInWorld);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (imageToWorldCoords)
});


},
62382(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _constants_index_js__rspack_import_0 = __webpack_require__(62851);

function indexAlmostWithinDimensions(index, dimensions) {
    if (index[0] < -_constants_index_js__rspack_import_0.EPSILON ||
        index[0] >= dimensions[0] + _constants_index_js__rspack_import_0.EPSILON ||
        index[1] < -_constants_index_js__rspack_import_0.EPSILON ||
        index[1] >= dimensions[1] + _constants_index_js__rspack_import_0.EPSILON ||
        index[2] < -_constants_index_js__rspack_import_0.EPSILON ||
        index[2] >= dimensions[2] + _constants_index_js__rspack_import_0.EPSILON) {
        return false;
    }
    return true;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (indexAlmostWithinDimensions)
});


},
1348(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function indexWithinDimensions(index, dimensions) {
    if (index[0] < 0 ||
        index[0] >= dimensions[0] ||
        index[1] < 0 ||
        index[1] >= dimensions[1] ||
        index[2] < 0 ||
        index[2] >= dimensions[2]) {
        return false;
    }
    return true;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (indexWithinDimensions)
});


},
3886(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_utils__rspack_import_0 = __webpack_require__(20325);


/* export default */ __webpack_exports__.Ay = (_cornerstonejs_utils__rspack_import_0.isEqual);

__webpack_require__.d(__webpack_exports__, {
  Et: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.isNumber),
  Ph: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.isEqualAbs),
  WC: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.isEqualNegative),
  n4: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.isEqual)
});


},
14137(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function isOpposite(v1, v2, tolerance = 1e-5) {
    return (Math.abs(v1[0] + v2[0]) < tolerance &&
        Math.abs(v1[1] + v2[1]) < tolerance &&
        Math.abs(v1[2] + v2[2]) < tolerance);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (isOpposite)
});


},
31223(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _clip_js__rspack_import_0 = __webpack_require__(22462);
/* import */ var _scroll_js__rspack_import_1 = __webpack_require__(29877);
/* import */ var _getEnabledElement_js__rspack_import_2 = __webpack_require__(22046);
/* import */ var _RenderingEngine_StackViewport_js__rspack_import_3 = __webpack_require__(69991);




async function jumpToSlice(element, options = {}) {
    const { imageIndex, debounceLoading, volumeId } = options;
    const enabledElement = (0,_getEnabledElement_js__rspack_import_2/* ["default"] */.Ay)(element);
    if (!enabledElement) {
        throw new Error('Element has been disabled');
    }
    const { viewport } = enabledElement;
    const { imageIndex: currentImageIndex, numberOfSlices } = _getImageSliceData(viewport, debounceLoading);
    const imageIndexToJump = _getImageIndexToJump(numberOfSlices, imageIndex);
    const delta = imageIndexToJump - currentImageIndex;
    (0,_scroll_js__rspack_import_1/* ["default"] */.A)(viewport, { delta, debounceLoading, volumeId });
}
function _getImageSliceData(viewport, debounceLoading) {
    if (viewport instanceof _RenderingEngine_StackViewport_js__rspack_import_3/* ["default"] */.A) {
        return {
            numberOfSlices: viewport.getImageIds().length,
            imageIndex: debounceLoading
                ? viewport.getTargetImageIdIndex()
                : viewport.getCurrentImageIdIndex(),
        };
    }
    return {
        numberOfSlices: viewport.getNumberOfSlices(),
        imageIndex: viewport.getSliceIndex(),
    };
}
function _getImageIndexToJump(numberOfSlices, imageIndex) {
    const lastSliceIndex = numberOfSlices - 1;
    return (0,_clip_js__rspack_import_0/* ["default"] */.Ay)(imageIndex, 0, lastSliceIndex);
}


__webpack_require__.d(__webpack_exports__, {
  e: () => (jumpToSlice)
});


},
79190(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _loaders_imageLoader_js__rspack_import_0 = __webpack_require__(65092);
/* import */ var _metaData_js__rspack_import_1 = __webpack_require__(52284);
/* import */ var _enums_index_js__rspack_import_2 = __webpack_require__(71088);
/* import */ var _requestPool_imageLoadPoolManager_js__rspack_import_3 = __webpack_require__(7799);
/* import */ var _renderToCanvasGPU_js__rspack_import_4 = __webpack_require__(84755);
/* import */ var _renderToCanvasCPU_js__rspack_import_5 = __webpack_require__(60023);
/* import */ var _markImagePreScaled_js__rspack_import_6 = __webpack_require__(76281);
/* import */ var _cache_cache_js__rspack_import_7 = __webpack_require__(73998);
/* import */ var _logger_js__rspack_import_8 = __webpack_require__(34040);









const log = _logger_js__rspack_import_8.coreLog.getLogger('utilities', 'loadImageToCanvas');
function loadImageToCanvas(options) {
    const { canvas, imageId, viewReference, requestType = _enums_index_js__rspack_import_2.RequestType.Thumbnail, priority = -5, renderingEngineId = '_thumbnails', useCPURendering = false, thumbnail = false, imageAspect = false, viewportOptions: baseViewportOptions, } = options;
    const volumeId = viewReference?.volumeId;
    const isVolume = volumeId && !imageId;
    const viewportOptions = viewReference && baseViewportOptions
        ? { ...baseViewportOptions, viewReference }
        : baseViewportOptions;
    const renderFn = useCPURendering ? _renderToCanvasCPU_js__rspack_import_5/* ["default"] */.A : _renderToCanvasGPU_js__rspack_import_4/* ["default"] */.A;
    return new Promise((resolve, reject) => {
        function successCallback(imageOrVolume, imageId) {
            const { modality } = _metaData_js__rspack_import_1.get(_enums_index_js__rspack_import_2.MetadataModules.GENERAL_SERIES, imageId) || {};
            const image = !isVolume && imageOrVolume;
            const volume = isVolume && imageOrVolume;
            if (image) {
                (0,_markImagePreScaled_js__rspack_import_6/* ["default"] */.A)(image, true);
            }
            if (thumbnail) {
                canvas.height = 256;
                canvas.width = 256;
            }
            if (imageAspect && image) {
                canvas.width = image && (canvas.height * image.width) / image.height;
            }
            canvas.style.width = `${canvas.width / devicePixelRatio}px`;
            canvas.style.height = `${canvas.height / devicePixelRatio}px`;
            if (volume && useCPURendering) {
                reject(new Error('CPU rendering of volume not supported'));
            }
            renderFn(canvas, imageOrVolume, modality, renderingEngineId, viewportOptions).then(resolve);
        }
        function errorCallback(error, imageId) {
            log.error(error, imageId);
            reject(error);
        }
        function sendRequest(imageId, imageIdIndex, options) {
            return (0,_loaders_imageLoader_js__rspack_import_0.loadAndCacheImage)(imageId, options).then((image) => {
                successCallback.call(this, image, imageId);
            }, (error) => {
                errorCallback.call(this, error, imageId);
            });
        }
        const options = {
            useRGBA: !!useCPURendering,
            requestType,
        };
        if (volumeId) {
            const volume = _cache_cache_js__rspack_import_7/* ["default"].getVolume */.Ay.getVolume(volumeId);
            if (!volume) {
                reject(new Error(`Volume id ${volumeId} not found in cache`));
            }
            const useImageId = volume.imageIds[0];
            successCallback(volume, useImageId);
        }
        else {
            _requestPool_imageLoadPoolManager_js__rspack_import_3/* ["default"].addRequest */.A.addRequest(sendRequest.bind(null, imageId, null, options), requestType, { imageId }, priority);
        }
    });
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (loadImageToCanvas)
});


},
92827(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const toUint16 = (value) => (value < 0 ? value + 65536 : value);
const toInt16 = (value) => (value > 32767 ? value - 65536 : value);
function copyElements(source) {
    const entries = new Array(source.length);
    for (let i = 0; i < entries.length; i++) {
        entries[i] = source[i];
    }
    return entries;
}
function getVOILUTBytesPerEntry(numEntries, bitsPerEntry, byteLength) {
    return bitsPerEntry === 8 && byteLength < 2 * numEntries ? 1 : 2;
}
function fromBytes(bytes, bitsPerEntry, numEntries = bytes.length) {
    if (getVOILUTBytesPerEntry(numEntries, bitsPerEntry, bytes.length) === 1) {
        return copyElements(bytes);
    }
    const numWords = bytes.length >> 1;
    const entries = new Array(numWords);
    for (let i = 0; i < numWords; i++) {
        entries[i] = bytes[2 * i] | (bytes[2 * i + 1] << 8);
    }
    return entries;
}
function toBytes(value) {
    if (value instanceof ArrayBuffer) {
        return new Uint8Array(value);
    }
    return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
}
function isBinary(value) {
    return value instanceof ArrayBuffer || ArrayBuffer.isView(value);
}
function toNumberArray(data, bitsPerEntry, numEntries) {
    if (Array.isArray(data)) {
        if (data.length === 1 && isBinary(data[0])) {
            return toNumberArray(data[0], bitsPerEntry, numEntries);
        }
        if (data.every((value) => typeof value === 'number')) {
            return data;
        }
        return undefined;
    }
    if (data instanceof ArrayBuffer) {
        return fromBytes(new Uint8Array(data), bitsPerEntry, numEntries);
    }
    if (ArrayBuffer.isView(data)) {
        const elementSize = data
            .BYTES_PER_ELEMENT;
        const holdsBytes = !elementSize || (elementSize === 1 && bitsPerEntry >= 8);
        if (holdsBytes) {
            return fromBytes(toBytes(data), bitsPerEntry, numEntries);
        }
        return copyElements(data);
    }
    return undefined;
}
function fromInlineBinary(inlineBinary, bitsPerEntry, numEntries) {
    if (typeof inlineBinary !== 'string') {
        return undefined;
    }
    let binary;
    try {
        binary = atob(inlineBinary);
    }
    catch {
        return undefined;
    }
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < bytes.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return fromBytes(bytes, bitsPerEntry, numEntries);
}
function normalizeVOILUTSequence(voiLUTSequence, pixelRepresentation) {
    const items = Array.isArray(voiLUTSequence)
        ? voiLUTSequence
        : [voiLUTSequence];
    for (const item of items) {
        const lut = normalizeItem(item, pixelRepresentation);
        if (lut) {
            return lut;
        }
    }
    return undefined;
}
function normalizeItem(item, pixelRepresentation) {
    if (!item || typeof item !== 'object') {
        return undefined;
    }
    const existing = toNumberArray(item.lut);
    if (existing?.length) {
        return {
            lut: existing,
            firstValueMapped: item.firstValueMapped ?? 0,
            numBitsPerEntry: item.numBitsPerEntry,
        };
    }
    const descriptor = toNumberArray(item.LUTDescriptor) ?? toNumberArray(item['00283002']?.Value);
    if (!descriptor || descriptor.length < 3) {
        return undefined;
    }
    const bitsPerEntry = descriptor[2];
    const declaredEntries = toUint16(descriptor[0]) || 65536;
    const data = toNumberArray(item.LUTData, bitsPerEntry, declaredEntries) ??
        toNumberArray(item['00283006']?.Value, bitsPerEntry, declaredEntries) ??
        fromInlineBinary(item['00283006']?.InlineBinary ??
            item.LUTData?.InlineBinary, bitsPerEntry, declaredEntries);
    if (!data?.length) {
        return undefined;
    }
    const numEntries = Math.min(declaredEntries, data.length);
    return {
        lut: numEntries === data.length ? data : data.slice(0, numEntries),
        firstValueMapped: pixelRepresentation === 1
            ? toInt16(descriptor[1])
            : pixelRepresentation === 0
                ? toUint16(descriptor[1])
                : descriptor[1],
        numBitsPerEntry: bitsPerEntry,
    };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (normalizeVOILUTSequence),
  y: () => (getVOILUTBytesPerEntry)
});


},
87169(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _createPositionCallback_js__rspack_import_0 = __webpack_require__(15336);

function pointInShapeCallback(imageData, options) {
    const { pointInShapeFn, callback, boundsIJK, returnPoints = false } = options;
    let scalarData;
    if (imageData.getScalarData) {
        scalarData = imageData.getScalarData();
    }
    else {
        const scalars = imageData.getPointData().getScalars();
        if (scalars) {
            scalarData = scalars.getData();
        }
        else {
            const { voxelManager } = imageData.get('voxelManager') || {};
            if (voxelManager) {
                scalarData = voxelManager.getCompleteScalarDataArray();
            }
        }
    }
    const dimensions = imageData.getDimensions();
    const defaultBoundsIJK = [
        [0, dimensions[0]],
        [0, dimensions[1]],
        [0, dimensions[2]],
    ];
    const bounds = boundsIJK || defaultBoundsIJK;
    const pointsInShape = iterateOverPointsInShape({
        imageData,
        bounds,
        scalarData,
        pointInShapeFn,
        callback,
    });
    return returnPoints ? pointsInShape : undefined;
}
function iterateOverPointsInShape({ imageData, bounds, scalarData, pointInShapeFn, callback, }) {
    const [[iMin, iMax], [jMin, jMax], [kMin, kMax]] = bounds;
    const { numComps } = imageData;
    const dimensions = imageData.getDimensions();
    const indexToWorld = (0,_createPositionCallback_js__rspack_import_0/* .createPositionCallback */.P)(imageData);
    const pointIJK = [0, 0, 0];
    const xMultiple = numComps ||
        scalarData.length / dimensions[2] / dimensions[1] / dimensions[0];
    const yMultiple = dimensions[0] * xMultiple;
    const zMultiple = dimensions[1] * yMultiple;
    const pointsInShape = [];
    for (let k = kMin; k <= kMax; k++) {
        pointIJK[2] = k;
        const indexK = k * zMultiple;
        for (let j = jMin; j <= jMax; j++) {
            pointIJK[1] = j;
            const indexJK = indexK + j * yMultiple;
            for (let i = iMin; i <= iMax; i++) {
                pointIJK[0] = i;
                const pointLPS = indexToWorld(pointIJK);
                if (pointInShapeFn(pointLPS, pointIJK)) {
                    const index = indexJK + i * xMultiple;
                    let value;
                    if (xMultiple > 2) {
                        value = [
                            scalarData[index],
                            scalarData[index + 1],
                            scalarData[index + 2],
                        ];
                    }
                    else {
                        value = scalarData[index];
                    }
                    pointsInShape.push({
                        value,
                        index,
                        pointIJK,
                        pointLPS: pointLPS.slice(),
                    });
                    callback({ value, index, pointIJK, pointLPS });
                }
            }
        }
    }
    return pointsInShape;
}
function iterateOverPointsInShapeVoxelManager({ voxelManager, bounds, imageData, pointInShapeFn, callback, returnPoints, }) {
    const [[iMin, iMax], [jMin, jMax], [kMin, kMax]] = bounds;
    const indexToWorld = (0,_createPositionCallback_js__rspack_import_0/* .createPositionCallback */.P)(imageData);
    const pointIJK = [0, 0, 0];
    const pointsInShape = [];
    for (let k = kMin; k <= kMax; k++) {
        pointIJK[2] = k;
        for (let j = jMin; j <= jMax; j++) {
            pointIJK[1] = j;
            for (let i = iMin; i <= iMax; i++) {
                pointIJK[0] = i;
                const pointLPS = indexToWorld(pointIJK);
                if (pointInShapeFn(pointLPS, pointIJK)) {
                    const index = voxelManager.toIndex(pointIJK);
                    const value = voxelManager.getAtIndex(index);
                    if (returnPoints) {
                        pointsInShape.push({
                            value,
                            index,
                            pointIJK: [...pointIJK],
                            pointLPS: pointLPS.slice(),
                        });
                    }
                    callback?.({ value, index, pointIJK, pointLPS });
                }
            }
        }
    }
    return pointsInShape;
}

__webpack_require__.d(__webpack_exports__, {
  X6: () => (iterateOverPointsInShapeVoxelManager),
  ii: () => (pointInShapeCallback)
});


},
84081(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_utils__rspack_import_0 = __webpack_require__(20325);


__webpack_require__.d(__webpack_exports__, {
  Z: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.getPrivateTagValue),
  z: () => (/* reexport safe */ _cornerstonejs_utils__rspack_import_0.findPrivateTag)
});


},
60023(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_getDefaultViewport_js__rspack_import_0 = __webpack_require__(34158);
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_calculateTransform_js__rspack_import_1 = __webpack_require__(3008);
/* import */ var _RenderingEngine_helpers_cpuFallback_drawImageSync_js__rspack_import_2 = __webpack_require__(47265);



function renderToCanvasCPU(canvas, imageOrVolume, modality, _renderingEngineId, _viewportOptions) {
    const volume = imageOrVolume;
    if (volume.volumeId) {
        throw new Error('Unsupported volume rendering for CPU');
    }
    const image = imageOrVolume;
    const viewport = (0,_RenderingEngine_helpers_cpuFallback_rendering_getDefaultViewport_js__rspack_import_0/* ["default"] */.A)(canvas, image, modality);
    const enabledElement = {
        canvas,
        viewport,
        image,
        renderingTools: {},
    };
    enabledElement.transform = (0,_RenderingEngine_helpers_cpuFallback_rendering_calculateTransform_js__rspack_import_1/* ["default"] */.A)(enabledElement);
    const invalidated = true;
    return new Promise((resolve, reject) => {
        (0,_RenderingEngine_helpers_cpuFallback_drawImageSync_js__rspack_import_2/* ["default"] */.A)(enabledElement, invalidated);
        resolve(null);
    });
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (renderToCanvasCPU)
});


},
84755(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _RenderingEngine_helpers_getOrCreateCanvas_js__rspack_import_1 = __webpack_require__(567);
/* import */ var _enums_index_js__rspack_import_2 = __webpack_require__(71088);
/* import */ var _RenderingEngine_getRenderingEngine_js__rspack_import_3 = __webpack_require__(2448);
/* import */ var _RenderingEngine_TiledRenderingEngine_js__rspack_import_4 = __webpack_require__(65752);
/* import */ var _isPTPrescaledWithSUV_js__rspack_import_5 = __webpack_require__(41227);






function renderToCanvasGPU(canvas, imageOrVolume, modality = undefined, renderingEngineId = '_thumbnails', viewportOptions = {
    displayArea: { imageArea: [1, 1] },
}) {
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
        throw new Error('canvas element is required');
    }
    const isVolume = !imageOrVolume.imageId;
    const image = !isVolume && imageOrVolume;
    const volume = isVolume && imageOrVolume;
    const imageIdToPrint = image.imageId || volume.volumeId;
    const viewportId = `renderGPUViewport-${imageIdToPrint}`;
    const element = document.createElement('div');
    const devicePixelRatio = window.devicePixelRatio || 1;
    if (!viewportOptions.displayArea) {
        viewportOptions.displayArea = { imageArea: [1, 1] };
    }
    const originalWidth = canvas.width;
    const originalHeight = canvas.height;
    element.style.width = `${originalWidth / devicePixelRatio + (/* inlined export .EPSILON */0.0001)}px`;
    element.style.height = `${originalHeight / devicePixelRatio + (/* inlined export .EPSILON */0.0001)}px`;
    element.style.visibility = 'hidden';
    element.style.position = 'absolute';
    document.body.appendChild(element);
    const uniqueId = viewportId.split(':').join('-');
    element.setAttribute('viewport-id-for-remove', uniqueId);
    const temporaryCanvas = (0,_RenderingEngine_helpers_getOrCreateCanvas_js__rspack_import_1/* ["default"] */.Ay)(element);
    const renderingEngine = (0,_RenderingEngine_getRenderingEngine_js__rspack_import_3/* .getRenderingEngine */.lD)(renderingEngineId) ||
        new _RenderingEngine_TiledRenderingEngine_js__rspack_import_4/* ["default"] */.A(renderingEngineId);
    let viewport = renderingEngine.getViewport(viewportId);
    if (!viewport) {
        const viewportInput = {
            viewportId,
            type: isVolume ? _enums_index_js__rspack_import_2.ViewportType.ORTHOGRAPHIC : _enums_index_js__rspack_import_2.ViewportType.STACK,
            element,
            defaultOptions: {
                ...viewportOptions,
                suppressEvents: true,
            },
        };
        renderingEngine.enableElement(viewportInput);
        viewport = renderingEngine.getViewport(viewportId);
    }
    return new Promise((resolve) => {
        let elementRendered = false;
        let { viewReference } = viewportOptions;
        const onImageRendered = (eventDetail) => {
            if (elementRendered) {
                return;
            }
            if (viewReference) {
                const useViewRef = viewReference;
                viewReference = null;
                viewport.setViewReference(useViewRef);
                viewport.render();
                return;
            }
            const context = canvas.getContext('2d');
            context.drawImage(temporaryCanvas, 0, 0, temporaryCanvas.width, temporaryCanvas.height, 0, 0, canvas.width, canvas.height);
            const origin = viewport.canvasToWorld([0, 0]);
            const topRight = viewport.canvasToWorld([
                temporaryCanvas.width / devicePixelRatio,
                0,
            ]);
            const bottomLeft = viewport.canvasToWorld([
                0,
                temporaryCanvas.height / devicePixelRatio,
            ]);
            const rightVector = gl_matrix__rspack_import_0.vec3.sub([0, 0, 0], viewport.canvasToWorld([1 / devicePixelRatio, 0]), origin);
            const downVector = gl_matrix__rspack_import_0.vec3.sub([0, 0, 0], viewport.canvasToWorld([0, 1 / devicePixelRatio]), origin);
            const thicknessMm = 1;
            elementRendered = true;
            element.removeEventListener(_enums_index_js__rspack_import_2.Events.IMAGE_RENDERED, onImageRendered);
            setTimeout(() => {
                renderingEngine.disableElement(viewportId);
                const elements = document.querySelectorAll(`[viewport-id-for-remove="${uniqueId}"]`);
                elements.forEach((element) => {
                    element.remove();
                });
            }, 0);
            resolve({
                origin,
                bottomLeft,
                topRight,
                thicknessMm,
                rightVector,
                downVector,
            });
        };
        element.addEventListener(_enums_index_js__rspack_import_2.Events.IMAGE_RENDERED, onImageRendered);
        if (isVolume) {
            viewport.setVolumes([volume], false, true);
        }
        else {
            viewport.renderImageObject(imageOrVolume);
        }
        viewport.resetCamera();
        if (modality === 'PT' && !(0,_isPTPrescaledWithSUV_js__rspack_import_5/* ["default"] */.A)(image)) {
            viewport.setProperties({
                voiRange: {
                    lower: image.minPixelValue,
                    upper: image.maxPixelValue,
                },
            });
        }
        viewport.render();
    });
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (renderToCanvasGPU)
});


},
22256(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_getDefaultViewport_js__rspack_import_1 = __webpack_require__(34158);
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_renderGrayscaleImage_js__rspack_import_2 = __webpack_require__(62252);
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_renderColorImage_js__rspack_import_3 = __webpack_require__(45892);
/* import */ var _RenderingEngine_helpers_cpuFallback_rendering_renderPseudoColorImage_js__rspack_import_4 = __webpack_require__(74518);
/* import */ var _markImagePreScaled_js__rspack_import_5 = __webpack_require__(76281);






function renderToImageDataCPU(image, options = {}) {
    const { width, height } = image;
    const overrides = _cornerstonejs_metadata__rspack_import_0.utilities.definedAttributesOf(options.viewport);
    const region = getRegion(width, height, overrides.displayedArea);
    (0,_markImagePreScaled_js__rspack_import_5/* ["default"] */.A)(image, true);
    const modality = options.modality ??
        overrides.modality ??
        image.preScale?.scalingParameters?.modality;
    const defaults = (0,_RenderingEngine_helpers_cpuFallback_rendering_getDefaultViewport_js__rspack_import_1/* ["default"] */.A)({ width, height }, image, modality);
    const viewport = {
        ...defaults,
        ...overrides,
        modality,
        voi: overrides.voi
            ? {
                ...defaults.voi,
                ..._cornerstonejs_metadata__rspack_import_0.utilities.definedAttributesOf(overrides.voi),
            }
            : defaults.voi,
    };
    const enabledElement = {
        viewport,
        image,
        renderingTools: {},
        options: {},
    };
    const data = new Uint8ClampedArray(width * height * 4).fill(255);
    if (viewport.colormap) {
        const colormap = (0,_RenderingEngine_helpers_cpuFallback_rendering_renderPseudoColorImage_js__rspack_import_4/* .resolveColormap */.ei)(enabledElement);
        (0,_RenderingEngine_helpers_cpuFallback_rendering_renderPseudoColorImage_js__rspack_import_4/* .fillPseudoColorImageData */.Gh)(enabledElement, colormap, true, data);
    }
    else if (image.color) {
        (0,_RenderingEngine_helpers_cpuFallback_rendering_renderColorImage_js__rspack_import_3/* .fillColorImageData */.A)(image, viewport, data);
    }
    else {
        (0,_RenderingEngine_helpers_cpuFallback_rendering_renderGrayscaleImage_js__rspack_import_2/* .fillGrayscaleImageData */.GY)(image, viewport, true, data);
    }
    for (let i = 3; i < data.length; i += 4) {
        const alpha = data[i];
        if (alpha !== 255) {
            data[i - 3] = (data[i - 3] * alpha) / 255;
            data[i - 2] = (data[i - 2] * alpha) / 255;
            data[i - 1] = (data[i - 1] * alpha) / 255;
            data[i] = 255;
        }
    }
    return region
        ? cropToRegion(data, width, height, region)
        : { data, width, height };
}
function getRegion(width, height, area) {
    if (!area) {
        return;
    }
    const sx = area.tlhc?.x - 1;
    const sy = area.tlhc?.y - 1;
    const outWidth = area.brhc?.x - sx;
    const outHeight = area.brhc?.y - sy;
    if (sx === 0 && sy === 0 && outWidth === width && outHeight === height) {
        return;
    }
    if (!(outWidth > 0 && outHeight > 0) ||
        ![sx, sy, outWidth, outHeight].every(Number.isInteger)) {
        throw new Error('renderToImageDataCPU: displayedArea must be a non-empty region of whole pixels');
    }
    return { sx, sy, outWidth, outHeight };
}
function cropToRegion(data, width, height, { sx, sy, outWidth, outHeight }) {
    const out = new Uint8ClampedArray(outWidth * outHeight * 4);
    for (let i = 3; i < out.length; i += 4) {
        out[i] = 255;
    }
    const x0 = Math.max(0, sx);
    const x1 = Math.min(width, sx + outWidth);
    const y1 = Math.min(height, sy + outHeight);
    for (let y = Math.max(0, sy); x1 > x0 && y < y1; y++) {
        out.set(data.subarray((y * width + x0) * 4, (y * width + x1) * 4), ((y - sy) * outWidth + x0 - sx) * 4);
    }
    return { data: out, width: outWidth, height: outHeight };
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (renderToImageDataCPU)
});


},
49825(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
const DEFAULT_PUBLIC_URL = '/';
function getBuildTimePublicUrl() {
    try {
        return "/" || 0;
    }
    catch {
        return undefined;
    }
}
function getPublicUrl() {
    const globals = globalThis;
    return (globals.PUBLIC_URL ||
        globals.config?.path ||
        getBuildTimePublicUrl() ||
        DEFAULT_PUBLIC_URL);
}
function getOrigin() {
    const { location } = globalThis;
    return location ? `${location.protocol}//${location.host}` : undefined;
}
function resolveApplicationUrl(path = '') {
    const publicUrl = getPublicUrl();
    const base = publicUrl.endsWith('/') ? publicUrl : `${publicUrl}/`;
    const origin = getOrigin();
    try {
        return new URL(path, origin ? new URL(base, origin) : new URL(base)).href;
    }
    catch {
        return path;
    }
}

__webpack_require__.d(__webpack_exports__, {
  Ay: () => (resolveApplicationUrl),
  b4: () => (getPublicUrl)
});


},
25464(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _getVolumeId_js__rspack_import_0 = __webpack_require__(65237);

function resolveGenericViewportVolumeId(viewport, targetId) {
    const genericViewport = viewport;
    const actors = genericViewport.getActors?.() ?? [];
    const matchedActor = targetId
        ? (actors.find((actor) => actor.referencedId === targetId) ??
            actors.find((actor) => actor.referencedId?.endsWith(`:${targetId}`)))
        : undefined;
    return (matchedActor?.referencedId ??
        (targetId ? (0,_getVolumeId_js__rspack_import_0/* .getVolumeId */.A)(targetId) : undefined) ??
        genericViewport.getDefaultActor?.()?.referencedId);
}

__webpack_require__.d(__webpack_exports__, {
  d: () => (resolveGenericViewportVolumeId)
});


},
18355(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _constants_index_js__rspack_import_0 = __webpack_require__(62851);

function roundNumber(value, precision = 2) {
    if (Array.isArray(value)) {
        return value.map((v) => roundNumber(v, precision)).join(', ');
    }
    if (value === undefined || value === null || value === '') {
        return 'NaN';
    }
    value = Number(value);
    const absValue = Math.abs(value);
    if (absValue < 0.0001) {
        return `${value}`;
    }
    const fixedPrecision = absValue >= 100
        ? precision - 2
        : absValue >= 10
            ? precision - 1
            : absValue >= 1
                ? precision
                : absValue >= 0.1
                    ? precision + 1
                    : absValue >= 0.01
                        ? precision + 2
                        : absValue >= 0.001
                            ? precision + 3
                            : precision + 4;
    return value.toFixed(fixedPrecision);
}
function roundNumberTrim(value, precision = 2) {
    if (Array.isArray(value)) {
        return value.map((v) => roundNumberTrim(v, precision)).join(', ');
    }
    const text = roundNumber(value, precision);
    const trimmed = text.includes('.') && !text.includes('e')
        ? text.replace(/\.?0+$/, '')
        : text;
    return trimmed === '-0' ? '0' : trimmed;
}
function roundToPrecision(value) {
    return Math.round(value / _constants_index_js__rspack_import_0.EPSILON) * _constants_index_js__rspack_import_0.EPSILON;
}

/* export default */ __webpack_exports__.Ay = (roundNumber);

__webpack_require__.d(__webpack_exports__, {
  CR: () => (roundToPrecision),
  WL: () => (roundNumberTrim)
});


},
57039(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function scaleArray(array, scalingParameters) {
    const arrayLength = array.length;
    const { rescaleSlope, rescaleIntercept, suvbw } = scalingParameters;
    if (scalingParameters.modality === 'PT' && typeof suvbw === 'number') {
        for (let i = 0; i < arrayLength; i++) {
            array[i] = suvbw * (array[i] * rescaleSlope + rescaleIntercept);
        }
    }
    else {
        for (let i = 0; i < arrayLength; i++) {
            array[i] = array[i] * rescaleSlope + rescaleIntercept;
        }
    }
    return array;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (scaleArray)
});


},
50150(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function scaleRGBTransferFunction(rgbTransferFunction, scalingFactor) {
    const size = rgbTransferFunction.getSize();
    for (let index = 0; index < size; index++) {
        const nodeValue1 = [];
        rgbTransferFunction.getNodeValue(index, nodeValue1);
        nodeValue1[1] = nodeValue1[1] * scalingFactor;
        nodeValue1[2] = nodeValue1[2] * scalingFactor;
        nodeValue1[3] = nodeValue1[3] * scalingFactor;
        rgbTransferFunction.setNodeValue(index, nodeValue1);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (scaleRGBTransferFunction)
});


},
29877(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _enums_index_js__rspack_import_0 = __webpack_require__(71088);
/* import */ var _RenderingEngine_StackViewport_js__rspack_import_1 = __webpack_require__(69991);
/* import */ var _RenderingEngine_VolumeViewport_js__rspack_import_2 = __webpack_require__(69662);
/* import */ var _getVolumeViewportScrollInfo_js__rspack_import_3 = __webpack_require__(33439);
/* import */ var _snapFocalPointToSlice_js__rspack_import_4 = __webpack_require__(69780);
/* import */ var _getEnabledElement_js__rspack_import_5 = __webpack_require__(22046);
/* import */ var _triggerEvent_js__rspack_import_6 = __webpack_require__(84444);
/* import */ var _eventTarget_js__rspack_import_7 = __webpack_require__(45340);
/* import */ var _viewportCapabilities_js__rspack_import_8 = __webpack_require__(73224);









function scroll(viewport, options) {
    const enabledElement = (0,_getEnabledElement_js__rspack_import_5/* ["default"] */.Ay)(viewport.element);
    if (!enabledElement) {
        throw new Error('Scroll::Viewport is not enabled (it might be disabled)');
    }
    if (viewport instanceof _RenderingEngine_StackViewport_js__rspack_import_1/* ["default"] */.A &&
        viewport.getImageIds().length === 0) {
        throw new Error('Scroll::Stack Viewport has no images');
    }
    const { volumeId, delta, scrollSlabs } = options;
    if (viewport instanceof _RenderingEngine_VolumeViewport_js__rspack_import_2/* ["default"] */.A) {
        scrollVolume(viewport, volumeId, delta, scrollSlabs);
    }
    else {
        if ((0,_viewportCapabilities_js__rspack_import_8/* .getViewportContentMode */.nH)(viewport) === 'ecg') {
            viewport.scroll(delta);
            return;
        }
        if (typeof viewport.getCurrentImageIdIndex !==
            'function' ||
            typeof viewport.scroll !== 'function') {
            return;
        }
        const imageIdIndex = viewport.getCurrentImageIdIndex();
        if (imageIdIndex + delta >
            viewport.getImageIds().length - 1 ||
            imageIdIndex + delta < 0) {
            const eventData = {
                imageIdIndex,
                direction: delta,
            };
            (0,_triggerEvent_js__rspack_import_6/* ["default"] */.A)(_eventTarget_js__rspack_import_7/* ["default"] */.A, _enums_index_js__rspack_import_0.Events.STACK_SCROLL_OUT_OF_BOUNDS, eventData);
        }
        viewport.scroll(delta, options.debounceLoading, options.loop);
    }
}
function scrollVolume(viewport, volumeId, delta, scrollSlabs = false) {
    const useSlabThickness = scrollSlabs;
    const { numScrollSteps, currentStepIndex, sliceRangeInfo } = (0,_getVolumeViewportScrollInfo_js__rspack_import_3/* ["default"] */.A)(viewport, volumeId, useSlabThickness);
    if (numScrollSteps === 0)
        return;
    if (!sliceRangeInfo) {
        return;
    }
    const { sliceRange, spacingInNormalDirection, camera } = sliceRangeInfo;
    const { focalPoint, viewPlaneNormal, position } = camera;
    const { newFocalPoint, newPosition } = (0,_snapFocalPointToSlice_js__rspack_import_4/* ["default"] */.A)(focalPoint, position, sliceRange, viewPlaneNormal, spacingInNormalDirection, delta);
    viewport.setCamera({
        focalPoint: newFocalPoint,
        position: newPosition,
    });
    viewport.render();
    const desiredStepIndex = currentStepIndex + delta;
    const VolumeScrollEventDetail = {
        volumeId,
        viewport,
        delta,
        desiredStepIndex,
        currentStepIndex,
        numScrollSteps,
        currentImageId: viewport.getCurrentImageId(),
    };
    if ((desiredStepIndex > numScrollSteps || desiredStepIndex < 0) &&
        viewport.getCurrentImageId()) {
        (0,_triggerEvent_js__rspack_import_6/* ["default"] */.A)(_eventTarget_js__rspack_import_7/* ["default"] */.A, _enums_index_js__rspack_import_0.Events.VOLUME_VIEWPORT_SCROLL_OUT_OF_BOUNDS, VolumeScrollEventDetail);
    }
    else {
        (0,_triggerEvent_js__rspack_import_6/* ["default"] */.A)(_eventTarget_js__rspack_import_7/* ["default"] */.A, _enums_index_js__rspack_import_0.Events.VOLUME_VIEWPORT_SCROLL, VolumeScrollEventDetail);
    }
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (scroll)
});


},
40367(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _metaData_js__rspack_import_1 = __webpack_require__(52284);


const state = {};
const spatialRegistrationMetadataProvider = {
    add: (query, payload) => {
        const [viewportId1, viewportId2] = query;
        const entryId = `${viewportId1}_${viewportId2}`;
        if (!state[entryId]) {
            state[entryId] = {};
        }
        state[entryId] = payload;
    },
    get: (type, viewportId1, viewportId2) => {
        if (type !== 'spatialRegistrationModule') {
            return;
        }
        const entryId = `${viewportId1}_${viewportId2}`;
        if (state[entryId]) {
            return state[entryId];
        }
        const entryIdReverse = `${viewportId2}_${viewportId1}`;
        if (state[entryIdReverse]) {
            return gl_matrix__rspack_import_0.mat4.invert(gl_matrix__rspack_import_0.mat4.create(), state[entryIdReverse]);
        }
    },
};
(0,_metaData_js__rspack_import_1.addProvider)(spatialRegistrationMetadataProvider.get.bind(spatialRegistrationMetadataProvider));
/* export default */ __webpack_exports__.A = (spatialRegistrationMetadataProvider);


},
50863(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _cornerstonejs_metadata__rspack_import_0 = __webpack_require__(61174);

const { splitImageIdsBy4DTags, handleMultiframe4D, generateFrameImageId } = _cornerstonejs_metadata__rspack_import_0.utilities;
/* export default */ __webpack_exports__.Ay = (splitImageIdsBy4DTags);


__webpack_require__.d(__webpack_exports__, {
}, {
  FM: handleMultiframe4D,
  Hf: generateFrameImageId
});


},
48030(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
function getTransferFunctionNodes(transferFunction) {
    const size = transferFunction.getSize();
    const values = [];
    for (let index = 0; index < size; index++) {
        const nodeValue1 = [];
        transferFunction.getNodeValue(index, nodeValue1);
        values.push(nodeValue1);
    }
    return values;
}
function setTransferFunctionNodes(transferFunction, nodes) {
    if (!nodes?.length) {
        return;
    }
    transferFunction.removeAllPoints();
    nodes.forEach((node) => {
        transferFunction.addRGBPoint(...node);
    });
}


__webpack_require__.d(__webpack_exports__, {
  getTransferFunctionNodes: () => (getTransferFunctionNodes),
  setTransferFunctionNodes: () => (setTransferFunctionNodes)
});


},
13837(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function transformWorldToIndex(imageData, worldPos) {
    const continuousIndex = imageData.worldToIndex(worldPos);
    const index = continuousIndex.map(Math.round);
    return index;
}
function transformWorldToIndexContinuous(imageData, worldPos) {
    return imageData.worldToIndex(worldPos);
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (transformWorldToIndex),
  p: () => (transformWorldToIndexContinuous)
});


},
73224(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function viewportHasMethod(viewport, method) {
    return (typeof viewport?.[method] ===
        'function');
}
function viewportSupportsImageSlices(viewport) {
    return (viewportHasMethod(viewport, 'getCurrentImageId') &&
        viewportHasMethod(viewport, 'getCurrentImageIdIndex') &&
        viewportHasMethod(viewport, 'getImageIds') &&
        viewportHasMethod(viewport, 'hasImageURI'));
}
function viewportSupportsStackCompatibility(viewport) {
    return (viewportSupportsImageSlices(viewport) &&
        viewportHasMethod(viewport, 'setStack'));
}
function viewportSupportsStackCalibration(viewport) {
    return (viewportSupportsImageSlices(viewport) &&
        viewportHasMethod(viewport, 'calibrateSpacing'));
}
function viewportSupportsVolumeCompatibility(viewport) {
    return (viewportHasMethod(viewport, 'addVolumes') &&
        viewportHasMethod(viewport, 'setVolumes'));
}
function viewportSupportsVolumeId(viewport) {
    return viewportHasMethod(viewport, 'hasVolumeId');
}
function viewportSupportsVolumeURI(viewport) {
    return viewportHasMethod(viewport, 'hasVolumeURI');
}
function viewportSupportsVolumeActors(viewport) {
    return (viewportSupportsVolumeId(viewport) &&
        viewportHasMethod(viewport, 'getActors'));
}
function isGenericViewport(viewport) {
    return (viewportHasMethod(viewport, 'setDisplaySets') &&
        viewportHasMethod(viewport, 'setDisplaySetPresentation') &&
        viewportHasMethod(viewport, 'setViewState'));
}
function viewportSupportsDisplaySetPresentation(viewport) {
    return (isGenericViewport(viewport) &&
        viewportHasMethod(viewport, 'getSourceDataId') &&
        viewportHasMethod(viewport, 'getDefaultVOIRange'));
}
function viewportSupportsWaveform(viewport) {
    return (viewportHasMethod(viewport, 'getWaveformData') &&
        viewportHasMethod(viewport, 'getImageData'));
}
function getViewportContentMode(viewport) {
    return viewportHasMethod(viewport, 'getCurrentMode')
        ? viewport.getCurrentMode()
        : undefined;
}
function viewportIsInVolumeMode(viewport) {
    const mode = getViewportContentMode(viewport);
    return mode === 'volume' || mode === 'volume3d';
}
function viewportIsInStackMode(viewport) {
    return getViewportContentMode(viewport) === 'stack';
}

__webpack_require__.d(__webpack_exports__, {
  $O: () => (viewportSupportsVolumeActors),
  NL: () => (viewportIsInStackMode),
  T: () => (viewportSupportsStackCompatibility),
  Tf: () => (viewportSupportsDisplaySetPresentation),
  Uv: () => (viewportSupportsVolumeId),
  Xu: () => (viewportSupportsStackCalibration),
  hz: () => (viewportSupportsImageSlices),
  nH: () => (getViewportContentMode),
  oX: () => (isGenericViewport),
  rw: () => (viewportSupportsVolumeCompatibility),
  vP: () => (viewportSupportsVolumeURI),
  zb: () => (viewportIsInVolumeMode)
});


},
31459(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _enums_VOILUTFunctionType_js__rspack_import_0 = __webpack_require__(49221);
/* import */ var _createVOILUTSequenceTransferFunction_js__rspack_import_1 = __webpack_require__(85353);
/* import */ var _logit_js__rspack_import_2 = __webpack_require__(48673);
/* import */ var _windowLevel_js__rspack_import_3 = __webpack_require__(30344);




const Y_EPS = 1e-6;
let lastSampler = null;
function getVOILUTSampler(voiLUT, voiRange) {
    const { lower, upper } = voiRange;
    if (lastSampler &&
        lastSampler.voiLUT === voiLUT &&
        lastSampler.lower === lower &&
        lastSampler.upper === upper) {
        return lastSampler.sample;
    }
    const sample = (0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .createVOILUTSampler */.ml)(voiLUT, voiRange);
    lastSampler = { voiLUT, lower, upper, sample };
    return sample;
}
function mapScalarToViewportVoiIntensity(value, props) {
    const { lower, upper } = props.voiRange;
    const span = upper - lower;
    const fn = props.VOILUTFunction;
    const applyInvert = (y) => (props.invert === true ? 1 - y : y);
    if ((0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .isRenderableVOILUT */.EY)(props.voiLUT)) {
        return applyInvert(getVOILUTSampler(props.voiLUT, props.voiRange)(value));
    }
    if (fn === _enums_VOILUTFunctionType_js__rspack_import_0/* ["default"].SAMPLED_SIGMOID */.A.SAMPLED_SIGMOID || fn === 'SIGMOID') {
        const { windowCenter, windowWidth } = _windowLevel_js__rspack_import_3.toWindowLevel(lower, upper);
        const w = Math.max(Math.abs(windowWidth), 1e-12);
        return applyInvert(1 / (1 + Math.exp((-4 * (value - windowCenter)) / w)));
    }
    if (span === 0 || !Number.isFinite(span)) {
        return applyInvert(0);
    }
    return applyInvert(clamp01((value - lower) / span));
}
function mapViewportVoiIntensityToScalar(mapped01, props) {
    const { lower, upper } = props.voiRange;
    const fn = props.VOILUTFunction;
    const y = props.invert === true ? clamp01(1 - clamp01(mapped01)) : clamp01(mapped01);
    if ((0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .isRenderableVOILUT */.EY)(props.voiLUT)) {
        return (0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .invertVOILUTSample */.kj)(props.voiLUT, y, props.voiRange);
    }
    if (fn === _enums_VOILUTFunctionType_js__rspack_import_0/* ["default"].SAMPLED_SIGMOID */.A.SAMPLED_SIGMOID || fn === 'SIGMOID') {
        const { windowCenter, windowWidth } = _windowLevel_js__rspack_import_3.toWindowLevel(lower, upper);
        const yy = clamp(y, Y_EPS, 1 - Y_EPS);
        return (0,_logit_js__rspack_import_2/* .logit */.i)(yy, windowCenter, windowWidth);
    }
    const span = upper - lower;
    if (span === 0 || !Number.isFinite(span)) {
        return lower;
    }
    return lower + y * span;
}
function mapMappedBandToRawRange(mappedMin, mappedMax, props) {
    const a = Math.min(mappedMin, mappedMax);
    const b = Math.max(mappedMin, mappedMax);
    if ((0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .isRenderableVOILUT */.EY)(props.voiLUT)) {
        const band = props.invert === true
            ? (0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .invertVOILUTBand */.z3)(props.voiLUT, 1 - b, 1 - a, props.voiRange)
            : (0,_createVOILUTSequenceTransferFunction_js__rspack_import_1/* .invertVOILUTBand */.z3)(props.voiLUT, a, b, props.voiRange);
        if (band) {
            return { rawMin: band.lower, rawMax: band.upper };
        }
    }
    const rawAtA = mapViewportVoiIntensityToScalar(a, props);
    const rawAtB = mapViewportVoiIntensityToScalar(b, props);
    return {
        rawMin: Math.min(rawAtA, rawAtB),
        rawMax: Math.max(rawAtA, rawAtB),
    };
}
function clamp01(x) {
    if (!Number.isFinite(x)) {
        return 0;
    }
    return clamp(x, 0, 1);
}
function clamp(x, lo, hi) {
    return Math.min(hi, Math.max(lo, x));
}

__webpack_require__.d(__webpack_exports__, {
  fT: () => (mapScalarToViewportVoiIntensity),
  j_: () => (mapMappedBandToRawRange),
  l2: () => (mapViewportVoiIntensityToScalar)
});


},
49617(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  boundsOfFrame: () => (/* reexport */ boundsOfFrame),
  boundsOfGrid: () => (/* reexport */ boundsOfGrid),
  boxAverageAtIJK: () => (/* reexport */ boxAverageAtIJK),
  boxAverageReductionFactors: () => (/* reexport */ boxAverageReductionFactors),
  boxStatisticAtIJK: () => (/* reexport */ boxStatisticAtIJK),
  compareVoxelQuality: () => (/* reexport */ compareVoxelQuality),
  containsBounds: () => (/* reexport */ containsBounds),
  cornersOfBounds: () => (/* reexport */ cornersOfBounds),
  createAverageAccumulator: () => (/* reexport */ voxelStatistics/* .createAverageAccumulator */.gU),
  deriveBoxAverageGrid: () => (/* reexport */ deriveBoxAverageGrid/* .deriveBoxAverageGrid */.y),
  getVoxelReduction: () => (/* reexport */ getVoxelReduction),
  getVoxelStatistic: () => (/* reexport */ voxelStatistics/* .getVoxelStatistic */.rf),
  getVoxelStatistics: () => (/* reexport */ voxelStatistics/* .getVoxelStatistics */.Q6),
  gridContainsIndex: () => (/* reexport */ gridContainsIndex),
  gridCoversRegion: () => (/* reexport */ gridCoversRegion),
  gridIndexToWorld: () => (/* reexport */ gridIndexToWorld),
  gridWorldToIndex: () => (/* reexport */ gridWorldToIndex),
  imageQualityStatusOfRecord: () => (/* reexport */ imageQualityStatusOfRecord),
  intersectBounds: () => (/* reexport */ intersectBounds),
  isAliasingReduction: () => (/* reexport */ isAliasingReduction),
  isDefaultSelectionStatistic: () => (/* reexport */ voxelStatistics/* .isDefaultSelectionStatistic */.Yg),
  isRegisteredVoxelStatistic: () => (/* reexport */ voxelStatistics/* .isRegisteredVoxelStatistic */.tH),
  largestAxis: () => (/* reexport */ largestAxis),
  mapBoundsBetweenGrids: () => (/* reexport */ mapBoundsBetweenGrids),
  mapIndexBetweenGrids: () => (/* reexport */ mapIndexBetweenGrids),
  mapIndexToNearestVoxel: () => (/* reexport */ mapIndexToNearestVoxel),
  maxEdgeOfGrid: () => (/* reexport */ maxEdgeOfGrid),
  normalizedFactors: () => (/* reexport */ reducedDimensions/* .normalizedFactors */.qu),
  reduceByBoxAverage: () => (/* reexport */ reduceByBoxAverage),
  reduceByBoxStatistic: () => (/* reexport */ reduceByBoxStatistic),
  reducedDimensions: () => (/* reexport */ reducedDimensions/* .reducedDimensions */.on),
  registerVoxelReduction: () => (/* reexport */ registerVoxelReduction),
  registerVoxelStatistic: () => (/* reexport */ voxelStatistics/* .registerVoxelStatistic */.G7),
  requireVoxelStatistic: () => (/* reexport */ voxelStatistics/* .requireVoxelStatistic */.Qk),
  sameBounds: () => (/* reexport */ sameBounds),
  volumeOfBounds: () => (/* reexport */ volumeOfBounds),
  voxelCountOfGrid: () => (/* reexport */ voxelCountOfGrid),
  voxelGridKey: () => (/* reexport */ voxelGridKey/* .voxelGridKey */.oC),
  voxelGridWithinLimits: () => (/* reexport */ voxelGridWithinLimits),
  voxelGridsEqual: () => (/* reexport */ voxelGridKey/* .voxelGridsEqual */._I)
});

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/reducedDimensions.js
var reducedDimensions = __webpack_require__(8014);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/boxAverageReductionFactors.js
const DIVISOR_PREFERENCE_MIN_RATIO = 0.9;
const WHOLE_FACTOR_MIN_FITTING_EDGE = 1024;
function edgeLimitedEdge(sourceEdge, maxEdge) {
    if (!(maxEdge > 0) || sourceEdge <= maxEdge) {
        return sourceEdge;
    }
    const fitting = Math.max(1, Math.floor(maxEdge));
    return fitting > WHOLE_FACTOR_MIN_FITTING_EDGE
        ? Math.ceil(sourceEdge / Math.ceil(sourceEdge / fitting))
        : fitting;
}
function largestAxis(dimensions) {
    let axis = 0;
    for (let other = 1; other < 3; other++) {
        if (dimensions[other] > dimensions[axis]) {
            axis = other;
        }
    }
    return axis;
}
function preferDivisor(sourceEdge, fitting) {
    for (let factor = Math.ceil(sourceEdge / fitting); sourceEdge / factor >= DIVISOR_PREFERENCE_MIN_RATIO * fitting; factor++) {
        if (sourceEdge % factor === 0) {
            return sourceEdge / factor;
        }
    }
    return fitting;
}
function boxAverageReductionFactors(dimensions, limits) {
    const { maxEdge, maxVoxelCount } = limits ?? {};
    const reduced = dimensions.map((edge) => Math.max(1, edgeLimitedEdge(edge, maxEdge)));
    if (maxVoxelCount > 0) {
        while (reduced[0] * reduced[1] * reduced[2] > maxVoxelCount) {
            const axis = largestAxis(reduced);
            if (reduced[axis] <= 1) {
                break;
            }
            reduced[axis] -= 1;
        }
    }
    return reduced.map((edge, axis) => edge >= dimensions[axis]
        ? 1
        : dimensions[axis] / preferDivisor(dimensions[axis], edge));
}


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/deriveBoxAverageGrid.js
var deriveBoxAverageGrid = __webpack_require__(99190);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/resolveReduction.js
var resolveReduction = __webpack_require__(37728);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/boxSpan.js
var boxSpan = __webpack_require__(9844);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/VoxelStatistics.js
var VoxelStatistics = __webpack_require__(10475);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/voxelStatistics.js
var voxelStatistics = __webpack_require__(40210);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/boxStatistic.js




function createAccumulators(statistic) {
    return { definition: (0,voxelStatistics/* .requireVoxelStatistic */.Qk)(statistic), perComponent: [] };
}
function growAccumulators(accumulators, count) {
    const { definition, perComponent } = accumulators;
    while (perComponent.length < count) {
        perComponent.push(definition.createAccumulator());
    }
}
function valueOfBox(source, resolved, accumulators, i, j, k) {
    const { factors, sourceOffset, sourceEnd } = resolved;
    const { perComponent } = accumulators;
    const spanI = (0,boxSpan/* .spanOfBox */.z1)(sourceOffset[0], factors[0], sourceEnd[0], i);
    const spanJ = (0,boxSpan/* .spanOfBox */.z1)(sourceOffset[1], factors[1], sourceEnd[1], j);
    const spanK = (0,boxSpan/* .spanOfBox */.z1)(sourceOffset[2], factors[2], sourceEnd[2], k);
    for (let component = 0; component < perComponent.length; component++) {
        perComponent[component].reset();
    }
    let components = 0;
    for (let sourceK = spanK.first; sourceK < spanK.end; sourceK++) {
        const weightK = (0,boxSpan/* .weightInSpan */.Oj)(spanK, sourceK);
        for (let sourceJ = spanJ.first; sourceJ < spanJ.end; sourceJ++) {
            const weightJK = weightK * (0,boxSpan/* .weightInSpan */.Oj)(spanJ, sourceJ);
            for (let sourceI = spanI.first; sourceI < spanI.end; sourceI++) {
                const weight = weightJK * (0,boxSpan/* .weightInSpan */.Oj)(spanI, sourceI);
                const value = source.getAtIJK(sourceI, sourceJ, sourceK);
                if (typeof value === 'number') {
                    if (Number.isFinite(value)) {
                        growAccumulators(accumulators, 1);
                        perComponent[0].add(value, weight);
                    }
                    continue;
                }
                if (!value) {
                    continue;
                }
                const length = value.length;
                growAccumulators(accumulators, length);
                if (length > components) {
                    components = length;
                }
                for (let component = 0; component < length; component++) {
                    const componentValue = value[component];
                    if (Number.isFinite(componentValue)) {
                        perComponent[component].add(componentValue, weight);
                    }
                }
            }
        }
    }
    if (components === 0) {
        return perComponent.length === 0 ? undefined : perComponent[0].getValue();
    }
    const result = [];
    for (let component = 0; component < components; component++) {
        const componentValue = perComponent[component].getValue();
        if (componentValue === undefined) {
            return undefined;
        }
        result.push(componentValue);
    }
    return result;
}
function roundValue(value) {
    if (typeof value === 'number') {
        return Math.round(value);
    }
    for (let component = 0; component < value.length; component++) {
        value[component] = Math.round(value[component]);
    }
    return value;
}
function boxStatisticAtIJK(source, reduction, i, j, k, statistic = VoxelStatistics/* ["default"].Average */.A.Average) {
    return valueOfBox(source, (0,resolveReduction/* ["default"] */.A)(source, reduction), createAccumulators(statistic), i, j, k);
}
function boxAverageAtIJK(source, reduction, i, j, k) {
    return boxStatisticAtIJK(source, reduction, i, j, k, VoxelStatistics/* ["default"].Average */.A.Average);
}
function reduceByBoxStatistic(source, reduction, target, options = {}) {
    const { round = true, statistic = VoxelStatistics/* ["default"].Average */.A.Average } = options;
    const definition = (0,voxelStatistics/* .requireVoxelStatistic */.Qk)(statistic);
    const sliceWritten = definition.reduceBySlices?.(source, reduction, target, {
        round,
    });
    if (sliceWritten !== undefined) {
        return sliceWritten;
    }
    const accumulators = { definition, perComponent: [] };
    const resolved = (0,resolveReduction/* ["default"] */.A)(source, reduction);
    const { dimensions } = resolved;
    const [targetI, targetJ, targetK] = reduction.targetOffset ?? [0, 0, 0];
    let written = 0;
    for (let k = 0; k < dimensions[2]; k++) {
        for (let j = 0; j < dimensions[1]; j++) {
            for (let i = 0; i < dimensions[0]; i++) {
                const value = valueOfBox(source, resolved, accumulators, i, j, k);
                if (value === undefined) {
                    continue;
                }
                target.setAtIJK(targetI + i, targetJ + j, targetK + k, (round ? roundValue(value) : value));
                written++;
            }
        }
    }
    return written;
}
function reduceByBoxAverage(source, reduction, target, options = {}) {
    return reduceByBoxStatistic(source, reduction, target, {
        ...options,
        statistic: VoxelStatistics/* ["default"].Average */.A.Average,
    });
}


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/ImageQualityStatus.js
var ImageQualityStatus = __webpack_require__(7330);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/enums/VoxelReductions.js
var enums_VoxelReductions = __webpack_require__(33170);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/voxelQuality.js


const reductionDefinitions = new Map();
const registeredConstantNames = [];
let hasRegisteredCoreVoxelReductions = false;
function registerCoreVoxelReductions() {
    if (hasRegisteredCoreVoxelReductions) {
        return;
    }
    hasRegisteredCoreVoxelReductions = true;
    registerVoxelReduction({
        reduction: enums_VoxelReductions/* ["default"].None */.A.None,
        aliases: false,
        description: 'The data holds every voxel of its own grid.',
    });
    registerVoxelReduction({
        reduction: enums_VoxelReductions/* ["default"].BoxAverage */.A.BoxAverage,
        aliases: false,
        description: 'The mean of the source voxels of one box.',
    });
    registerVoxelReduction({
        reduction: enums_VoxelReductions/* ["default"].BoxForegroundMajority */.A.BoxForegroundMajority,
        aliases: false,
        description: 'The majority non-zero label of the source voxels of one box. It reduces labelmaps.',
    });
    registerVoxelReduction({
        reduction: enums_VoxelReductions/* ["default"].Decimation */.A.Decimation,
        aliases: true,
        description: 'Every n-th source voxel. It folds the high spatial frequencies into the signal.',
    });
}
function registerVoxelReduction({ reduction, name, aliases, description, }) {
    if (!reduction) {
        throw new Error('registerVoxelReduction: the definition needs a reduction');
    }
    if (reductionDefinitions.has(reduction)) {
        throw new Error(`Voxel reduction "${reduction}" is already registered`);
    }
    if (typeof aliases !== 'boolean') {
        throw new Error(`Voxel reduction "${reduction}" must state whether it aliases`);
    }
    if (name && Object.prototype.hasOwnProperty.call(enums_VoxelReductions/* ["default"] */.A, name)) {
        throw new Error(`Voxel reduction constant "${String(name)}" already exists`);
    }
    reductionDefinitions.set(reduction, { reduction, aliases, description });
    if (name) {
        (0,enums_VoxelReductions/* .registerVoxelReductionsConstant */.o)(name, reduction);
        registeredConstantNames.push(name);
    }
}
function getVoxelReduction(reduction) {
    registerCoreVoxelReductions();
    return reductionDefinitions.get(reduction);
}
function isAliasingReduction(reduction) {
    return getVoxelReduction(reduction)?.aliases !== false;
}
function __resetVoxelReductionRegistry() {
    reductionDefinitions.clear();
    hasRegisteredCoreVoxelReductions = false;
    for (const name of registeredConstantNames) {
        delete VoxelReductions[name];
    }
    registeredConstantNames.length = 0;
}
function imageQualityStatusOfRecord(record) {
    if (record.missing >= record.voxels) {
        return ImageQualityStatus/* ["default"].FAR_REPLICATE */.A.FAR_REPLICATE;
    }
    if (record.missing > 0) {
        return Math.min(record.lowest ?? ImageQualityStatus/* ["default"].FAR_REPLICATE */.A.FAR_REPLICATE, ImageQualityStatus/* ["default"].ADJACENT_REPLICATE */.A.ADJACENT_REPLICATE);
    }
    const lowest = record.lowest ?? ImageQualityStatus/* ["default"].FAR_REPLICATE */.A.FAR_REPLICATE;
    if (isAliasingReduction(record.reduction)) {
        return Math.min(lowest, ImageQualityStatus/* ["default"].SUBRESOLUTION */.A.SUBRESOLUTION);
    }
    return lowest;
}
function compareVoxelQuality(record, requirement = {}) {
    const { displaySpacing, missingAllowed = 0, minStatus } = requirement;
    const causes = [];
    let magnitude = 0;
    if (displaySpacing) {
        for (let axis = 0; axis < 3; axis++) {
            const display = displaySpacing[axis];
            if (!(display > 0)) {
                continue;
            }
            magnitude = Math.max(magnitude, record.grid.spacing[axis] / display);
        }
        if (magnitude > 1 + 1e-6) {
            causes.push('resolution');
        }
    }
    if (isAliasingReduction(record.reduction)) {
        causes.push('aliasing');
    }
    if (record.missing > missingAllowed) {
        causes.push('missingData');
    }
    if (minStatus !== undefined && record.status < minStatus) {
        causes.push('quality');
    }
    return { lossless: causes.length === 0, causes, magnitude, record };
}


// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/voxelGridKey.js
var voxelGridKey = __webpack_require__(70070);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/voxelGridTransforms.js
function gridIndexToWorld(grid, ijk) {
    const world = [grid.origin[0], grid.origin[1], grid.origin[2]];
    for (let axis = 0; axis < 3; axis++) {
        const distance = ijk[axis] * grid.spacing[axis];
        world[0] += grid.direction[axis * 3] * distance;
        world[1] += grid.direction[axis * 3 + 1] * distance;
        world[2] += grid.direction[axis * 3 + 2] * distance;
    }
    return world;
}
function gridWorldToIndex(grid, world) {
    const dx = world[0] - grid.origin[0];
    const dy = world[1] - grid.origin[1];
    const dz = world[2] - grid.origin[2];
    const ijk = [0, 0, 0];
    for (let axis = 0; axis < 3; axis++) {
        const projection = dx * grid.direction[axis * 3] +
            dy * grid.direction[axis * 3 + 1] +
            dz * grid.direction[axis * 3 + 2];
        ijk[axis] = projection / grid.spacing[axis];
    }
    return ijk;
}
function mapIndexBetweenGrids(source, target, ijk) {
    return gridWorldToIndex(target, gridIndexToWorld(source, ijk));
}
function mapIndexToNearestVoxel(source, target, ijk) {
    const mapped = mapIndexBetweenGrids(source, target, ijk);
    return [Math.round(mapped[0]), Math.round(mapped[1]), Math.round(mapped[2])];
}
function gridContainsIndex(grid, ijk) {
    for (let axis = 0; axis < 3; axis++) {
        if (ijk[axis] < 0 || ijk[axis] > grid.dimensions[axis] - 1) {
            return false;
        }
    }
    return true;
}
function cornersOfBounds(bounds) {
    const corners = [];
    for (const i of bounds[0]) {
        for (const j of bounds[1]) {
            for (const k of bounds[2]) {
                corners.push([i, j, k]);
            }
        }
    }
    return corners;
}
function gridCoversRegion(source, bounds, target) {
    const tolerance = 0.5 + 1e-6;
    for (const corner of cornersOfBounds(bounds)) {
        const mapped = mapIndexBetweenGrids(source, target, corner);
        for (let axis = 0; axis < 3; axis++) {
            if (mapped[axis] < -tolerance ||
                mapped[axis] > target.dimensions[axis] - 1 + tolerance) {
                return false;
            }
        }
    }
    return true;
}
function mapBoundsBetweenGrids(source, target, bounds) {
    const tolerance = 1e-6;
    const faces = [
        [bounds[0][0] - 0.5, bounds[0][1] + 0.5],
        [bounds[1][0] - 0.5, bounds[1][1] + 0.5],
        [bounds[2][0] - 0.5, bounds[2][1] + 0.5],
    ];
    const mapped = [
        [Infinity, -Infinity],
        [Infinity, -Infinity],
        [Infinity, -Infinity],
    ];
    for (const corner of cornersOfBounds(faces)) {
        const point = mapIndexBetweenGrids(source, target, corner);
        for (let axis = 0; axis < 3; axis++) {
            mapped[axis][0] = Math.min(mapped[axis][0], point[axis]);
            mapped[axis][1] = Math.max(mapped[axis][1], point[axis]);
        }
    }
    return [
        [
            Math.ceil(mapped[0][0] - 0.5 + tolerance),
            Math.floor(mapped[0][1] + 0.5 - tolerance),
        ],
        [
            Math.ceil(mapped[1][0] - 0.5 + tolerance),
            Math.floor(mapped[1][1] + 0.5 - tolerance),
        ],
        [
            Math.ceil(mapped[2][0] - 0.5 + tolerance),
            Math.floor(mapped[2][1] + 0.5 - tolerance),
        ],
    ];
}
function boundsOfGrid(grid) {
    return [
        [0, grid.dimensions[0] - 1],
        [0, grid.dimensions[1] - 1],
        [0, grid.dimensions[2] - 1],
    ];
}
function boundsOfFrame(grid, frameIndex) {
    return [
        [0, grid.dimensions[0] - 1],
        [0, grid.dimensions[1] - 1],
        [frameIndex, frameIndex],
    ];
}
function intersectBounds(a, b) {
    return [
        [Math.max(a[0][0], b[0][0]), Math.min(a[0][1], b[0][1])],
        [Math.max(a[1][0], b[1][0]), Math.min(a[1][1], b[1][1])],
        [Math.max(a[2][0], b[2][0]), Math.min(a[2][1], b[2][1])],
    ];
}
function volumeOfBounds(bounds) {
    let volume = 1;
    for (let axis = 0; axis < 3; axis++) {
        const length = bounds[axis][1] - bounds[axis][0] + 1;
        if (length <= 0) {
            return 0;
        }
        volume *= length;
    }
    return volume;
}
function containsBounds(outer, inner) {
    for (let axis = 0; axis < 3; axis++) {
        if (inner[axis][0] < outer[axis][0] || inner[axis][1] > outer[axis][1]) {
            return false;
        }
    }
    return true;
}
function sameBounds(a, b) {
    for (let axis = 0; axis < 3; axis++) {
        if (a[axis][0] !== b[axis][0] || a[axis][1] !== b[axis][1]) {
            return false;
        }
    }
    return true;
}


;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/voxelGridSize.js
function voxelCountOfGrid(grid) {
    return grid.dimensions[0] * grid.dimensions[1] * grid.dimensions[2];
}
function maxEdgeOfGrid(grid) {
    return Math.max(...grid.dimensions);
}
function voxelGridWithinLimits(grid, limits) {
    const { maxEdge, maxVoxelCount } = limits ?? {};
    if (maxEdge > 0 && maxEdgeOfGrid(grid) > maxEdge) {
        return false;
    }
    if (maxVoxelCount > 0 && voxelCountOfGrid(grid) > maxVoxelCount) {
        return false;
    }
    return true;
}


;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelGrid/index.js











},
40210(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _enums_VoxelStatistics_js__rspack_import_0 = __webpack_require__(10475);
/* import */ var _enums_VoxelReductions_js__rspack_import_1 = __webpack_require__(33170);
/* import */ var _sliceReductions_js__rspack_import_2 = __webpack_require__(80365);
/* import */ var _averagePlane_js__rspack_import_3 = __webpack_require__(29678);
/* import */ var _foregroundMajorityPlane_js__rspack_import_4 = __webpack_require__(12593);





const statisticDefinitions = new Map();
const registeredConstantNames = [];
let hasRegisteredCoreVoxelStatistics = false;
function createAverageAccumulator() {
    let sum = 0;
    let count = 0;
    return {
        reset: () => {
            sum = 0;
            count = 0;
        },
        add: (value, weight = 1) => {
            sum += value * weight;
            count += weight;
        },
        getValue: () => (count === 0 ? undefined : sum / count),
    };
}
function createForegroundMajorityAccumulator() {
    const counts = new Map();
    let majority;
    let majorityCount = 0;
    let sawBackground = false;
    return {
        reset: () => {
            counts.clear();
            majority = undefined;
            majorityCount = 0;
            sawBackground = false;
        },
        add: (value, weight = 1) => {
            if (value === 0) {
                sawBackground = true;
                return;
            }
            const next = (counts.get(value) ?? 0) + weight;
            counts.set(value, next);
            if (next > majorityCount) {
                majorityCount = next;
                majority = value;
            }
        },
        getValue: () => {
            if (majority !== undefined) {
                return majority;
            }
            return sawBackground ? 0 : undefined;
        },
    };
}
function registerCoreVoxelStatistics() {
    if (hasRegisteredCoreVoxelStatistics) {
        return;
    }
    hasRegisteredCoreVoxelStatistics = true;
    registerVoxelStatistic({
        statistic: _enums_VoxelStatistics_js__rspack_import_0/* ["default"].Average */.A.Average,
        defaultSelection: true,
        description: 'The mean of the source voxels of one box.',
        createAccumulator: createAverageAccumulator,
        reduceBySlices: _sliceReductions_js__rspack_import_2/* .reduceAverageAlongKBySlices */.m,
        fillPlane: _averagePlane_js__rspack_import_3/* ["default"] */.A,
        boxReduction: _enums_VoxelReductions_js__rspack_import_1/* ["default"].BoxAverage */.A.BoxAverage,
    });
    registerVoxelStatistic({
        statistic: _enums_VoxelStatistics_js__rspack_import_0/* ["default"].ForegroundMajority */.A.ForegroundMajority,
        defaultSelection: false,
        description: 'The majority non-zero label of one box (background ignored unless the box is empty). Used to reduce labelmaps.',
        createAccumulator: createForegroundMajorityAccumulator,
        reduceBySlices: _sliceReductions_js__rspack_import_2/* .reduceForegroundMajorityBySlices */.R,
        fillPlane: _foregroundMajorityPlane_js__rspack_import_4/* ["default"] */.A,
        boxReduction: _enums_VoxelReductions_js__rspack_import_1/* ["default"].BoxForegroundMajority */.A.BoxForegroundMajority,
    });
}
function registerVoxelStatistic({ statistic, name, defaultSelection = false, description, createAccumulator, reduceBySlices, fillPlane, boxReduction, }) {
    if (!statistic) {
        throw new Error('registerVoxelStatistic: the definition needs a statistic');
    }
    if (statisticDefinitions.has(statistic)) {
        throw new Error(`Voxel statistic "${statistic}" is already registered`);
    }
    if (typeof createAccumulator !== 'function') {
        throw new Error(`Voxel statistic "${statistic}" must declare a createAccumulator function`);
    }
    for (const [field, hook] of Object.entries({ reduceBySlices, fillPlane })) {
        if (hook !== undefined && typeof hook !== 'function') {
            throw new Error(`Voxel statistic "${statistic}" declares ${field}, which is not a function`);
        }
    }
    if (name && Object.prototype.hasOwnProperty.call(_enums_VoxelStatistics_js__rspack_import_0/* ["default"] */.A, name)) {
        throw new Error(`Voxel statistic constant "${String(name)}" already exists`);
    }
    statisticDefinitions.set(statistic, {
        statistic,
        defaultSelection,
        description,
        createAccumulator,
        reduceBySlices,
        fillPlane,
        boxReduction,
    });
    if (name) {
        (0,_enums_VoxelStatistics_js__rspack_import_0/* .registerVoxelStatisticsConstant */.F)(name, statistic);
        registeredConstantNames.push(name);
    }
}
function getVoxelStatistic(statistic) {
    registerCoreVoxelStatistics();
    return statisticDefinitions.get(statistic);
}
function requireVoxelStatistic(statistic) {
    const definition = getVoxelStatistic(statistic);
    if (!definition) {
        throw new Error(`Voxel statistic "${statistic}" is not registered. Call registerVoxelStatistic first.`);
    }
    return definition;
}
function getVoxelStatistics() {
    registerCoreVoxelStatistics();
    return [...statisticDefinitions.values()];
}
function isRegisteredVoxelStatistic(statistic) {
    return getVoxelStatistic(statistic) !== undefined;
}
function isDefaultSelectionStatistic(statistic) {
    return getVoxelStatistic(statistic)?.defaultSelection === true;
}
function __resetVoxelStatisticRegistry() {
    statisticDefinitions.clear();
    hasRegisteredCoreVoxelStatistics = false;
    for (const name of registeredConstantNames) {
        delete VoxelStatistics[name];
    }
    registeredConstantNames.length = 0;
}


__webpack_require__.d(__webpack_exports__, {
  G7: () => (registerVoxelStatistic),
  Q6: () => (getVoxelStatistics),
  Qk: () => (requireVoxelStatistic),
  Yg: () => (isDefaultSelectionStatistic),
  gU: () => (createAverageAccumulator),
  rf: () => (getVoxelStatistic),
  tH: () => (isRegisteredVoxelStatistic)
});


},
67251(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _getVoxelThicknessAlongNormal_js__rspack_import_1 = __webpack_require__(61761);
/* import */ var _slabMembership_js__rspack_import_2 = __webpack_require__(83965);



function getIndexSpaceNormal(volume, normal) {
    const { direction, spacing } = volume;
    const iVector = direction.slice(0, 3);
    const jVector = direction.slice(3, 6);
    const kVector = direction.slice(6, 9);
    return [
        spacing[0] * gl_matrix__rspack_import_0.vec3.dot(iVector, normal),
        spacing[1] * gl_matrix__rspack_import_0.vec3.dot(jVector, normal),
        spacing[2] * gl_matrix__rspack_import_0.vec3.dot(kVector, normal),
    ];
}
function pickOuterAxis(g) {
    const magnitudes = [Math.abs(g[0]), Math.abs(g[1]), Math.abs(g[2])];
    let best = 0;
    for (const axis of [1, 2]) {
        if (magnitudes[axis] > magnitudes[best]) {
            best = axis;
        }
    }
    return best;
}
function buildIndexSpaceSlab(volume, planePoint, normal, referencePlaneThickness, options = {}) {
    const { origin } = volume;
    const g = getIndexSpaceNormal(volume, normal);
    const voxelThickness = (0,_getVoxelThicknessAlongNormal_js__rspack_import_1/* ["default"] */.A)(volume, normal);
    const thickness = (0,_slabMembership_js__rspack_import_2/* .resolveReferencePlaneThickness */.gr)(referencePlaneThickness, voxelThickness);
    const c0 = (origin[0] - planePoint[0]) * normal[0] +
        (origin[1] - planePoint[1]) * normal[1] +
        (origin[2] - planePoint[2]) * normal[2];
    const rawHalfWidth = (0,_slabMembership_js__rspack_import_2/* .getSlabHalfWidth */.ks)(thickness, voxelThickness, options.depthCoverage);
    const epsilon = (0,_slabMembership_js__rspack_import_2/* .getSlabEpsilon */.Xm)(voxelThickness);
    const halfOpen = (0,_slabMembership_js__rspack_import_2/* .isSlabDepthLowInclusive */.K5)(options.depthCoverage);
    const depthLow = halfOpen ? -rawHalfWidth - epsilon : -rawHalfWidth + epsilon;
    const depthHigh = rawHalfWidth - epsilon;
    const halfWidth = halfOpen ? rawHalfWidth + epsilon : rawHalfWidth - epsilon;
    const outerAxis = pickOuterAxis(g);
    const remaining = [0, 1, 2].filter((axis) => axis !== outerAxis);
    let columnAxis = remaining[0];
    let rowAxis = remaining[1];
    if (options.columnAxis !== undefined) {
        if (options.columnAxis === outerAxis) {
            throw new Error(`columnAxis ${options.columnAxis} cannot also be the outer axis`);
        }
        columnAxis = options.columnAxis;
        rowAxis = remaining[0] === columnAxis ? remaining[1] : remaining[0];
    }
    return {
        g,
        c0,
        voxelThickness,
        referencePlaneThickness: thickness,
        halfWidth,
        depthLow,
        depthHigh,
        halfOpen,
        outerAxis,
        rowAxis,
        columnAxis,
    };
}
function depthAtIndex(slab, ijk) {
    const { g, c0 } = slab;
    return ijk[0] * g[0] + ijk[1] * g[1] + ijk[2] * g[2] + c0;
}
function integersWithProductInOpenInterval(coeff, lo, hi) {
    if (lo >= hi) {
        return null;
    }
    if (coeff === 0) {
        return lo < 0 && 0 < hi ? [-Infinity, Infinity] : null;
    }
    const a = lo / coeff;
    const b = hi / coeff;
    const lowExclusive = coeff > 0 ? a : b;
    const highExclusive = coeff > 0 ? b : a;
    const min = Math.floor(lowExclusive) + 1;
    const max = Math.ceil(highExclusive) - 1;
    return min > max ? null : [min, max];
}
function integersWithProductInHalfOpenInterval(coeff, lo, hi) {
    if (lo >= hi) {
        return null;
    }
    if (coeff === 0) {
        return lo <= 0 && 0 < hi ? [-Infinity, Infinity] : null;
    }
    const a = lo / coeff;
    const b = hi / coeff;
    const min = coeff > 0 ? Math.ceil(a) : Math.floor(b) + 1;
    const max = coeff > 0 ? Math.ceil(b) - 1 : Math.floor(a);
    return min > max ? null : [min, max];
}
function clampRange(range, clampTo) {
    if (!range) {
        return null;
    }
    if (!clampTo) {
        return Number.isFinite(range[0]) && Number.isFinite(range[1])
            ? range
            : null;
    }
    const min = Math.max(range[0], clampTo[0]);
    const max = Math.min(range[1], clampTo[1]);
    return min > max ? null : [min, max];
}
function getDepthRun(slab, outerIndex, rowIndex, clampTo) {
    const { g, c0, halfWidth, depthLow, depthHigh, halfOpen, outerAxis, rowAxis, columnAxis, } = slab;
    if (!(halfWidth > 0)) {
        return null;
    }
    const base = outerIndex * g[outerAxis] + rowIndex * g[rowAxis] + c0;
    const solve = halfOpen
        ? integersWithProductInHalfOpenInterval
        : integersWithProductInOpenInterval;
    return clampRange(solve(g[columnAxis], depthLow - base, depthHigh - base), clampTo);
}
function getSlabAxisBound(slab, axis, bounds, fixed) {
    const { g, c0, halfWidth } = slab;
    if (!(halfWidth > 0)) {
        return null;
    }
    let slackLow = 0;
    let slackHigh = 0;
    let base = c0;
    for (const other of [0, 1, 2]) {
        if (other === axis) {
            continue;
        }
        if (fixed && other === fixed.axis) {
            base += fixed.index * g[other];
            continue;
        }
        const contributions = [
            bounds[other][0] * g[other],
            bounds[other][1] * g[other],
        ];
        slackLow += Math.min(contributions[0], contributions[1]);
        slackHigh += Math.max(contributions[0], contributions[1]);
    }
    return clampRange(integersWithProductInOpenInterval(g[axis], -halfWidth - slackHigh - base, halfWidth - slackLow - base), bounds[axis]);
}

__webpack_require__.d(__webpack_exports__, {
  M0: () => (getIndexSpaceNormal),
  XT: () => (getDepthRun),
  i3: () => (getSlabAxisBound),
  o2: () => (pickOuterAxis),
  r9: () => (buildIndexSpaceSlab),
  xe: () => (depthAtIndex)
});


},
72960(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _indexSpaceSlab_js__rspack_import_0 = __webpack_require__(67251);
/* import */ var _slabMembership_js__rspack_import_1 = __webpack_require__(83965);


function* iterateVoxelsInShape(options) {
    const { volume, planePoint, viewPlaneNormal: normal, referencePlaneThickness, depthCoverage, getShapeRuns, isInShape, columnAxis: forcedColumnAxis, } = options;
    const { dimensions, direction, spacing, origin } = volume;
    const slab = (0,_indexSpaceSlab_js__rspack_import_0/* .buildIndexSpaceSlab */.r9)(volume, planePoint, normal, referencePlaneThickness, { columnAxis: forcedColumnAxis, depthCoverage });
    const { outerAxis, rowAxis, columnAxis } = slab;
    const volumeBounds = [0, 1, 2].map((axis) => [
        0,
        dimensions[axis] - 1,
    ]);
    const requestedBounds = options.bounds;
    const bounds = requestedBounds
        ? [0, 1, 2].map((axis) => [
            Math.max(requestedBounds[axis][0], volumeBounds[axis][0]),
            Math.min(requestedBounds[axis][1], volumeBounds[axis][1]),
        ])
        : volumeBounds;
    if (bounds.some(([min, max]) => min > max)) {
        return;
    }
    const axisStep = [0, 1, 2].map((axis) => {
        const unit = direction.slice(axis * 3, axis * 3 + 3);
        return [
            unit[0] * spacing[axis],
            unit[1] * spacing[axis],
            unit[2] * spacing[axis],
        ];
    });
    const outerRange = (0,_indexSpaceSlab_js__rspack_import_0/* .getSlabAxisBound */.i3)(slab, outerAxis, bounds);
    if (!outerRange) {
        return;
    }
    const ijk = [0, 0, 0];
    const center = [0, 0, 0];
    const visit = { ijk, center, depth: 0 };
    const columnStep = axisStep[columnAxis];
    for (let outer = outerRange[0]; outer <= outerRange[1]; outer++) {
        const rowRange = (0,_indexSpaceSlab_js__rspack_import_0/* .getSlabAxisBound */.i3)(slab, rowAxis, bounds, {
            axis: outerAxis,
            index: outer,
        });
        if (!rowRange) {
            continue;
        }
        const outerStep = axisStep[outerAxis];
        const rowStep = axisStep[rowAxis];
        for (let row = rowRange[0]; row <= rowRange[1]; row++) {
            const depthRun = (0,_indexSpaceSlab_js__rspack_import_0/* .getDepthRun */.XT)(slab, outer, row, bounds[columnAxis]);
            if (!depthRun) {
                continue;
            }
            const shapeRuns = getShapeRuns
                ? getShapeRuns(outer, row, depthRun, slab)
                : [depthRun];
            ijk[outerAxis] = outer;
            ijk[rowAxis] = row;
            for (const shapeRun of shapeRuns) {
                const runMin = Math.max(shapeRun[0], depthRun[0]);
                const runMax = Math.min(shapeRun[1], depthRun[1]);
                if (runMin > runMax) {
                    continue;
                }
                for (let axis = 0; axis < 3; axis++) {
                    center[axis] =
                        origin[axis] +
                            outer * outerStep[axis] +
                            row * rowStep[axis] +
                            runMin * columnStep[axis];
                }
                for (let column = runMin; column <= runMax; column++) {
                    ijk[columnAxis] = column;
                    if (!isInShape || isInShape(center, ijk)) {
                        visit.depth = (0,_slabMembership_js__rspack_import_1/* .signedDistanceToPlane */.ny)(center, planePoint, normal);
                        yield visit;
                    }
                    center[0] += columnStep[0];
                    center[1] += columnStep[1];
                    center[2] += columnStep[2];
                }
            }
        }
    }
}
function collectVoxelsInShape(options) {
    const collected = [];
    for (const { ijk } of iterateVoxelsInShape(options)) {
        collected.push([ijk[0], ijk[1], ijk[2]]);
    }
    return collected;
}

__webpack_require__.d(__webpack_exports__, {
  i: () => (collectVoxelsInShape),
  m: () => (iterateVoxelsInShape)
});


},
98412(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _iterateVoxelsInShape_js__rspack_import_0 = __webpack_require__(72960);

function sampleVoxelsInShape(options) {
    const { voxelManager, onSample, storePointData, ...iteration } = options;
    const samples = [];
    if (!voxelManager) {
        return samples;
    }
    for (const { ijk, center } of (0,_iterateVoxelsInShape_js__rspack_import_0/* .iterateVoxelsInShape */.m)(iteration)) {
        const value = voxelManager.getAtIJKPoint(ijk);
        if (value === undefined || value === null) {
            continue;
        }
        const sample = {
            value,
            pointLPS: [center[0], center[1], center[2]],
            pointIJK: [ijk[0], ijk[1], ijk[2]],
        };
        onSample?.(sample);
        if (storePointData) {
            samples.push(sample);
        }
    }
    return samples;
}

__webpack_require__.d(__webpack_exports__, {
  _: () => (sampleVoxelsInShape)
});


},
24779(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  fk: () => (/* reexport */ UNBOUNDED),
  Q6: () => (/* reexport */ createCircleShape),
  nw: () => (/* reexport */ createColumnLineResolver),
  CZ: () => (/* reexport */ createEllipseShape),
  NC: () => (/* reexport */ createPlaneBasis),
  oY: () => (/* reexport */ createPolylineShape),
  Tc: () => (/* reexport */ createRectangleShape),
  ZG: () => (/* reexport */ createUnionShape),
  NU: () => (/* reexport */ getAxisSteps),
  im: () => (/* reexport */ intersectRanges),
  n3: () => (/* reexport */ solveAbsLinearLeq),
  mB: () => (/* reexport */ solveQuadraticLeqZero),
  nS: () => (/* reexport */ toIntegerRun)
});

// EXTERNAL MODULE: ../../node_modules/gl-matrix/esm/index.js
var esm = __webpack_require__(50341);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/shapeGeometry.js

function createPlaneBasis(normal, orientation) {
    const n = esm.vec3.normalize(esm.vec3.create(), normal);
    const along = esm.vec3.dot(orientation, n);
    const u = esm.vec3.sub(esm.vec3.create(), orientation, esm.vec3.scale(esm.vec3.create(), n, along));
    const uLength = esm.vec3.length(u);
    if (!(uLength > 1e-12)) {
        throw new Error('Shape orientation vector is parallel to the plane normal, so it defines no in-plane direction');
    }
    esm.vec3.scale(u, u, 1 / uLength);
    const v = esm.vec3.cross(esm.vec3.create(), n, u);
    return { u: u, v, n };
}
function getAxisSteps(volume) {
    const { direction, spacing } = volume;
    return [0, 1, 2].map((axis) => {
        const unit = direction.slice(axis * 3, axis * 3 + 3);
        return [
            unit[0] * spacing[axis],
            unit[1] * spacing[axis],
            unit[2] * spacing[axis],
        ];
    });
}
function createColumnLineResolver(volume, normal) {
    const axisSteps = getAxisSteps(volume);
    const { origin } = volume;
    const line = {
        base: [0, 0, 0],
        step: [0, 0, 0],
        projectedBase: [0, 0, 0],
        projectedStep: [0, 0, 0],
    };
    let preparedSlab = null;
    return function resolve(slab, outerIndex, rowIndex) {
        const { g, c0, outerAxis, rowAxis, columnAxis } = slab;
        if (preparedSlab !== slab) {
            const columnStep = axisSteps[columnAxis];
            const gColumn = g[columnAxis];
            for (let axis = 0; axis < 3; axis++) {
                line.step[axis] = columnStep[axis];
                line.projectedStep[axis] = columnStep[axis] - gColumn * normal[axis];
            }
            preparedSlab = slab;
        }
        const outerStep = axisSteps[outerAxis];
        const rowStep = axisSteps[rowAxis];
        const baseDepth = outerIndex * g[outerAxis] + rowIndex * g[rowAxis] + c0;
        for (let axis = 0; axis < 3; axis++) {
            const base = origin[axis] + outerIndex * outerStep[axis] + rowIndex * rowStep[axis];
            line.base[axis] = base;
            line.projectedBase[axis] = base - baseDepth * normal[axis];
        }
        return line;
    };
}
const SHAPE_BOUNDARY_EPSILON = 1e-5;
const UNBOUNDED = [-Infinity, Infinity];
function intersectRanges(a, b) {
    if (!a || !b) {
        return null;
    }
    const low = Math.max(a[0], b[0]);
    const high = Math.min(a[1], b[1]);
    return low > high ? null : [low, high];
}
function solveAbsLinearLeq(a, b, halfExtent) {
    if (b === 0) {
        return Math.abs(a) <= halfExtent ? UNBOUNDED : null;
    }
    const first = (-halfExtent - a) / b + 0;
    const second = (halfExtent - a) / b + 0;
    return first <= second ? [first, second] : [second, first];
}
function solveQuadraticLeqZero(A, B, C) {
    if (A === 0) {
        if (B === 0) {
            return C <= 0 ? UNBOUNDED : null;
        }
        const root = -C / B + 0;
        return B > 0 ? [-Infinity, root] : [root, Infinity];
    }
    const discriminant = B * B - 4 * A * C;
    if (discriminant < 0) {
        return null;
    }
    const rootOfDiscriminant = Math.sqrt(discriminant);
    const first = (-B - rootOfDiscriminant) / (2 * A) + 0;
    const second = (-B + rootOfDiscriminant) / (2 * A) + 0;
    return first <= second ? [first, second] : [second, first];
}
function toIntegerRun(range) {
    if (!range) {
        return null;
    }
    const low = Math.ceil(range[0]);
    const high = Math.floor(range[1]);
    return low > high ? null : [low, high];
}

// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/getVoxelThicknessAlongNormal.js
var getVoxelThicknessAlongNormal = __webpack_require__(61761);
// EXTERNAL MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/slabMembership.js
var slabMembership = __webpack_require__(83965);
;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/createEllipseShape.js




const UNIT_BOUNDARY = 1 + SHAPE_BOUNDARY_EPSILON;
function createEllipseShape(options) {
    const { volume, planePoint, viewPlaneNormal: normal, majorAxis, majorRadius, minorRadius, depthRadius, } = options;
    if (!(majorRadius > 0) || !(minorRadius > 0)) {
        throw new Error('Ellipse radii must be positive');
    }
    if (depthRadius !== undefined && !(depthRadius > 0)) {
        throw new Error('Ellipse depthRadius must be positive when supplied');
    }
    const basis = createPlaneBasis(normal, majorAxis);
    const isSolid = depthRadius !== undefined;
    const voxelThickness = (0,getVoxelThicknessAlongNormal/* ["default"] */.A)(volume, basis.n);
    const depthSemiAxis = isSolid
        ? depthRadius + voxelThickness / 2
        : 0;
    const center = isSolid
        ? [...options.centerWorld]
        : (0,slabMembership/* .projectPointOntoPlane */.G9)(options.centerWorld, planePoint, basis.n);
    const scaledAxes = [
        { axis: basis.u, inverseRadius: 1 / majorRadius },
        { axis: basis.v, inverseRadius: 1 / minorRadius },
    ];
    if (isSolid) {
        scaledAxes.push({ axis: basis.n, inverseRadius: 1 / depthSemiAxis });
    }
    const resolveColumnLine = createColumnLineResolver(volume, basis.n);
    function containsPoint(point) {
        const tested = isSolid
            ? point
            : (0,slabMembership/* .projectPointOntoPlane */.G9)(point, planePoint, basis.n);
        let total = 0;
        for (const { axis, inverseRadius } of scaledAxes) {
            const offset = (tested[0] - center[0]) * axis[0] +
                (tested[1] - center[1]) * axis[1] +
                (tested[2] - center[2]) * axis[2];
            const scaled = offset * inverseRadius;
            total += scaled * scaled;
        }
        return total <= UNIT_BOUNDARY;
    }
    function* getRuns(outerIndex, rowIndex, _depthRun, slab) {
        const line = resolveColumnLine(slab, outerIndex, rowIndex);
        const lineBase = isSolid ? line.base : line.projectedBase;
        const lineStep = isSolid ? line.step : line.projectedStep;
        let a = 0;
        let b = 0;
        let c = -UNIT_BOUNDARY;
        for (const { axis, inverseRadius } of scaledAxes) {
            const offset = ((lineBase[0] - center[0]) * axis[0] +
                (lineBase[1] - center[1]) * axis[1] +
                (lineBase[2] - center[2]) * axis[2]) *
                inverseRadius;
            const slope = (lineStep[0] * axis[0] +
                lineStep[1] * axis[1] +
                lineStep[2] * axis[2]) *
                inverseRadius;
            a += slope * slope;
            b += 2 * offset * slope;
            c += offset * offset;
        }
        const run = toIntegerRun(solveQuadraticLeqZero(a, b, c));
        if (run) {
            yield run;
        }
    }
    return {
        containsPoint,
        getRuns,
        getRequiredThickness: () => (isSolid ? depthSemiAxis * 2 : 0),
    };
}
function createCircleShape(options) {
    const { viewPlaneNormal: normal } = options;
    const candidate = Math.abs(normal[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const majorAxis = esm.vec3.cross(esm.vec3.create(), normal, candidate);
    return createEllipseShape({
        volume: options.volume,
        planePoint: options.planePoint,
        viewPlaneNormal: normal,
        centerWorld: options.centerWorld,
        majorAxis,
        majorRadius: options.radius,
        minorRadius: options.radius,
        depthRadius: options.depthRadius,
    });
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/createRectangleShape.js



const expand = (halfExtent) => halfExtent + Math.max(halfExtent, 1) * SHAPE_BOUNDARY_EPSILON;
function createRectangleShape(options) {
    const { volume, planePoint, viewPlaneNormal: normal, majorAxis, majorHalfLength, minorHalfLength, depthHalfLength, } = options;
    if (!(majorHalfLength > 0) || !(minorHalfLength > 0)) {
        throw new Error('Rectangle half lengths must be positive');
    }
    if (depthHalfLength !== undefined && !(depthHalfLength > 0)) {
        throw new Error('Rectangle depthHalfLength must be positive when supplied');
    }
    const basis = createPlaneBasis(normal, majorAxis);
    const isSolid = depthHalfLength !== undefined;
    const voxelThickness = (0,getVoxelThicknessAlongNormal/* ["default"] */.A)(volume, basis.n);
    const depthExtent = isSolid
        ? depthHalfLength + voxelThickness / 2
        : 0;
    const center = isSolid
        ? [...options.centerWorld]
        : (0,slabMembership/* .projectPointOntoPlane */.G9)(options.centerWorld, planePoint, basis.n);
    const constraints = [
        { axis: basis.u, halfExtent: expand(majorHalfLength) },
        { axis: basis.v, halfExtent: expand(minorHalfLength) },
    ];
    if (isSolid) {
        constraints.push({ axis: basis.n, halfExtent: expand(depthExtent) });
    }
    const resolveColumnLine = createColumnLineResolver(volume, basis.n);
    function containsPoint(point) {
        const tested = isSolid
            ? point
            : (0,slabMembership/* .projectPointOntoPlane */.G9)(point, planePoint, basis.n);
        for (const { axis, halfExtent } of constraints) {
            const offset = (tested[0] - center[0]) * axis[0] +
                (tested[1] - center[1]) * axis[1] +
                (tested[2] - center[2]) * axis[2];
            if (Math.abs(offset) > halfExtent) {
                return false;
            }
        }
        return true;
    }
    function* getRuns(outerIndex, rowIndex, _depthRun, slab) {
        const line = resolveColumnLine(slab, outerIndex, rowIndex);
        const lineBase = isSolid ? line.base : line.projectedBase;
        const lineStep = isSolid ? line.step : line.projectedStep;
        let range = UNBOUNDED;
        for (const { axis, halfExtent } of constraints) {
            const offset = (lineBase[0] - center[0]) * axis[0] +
                (lineBase[1] - center[1]) * axis[1] +
                (lineBase[2] - center[2]) * axis[2];
            const slope = lineStep[0] * axis[0] + lineStep[1] * axis[1] + lineStep[2] * axis[2];
            range = intersectRanges(range, solveAbsLinearLeq(offset, slope, halfExtent));
            if (!range) {
                return;
            }
        }
        const run = toIntegerRun(range);
        if (run) {
            yield run;
        }
    }
    return {
        containsPoint,
        getRuns,
        getRequiredThickness: () => (isSolid ? depthExtent * 2 : 0),
    };
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/createPolylineShape.js



function createPolylineShape(options) {
    const { volume, viewPlaneNormal: normal, polyline } = options;
    if (!polyline?.length) {
        throw new Error('A polyline shape needs an outline');
    }
    const inputRings = Array.isArray(polyline[0]?.[0])
        ? polyline
        : [polyline];
    if (inputRings.some((ring) => !ring?.length || ring.length < 3)) {
        throw new Error('Every polyline ring needs at least three points');
    }
    const planePoint = options.planePoint ?? inputRings[0][0];
    const candidate = Math.abs(normal[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const basis = createPlaneBasis(normal, esm.vec3.cross(esm.vec3.create(), normal, candidate));
    const toPlanePoint = (point) => [
        (point[0] - planePoint[0]) * basis.u[0] +
            (point[1] - planePoint[1]) * basis.u[1] +
            (point[2] - planePoint[2]) * basis.u[2],
        (point[0] - planePoint[0]) * basis.v[0] +
            (point[1] - planePoint[1]) * basis.v[1] +
            (point[2] - planePoint[2]) * basis.v[2],
    ];
    const toPlaneDirection = (vector) => [
        vector[0] * basis.u[0] + vector[1] * basis.u[1] + vector[2] * basis.u[2],
        vector[0] * basis.v[0] + vector[1] * basis.v[1] + vector[2] * basis.v[2],
    ];
    const rings = inputRings.map((ring) => ring.map((point) => toPlanePoint((0,slabMembership/* .projectPointOntoPlane */.G9)(point, planePoint, basis.n))));
    let extent = 0;
    for (const ring of rings) {
        for (const [x, y] of ring) {
            extent = Math.max(extent, Math.abs(x), Math.abs(y));
        }
    }
    const boundarySlack = Math.max(extent, 1) * SHAPE_BOUNDARY_EPSILON;
    function distanceToOutline(planePoint2) {
        let best = Infinity;
        for (const ring of rings) {
            const distance = distanceToRing(ring, planePoint2);
            if (distance < best) {
                best = distance;
            }
        }
        return best;
    }
    function distanceToRing(ring, [x, y]) {
        let best = Infinity;
        const vertexCount = ring.length;
        for (let i = 0, j = vertexCount - 1; i < vertexCount; j = i++) {
            const [xi, yi] = ring[i];
            const [xj, yj] = ring[j];
            const edgeX = xj - xi;
            const edgeY = yj - yi;
            const lengthSquared = edgeX * edgeX + edgeY * edgeY;
            let t = 0;
            if (lengthSquared > 0) {
                t = ((x - xi) * edgeX + (y - yi) * edgeY) / lengthSquared;
                t = t < 0 ? 0 : t > 1 ? 1 : t;
            }
            const dx = x - (xi + t * edgeX);
            const dy = y - (yi + t * edgeY);
            const distance = Math.hypot(dx, dy);
            if (distance < best) {
                best = distance;
            }
        }
        return best;
    }
    const resolveColumnLine = createColumnLineResolver(volume, basis.n);
    function containsPlanePoint([x, y]) {
        let inside = false;
        for (const ring of rings) {
            const vertexCount = ring.length;
            for (let i = 0, j = vertexCount - 1; i < vertexCount; j = i++) {
                const [xi, yi] = ring[i];
                const [xj, yj] = ring[j];
                if (yi > y !== yj > y) {
                    const crossingX = xi + ((y - yi) / (yj - yi)) * (xj - xi);
                    if (x < crossingX) {
                        inside = !inside;
                    }
                }
            }
        }
        return inside || distanceToOutline([x, y]) <= boundarySlack;
    }
    function containsPoint(point) {
        return containsPlanePoint(toPlanePoint((0,slabMembership/* .projectPointOntoPlane */.G9)(point, planePoint, basis.n)));
    }
    function* getRuns(outerIndex, rowIndex, depthRun, slab) {
        const line = resolveColumnLine(slab, outerIndex, rowIndex);
        const origin2 = toPlanePoint(line.projectedBase);
        const direction2 = toPlaneDirection(line.projectedStep);
        const directionLengthSquared = direction2[0] * direction2[0] + direction2[1] * direction2[1];
        if (directionLengthSquared <= 0) {
            if (containsPlanePoint(origin2)) {
                yield [depthRun[0], depthRun[1]];
            }
            return;
        }
        const directionLength = Math.sqrt(directionLengthSquared);
        const slack = boundarySlack / directionLength;
        const perpendicularScale = 1 / directionLength;
        const columnOf = ([x, y]) => ((x - origin2[0]) * direction2[0] + (y - origin2[1]) * direction2[1]) /
            directionLengthSquared;
        const sideOf = ([x, y]) => direction2[0] * (y - origin2[1]) - direction2[1] * (x - origin2[0]);
        const intervals = [];
        const crossings = [];
        for (const ring of rings) {
            const vertexCount = ring.length;
            let previousIndex = vertexCount - 1;
            let previousSide = sideOf(ring[previousIndex]);
            for (let i = 0; i < vertexCount; i++) {
                const side = sideOf(ring[i]);
                const previousOnLine = Math.abs(previousSide) * perpendicularScale <= boundarySlack;
                const currentOnLine = Math.abs(side) * perpendicularScale <= boundarySlack;
                if (previousOnLine && currentOnLine) {
                    const a = columnOf(ring[previousIndex]);
                    const b = columnOf(ring[i]);
                    intervals.push(a <= b ? [a - slack, b + slack] : [b - slack, a + slack]);
                }
                else if (currentOnLine) {
                    const at = columnOf(ring[i]);
                    intervals.push([at - slack, at + slack]);
                }
                if (previousSide > 0 !== side > 0) {
                    const t = previousSide / (previousSide - side);
                    const crossingX = ring[previousIndex][0] + t * (ring[i][0] - ring[previousIndex][0]);
                    const crossingY = ring[previousIndex][1] + t * (ring[i][1] - ring[previousIndex][1]);
                    crossings.push(columnOf([crossingX, crossingY]));
                }
                previousIndex = i;
                previousSide = side;
            }
        }
        crossings.sort((a, b) => a - b);
        for (let pair = 0; pair + 1 < crossings.length; pair += 2) {
            intervals.push([crossings[pair] - slack, crossings[pair + 1] + slack]);
        }
        if (!intervals.length) {
            return;
        }
        intervals.sort((a, b) => a[0] - b[0]);
        let [low, high] = intervals[0];
        for (let index = 1; index < intervals.length; index++) {
            const [nextLow, nextHigh] = intervals[index];
            if (nextLow <= high) {
                high = Math.max(high, nextHigh);
                continue;
            }
            const run = toIntegerRun([low, high]);
            if (run) {
                yield run;
            }
            low = nextLow;
            high = nextHigh;
        }
        const finalRun = toIntegerRun([low, high]);
        if (finalRun) {
            yield finalRun;
        }
    }
    return {
        containsPoint,
        getRuns,
        getRequiredThickness: () => 0,
    };
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/createUnionShape.js
function createUnionShape(shapes) {
    if (shapes.length === 1) {
        return shapes[0];
    }
    function containsPoint(point) {
        return shapes.some((shape) => shape.containsPoint(point));
    }
    function* getRuns(outerIndex, rowIndex, depthRun, slab) {
        const runs = [];
        for (const shape of shapes) {
            for (const run of shape.getRuns(outerIndex, rowIndex, depthRun, slab)) {
                runs.push([run[0], run[1]]);
            }
        }
        if (!runs.length) {
            return;
        }
        runs.sort((a, b) => a[0] - b[0]);
        let [low, high] = runs[0];
        for (let index = 1; index < runs.length; index++) {
            const [nextLow, nextHigh] = runs[index];
            if (nextLow <= high + 1) {
                high = Math.max(high, nextHigh);
                continue;
            }
            yield [low, high];
            low = nextLow;
            high = nextHigh;
        }
        yield [low, high];
    }
    return {
        containsPoint,
        getRuns,
        getRequiredThickness: () => shapes.reduce((deepest, shape) => {
            const required = shape.getRequiredThickness();
            return required > deepest ? required : deepest;
        }, 0),
    };
}

;// CONCATENATED MODULE: ../../node_modules/@cornerstonejs/core/dist/esm/utilities/voxelSlab/shapes/index.js







},
83965(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);

const SLAB_RELATIVE_EPSILON = 1e-5;
function getSlabEpsilon(voxelThickness) {
    return Math.abs(voxelThickness) * SLAB_RELATIVE_EPSILON;
}
function resolveReferencePlaneThickness(referencePlaneThickness, voxelThickness) {
    return Number.isFinite(referencePlaneThickness) &&
        referencePlaneThickness > 0
        ? referencePlaneThickness
        : voxelThickness;
}
function getMembershipHalfWidth(referencePlaneThickness, voxelThickness) {
    return (referencePlaneThickness + voxelThickness) / 2;
}
function getFillHalfWidth(fillDepth, voxelThickness) {
    const depth = Number.isFinite(fillDepth) && fillDepth > 0
        ? fillDepth
        : 0;
    return Math.max(depth, Math.abs(voxelThickness)) / 2;
}
function getSlabHalfWidth(thickness, voxelThickness, coverage = 'overlapping') {
    return coverage === 'centerInside'
        ? getFillHalfWidth(thickness, voxelThickness)
        : getMembershipHalfWidth(thickness, voxelThickness);
}
function isSlabDepthLowInclusive(coverage = 'overlapping') {
    return coverage === 'centerInside';
}
function getDisplayHalfWidth(viewportSlabThickness, referencePlaneThickness) {
    return (viewportSlabThickness + referencePlaneThickness) / 2;
}
function signedDistanceToPlane(point, planePoint, normal) {
    return ((point[0] - planePoint[0]) * normal[0] +
        (point[1] - planePoint[1]) * normal[1] +
        (point[2] - planePoint[2]) * normal[2]);
}
function isWithinSlab(signedDistance, halfWidth, epsilon) {
    return Math.abs(signedDistance) < halfWidth - epsilon;
}
function isVoxelCenterInSlab(voxelCenter, planePoint, normal, referencePlaneThickness, voxelThickness) {
    return isWithinSlab(signedDistanceToPlane(voxelCenter, planePoint, normal), getMembershipHalfWidth(referencePlaneThickness, voxelThickness), getSlabEpsilon(voxelThickness));
}
function projectPointOntoPlane(point, planePoint, normal, out = [0, 0, 0]) {
    const distance = signedDistanceToPlane(point, planePoint, normal);
    out[0] = point[0] - distance * normal[0];
    out[1] = point[1] - distance * normal[1];
    out[2] = point[2] - distance * normal[2];
    return out;
}
function asUnitNormal(normal) {
    const lengthSquared = normal[0] * normal[0] + normal[1] * normal[1] + normal[2] * normal[2];
    if (Math.abs(lengthSquared - 1) < Number.EPSILON * 8) {
        return normal;
    }
    return gl_matrix__rspack_import_0.vec3.normalize(gl_matrix__rspack_import_0.vec3.create(), normal);
}

__webpack_require__.d(__webpack_exports__, {
  $X: () => (isVoxelCenterInSlab),
  G9: () => (projectPointOntoPlane),
  K5: () => (isSlabDepthLowInclusive),
  Ko: () => (asUnitNormal),
  OP: () => (isWithinSlab),
  Xm: () => (getSlabEpsilon),
  gr: () => (resolveReferencePlaneThickness),
  k: () => (getDisplayHalfWidth),
  ks: () => (getSlabHalfWidth),
  ny: () => (signedDistanceToPlane),
  q$: () => (getMembershipHalfWidth),
  xG: () => (getFillHalfWidth)
}, {
  ni: SLAB_RELATIVE_EPSILON
});


},
59318(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _resolveApplicationUrl_js__rspack_import_0 = __webpack_require__(49825);

let wasmBasePath;
function setWasmBasePath(basePath) {
    wasmBasePath = basePath || undefined;
}
function getWasmBasePath() {
    return wasmBasePath;
}
function resolveWasmBasePath(defaultDirectory = '') {
    const directory = wasmBasePath || defaultDirectory;
    return (0,_resolveApplicationUrl_js__rspack_import_0/* ["default"] */.Ay)(!directory || directory.endsWith('/') ? directory : `${directory}/`);
}

__webpack_require__.d(__webpack_exports__, {
  Hv: () => (resolveWasmBasePath),
  Js: () => (setWasmBasePath),
  ZC: () => (getWasmBasePath)
});


},
30344(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _enums_VOILUTFunctionType_js__rspack_import_0 = __webpack_require__(49221);
/* import */ var _voiLUTFunction_js__rspack_import_1 = __webpack_require__(29795);


function toWindowLevel(low, high, voiLUTFunction) {
    if ((0,_voiLUTFunction_js__rspack_import_1/* .getValidVOILUTFunction */.y)(voiLUTFunction) === _enums_VOILUTFunctionType_js__rspack_import_0/* ["default"].LINEAR_EXACT */.A.LINEAR_EXACT) {
        return {
            windowWidth: Math.abs(high - low),
            windowCenter: (low + high) / 2,
        };
    }
    const windowWidth = Math.abs(high - low) + 1;
    const windowCenter = (low + high + 1) / 2;
    return { windowWidth, windowCenter };
}
function toLowHighRange(windowWidth, windowCenter, voiLUTFunction) {
    const fn = (0,_voiLUTFunction_js__rspack_import_1/* .getValidVOILUTFunction */.y)(voiLUTFunction);
    if (fn === _enums_VOILUTFunctionType_js__rspack_import_0/* ["default"].LINEAR_EXACT */.A.LINEAR_EXACT ||
        (fn === _enums_VOILUTFunctionType_js__rspack_import_0/* ["default"].LINEAR */.A.LINEAR && windowWidth < 1)) {
        return {
            lower: windowCenter - windowWidth / 2,
            upper: windowCenter + windowWidth / 2,
        };
    }
    return {
        lower: windowCenter - 0.5 - (windowWidth - 1) / 2,
        upper: windowCenter - 0.5 + (windowWidth - 1) / 2,
    };
}


__webpack_require__.d(__webpack_exports__, {
  toLowHighRange: () => (toLowHighRange),
  toWindowLevel: () => (toWindowLevel)
});


},
86036(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var gl_matrix__rspack_import_0 = __webpack_require__(50341);
/* import */ var _metaData_js__rspack_import_1 = __webpack_require__(52284);


function worldToImageCoords(imageId, worldCoords) {
    const imagePlaneModule = (0,_metaData_js__rspack_import_1.get)('imagePlaneModule', imageId);
    if (!imagePlaneModule) {
        throw new Error(`No imagePlaneModule found for imageId: ${imageId}`);
    }
    const { columnCosines, rowCosines, imagePositionPatient: origin, } = imagePlaneModule;
    let { columnPixelSpacing, rowPixelSpacing } = imagePlaneModule;
    columnPixelSpacing ||= 1;
    rowPixelSpacing ||= 1;
    const newOrigin = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.scaleAndAdd(newOrigin, origin, columnCosines, -columnPixelSpacing / 2);
    gl_matrix__rspack_import_0.vec3.scaleAndAdd(newOrigin, newOrigin, rowCosines, -rowPixelSpacing / 2);
    const sub = gl_matrix__rspack_import_0.vec3.create();
    gl_matrix__rspack_import_0.vec3.sub(sub, worldCoords, newOrigin);
    const rowDistance = gl_matrix__rspack_import_0.vec3.dot(sub, rowCosines);
    const columnDistance = gl_matrix__rspack_import_0.vec3.dot(sub, columnCosines);
    const imageCoords = [
        rowDistance / rowPixelSpacing,
        columnDistance / columnPixelSpacing,
    ];
    return imageCoords;
}
/* export default */ __webpack_exports__.A = (worldToImageCoords);


},
73813(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function definedAttributesOf(source) {
    const result = {};
    if (!source) {
        return result;
    }
    for (const key of Object.keys(source)) {
        const value = source[key];
        if (value !== undefined) {
            result[key] = value;
        }
    }
    return result;
}
/* unused export default */ var __rspack_default_export = ((/* unused pure expression or super */ null && (definedAttributesOf)));

__webpack_require__.d(__webpack_exports__, {
  K: () => (definedAttributesOf)
});


},
54743(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
function min(values, valueof) {
  let min;
  if (valueof === undefined) {
    for (const value of values) {
      if (value != null
          && (min > value || (min === undefined && value >= value))) {
        min = value;
      }
    }
  } else {
    let index = -1;
    for (let value of values) {
      if ((value = valueof(value, ++index, values)) != null
          && (min > value || (min === undefined && value >= value))) {
        min = value;
      }
    }
  }
  return min;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (min)
});


},
15408(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
/* import */ var _min_js__rspack_import_0 = __webpack_require__(54743);


function transpose(matrix) {
  if (!(n = matrix.length)) return [];
  for (var i = -1, m = (0,_min_js__rspack_import_0/* ["default"] */.A)(matrix, length), transpose = new Array(m); ++i < m;) {
    for (var j = -1, n, row = transpose[i] = new Array(n); ++j < n;) {
      row[j] = matrix[j][i];
    }
  }
  return transpose;
}

function length(d) {
  return d.length;
}

__webpack_require__.d(__webpack_exports__, {
  A: () => (transpose)
});


},

}]);