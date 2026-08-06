'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/utils/cn';

interface SearchInputProps extends Omit<React.ComponentProps<'input'>, 'type'> {
  /** Clears the field. When provided, a clear control appears while there is a value. */
  onClear?: () => void;
  type?: 'search' | 'text';
}

function SearchInput({
  className,
  onClear,
  onChange,
  value,
  defaultValue,
  type = 'search',
  ...props
}: SearchInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isControlled = value !== undefined;
  const [uncontrolledHasValue, setUncontrolledHasValue] = React.useState(
    () => String(defaultValue ?? '').length > 0,
  );

  const hasValue = isControlled ? String(value).length > 0 : uncontrolledHasValue;
  const showClear = Boolean(onClear) && hasValue;

  return (
    <div data-slot="search-input" className="relative w-full">
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        ref={inputRef}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => {
          if (!isControlled) {
            setUncontrolledHasValue(event.currentTarget.value.length > 0);
          }
          onChange?.(event);
        }}
        className={cn(
          'pl-9',
          // Prefer the accessible clear control over the browser's native one.
          '[&::-webkit-search-cancel-button]:hidden',
          showClear && 'pr-9',
          className,
        )}
        {...props}
      />
      {showClear ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          onClick={() => {
            if (!isControlled && inputRef.current) {
              inputRef.current.value = '';
              setUncontrolledHasValue(false);
            }
            onClear?.();
          }}
          aria-label="Clear search"
        >
          <XIcon aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}

export { SearchInput };
export type { SearchInputProps };
