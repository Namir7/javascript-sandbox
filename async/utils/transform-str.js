function transform(buffer, encoder, data) {
  if (!(buffer instanceof ArrayBuffer)) {
    throw new TypeError('Non "ArrayBuffer" value passed');
  }

  const postfix = data?.postfix || "";

  const bytesLength = buffer.byteLength + postfix.length;

  // один символ - один байт / ascii
  const dataView = new Uint8Array(bytesLength);

  dataView.set(new Uint8Array(buffer), 0);

  for (let i = 0; i < postfix.length; i++) {
    const char = postfix[i];
    const code = encoder.encode(char);
    const position = buffer.byteLength + i;

    dataView.set(code, position);
  }

  return dataView.buffer;
}

module.exports = {
  transform,
};
