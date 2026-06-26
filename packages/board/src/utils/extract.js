// Message ($msg) will come out following this template:
// "OK${msg}\x04${err}\x04>"
// TODO: consider error handling
export const extract = (out) => out.slice(2, -3);

export const extractBytes = (out, cut_before = 2, cut_after = 3) =>
  out.slice(cut_before, -cut_after).split(',').map(Number);
