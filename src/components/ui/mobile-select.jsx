import React, { useState, useEffect } from 'react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

export function MobileAwareSelect({
  value,
  onValueChange,
  children,
  placeholder = 'Select an option...',
  triggerClassName = '',
  disabled = false,
  isMobile = typeof window !== 'undefined' && window.innerWidth < 768
}) {
  const [open, setOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState(placeholder);

  useEffect(() => {
    // Extract label from children to show selected value
    if (value && children) {
      const options = React.Children.toArray(children).find(
        child => child.type?.name === 'SelectItem' || (child.props?.value === value)
      );
      if (options) {
        setSelectedLabel(options.props?.children || placeholder);
      }
    } else if (!value) {
      setSelectedLabel(placeholder);
    }
  }, [value, children, placeholder]);

  if (!isMobile) {
    return null;
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button
          disabled={disabled}
          variant="outline"
          className={cn(
            'w-full justify-between border-2 border-black bg-white hover:bg-gray-50',
            triggerClassName
          )}
        >
          <span className="text-left truncate">{selectedLabel}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="border-4 border-black">
        <DrawerHeader className="border-b-4 border-black">
          <DrawerTitle>Choose an option</DrawerTitle>
        </DrawerHeader>
        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
          {Array.isArray(children) ? children.map((child, idx) => (
            <button
              key={idx}
              onClick={() => {
                onValueChange(child.props?.value || child.props?.['data-value']);
                setSelectedLabel(child.props?.children);
                setOpen(false);
              }}
              className={cn(
                'w-full p-4 text-left border-2 border-black rounded font-medium transition-colors',
                value === (child.props?.value || child.props?.['data-value'])
                  ? 'bg-[#5B21B6] text-white'
                  : 'bg-white hover:bg-sky-100'
              )}
            >
              {child.props?.children || child}
            </button>
          ))
          : null}
        </div>
      </DrawerContent>
    </Drawer>
  );
}