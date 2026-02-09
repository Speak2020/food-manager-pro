import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

export function MobileSelect({ 
  value, 
  onValueChange, 
  children, 
  placeholder = "Select...",
  triggerClassName 
}) {
  const [open, setOpen] = React.useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Extract options from children
  const options = React.Children.toArray(children).filter(
    child => child.type?.displayName === 'SelectItem'
  );

  const selectedOption = options.find(opt => opt.props.value === value);
  const selectedLabel = selectedOption?.props.children || placeholder;

  if (!isMobile) {
    // Return regular Select for desktop
    return children;
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between border-2 border-black",
            triggerClassName
          )}
        >
          <span>{selectedLabel}</span>
          <svg
            className="w-4 h-4 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="border-t-4 border-black">
        <div className="p-4 pb-8">
          <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">
            {placeholder}
          </h3>
          <div className="space-y-2">
            {options.map((option) => {
              const isSelected = option.props.value === value;
              return (
                <button
                  key={option.props.value}
                  onClick={() => {
                    onValueChange(option.props.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between p-4 border-2 border-black transition-colors",
                    isSelected 
                      ? "bg-[#2E0854] text-white" 
                      : "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-600"
                  )}
                >
                  <span className="font-medium">{option.props.children}</span>
                  {isSelected && <Check className="w-5 h-5" />}
                </button>
              );
            })}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}