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
      window.CKEDITOR.replace("editor1");

      window.CKEDITOR.on("instanceReady", (evt: any) => {
        const editorInstance = evt.editor;

        editorInstance.addCommand("paste", {
          exec: (editorInst: any) => {
            navigator.clipboard
              .readText()
              .then((text) => editorInst.insertText(text))
              .catch((err) => {
                alert(
                  "Failed to access clipboard. Use Ctrl+V / Cmd+V. " + err
                );
              });
          },
        });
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






