import React, { useState } from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

export default function App() {
  const [docs, setDocs] = useState<{ uri: string }[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const filesArray = Array.from(e.target.files).map((file) => {
      const blobUrl = URL.createObjectURL(file);
      return { uri: blobUrl };
    });

    setDocs(filesArray);
  };

  return (
    <div className="w-full h-screen flex flex-col gap-4 p-4">
      <input
        type="file"
        multiple
        onChange={handleFileChange}
        className="border p-2"
      />

      {docs.length > 0 && (
        <div className="flex-1 border rounded overflow-hidden">
          <DocViewer
            documents={docs}
            pluginRenderers={DocViewerRenderers}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      )}
    </div>
  );
}