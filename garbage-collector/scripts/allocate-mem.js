import { Progress } from "../utils/progress.js";

export const allocMem = async (sizeInMb = 256) => {
  const data = [];

  for (let i = 0; i < sizeInMb; i++) {
    Progress.check(i / sizeInMb);
    const buf = Buffer.alloc(1024 * 1024, 0xff); // 1 MB
    

    data.push(buf);
  }

  return data;
};
