import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  subLabel?: string;
  group?: string;
  icon?: React.ReactNode;
}

export interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  icon?: React.ReactNode;
  variant?: 'dark-cyan' | 'dark-amber' | 'light' | 'register';
  searchable?: boolean;
  searchPlaceholder?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  groupByGroup?: boolean;
  align?: 'left' | 'right';
  disabled?: boolean;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Pilih Opsi...',
  icon,
  variant = 'dark-cyan',
  searchable = true,
  searchPlaceholder = 'Cari...',
  className = '',
  triggerClassName = '',
  menuClassName = '',
  groupByGroup = false,
  align = 'left',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Selected option details
  const selectedOption = useMemo(() => {
    return options.find((opt) => opt.value === value);
  }, [options, value]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Focus search input on open
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, searchable]);

  // Filtered options based on search query
  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) return options;
    const q = searchQuery.toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.subLabel && opt.subLabel.toLowerCase().includes(q)) ||
        (opt.group && opt.group.toLowerCase().includes(q))
    );
  }, [options, searchQuery]);

  // Grouped options if groupByGroup is enabled
  const groupedOptions = useMemo(() => {
    if (!groupByGroup) return null;
    const groups: Record<string, DropdownOption[]> = {};
    filteredOptions.forEach((opt) => {
      const g = opt.group || 'Lainnya';
      if (!groups[g]) groups[g] = [];
      groups[g].push(opt);
    });
    return groups;
  }, [filteredOptions, groupByGroup]);

  // Variant styling classes
  const styles = useMemo(() => {
    switch (variant) {
      case 'dark-amber':
        return {
          trigger:
            'bg-[#0A1322] hover:bg-[#112038] text-white border-amber-400/30 hover:border-amber-400/60 shadow-xl',
          menu:
            'bg-[#0A1322] border-amber-400/50 text-stone-100 shadow-[0_25px_60px_rgba(0,0,0,0.95)]',
          searchBg:
            'bg-[#050C18] border-amber-400/25 text-white placeholder-slate-500 focus:border-amber-400',
          searchIcon: 'text-amber-400',
          groupHeader:
            'bg-[#050C18] text-amber-300 border-amber-400/20 font-bold',
          itemHover: 'hover:bg-amber-400/15 hover:text-white',
          itemActive:
            'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold shadow-md',
          subLabelBadge:
            'bg-amber-950/70 text-amber-300 border-amber-400/30',
          activeSubLabelBadge:
            'bg-stone-900/40 text-stone-950 border-stone-900/20',
          emptyText: 'text-slate-400',
        };
      case 'register':
        return {
          trigger:
            'bg-kertas hover:border-nila text-tinta border-garis-2',
          menu:
            'bg-kertas border-garis-2 text-tinta shadow-[0_20px_50px_rgba(26,26,23,0.18)]',
          searchBg:
            'bg-mori border-garis text-tinta placeholder-abu focus:border-nila',
          searchIcon: 'text-abu',
          groupHeader:
            'bg-mori text-tinta-2 border-garis font-semibold',
          itemHover: 'hover:bg-mori text-tinta',
          itemActive: 'bg-nila text-mori font-semibold',
          activeSubLabelBadge: 'bg-mori text-tinta border-garis',
          emptyText: 'text-abu',
        };
      case 'light':
        return {
          trigger:
            'bg-white hover:bg-stone-50 text-stone-900 border-stone-200 hover:border-stone-400 shadow-sm',
          menu:
            'bg-white border-stone-300 text-stone-900 shadow-[0_25px_60px_rgba(0,0,0,0.18)]',
          searchBg:
            'bg-stone-50 border-stone-200 text-stone-900 placeholder-stone-400 focus:border-stone-500',
          searchIcon: 'text-stone-500',
          groupHeader:
            'bg-stone-100 text-stone-800 border-stone-200 font-bold',
          itemHover: 'hover:bg-stone-100 text-stone-900',
          itemActive:
            'bg-amber-500 text-stone-950 font-bold shadow-md',
          subLabelBadge:
            'bg-stone-100 text-stone-600 border-stone-200',
          activeSubLabelBadge:
            'bg-stone-900/20 text-stone-950 border-stone-900/20',
          emptyText: 'text-stone-400',
        };
      case 'dark-cyan':
      default:
        return {
          trigger:
            'bg-[#0A1E38] hover:bg-[#0E284A] text-stone-100 border-cyan-400/30 hover:border-cyan-400/60 shadow-2xl',
          menu:
            'bg-[#061426] border-cyan-400/40 text-stone-100 shadow-[0_25px_60px_rgba(0,0,0,0.95)]',
          searchBg:
            'bg-[#030B16] border-cyan-400/25 text-white placeholder-slate-500 focus:border-cyan-400',
          searchIcon: 'text-cyan-400',
          groupHeader:
            'bg-[#030B16] text-cyan-300 border-cyan-400/20 font-bold',
          itemHover: 'hover:bg-cyan-500/15 hover:text-white',
          itemActive:
            'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold shadow-md',
          subLabelBadge:
            'bg-cyan-950/70 text-cyan-300 border-cyan-400/30',
          activeSubLabelBadge:
            'bg-stone-900/40 text-stone-950 border-stone-900/20',
          emptyText: 'text-slate-400',
        };
    }
  }, [variant]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 px-3.5 ${variant === 'register' ? 'rounded-md' : 'rounded-2xl'} border flex items-center justify-between gap-2.5 transition-colors duration-200 cursor-pointer select-none ${
          styles.trigger
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${triggerClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {icon && <span className="shrink-0">{icon}</span>}
          <div className="flex items-center gap-1.5 truncate text-left">
            <span className="text-xs font-sans font-semibold truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            {selectedOption?.subLabel && (
              <span className="text-[10px] font-mono opacity-70 hidden sm:inline truncate">
                ({selectedOption.subLabel})
              </span>
            )}
          </div>
        </div>

        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 opacity-80 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <div
          className={`absolute top-full mt-2 z-[9999] ${variant === 'register' ? 'rounded-lg' : 'rounded-2xl'} border overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${
            menuClassName ? menuClassName : 'w-72 sm:w-80 min-w-[260px]'
          } max-w-[92vw] ${styles.menu}`}
          style={{
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.08)'
          }}
        >
          {/* Search Box */}
          {searchable && (
            <div className="p-2.5 border-b border-white/10 shrink-0">
              <div className="relative flex items-center">
                <Search className={`w-3.5 h-3.5 absolute left-3 pointer-events-none ${styles.searchIcon}`} />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={`w-full h-8 pl-8 pr-7 text-xs rounded-xl border focus:outline-none transition-colors ${styles.searchBg}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto overflow-x-hidden max-h-72 p-1.5 space-y-0.5 custom-scrollbar">
            {filteredOptions.length === 0 ? (
              <div className={`p-4 text-center text-xs ${styles.emptyText}`}>
                Tidak ada opsi yang sesuai.
              </div>
            ) : groupByGroup && groupedOptions ? (
              Object.entries(groupedOptions).map(([groupName, groupOpts]) => (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div
                    className={`px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase rounded-lg mb-1 flex items-center justify-between border ${styles.groupHeader}`}
                  >
                    <span>{groupName}</span>
                    <span className="opacity-70 font-normal">({groupOpts.length})</span>
                  </div>
                  <div className="space-y-0.5 pl-0.5">
                    {groupOpts.map((opt) => {
                      const isSelected = opt.value === value;
                      // Only show subLabel if it provides unique information (not identical to group header)
                      const showSubLabel = opt.subLabel && opt.subLabel.toLowerCase() !== groupName.toLowerCase();
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelect(opt.value)}
                          className={`w-full h-9 px-2.5 rounded-xl text-left text-xs font-sans transition-all flex items-center justify-between gap-2 cursor-pointer ${
                            isSelected ? styles.itemActive : styles.itemHover
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                            <span className="truncate font-medium">{opt.label}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {showSubLabel && (
                              <span
                                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${
                                  isSelected
                                    ? styles.activeSubLabelBadge
                                    : styles.subLabelBadge
                                }`}
                              >
                                {opt.subLabel}
                              </span>
                            )}
                            {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt.value)}
                    className={`w-full h-9 px-2.5 rounded-xl text-left text-xs font-sans transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected ? styles.itemActive : styles.itemHover
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                      <span className="truncate font-medium">{opt.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {opt.subLabel && (
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${
                            isSelected
                              ? styles.activeSubLabelBadge
                              : styles.subLabelBadge
                          }`}
                        >
                          {opt.subLabel}
                        </span>
                      )}
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
