declare module 'docx-parser' {
  const docxParser: {
    parseBuffer(buffer: Buffer): {
      toString(): string;
    };
  };
  
  export = docxParser;
}
