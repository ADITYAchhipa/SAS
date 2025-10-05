// src/components/CodeEditor.jsx
import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";

import { CODING_QUESTIONS, LANGUAGES } from "../constants";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable";
import { ScrollArea, ScrollBar } from "./ScrollArea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";
import { Card, CardContent, CardHeader, CardTitle } from "./Card1";

import { FileText, Code as CodeIcon, Lightbulb, AlertCircle } from "lucide-react";

function CodeEditor() {
  // viewMode: 'editor' | 'description'
  const [viewMode, setViewMode] = useState("editor");

  const [selectedQuestion, setSelectedQuestion] = useState(CODING_QUESTIONS[0]);
  const [language, setLanguage] = useState(LANGUAGES[0].id);
  const [code, setCode] = useState(selectedQuestion.starterCode[language]);

  // sync code when question or language changes
  useEffect(() => {
    setCode(selectedQuestion.starterCode[language]);
  }, [selectedQuestion, language]);

  const handleQuestionChange = (questionId) => {
    const question = CODING_QUESTIONS.find((q) => q.id === questionId);
    if (!question) return;
    setSelectedQuestion(question);
    // code updated by useEffect
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    // code updated by useEffect
  };

  // background used to match Monaco's dark look
  const outerBg = "bg-[#111218] text-white"; // tweak hex if you prefer slightly different dark

  // card override when description is active so cards blend with editor background
  const cardOverlayClass = viewMode === "description" ? "bg-transparent border-transparent shadow-none" : "";

  return (
    <div className={` mt-25 flex flex-col h-screen w-full ${outerBg}`}>
      {/* Top tab: Description / Editor */}
      <div className="flex items-center justify-between p-3 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("description")}
            className={`flex items-center gap-2 px-3 py-1 rounded-md text-sm ${
              viewMode === "description"
                ? "bg-white/10 font-semibold"
                : "hover:bg-white/5"
            }`}
            aria-pressed={viewMode === "description"}
          >
            <FileText className="w-4 h-4" />
            Description
          </button>

          <button
            onClick={() => setViewMode("editor")}
            className={`flex items-center gap-2 px-3 py-1 rounded-md text-sm ${
              viewMode === "editor"
                ? "bg-white/10 font-semibold"
                : "hover:bg-white/5"
            }`}
            aria-pressed={viewMode === "editor"}
          >
            <CodeIcon className="w-4 h-4" />
            Editor
          </button>
        </div>

        {/* Keep the language & question selects on the right (same behavior) */}
        <div className="flex items-center gap-3">
          <Select value={selectedQuestion.id} onValueChange={handleQuestionChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select question" />
            </SelectTrigger>
            <SelectContent>
              {CODING_QUESTIONS.map((q) => (
                <SelectItem key={q.id} value={q.id}>
                  {q.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue>
                <div className="flex items-center gap-2">
                  <img src={`/${language}.png`} alt={language} className="w-5 h-5 object-contain" />
                  {LANGUAGES.find((l) => l.id === language)?.name}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.id} value={lang.id}>
                  <div className="flex items-center gap-2">
                    <img src={`/${lang.id}.png`} alt={lang.name} className="w-5 h-5 object-contain" />
                    {lang.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main area: description panel is always present; editor panel is conditional */}
      <ResizablePanelGroup direction="vertical" className="flex-1">
        {/* DESCRIPTION / PROBLEM PANEL */}
        <ResizablePanel>
          {/* We set the same outer background here and make Cards transparent when in description view */}
          <ScrollArea className="h-full">
            <div className="p-6 max-w-4xl mx-auto space-y-6">
              {/* HEADER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-white">{selectedQuestion.title}</h2>
                  </div>
                  <p className="text-sm text-gray-300">
                    Choose your language and solve the problem
                  </p>
                </div>
                {/* language & question selects are duplicated in top bar; keep this area minimal */}
                <div className="hidden sm:flex items-center gap-3" />
              </div>

              {/* Problem Description - card made transparent when description active */}
              <Card className={cardOverlayClass}>
                <CardHeader className="flex flex-row items-center gap-2">
                  <FileText className="h-5 w-5 text-white/80" />
                  <CardTitle>Problem Description</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-gray-200">
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-line">{selectedQuestion.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Examples */}
              <Card className={cardOverlayClass}>
                <CardHeader className="flex flex-row items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-400" />
                  <CardTitle>Examples</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-full w-full rounded-md border border-gray-700">
                    <div className="p-4 space-y-4">
                      {selectedQuestion.examples.map((example, index) => (
                        <div key={index} className="space-y-2">
                          <p className="font-medium text-sm">Example {index + 1}:</p>
                          <ScrollArea className="h-full w-full rounded-md">
                            <pre className="bg-white/4 p-3 rounded-lg text-sm font-mono text-white">
                              <div>Input: {example.input}</div>
                              <div>Output: {example.output}</div>
                              {example.explanation && (
                                <div className="pt-2 text-gray-300">Explanation: {example.explanation}</div>
                              )}
                            </pre>
                            <ScrollBar orientation="horizontal" />
                          </ScrollArea>
                        </div>
                      ))}
                    </div>
                    <ScrollBar />
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Constraints */}
              {selectedQuestion.constraints && (
                <Card className={cardOverlayClass}>
                  <CardHeader className="flex flex-row items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-blue-400" />
                    <CardTitle>Constraints</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-300 marker:text-gray-400">
                      {selectedQuestion.constraints.map((constraint, index) => (
                        <li key={index}>{constraint}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
            <ScrollBar />
          </ScrollArea>
        </ResizablePanel>

        {/* Show handle only when both panels visible */}
        {viewMode === "editor" && <ResizableHandle withHandle />}

        {/* CODE EDITOR (only rendered when editor tab active) */}
        {viewMode === "editor" && (
          <ResizablePanel defaultSize={60} maxSize={100}>
            <div className="h-full relative">
              <Editor
                height={"100%"}
                defaultLanguage={language}
                language={language}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 16,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                  wordWrap: "on",
                  wrappingIndent: "indent",
                }}
              />
            </div>
          </ResizablePanel>
        )}
      </ResizablePanelGroup>
    </div>
  );
}

export default CodeEditor;
