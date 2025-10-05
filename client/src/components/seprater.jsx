import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "./lightswind/resizable";
import AboutUs from "./temp/AboutUs";
import CodeEditor from "./CodeEditor";
export function Seprater() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <CodeEditor />
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
            <AboutUs />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}