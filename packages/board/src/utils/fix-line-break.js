// All line breaks must be converted to \n
// https://stackoverflow.com/questions/4025760/python-file-write-creating-extra-carriage-return
export const fixLineBreak = (str) => str.replace(/\r\n/g, '\n');
