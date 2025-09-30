import React, { useEffect } from "react";

declare global {
  interface Window {
    CKEDITOR: any;
  }
}

const App: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.ckeditor.com/4.22.0/standard-all/ckeditor.js";
    script.async = true;

    script.onload = () => {
      if (!window.CKEDITOR) return;

      window.CKEDITOR.replace("editor1", {
        allowedContent: true,
        extraAllowedContent: "*(*);*{*}[*]", 
        forcePasteAsPlainText: false,
        pasteFromWordRemoveFontStyles: false,
        pasteFromWordRemoveStyles: false,
        pasteFilter: null, 
        removePlugins: "", 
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
                editorInst.insertHtml(text);
              }
            } catch (err) {
              alert(
                "Clipboard access failed. Use Ctrl+V / Cmd+V. " + err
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
                "Clipboard access failed (plain). Use Ctrl+V / Cmd+V. " + err
              );
            }
          },
        };

        editorInstance.addCommand("paste", htmlPasteCommand);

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
      <h2>CKEditor 4 Paste Fix (Preserve Word Styles)</h2>
      <textarea id="editor1" />
    </div>
  );
};

export default App;
