"use client";

import { CssProperty } from "@/lib/tailwind-data";
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Resizable } from "re-resizable";
import { cn } from "@/lib/utils";

interface DemoComponentProps {
  property: CssProperty;
}

const DemoComponent: React.FC<DemoComponentProps> = ({ property }) => {
  const [activeClass, setActiveClass] = useState(property.examples[0].className);
  const [cssOutput, setCssOutput] = useState("");
  const demoElementRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);

  useEffect(() => {
    if (demoElementRef.current) {
      const style = window.getComputedStyle(demoElementRef.current);
      const cssText = `${property.cssProperty}: ${style.getPropertyValue(
        property.cssProperty
      )};`;
      setCssOutput(cssText);
    }
  }, [activeClass, property.cssProperty, width]);

  const renderInteractiveControls = () => {
    // Specific controls for justify-content
    if (property.title === "Justify Content") {
      return (
        <div className="flex flex-wrap gap-2">
          {property.examples.map((example) => (
            <Button
              key={example.className}
              onClick={() => setActiveClass(example.className)}
              variant={activeClass === example.className ? "default" : "outline"}
            >
              {example.className.replace("justify-", "")}
            </Button>
          ))}
        </div>
      );
    }

    // Specific controls for Background Color
    if (property.title === "Background Color") {
      return (
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {property.examples.map((example) => (
              <Tooltip key={example.className}>
                <TooltipTrigger asChild>
                  <div
                    className={`h-12 w-12 rounded-full cursor-pointer border-2 ${
                      activeClass === example.className ? "border-blue-500" : "border-transparent"
                    } ${example.className}`}
                    onClick={() => setActiveClass(example.className)}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{example.className}</p>
                  <p>{example.value}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      );
    }

    // Default buttons for other properties
    return (
      <div className="flex flex-wrap gap-2">
        {property.examples.map((example) => (
          <Button
            key={example.className}
            onClick={() => setActiveClass(example.className)}
            variant={activeClass === example.className ? "default" : "outline"}
          >
            {example.className}
          </Button>
        ))}
      </div>
    );
  };

  const renderDemoArea = () => {
    if (property.title === "Justify Content") {
      return (
        <div ref={demoElementRef} className={`flex ${activeClass} bg-gray-100 dark:bg-gray-800 rounded-md p-4 h-32`}>
          <div className="h-8 w-8 bg-blue-500 rounded-sm"></div>
          <div className="h-8 w-8 bg-blue-500 rounded-sm"></div>
          <div className="h-8 w-8 bg-blue-500 rounded-sm"></div>
        </div>
      );
    }

    if (property.title === "Background Color") {
       return <div ref={demoElementRef} className={`h-32 w-full rounded-md ${activeClass}`}></div>
    }

    if (property.title === "Hover") {
      return (
        <div className="flex items-center justify-center h-32">
          <div ref={demoElementRef} className={cn("h-20 w-20 bg-blue-500 rounded-md transition-transform", activeClass)}></div>
        </div>
      );
    }

    if (property.title === "Focus") {
      return (
        <div className="flex items-center justify-center h-32">
          <button ref={demoElementRef} className={cn("h-20 w-20 bg-blue-500 rounded-md", activeClass)}>Focus me</button>
        </div>
      );
    }

    if (property.title === "Breakpoints") {
      return (
        <Resizable
          className="relative border overflow-hidden"
          size={{ width, height: 200 }}
          onResizeStop={(e, direction, ref, d) => {
            setWidth(width + d.width);
          }}
        >
          <div className="absolute top-2 right-2 text-sm text-gray-500">{width}px</div>
          <div className="flex items-center justify-center h-full">
            <div ref={demoElementRef} className={cn("h-20 w-20 bg-blue-500 rounded-md", activeClass)}></div>
          </div>
        </Resizable>
      );
    }

    // Default demo area
    return <div ref={demoElementRef} className={`${activeClass} h-32 w-full rounded-md bg-blue-500`}></div>
  }

  return (
    <div className="mt-4 border rounded-lg">
      <div className="p-4">{renderDemoArea()}</div>
      <div className="p-4 border-t bg-gray-50/50 dark:bg-gray-900/50">
        <div className="mb-4">{renderInteractiveControls()}</div>
        <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-md text-sm font-mono">
          <p>
            <span className="text-gray-500">className="</span>
            {activeClass}
            <span className="text-gray-500">"</span>
          </p>
          <p className="mt-1 text-blue-600 dark:text-blue-400">{cssOutput}</p>
        </div>
      </div>
    </div>
  );
};

export default DemoComponent;
