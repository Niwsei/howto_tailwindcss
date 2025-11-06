export interface ClassExample {
  className: string;
  description?: string;
  value?: string;
}

export interface CssProperty {
  title: string;
  description: string;
  cssProperty: string;
  examples: ClassExample[];
}

export interface Category {
  name: string;
  properties: CssProperty[];
  subCategories?: Category[];
}

export const tailwindData: Category[] = [
  {
    name: "Layout",
    properties: [
      {
        title: "Display",
        description:
          "Utilities for controlling the display box type of an element.",
        cssProperty: "display",
        examples: [
          { className: "block", description: "display: block;" },
          { className: "inline-block", description: "display: inline-block;" },
          { className: "inline", description: "display: inline;" },
          { className: "flex", description: "display: flex;" },
          { className: "grid", description: "display: grid;" },
          { className: "hidden", description: "display: none;" },
        ],
      },
      {
        title: "Visibility",
        description: "Utilities for controlling the visibility of an element.",
        cssProperty: "visibility",
        examples: [
          { className: "visible", description: "visibility: visible;" },
          { className: "invisible", description: "visibility: hidden;" },
        ],
      },
    ],
  },
  {
    name: "Flexbox & Grid",
    properties: [],
    subCategories: [
      {
        name: "Flexbox",
        properties: [
          {
            title: "Flex Direction",
            description:
              "Utilities for controlling the direction of flex items.",
            cssProperty: "flex-direction",
            examples: [
              { className: "flex-row", description: "flex-direction: row;" },
              {
                className: "flex-row-reverse",
                description: "flex-direction: row-reverse;",
              },
              {
                className: "flex-col",
                description: "flex-direction: column;",
              },
              {
                className: "flex-col-reverse",
                description: "flex-direction: column-reverse;",
              },
            ],
          },
          {
            title: "Justify Content",
            description:
              "Utilities for controlling how flex and grid items are positioned along a container's main axis.",
            cssProperty: "justify-content",
            examples: [
              {
                className: "justify-start",
                description: "justify-content: flex-start;",
              },
              {
                className: "justify-center",
                description: "justify-content: center;",
              },
              {
                className: "justify-end",
                description: "justify-content: flex-end;",
              },
              {
                className: "justify-between",
                description: "justify-content: space-between;",
              },
              {
                className: "justify-around",
                description: "justify-content: space-around;",
              },
              {
                className: "justify-evenly",
                description: "justify-content: space-evenly;",
              },
            ],
          },
        ],
      },
      {
        name: "Grid",
        properties: [
          {
            title: "Grid Template Columns",
            description: "Utilities for specifying the number of columns in a grid.",
            cssProperty: "grid-template-columns",
            examples: [
              { className: "grid-cols-1", description: "grid-template-columns: repeat(1, minmax(0, 1fr));" },
              { className: "grid-cols-2", description: "grid-template-columns: repeat(2, minmax(0, 1fr));" },
              { className: "grid-cols-3", description: "grid-template-columns: repeat(3, minmax(0, 1fr));" },
              { className: "grid-cols-none", description: "grid-template-columns: none;" },
            ],
          },
        ],
      }
    ],
  },
  {
    name: "Spacing",
    properties: [
        {
            title: "Padding",
            description: "Utilities for controlling an element's padding.",
            cssProperty: "padding",
            examples: [
                { className: "p-0", description: "padding: 0px;" },
                { className: "p-2", description: "padding: 0.5rem;" },
                { className: "p-4", description: "padding: 1rem;" },
                { className: "p-8", description: "padding: 2rem;" },
            ],
        },
        {
            title: "Margin",
            description: "Utilities for controlling an element's margin.",
            cssProperty: "margin",
            examples: [
                { className: "m-0", description: "margin: 0px;" },
                { className: "m-2", description: "margin: 0.5rem;" },
                { className: "m-4", description: "margin: 1rem;" },
                { className: "m-8", description: "margin: 2rem;" },
            ],
        },
    ],
  },
  {
    name: "Sizing",
    properties: [
        {
            title: "Width",
            description: "Utilities for setting the width of an element.",
            cssProperty: "width",
            examples: [
                { className: "w-full", description: "width: 100%;" },
                { className: "w-1/2", description: "width: 50%;" },
                { className: "w-1/4", description: "width: 25%;" },
                { className: "w-auto", description: "width: auto;" },
            ],
        },
        {
            title: "Height",
            description: "Utilities for setting the height of an element.",
            cssProperty: "height",
            examples: [
                { className: "h-full", description: "height: 100%;" },
                { className: "h-screen", description: "height: 100vh;" },
                { className: "h-auto", description: "height: auto;" },
            ],
        },
    ],
  },
  {
    name: "Backgrounds",
    properties: [
      {
        title: "Background Color",
        description:
          "Utilities for controlling an element's background color.",
        cssProperty: "background-color",
        examples: [
          { className: "bg-transparent", value: "transparent" },
          { className: "bg-black", value: "#000" },
          { className: "bg-white", value: "#fff" },
          { className: "bg-slate-500", value: "#64748b" },
          { className: "bg-red-50", value: "#fef2f2" },
          { className: "bg-red-500", value: "#ef4444" },
          { className: "bg-red-900", value: "#7f1d1d" },
          { className: "bg-blue-50", value: "#eff6ff" },
          { className: "bg-blue-500", value: "#3b82f6" },
          { className: "bg-blue-900", value: "#1e3a8a" },
        ],
      },
    ],
  },
  {
    name: "Effects",
    properties: [
      {
        title: "Box Shadow",
        cssProperty: "box-shadow",
        description: "Utilities for adding box shadows to elements.",
        examples: [
          { className: "shadow-sm", description: "box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);" },
          { className: "shadow", description: "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);" },
          { className: "shadow-md", description: "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);" },
          { className: "shadow-lg", description: "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);" },
          { className: "shadow-xl", description: "box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);" },
          { className: "shadow-2xl", description: "box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);" },
          { className: "shadow-inner", description: "box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);" },
          { className: "shadow-none", description: "box-shadow: none;" },
        ],
      },
    ],
  },
  {
    name: "Interactivity",
    properties: [
      {
        title: "Hover",
        cssProperty: "transform",
        description: "Apply styles on hover.",
        examples: [
            { className: "hover:scale-110", description: "transform: scale(1.1);" },
        ],
    },
    {
        title: "Focus",
        cssProperty: "box-shadow",
        description: "Apply styles on focus.",
        examples: [
            { className: "focus:ring-2", description: "box-shadow: 0 0 0 2px #3b82f6;" },
        ],
    },
    ],
  },
  {
    name: "Responsive Design",
    properties: [
        {
            title: "Breakpoints",
            cssProperty: "display",
            description: "Apply styles at different breakpoints.",
            examples: [
                { className: "block md:hidden", description: "display: block; @media (min-width: 768px) { display: none; }" },
            ],
        },
    ],
  },
];
