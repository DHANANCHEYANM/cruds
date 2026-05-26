// components/ui/tooltip.tsx

"use client"

import * as React from "react"

import * as TooltipPrimitive
from "@radix-ui/react-tooltip"


// =========================
// TOOLTIP PROVIDER
// =========================

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<
  typeof TooltipPrimitive.Provider
>) {
  return (
    <TooltipPrimitive.Provider
      delayDuration={delayDuration}
      {...props}
    />
  )
}


// =========================
// TOOLTIP ROOT
// =========================

function Tooltip({
  children,
  ...props
}: React.ComponentProps<
  typeof TooltipPrimitive.Root
>) {
  return (
    <TooltipProvider>

      <TooltipPrimitive.Root
        {...props}
      >
        {children}
      </TooltipPrimitive.Root>

    </TooltipProvider>
  )
}


// =========================
// TOOLTIP TRIGGER
// =========================

function TooltipTrigger({
  ...props
}: React.ComponentProps<
  typeof TooltipPrimitive.Trigger
>) {
  return (
    <TooltipPrimitive.Trigger
      {...props}
    />
  )
}


// =========================
// TOOLTIP CONTENT
// =========================

function TooltipContent({
  className = "",
  sideOffset = 4,
  children,
  ...props
}: React.ComponentProps<
  typeof TooltipPrimitive.Content
>) {
  return (

    <TooltipPrimitive.Portal>

      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={`
          z-50
          rounded-md
          bg-black
          px-3
          py-1.5
          text-sm
          text-white
          shadow-md
          border
          border-gray-700
          ${className}
        `}
        {...props}
      >

        {children}

        <TooltipPrimitive.Arrow
          className="
            fill-black
          "
        />

      </TooltipPrimitive.Content>

    </TooltipPrimitive.Portal>
  )
}


// =========================
// EXPORTS
// =========================

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
}