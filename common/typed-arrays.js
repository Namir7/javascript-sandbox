// ArrayBuffer

const arrayBuffer = new ArrayBuffer(1024, { maxByteLength: 1024 * 1024 });

const buf = new ArrayBuffer();
const newBuf = arrayBuffer.transfer();

// console.log(Object.getOwnPropertyNames(ArrayBuffer));

//   'constructor',
//   'byteLength',
//   'slice',
//   'maxByteLength',
//   'resizable',
//   'resize',
//   'transfer',
//   'transferToFixedLength',
//   'detached'

// TypedArray

const uint8 = new Uint8Array(8);
const uint32 = new Uint32Array();

const kb = new Uint8Array(1024);

// Uint8Array --> TypedArray --> Object --> null

const typedArrayProto = Object.getPrototypeOf(Uint8Array.prototype);

/*
   'byteOffset'
   'buffer'
   'byteLength'
   'length'
*/

// DataView

//  10100110010100
//  |            |
//старший     младший
// MSB          LSB

// 0x12 34 56 78
// Little-endian - MSB <-- LSB ( 78 56 34 12 )
// Big-endian - MSB --> LSB ( 12 34 56 78 )

// x86, x64, ARM - Little-endian
// Сетевые протоколы - Big-endian

const view = new DataView(uint8.buffer, 2, 4);
view.setInt8(0, new Uint8Array([255]));

console.log("view: ", view);
console.log(view.getUint8()); // 0 0 0 255
console.log(view.getUint32(0, false));

// 00 00 00 00 ff

// 00 00 00 00 ff - 255 ( big-endian )
// ff 00 00 00 00 - 4278190080 ( little-endian )
