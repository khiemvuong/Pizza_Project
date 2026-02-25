'use client';

import { Minus, Plus } from 'lucide-react';
import React, { useState, useEffect } from 'react';

interface QuantityInputProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  min?: number;
  max?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function QuantityInput({
  quantity,
  onQuantityChange,
  min = 1,
  max = 99,
  className = '',
  size = 'md',
}: QuantityInputProps) {
  // Local state to handle typing freely before blur/change commits
  const [inputValue, setInputValue] = useState(quantity.toString());

  // Sync external quantity change (e.g. from props)
  useEffect(() => {
    setInputValue(quantity.toString());
  }, [quantity]);

  const handleDecrement = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Only allow digits or empty string
    if (val === '' || /^[0-9\b]+$/.test(val)) {
      setInputValue(val);
    }
  };

  const handleBlur = () => {
    let parsed = parseInt(inputValue, 10);
    if (isNaN(parsed) || parsed < min) {
      parsed = min;
    } else if (parsed > max) {
      parsed = max;
    }
    setInputValue(parsed.toString());
    onQuantityChange(parsed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
  };

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const iconClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const inputWidth = {
    sm: 'w-6',
    md: 'w-8',
    lg: 'w-10',
  };

  return (
    <div className={`flex items-center bg-charcoal/5 rounded-full p-1 ${className}`}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        className={`flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm text-charcoal transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none ${sizeClasses[size]}`}
      >
        <Minus className={`${iconClasses[size]}`} />
      </button>
      
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`text-center font-sans font-medium bg-transparent! border-none! shadow-none! rounded-none! p-0! focus:ring-0 text-charcoal outline-none ${inputWidth[size]}`}
      />
      
      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        className={`flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm text-charcoal transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none ${sizeClasses[size]}`}
      >
        <Plus className={`${iconClasses[size]}`} />
      </button>
    </div>
  );
}
