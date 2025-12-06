// Buffer

/*
   .alloc()
   .allocUnsafe()
   .allocUnsafeSlow()

   .of()
   .from()

   .copyBytesFrom()

   .isBuffer()
   .isEncoding()

   .poolSize
   .compare()
   .concat()
*/

// Buffer.prototype

/*
   .read<Int8, Int16>(LE/BE)
   .write<Int8, Int16>(LE/BE)

   .write()

   .<acsii, base64, base64url, latin, hex, ucs2, utf8>Slice
   .<acsii, base64, base64url, latin, hex, ucs2, utf8>Write

   .parent
   .offset

   .swap16()
   .swap32()
   .swap64()
*/

// Buffer --> TypedArray --> Object --> null

const buf = new Buffer([1, 1, 1, 1]);
const slice = buf.slice(2);

console.log(buf);
