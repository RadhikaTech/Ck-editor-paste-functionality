import React, { useEffect } from "react";
declare global {
  interface Window {
    CKEDITOR: any;
  }
}
const App: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.ckeditor.com/4.22.0/standard/ckeditor.js";
    script.async = true;
    
    script.onload = () => {
      if (!window.CKEDITOR) return;
      window.CKEDITOR.replace("editor1", {
        allowedContent: true,
        extraAllowedContent: "h1 h2 h3 h4 h5 h6 span div(*){*}[*]",
      });

      window.CKEDITOR.on("instanceReady", (evt: any) => {
        const editorInstance = evt.editor;

        const htmlPasteCommand = {
          exec: async (editorInst: any) => {
            try {
              const items = await navigator.clipboard.read();
              let pasted = false;
              for (const item of items) {
                if (item.types.includes("text/html")) {
                  const blob = await item.getType("text/html");
                  const html = await blob.text();
                  editorInst.insertHtml(html); 
                  pasted = true;
                  break;
                }
              }
              if (!pasted) {
                const text = await navigator.clipboard.readText();
                editorInst.insertText(text);
              }
            } catch (err) {
              alert(
                "Failed to access clipboard. Use Ctrl+V / Cmd+V. " + err
              );
            }
          },
        };
        const plainTextPasteCommand = {
          exec: async (editorInst: any) => {
            try {
              const text = await navigator.clipboard.readText();
              editorInst.insertText(text); 
            } catch (err) {
              alert(
                "Failed to access clipboard (plain). Use Ctrl+V / Cmd+V. " + err
              );
            }
          },
        };
        editorInstance.addCommand("paste", htmlPasteCommand);
        editorInstance.addCommand("pastefromword", htmlPasteCommand);
        editorInstance.addCommand("pastetext", plainTextPasteCommand);
      });
    };
    document.body.appendChild(script);

    return () => {
      if (window.CKEDITOR) {
        const instance = window.CKEDITOR.instances["editor1"];
        if (instance) instance.destroy(true);
      }
      document.body.removeChild(script);
    };

  }, []);

  return (
    <div>
      <h2>CKEditor 4 Direct Paste (TypeScript)</h2>
      <textarea id="editor1" />
    </div>
  );
};
export default App;






