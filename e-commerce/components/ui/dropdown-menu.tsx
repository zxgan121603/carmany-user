"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          // Force rounded corners and modern styling
          "!rounded-3xl !border-0 !shadow-2xl !p-2",
          // Base styles with liquid glass effect
          "backdrop-blur-2xl bg-white/10 dark:bg-black/20 shadow-black/10 dark:shadow-white/5",
          // Border with glass effect
          "ring-1 ring-white/20 dark:ring-white/10",
          // Animated entrance/exit
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[state=closed]:duration-200 data-[state=open]:duration-300",
          "data-[state=open]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:ease-[cubic-bezier(0.4,0,1,1)]",
          // Slide animations
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          // Size and positioning
          "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[12rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden",
          // Text color
          "text-foreground",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        // Force rounded corners and modern styling - using !important
        "!rounded-2xl !transition-all !duration-200 !ease-out",
        // Base styles with modern design
        "relative flex cursor-default items-center gap-3 px-4 py-3 text-sm outline-none select-none",
        // Hover and focus states with liquid glass effect
        "hover:!bg-white/10 dark:hover:!bg-white/5 focus:!bg-white/10 dark:focus:!bg-white/5",
        "hover:backdrop-blur-sm focus:backdrop-blur-sm",
        "hover:!scale-[1.02] focus:!scale-[1.02]",
        "hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-white/5",
        // Smooth text color transitions
        "!text-foreground/80 hover:!text-foreground focus:!text-foreground",
        // Destructive variant
        "data-[variant=destructive]:!text-red-500 data-[variant=destructive]:hover:!bg-red-500/10 data-[variant=destructive]:focus:!bg-red-500/10",
        "data-[variant=destructive]:hover:!text-red-600 data-[variant=destructive]:focus:!text-red-600",
        "dark:data-[variant=destructive]:hover:!bg-red-500/20 dark:data-[variant=destructive]:focus:!bg-red-500/20",
        // Disabled states
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        // Inset support
        "data-[inset]:pl-10",
        // Icon styles
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "[&_svg:not([class*='text-'])]:text-current [&_svg]:transition-colors [&_svg]:duration-200",
        "data-[variant=destructive]:*:[svg]:!text-red-500",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "relative flex cursor-default items-center gap-3 rounded-2xl py-3 pr-4 pl-10 text-sm outline-none select-none transition-all duration-200",
        "hover:bg-white/10 dark:hover:bg-white/5 focus:bg-white/10 dark:focus:bg-white/5",
        "hover:backdrop-blur-xl focus:backdrop-blur-xl",
        "hover:scale-[1.02] focus:scale-[1.02]",
        "text-foreground/80 hover:text-foreground focus:text-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <div className="relative">
            <CheckIcon className="size-4 text-blue-500 animate-in zoom-in-50 duration-200" />
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-sm opacity-50"></div>
          </div>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "relative flex cursor-default items-center gap-3 rounded-2xl py-3 pr-4 pl-10 text-sm outline-none select-none transition-all duration-200",
        "hover:bg-white/10 dark:hover:bg-white/5 focus:bg-white/10 dark:focus:bg-white/5",
        "hover:backdrop-blur-xl focus:backdrop-blur-xl",
        "hover:scale-[1.02] focus:scale-[1.02]",
        "text-foreground/80 hover:text-foreground focus:text-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <div className="relative">
            <CircleIcon className="size-2 fill-blue-500 text-blue-500 animate-in zoom-in-50 duration-200" />
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-sm opacity-50"></div>
          </div>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-4 py-2 text-xs font-semibold tracking-wider uppercase opacity-60",
        "data-[inset]:pl-10",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(
        "relative -mx-1 my-2 h-px overflow-hidden rounded-full",
        "bg-gradient-to-r from-transparent via-white/20 to-transparent",
        "dark:bg-gradient-to-r dark:from-transparent dark:via-white/10 dark:to-transparent",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest opacity-50",
        "bg-white/5 dark:bg-white/10 px-2 py-1 rounded-lg",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-3 rounded-2xl px-4 py-3 text-sm outline-none select-none transition-all duration-200",
        "hover:bg-white/10 dark:hover:bg-white/5 focus:bg-white/10 dark:focus:bg-white/5",
        "data-[state=open]:bg-white/10 dark:data-[state=open]:bg-white/5",
        "hover:backdrop-blur-xl focus:backdrop-blur-xl",
        "hover:scale-[1.02] focus:scale-[1.02]",
        "text-foreground/80 hover:text-foreground focus:text-foreground data-[state=open]:text-foreground",
        "data-[inset]:pl-10",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]:rotate-90" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        // Base styles with liquid glass effect
        "relative backdrop-blur-2xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl shadow-black/10 dark:shadow-white/5",
        // Glassmorphism overlay
        "before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-br before:from-white/20 before:via-white/5 before:to-transparent before:pointer-events-none dark:before:from-white/10 dark:before:via-white/5 dark:before:to-transparent",
        // Animated entrance/exit
        "data-[state=open]:animate-in data-[state=closed]:animate-out",
        "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        "data-[state=closed]:duration-200 data-[state=open]:duration-300",
        // Slide animations
        "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        // Size and positioning
        "z-50 min-w-[12rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden p-2",
        // Text color
        "text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}