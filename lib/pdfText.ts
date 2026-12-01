export async function extractPages(file: File): Promise<string[]> {
  if (typeof window === "undefined") {
    throw new Error("extractPages can only be run in the browser.");
  }

  const pdfjsLib = await import("pdfjs-dist");
  const version = pdfjsLib.version || "4.10.38";
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const pages: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();

    let lastY: number | null = null;
    const lines: string[] = [];
    let currentLine = "";

    for (const item of textContent.items) {
      if (!("str" in item)) continue;
      const str = item.str;
      const y = Array.isArray(item.transform) ? item.transform[5] : null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 5) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentLine = str;
      } else {
        currentLine +=
          currentLine && !currentLine.endsWith(" ") && !str.startsWith(" ")
            ? ` ${str}`
            : str;
      }

      if (y !== null) {
        lastY = y;
      }
    }

    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }

    pages.push(lines.join("\n"));
  }

  return pages;
}

export function chunkText(text: string, maxChars = 1500): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const chunks: string[] = [];
  const paragraphs = cleaned.split(/\n+/);
  let current = "";

  const pushCurrent = () => {
    if (current.trim()) {
      chunks.push(current.trim());
      current = "";
    }
  };

  for (const para of paragraphs) {
    const trimmedPara = para.trim();
    if (!trimmedPara) continue;

    if (trimmedPara.length > maxChars) {
      pushCurrent();
      const sentences = trimmedPara.match(/[^.!?।]+[.!?।]*\s*/g) || [
        trimmedPara,
      ];

      for (const sentence of sentences) {
        if (sentence.length > maxChars) {
          pushCurrent();
          for (let i = 0; i < sentence.length; i += maxChars) {
            chunks.push(sentence.slice(i, i + maxChars).trim());
          }
        } else if ((current + " " + sentence).trim().length > maxChars) {
          pushCurrent();
          current = sentence;
        } else {
          current = current ? `${current} ${sentence}` : sentence;
        }
      }
      pushCurrent();
    } else if ((current + "\n" + trimmedPara).trim().length > maxChars) {
      pushCurrent();
      current = trimmedPara;
    } else {
      current = current ? `${current}\n${trimmedPara}` : trimmedPara;
    }
  }

  pushCurrent();
  return chunks;
}