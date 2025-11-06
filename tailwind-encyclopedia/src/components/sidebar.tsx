"use client";

import * as React from "react";
import Link from "next/link";
import { tailwindData } from "@/lib/tailwind-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./theme-toggle";

export function Sidebar() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredData = tailwindData
    .map((category) => {
      const filteredSubCategories =
        category.subCategories
          ?.map((subCategory) => {
            const filteredProperties = subCategory.properties.filter(
              (property) =>
                property.title
                  .toLowerCase()
                  .includes(searchQuery.toLowerCase()) ||
                property.examples.some((ex) =>
                  ex.className
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
                )
            );
            return { ...subCategory, properties: filteredProperties };
          })
          .filter(
            (subCategory) => subCategory.properties.length > 0
          ) ?? [];

      const filteredProperties = category.properties.filter(
        (property) =>
          property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.examples.some((ex) =>
            ex.className.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );

      return {
        ...category,
        properties: filteredProperties,
        subCategories: filteredSubCategories,
      };
    })
    .filter(
      (category) =>
        category.properties.length > 0 ||
        (category.subCategories && category.subCategories.length > 0)
    );

  const createSlug = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "-");

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-50 border-r dark:bg-gray-900 dark:border-gray-800 flex flex-col">
      <div className="p-4 border-b dark:border-gray-800">
        <h2 className="text-lg font-semibold">Tailwind CSS v4.1</h2>
        <Input
          placeholder="Search class..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="mt-2"
        />
      </div>
      <div className="overflow-y-auto flex-1">
        <Accordion type="multiple" className="w-full">
          {filteredData.map((category) => (
            <AccordionItem value={category.name} key={category.name}>
              <AccordionTrigger className="px-4 text-sm font-medium">
                {category.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-4">
                  {category.properties.map((prop) => (
                    <Link
                      href={`/${createSlug(category.name)}#${createSlug(
                        prop.title
                      )}`}
                      key={prop.title}
                      className="block py-1.5 px-2 text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white rounded-md"
                    >
                      {prop.title}
                    </Link>
                  ))}
                  {category.subCategories?.map((subCategory) => (
                    <Accordion
                      type="multiple"
                      className="w-full"
                      key={subCategory.name}
                    >
                      <AccordionItem
                        value={subCategory.name}
                        className="border-b-0"
                      >
                        <AccordionTrigger className="px-2 text-sm">
                          {subCategory.name}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pl-4">
                            {subCategory.properties.map((prop) => (
                              <Link
                                href={`/${createSlug(
                                  subCategory.name
                                )}#${createSlug(prop.title)}`}
                                key={prop.title}
                                className="block py-1.5 px-2 text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white rounded-md"
                              >
                                {prop.title}
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div className="p-4 border-t dark:border-gray-800">
        <ThemeToggle />
      </div>
    </aside>
  );
}
